// ─── Estado global ────────────────────────────────────────────────────────────
const state = {
  year: 2023,
  deptData: [],
  munData: {},
  geoCache: {},
  deptGeo: [],
  selectedDept: null,
  deptMap: {},
  charts: {},
}

const TIPOS_LABEL = {
  hurto: 'Hurto',
  lesiones: 'Lesiones',
  delitos_sexuales: 'Delitos sexuales',
  viol_intrafamiliar: 'Violencia intrafamiliar',
  amenazas: 'Amenazas',
}
const TIPOS = Object.keys(TIPOS_LABEL)
const TIPOS_COLORS = ['#4e79a7','#f28e2b','#e15759','#76b7b2','#59a14f']
const DEPT_COLORS  = ['#ffffb2','#fecc5c','#fd8d3c','#f03b20','#bd0026']
const MUN_COLORS   = ['#edf8e9','#bae4b3','#74c476','#31a354','#006d2c']

// ─── D3 setup ─────────────────────────────────────────────────────────────────
const mapEl = document.getElementById('map-chart')
let width  = Math.max(mapEl.clientWidth || 680, 400)
let height = Math.round(width * 0.7)

const projection = d3.geoMercator()
  .center([-74, 4])
  .scale(width * 1.35)
  .translate([width / 2, height / 2])

const path = d3.geoPath().projection(projection)

const svg = d3.select('#map-chart')
  .append('svg')
  .attr('width', '100%')
  .attr('viewBox', `0 0 ${width} ${height}`)
  .style('overflow', 'visible')

const mapGroup = svg.append('g').attr('class', 'map-layer')
const munGroup = svg.append('g').attr('class', 'mun-layer')

const zoom = d3.zoom()
  .scaleExtent([1, 8])
  .translateExtent([[-width * 0.5, -height * 0.5], [width * 1.5, height * 1.5]])
  .on('zoom', ev => {
    mapGroup.attr('transform', ev.transform)
    munGroup.attr('transform', ev.transform)
  })

svg.call(zoom)

const tooltip = d3.select('#tooltip')

// ─── Escalas de color ─────────────────────────────────────────────────────────
let deptColorScale = d3.scaleQuantile().domain([0]).range(DEPT_COLORS)
let munColorScale  = d3.scaleQuantile().domain([0]).range(MUN_COLORS)

function buildDeptColorScale() {
  const tasas = state.deptData
    .map(d => d.años?.[state.year]?.tasa_x100k ?? 0)
    .filter(v => v > 0)
  deptColorScale = d3.scaleQuantile().domain(tasas.length ? tasas : [0]).range(DEPT_COLORS)
}

function buildLegend() {
  const breaks = deptColorScale.quantiles()
  const el = document.getElementById('legend-items')
  el.innerHTML = DEPT_COLORS.map((color, i) => {
    const lo = i === 0 ? '0' : Math.round(breaks[i - 1]).toString()
    const hi = i < breaks.length ? Math.round(breaks[i]).toString() : '+'
    return `<div class="legend-item">
      <span class="legend-swatch" style="background:${color}"></span>
      <span>${lo}–${hi}</span>
    </div>`
  }).join('')
}

// ─── KPIs ─────────────────────────────────────────────────────────────────────
function updateKPIs() {
  let totalDelitos = 0
  let totalPob = 0
  let maxTasa = -Infinity, maxNombre = '—'
  let minTasa = Infinity,  minNombre = '—'
  let munCount = 0

  for (const d of state.deptData) {
    const yr = d.años?.[state.year]
    if (!yr) continue
    totalDelitos += yr.total || 0
    totalPob     += d.poblacion || 0
    if (yr.tasa_x100k > maxTasa) { maxTasa = yr.tasa_x100k; maxNombre = d.nombre }
    if (yr.tasa_x100k > 0 && yr.tasa_x100k < minTasa) { minTasa = yr.tasa_x100k; minNombre = d.nombre }
  }

  for (const muns of Object.values(state.munData)) {
    munCount += Object.keys(muns).length
  }

  const tasaNac = totalPob > 0 ? Math.round((totalDelitos / totalPob) * 100000 * 10) / 10 : 0

  document.getElementById('kpi-tasa-nac').textContent  = tasaNac.toLocaleString('es-CO') + ' x100k'
  document.getElementById('kpi-max-dpto').textContent  = maxNombre
  document.getElementById('kpi-min-dpto').textContent  = minNombre
  document.getElementById('kpi-total').textContent     = totalDelitos.toLocaleString('es-CO')
  document.getElementById('kpi-mun').textContent       = munCount.toLocaleString('es-CO')
  document.getElementById('kpi-year-label').textContent = state.year
  document.getElementById('stats-year').textContent    = state.year
}

function updateStats() {
  const tasas = state.deptData
    .map(d => d.años?.[state.year]?.tasa_x100k ?? 0)
    .filter(v => v > 0)
    .sort((a, b) => a - b)

  document.getElementById('max-crime').textContent    = tasas.length ? tasas[tasas.length - 1].toLocaleString('es-CO') : '—'
  document.getElementById('min-crime').textContent    = tasas.length ? tasas[0].toLocaleString('es-CO') : '—'
  document.getElementById('median-crime').textContent = tasas.length ? d3.median(tasas).toFixed(1) : '—'
}

// ─── Mapa de departamentos ────────────────────────────────────────────────────
function drawDepartments() {
  mapGroup.selectAll('path.dept-path')
    .data(state.deptGeo, d => d.properties.codigo)
    .join('path')
    .attr('class', 'dept-path')
    .attr('d', path)
    .attr('fill', d => {
      const tasa = state.deptMap[d.properties.codigo]?.años?.[state.year]?.tasa_x100k ?? 0
      return tasa > 0 ? deptColorScale(tasa) : '#cccccc'
    })
    .attr('stroke', '#1a2a3b')
    .attr('stroke-width', 0.7)
    .style('cursor', 'pointer')
    .on('mouseenter', function(ev, d) {
      d3.select(this).attr('stroke-width', 2).raise()
      const obj = state.deptMap[d.properties.codigo]
      const tasa  = obj?.años?.[state.year]?.tasa_x100k ?? '—'
      const total = obj?.años?.[state.year]?.total?.toLocaleString('es-CO') ?? '—'
      tooltip
        .style('left', `${ev.clientX + 14}px`)
        .style('top',  `${ev.clientY - 28}px`)
        .html(`<strong>${d.properties.nombre}</strong><br>Tasa: ${tasa} x100k<br>Total: ${total}`)
        .classed('visible', true)
    })
    .on('mousemove', function(ev) {
      tooltip.style('left', `${ev.clientX + 14}px`).style('top', `${ev.clientY - 28}px`)
    })
    .on('mouseleave', function(ev, d) {
      const isSel = state.selectedDept?.codigo === d.properties.codigo
      d3.select(this).attr('stroke-width', isSel ? 2 : 0.7)
      tooltip.classed('visible', false)
    })
    .on('click', function(ev, d) {
      selectDepartment(d)
    })
}

function redrawDeptColors() {
  mapGroup.selectAll('path.dept-path')
    .attr('fill', d => {
      const tasa = state.deptMap[d.properties.codigo]?.años?.[state.year]?.tasa_x100k ?? 0
      return tasa > 0 ? deptColorScale(tasa) : '#cccccc'
    })
}

// ─── Drill-down a municipios ──────────────────────────────────────────────────
async function selectDepartment(feature) {
  const { codigo, nombre } = feature.properties
  state.selectedDept = { codigo, nombre }

  const bounds = path.bounds(feature)
  const dx = bounds[1][0] - bounds[0][0]
  const dy = bounds[1][1] - bounds[0][1]
  const cx = (bounds[0][0] + bounds[1][0]) / 2
  const cy = (bounds[0][1] + bounds[1][1]) / 2
  const scale = Math.max(1, Math.min(8, 0.75 / Math.max(dx / width, dy / height)))
  svg.transition().duration(700).call(
    zoom.transform,
    d3.zoomIdentity.translate(width / 2 - scale * cx, height / 2 - scale * cy).scale(scale)
  )

  mapGroup.selectAll('path.dept-path')
    .attr('opacity', d => d.properties.codigo === codigo ? 1 : 0.3)

  document.getElementById('map-title').textContent    = nombre
  document.getElementById('map-subtitle').textContent = 'Mapa de municipios — haz clic en otro departamento o "Reiniciar vista"'

  updateInfoPanel(codigo, nombre)
  updateEvolChart(codigo)
  updateTipoChart(codigo)

  if (!state.geoCache[codigo]) {
    try {
      state.geoCache[codigo] = await fetch(`geo/municipios-${codigo}.geojson`).then(r => r.json())
    } catch(e) {
      console.warn('Sin geometría de municipios para', codigo)
      updateBarChart()
      return
    }
  }
  updateBarChart()
  drawMunicipalities(codigo)
}

function drawMunicipalities(codigo) {
  const geo = state.geoCache[codigo]
  if (!geo) return

  const munDpto = state.munData[codigo] || {}
  const totals = geo.features
    .map(f => munDpto[f.properties.codigo]?.[state.year]?.total ?? 0)
    .filter(v => v > 0)
  munColorScale = d3.scaleQuantile().domain(totals.length ? totals : [0]).range(MUN_COLORS)

  munGroup.selectAll('path.mun-path').remove()
  munGroup.selectAll('path.mun-path')
    .data(geo.features, d => d.properties.codigo)
    .join('path')
    .attr('class', 'mun-path')
    .attr('d', path)
    .attr('fill', d => {
      const total = munDpto[d.properties.codigo]?.[state.year]?.total ?? 0
      return total > 0 ? munColorScale(total) : '#e0e0e0'
    })
    .attr('stroke', '#0d1b2a')
    .attr('stroke-width', 0.4)
    .style('cursor', 'default')
    .on('mouseenter', function(ev, d) {
      d3.select(this).attr('stroke-width', 1.5).raise()
      const data  = munDpto[d.properties.codigo]?.[state.year]
      const total = data?.total?.toLocaleString('es-CO') ?? 'sin datos'
      tooltip
        .style('left', `${ev.clientX + 14}px`)
        .style('top',  `${ev.clientY - 28}px`)
        .html(`<strong>${d.properties.nombre}</strong><br>Total delitos: ${total}`)
        .classed('visible', true)
    })
    .on('mousemove', function(ev) {
      tooltip.style('left', `${ev.clientX + 14}px`).style('top', `${ev.clientY - 28}px`)
    })
    .on('mouseleave', function() {
      d3.select(this).attr('stroke-width', 0.4)
      tooltip.classed('visible', false)
    })
}

function clearMunicipalities() {
  munGroup.selectAll('path.mun-path').remove()
  mapGroup.selectAll('path.dept-path').attr('opacity', 1)
  state.selectedDept = null
}

// ─── Panel de información ─────────────────────────────────────────────────────
function updateInfoPanel(codigo, nombre) {
  const yr = state.deptMap[codigo]?.años?.[state.year]
  if (!yr) {
    document.getElementById('country-info').innerHTML =
      `<h3>${nombre}</h3><p>Sin datos para ${state.year}.</p>`
    return
  }
  const tipoBars = TIPOS.map(t => `
    <div style="margin-bottom:5px">
      <div style="display:flex;justify-content:space-between;font-size:.78rem;color:var(--text-muted)">
        <span>${TIPOS_LABEL[t]}</span>
        <span>${(yr[t] || 0).toLocaleString('es-CO')}</span>
      </div>
      <div style="background:#1a2a3b;border-radius:3px;height:7px;margin-top:2px">
        <div style="background:#4e90d0;height:7px;border-radius:3px;width:${yr.total ? Math.round((yr[t]||0)/yr.total*100) : 0}%"></div>
      </div>
    </div>`).join('')
  document.getElementById('country-info').innerHTML = `
    <h3>${nombre}</h3>
    <p>Tasa: <strong>${yr.tasa_x100k.toLocaleString('es-CO')} x100k hab</strong></p>
    <p>Total: <strong>${yr.total.toLocaleString('es-CO')}</strong> delitos (${state.year})</p>
    <div style="margin-top:10px">${tipoBars}</div>
    <p style="margin-top:10px;font-size:.75rem;color:var(--text-muted)">Haz clic en otro depto. o usa "Reiniciar vista".</p>`
}

// ─── Gráficos Chart.js ────────────────────────────────────────────────────────
const CHART_BASE = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
}

function updateBarChart() {
  let labels, data, titleText

  if (state.selectedDept) {
    const muns = state.munData[state.selectedDept.codigo] || {}
    const geoFeatures = state.geoCache[state.selectedDept.codigo]?.features ?? []
    const nameMap = Object.fromEntries(geoFeatures.map(f => [f.properties.codigo, f.properties.nombre]))
    const sorted = Object.entries(muns)
      .map(([code, años]) => ({ code, total: años[state.year]?.total ?? 0, nombre: nameMap[code] ?? code }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 8)
    labels    = sorted.map(x => x.nombre.length > 20 ? x.nombre.slice(0, 18) + '…' : x.nombre)
    data      = sorted.map(x => x.total)
    titleText = `Top 8 municipios — ${state.selectedDept.nombre} ${state.year}`
  } else {
    const sorted = [...state.deptData]
      .sort((a, b) => (b.años?.[state.year]?.tasa_x100k ?? 0) - (a.años?.[state.year]?.tasa_x100k ?? 0))
      .slice(0, 8)
    labels    = sorted.map(d => d.nombre.length > 20 ? d.nombre.slice(0, 18) + '…' : d.nombre)
    data      = sorted.map(d => d.años?.[state.year]?.tasa_x100k ?? 0)
    titleText = `Top 8 departamentos — tasa x100k ${state.year}`
  }

  document.getElementById('chart-title').textContent = titleText

  if (state.charts.bar) {
    state.charts.bar.data.labels             = labels
    state.charts.bar.data.datasets[0].data   = data
    state.charts.bar.update()
    return
  }
  const ctx = document.getElementById('crimeChart').getContext('2d')
  state.charts.bar = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Valor',
        data,
        backgroundColor: 'rgba(78,144,208,0.75)',
        borderColor:     'rgba(78,144,208,1)',
        borderWidth: 1,
      }]
    },
    options: {
      ...CHART_BASE,
      indexAxis: 'y',
      scales: { x: { beginAtZero: true, ticks: { color: '#8ca0b3' } }, y: { ticks: { color: '#8ca0b3' } } },
    }
  })
}

function updateEvolChart(codigo) {
  const YEARS = [2019, 2020, 2021, 2022, 2023]
  let data, label, subtitle

  if (codigo) {
    const d = state.deptMap[codigo]
    data     = YEARS.map(y => d?.años?.[y]?.tasa_x100k ?? 0)
    label    = d?.nombre ?? codigo
    subtitle = `Tendencia ${d?.nombre ?? codigo} (2019-2023)`
  } else {
    data = YEARS.map(y => {
      let tot = 0, pob = 0
      for (const d of state.deptData) { tot += d.años?.[y]?.total ?? 0; pob += d.poblacion ?? 0 }
      return pob > 0 ? Math.round((tot / pob) * 100000 * 10) / 10 : 0
    })
    label    = 'Nacional'
    subtitle = 'Tendencia nacional (2019-2023)'
  }

  document.getElementById('evol-subtitle').textContent = subtitle

  if (state.charts.evol) {
    state.charts.evol.data.datasets[0].data  = data
    state.charts.evol.data.datasets[0].label = label
    state.charts.evol.update()
    return
  }
  const ctx = document.getElementById('evol-chart').getContext('2d')
  state.charts.evol = new Chart(ctx, {
    type: 'line',
    data: {
      labels: YEARS.map(String),
      datasets: [{
        label,
        data,
        borderColor:     '#fd8d3c',
        backgroundColor: 'rgba(253,141,60,0.15)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#fd8d3c',
      }]
    },
    options: {
      ...CHART_BASE,
      scales: {
        y: { beginAtZero: false, ticks: { color: '#8ca0b3' } },
        x: { ticks: { color: '#8ca0b3' } },
      },
    }
  })
}

function updateTipoChart(codigo) {
  let yr
  if (codigo) {
    yr = state.deptMap[codigo]?.años?.[state.year] ?? {}
  } else {
    yr = state.deptData.reduce((acc, d) => {
      const y = d.años?.[state.year] || {}
      for (const t of TIPOS) acc[t] = (acc[t] || 0) + (y[t] || 0)
      return acc
    }, {})
  }

  const data   = TIPOS.map(t => yr[t] ?? 0)
  const labels = TIPOS.map(t => TIPOS_LABEL[t])

  if (state.charts.tipo) {
    state.charts.tipo.data.datasets[0].data = data
    state.charts.tipo.data.labels           = labels
    state.charts.tipo.update()
    return
  }
  const ctx = document.getElementById('tipo-chart').getContext('2d')
  state.charts.tipo = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: TIPOS_COLORS,
        borderColor:     '#0d1b2a',
        borderWidth: 2,
      }]
    },
    options: {
      ...CHART_BASE,
      plugins: {
        legend: {
          display: true,
          position: 'right',
          labels: { color: '#ccd6e0', font: { size: 11 }, boxWidth: 14 },
        },
      },
    }
  })
}

// ─── Reiniciar vista ──────────────────────────────────────────────────────────
function resetView() {
  clearMunicipalities()
  svg.transition().duration(700).call(zoom.transform, d3.zoomIdentity)
  document.getElementById('map-title').textContent    = 'Mapa de Colombia'
  document.getElementById('map-subtitle').textContent = 'Tasa de actividad delictiva por departamento — haz clic para explorar municipios'
  document.getElementById('country-info').innerHTML   = `
    <h3>Selección</h3>
    <strong>Haz clic en un departamento para explorar sus municipios</strong>
    <p>Al seleccionar un departamento verás el croquis de sus municipios y el desglose de delitos.</p>`
  updateBarChart()
  updateEvolChart(null)
  updateTipoChart(null)
}

document.getElementById('reset-zoom').addEventListener('click', resetView)

// ─── Selector de año ──────────────────────────────────────────────────────────
document.getElementById('year-select').addEventListener('change', ev => {
  state.year = +ev.target.value
  buildDeptColorScale()
  buildLegend()
  redrawDeptColors()
  updateKPIs()
  updateStats()
  updateBarChart()
  if (state.selectedDept) {
    updateInfoPanel(state.selectedDept.codigo, state.selectedDept.nombre)
    updateEvolChart(state.selectedDept.codigo)
    updateTipoChart(state.selectedDept.codigo)
    if (state.geoCache[state.selectedDept.codigo]) drawMunicipalities(state.selectedDept.codigo)
  } else {
    updateEvolChart(null)
    updateTipoChart(null)
  }
})

// ─── Inicialización ───────────────────────────────────────────────────────────
async function init() {
  document.getElementById('country-info').innerHTML =
    `<h3>Cargando…</h3><p>Descargando datos oficiales de criminalidad…</p>`

  try {
    const [dptoJson, munJson, dptoGeo] = await Promise.all([
      fetch('data/departamentos.json').then(r => r.json()),
      fetch('data/municipios.json').then(r => r.json()),
      fetch('geo/departamentos.geojson').then(r => r.json()),
    ])

    state.deptData = dptoJson
    state.munData  = munJson
    state.deptGeo  = dptoGeo.features
    state.deptMap  = Object.fromEntries(dptoJson.map(d => [d.codigo, d]))

    buildDeptColorScale()
    buildLegend()
    drawDepartments()
    updateKPIs()
    updateStats()
    updateBarChart()
    updateEvolChart(null)
    updateTipoChart(null)

    document.getElementById('country-info').innerHTML = `
      <h3>Selección</h3>
      <strong>Haz clic en un departamento para explorar sus municipios</strong>
      <p>Al seleccionar un departamento verás el croquis de sus municipios y el desglose de delitos.</p>`

  } catch(e) {
    console.error('Error al inicializar:', e)
    document.getElementById('country-info').innerHTML =
      `<h3>Error de carga</h3><p>${e.message}. ¿Está ejecutando el servidor con <code>npx serve public</code>?</p>`
  }
}

init()
