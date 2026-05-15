// ─── Estado global ────────────────────────────────────────────────────────────
const state = {
  year: 2023,
  crimeType: 'total',
  comparingMode: false,
  comparingDept: null,
  deptData: [],
  munData: {},
  geoCache: {},
  deptGeo: [],
  selectedDept: null,
  deptMap: {},
  charts: {},
  sortCol: 'tasa_x100k',
  sortAsc: false,
}

const TIPOS_LABEL = {
  total: 'Total delitos',
  hurto: 'Hurto',
  lesiones: 'Lesiones',
  delitos_sexuales: 'Delitos sexuales',
  viol_intrafamiliar: 'Violencia intrafamiliar',
  amenazas: 'Amenazas',
}
const TIPOS = ['hurto', 'lesiones', 'delitos_sexuales', 'viol_intrafamiliar', 'amenazas']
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

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getDeptValue(d) {
  const yr = d.años?.[state.year]
  if (!yr) return 0
  if (state.crimeType === 'total') return yr.tasa_x100k ?? 0
  return d.poblacion ? Math.round((yr[state.crimeType] || 0) / d.poblacion * 100000 * 10) / 10 : 0
}

function animateCount(el, target, formatter, duration = 700) {
  const start = performance.now()
  const from = 0
  function tick(now) {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = formatter(from + (target - from) * eased)
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

// ─── Escalas de color ─────────────────────────────────────────────────────────
let deptColorScale = d3.scaleQuantile().domain([0]).range(DEPT_COLORS)
let munColorScale  = d3.scaleQuantile().domain([0]).range(MUN_COLORS)

function buildDeptColorScale() {
  const values = state.deptData.map(getDeptValue).filter(v => v > 0)
  deptColorScale = d3.scaleQuantile().domain(values.length ? values : [0]).range(DEPT_COLORS)
}

function buildLegend() {
  const breaks = deptColorScale.quantiles()
  const tipoLabel = state.crimeType === 'total' ? 'tasa x 100.000 hab' : TIPOS_LABEL[state.crimeType] + ' x 100k'
  document.getElementById('legend-tipo-label').textContent = tipoLabel
  document.getElementById('legend-items').innerHTML = DEPT_COLORS.map((color, i) => {
    const lo = i === 0 ? '0' : Math.round(breaks[i - 1]).toString()
    const hi = i < breaks.length ? Math.round(breaks[i]).toString() : '+'
    return `<div class="legend-item">
      <span class="legend-swatch" style="background:${color}"></span>
      <span>${lo}–${hi}</span>
    </div>`
  }).join('')
}

// ─── KPIs ─────────────────────────────────────────────────────────────────────
function setDelta(id, current, prev) {
  const el = document.getElementById(id)
  if (!el || !prev || prev === 0) { if (el) el.textContent = ''; return }
  const pct = (current - prev) / prev * 100
  el.textContent = (pct > 0 ? '▲ ' : '▼ ') + Math.abs(pct).toFixed(1) + '% vs ' + (state.year - 1)
  el.className = 'kpi-delta ' + (pct > 0 ? 'kpi-delta-up' : 'kpi-delta-down')
}

function updateKPIs(animate = false) {
  const year = state.year
  const prevYear = year - 1
  let total = 0, totalPrev = 0, pob = 0
  let maxTasa = -Infinity, maxNombre = '—'
  let minTasa = Infinity,  minNombre = '—'
  let munCount = 0

  for (const d of state.deptData) {
    const yr = d.años?.[year]
    const prev = d.años?.[prevYear]
    if (yr) {
      total += yr.total || 0
      pob   += d.poblacion || 0
      if (yr.tasa_x100k > maxTasa) { maxTasa = yr.tasa_x100k; maxNombre = d.nombre }
      if (yr.tasa_x100k > 0 && yr.tasa_x100k < minTasa) { minTasa = yr.tasa_x100k; minNombre = d.nombre }
    }
    if (prev) totalPrev += prev.total || 0
  }

  for (const muns of Object.values(state.munData)) munCount += Object.keys(muns).length

  const tasa    = pob > 0 ? Math.round((total / pob) * 100000 * 10) / 10 : 0
  const tasaPrev = pob > 0 ? Math.round((totalPrev / pob) * 100000 * 10) / 10 : 0

  const kpiTasa  = document.getElementById('kpi-tasa-nac')
  const kpiTotal = document.getElementById('kpi-total')

  if (animate) {
    animateCount(kpiTasa,  tasa,  v => v.toFixed(1) + ' x100k')
    animateCount(kpiTotal, total, v => Math.round(v).toLocaleString('es-CO'))
  } else {
    kpiTasa.textContent  = tasa.toLocaleString('es-CO') + ' x100k'
    kpiTotal.textContent = total.toLocaleString('es-CO')
  }

  document.getElementById('kpi-max-dpto').textContent   = maxNombre
  document.getElementById('kpi-min-dpto').textContent   = minNombre
  document.getElementById('kpi-mun').textContent        = munCount.toLocaleString('es-CO')
  document.getElementById('kpi-year-label').textContent = year
  document.getElementById('stats-year').textContent     = year

  setDelta('kpi-tasa-delta',  tasa,  tasaPrev)
  setDelta('kpi-total-delta', total, totalPrev)
}

function updateStats() {
  const tasas = state.deptData
    .map(d => d.años?.[state.year]?.tasa_x100k ?? 0)
    .filter(v => v > 0).sort((a, b) => a - b)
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
      const v = getDeptValue(state.deptMap[d.properties.codigo] ?? {})
      return v > 0 ? deptColorScale(v) : '#cccccc'
    })
    .attr('stroke', '#1a2a3b')
    .attr('stroke-width', 0.7)
    .style('cursor', 'pointer')
    .on('mouseenter', function(ev, d) {
      d3.select(this).attr('stroke-width', 2).raise()
      const obj  = state.deptMap[d.properties.codigo]
      const yr   = obj?.años?.[state.year]
      const tasa = yr?.tasa_x100k ?? '—'
      const tot  = yr?.total?.toLocaleString('es-CO') ?? '—'
      const hint = state.comparingMode ? '<br><em style="color:#fd8d3c">Click para comparar</em>' : ''
      tooltip
        .style('left', `${ev.clientX + 14}px`)
        .style('top',  `${ev.clientY - 28}px`)
        .html(`<strong>${d.properties.nombre}</strong><br>Tasa: ${tasa} x100k<br>Total: ${tot}${hint}`)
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
    .on('click', function(ev, d) { selectDepartment(d) })
}

function redrawDeptColors() {
  mapGroup.selectAll('path.dept-path')
    .transition().duration(400)
    .attr('fill', d => {
      const v = getDeptValue(state.deptMap[d.properties.codigo] ?? {})
      return v > 0 ? deptColorScale(v) : '#cccccc'
    })
}

// ─── Breadcrumb ───────────────────────────────────────────────────────────────
function updateBreadcrumb() {
  const bc = document.getElementById('breadcrumb')
  if (!state.selectedDept) {
    bc.innerHTML = '<span class="bc-item" aria-current="page">Colombia</span>'
  } else {
    const comp = state.comparingDept
      ? ` <span class="bc-sep">·</span> <span class="bc-item" style="color:#fd8d3c">${state.comparingDept.nombre}</span>`
      : ''
    bc.innerHTML = `
      <button class="bc-link" onclick="resetView()">Colombia</button>
      <span class="bc-sep">›</span>
      <span class="bc-item" aria-current="page">${state.selectedDept.nombre}</span>${comp}`
  }
}

// ─── Drill-down a municipios ──────────────────────────────────────────────────
async function selectDepartment(feature) {
  const { codigo, nombre } = feature.properties

  // Modo comparación: second click sets comparingDept, no zoom
  if (state.comparingMode) {
    if (codigo === state.selectedDept?.codigo) return
    state.comparingDept  = { codigo, nombre }
    state.comparingMode  = false
    updateCompareBtn()
    updateBreadcrumb()
    updateEvolChart(state.selectedDept.codigo)
    return
  }

  // Nueva selección normal
  state.selectedDept  = { codigo, nombre }
  state.comparingDept = null
  state.comparingMode = false
  updateCompareBtn()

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
  updateBreadcrumb()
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
  const geo    = state.geoCache[codigo]
  if (!geo) return
  const munDpto = state.munData[codigo] || {}
  const totals  = geo.features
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
      const val = state.crimeType === 'total'
        ? munDpto[d.properties.codigo]?.[state.year]?.total ?? 0
        : munDpto[d.properties.codigo]?.[state.year]?.[state.crimeType] ?? 0
      return val > 0 ? munColorScale(val) : '#e0e0e0'
    })
    .attr('stroke', '#0d1b2a')
    .attr('stroke-width', 0.4)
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
  state.selectedDept  = null
  state.comparingDept = null
  state.comparingMode = false
}

// ─── Panel info ───────────────────────────────────────────────────────────────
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

// ─── Comparador ───────────────────────────────────────────────────────────────
function updateCompareBtn() {
  const btn = document.getElementById('compare-btn')
  if (!state.selectedDept) {
    btn.style.display = 'none'
    btn.classList.remove('comparing')
    return
  }
  btn.style.display = 'inline-block'
  if (state.comparingMode) {
    btn.textContent = 'Cancelar modo'
    btn.classList.add('comparing')
  } else if (state.comparingDept) {
    btn.textContent = 'Cancelar comparación'
    btn.classList.add('comparing')
  } else {
    btn.textContent = 'Comparar'
    btn.classList.remove('comparing')
  }
}

document.getElementById('compare-btn').addEventListener('click', () => {
  if (state.comparingMode) {
    state.comparingMode = false
    document.getElementById('map-subtitle').textContent =
      'Mapa de municipios — haz clic en otro departamento o "Reiniciar vista"'
  } else if (state.comparingDept) {
    state.comparingDept = null
    updateEvolChart(state.selectedDept?.codigo ?? null)
    updateBreadcrumb()
  } else {
    state.comparingMode = true
    document.getElementById('map-subtitle').textContent =
      'Modo comparación — haz clic en otro departamento para comparar'
  }
  updateCompareBtn()
})

// ─── Búsqueda ─────────────────────────────────────────────────────────────────
function initSearch() {
  const input   = document.getElementById('dept-search')
  const results = document.getElementById('search-results')

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase()
    if (!q) { results.innerHTML = ''; results.classList.remove('open'); return }
    const matches = state.deptGeo.filter(f =>
      f.properties.nombre.toLowerCase().includes(q)
    ).slice(0, 6)
    results.innerHTML = matches.map(f =>
      `<button class="search-result-item" data-codigo="${f.properties.codigo}">${f.properties.nombre}</button>`
    ).join('')
    results.classList.toggle('open', matches.length > 0)
  })

  results.addEventListener('click', ev => {
    const btn = ev.target.closest('.search-result-item')
    if (!btn) return
    const feature = state.deptGeo.find(f => f.properties.codigo === btn.dataset.codigo)
    if (feature) {
      selectDepartment(feature)
      input.value = feature.properties.nombre
      results.innerHTML = ''
      results.classList.remove('open')
      input.blur()
    }
  })

  document.addEventListener('click', ev => {
    if (!ev.target.closest('.search-wrapper')) {
      results.innerHTML = ''
      results.classList.remove('open')
    }
  })
}

// ─── Filtro tipo de delito ────────────────────────────────────────────────────
function initTipoFilter() {
  document.getElementById('tipo-filter').addEventListener('click', ev => {
    const btn = ev.target.closest('.tipo-btn')
    if (!btn) return
    document.querySelectorAll('.tipo-btn').forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    state.crimeType = btn.dataset.tipo
    buildDeptColorScale()
    buildLegend()
    redrawDeptColors()
    updateBarChart()
    if (state.selectedDept && state.geoCache[state.selectedDept.codigo]) {
      drawMunicipalities(state.selectedDept.codigo)
    }
  })
}

// ─── Gráficos ─────────────────────────────────────────────────────────────────
const CHART_BASE = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
}

function updateBarChart() {
  let labels, data, titleText

  if (state.selectedDept) {
    const muns       = state.munData[state.selectedDept.codigo] || {}
    const geoFeat    = state.geoCache[state.selectedDept.codigo]?.features ?? []
    const nameMap    = Object.fromEntries(geoFeat.map(f => [f.properties.codigo, f.properties.nombre]))
    const sorted = Object.entries(muns)
      .map(([code, años]) => {
        const yr  = años[state.year] || {}
        const val = state.crimeType === 'total' ? yr.total ?? 0 : yr[state.crimeType] ?? 0
        return { val, nombre: nameMap[code] ?? code }
      })
      .sort((a, b) => b.val - a.val).slice(0, 8)
    labels    = sorted.map(x => x.nombre.length > 20 ? x.nombre.slice(0, 18) + '…' : x.nombre)
    data      = sorted.map(x => x.val)
    titleText = `Top 8 municipios — ${state.selectedDept.nombre} ${state.year}`
  } else {
    const sorted = [...state.deptData]
      .sort((a, b) => getDeptValue(b) - getDeptValue(a)).slice(0, 8)
    labels    = sorted.map(d => d.nombre.length > 20 ? d.nombre.slice(0, 18) + '…' : d.nombre)
    data      = sorted.map(getDeptValue)
    titleText = `Top 8 — ${TIPOS_LABEL[state.crimeType]} ${state.year}`
  }

  document.getElementById('chart-title').textContent = titleText

  if (state.charts.bar) {
    state.charts.bar.data.labels           = labels
    state.charts.bar.data.datasets[0].data = data
    state.charts.bar.update()
    return
  }
  const ctx = document.getElementById('crimeChart').getContext('2d')
  state.charts.bar = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Valor', data, backgroundColor: 'rgba(78,144,208,0.75)', borderColor: 'rgba(78,144,208,1)', borderWidth: 1 }]
    },
    options: {
      ...CHART_BASE,
      indexAxis: 'y',
      scales: {
        x: { beginAtZero: true, ticks: { color: '#8ca0b3' } },
        y: { ticks: { color: '#8ca0b3' } },
      },
    }
  })
}

function updateEvolChart(codigo) {
  const years = Object.keys(state.deptData[0]?.años ?? {}).sort().map(Number)

  function series(cod) {
    if (!cod) {
      return years.map(y => {
        let tot = 0, pob = 0
        for (const d of state.deptData) { tot += d.años?.[y]?.total ?? 0; pob += d.poblacion ?? 0 }
        return pob > 0 ? Math.round((tot / pob) * 100000 * 10) / 10 : 0
      })
    }
    const d = state.deptMap[cod]
    return years.map(y => d?.años?.[y]?.tasa_x100k ?? 0)
  }

  const ds1label = codigo ? state.deptMap[codigo]?.nombre ?? codigo : 'Nacional'
  const subtitle = state.comparingDept
    ? `${ds1label} vs ${state.comparingDept.nombre} (${years[0]}-${years[years.length-1]})`
    : `Tendencia ${ds1label} (${years[0]}-${years[years.length-1]})`
  document.getElementById('evol-subtitle').textContent = subtitle

  const datasets = [
    {
      label: ds1label,
      data: series(codigo),
      borderColor: '#fd8d3c', backgroundColor: 'rgba(253,141,60,0.12)',
      fill: true, tension: 0.35, pointRadius: 4, pointBackgroundColor: '#fd8d3c',
    },
  ]
  if (state.comparingDept) {
    datasets.push({
      label: state.comparingDept.nombre,
      data: series(state.comparingDept.codigo),
      borderColor: '#4e79a7', backgroundColor: 'rgba(78,121,167,0.12)',
      fill: true, tension: 0.35, pointRadius: 4, pointBackgroundColor: '#4e79a7',
      borderDash: [4, 2],
    })
  }

  if (state.charts.evol) {
    state.charts.evol.data.datasets = datasets
    state.charts.evol.options.plugins.legend.display = !!state.comparingDept
    state.charts.evol.update()
    return
  }
  const ctx = document.getElementById('evol-chart').getContext('2d')
  state.charts.evol = new Chart(ctx, {
    type: 'line',
    data: { labels: years.map(String), datasets },
    options: {
      ...CHART_BASE,
      plugins: {
        legend: {
          display: !!state.comparingDept,
          labels: { color: '#ccd6e0', font: { size: 11 } },
        },
      },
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
      datasets: [{ data, backgroundColor: TIPOS_COLORS, borderColor: '#0d1b2a', borderWidth: 2 }]
    },
    options: {
      ...CHART_BASE,
      plugins: {
        legend: {
          display: true, position: 'right',
          labels: { color: '#ccd6e0', font: { size: 11 }, boxWidth: 14 },
        },
      },
    }
  })
}

// ─── Tabla de datos ───────────────────────────────────────────────────────────
function renderTable() {
  const year     = state.year
  const prevYear = year - 1

  const rows = state.deptData.map(d => {
    const yr   = d.años?.[year] || {}
    const prev = d.años?.[prevYear] || {}
    const tipo_max = TIPOS.reduce((a, b) => (yr[a] || 0) > (yr[b] || 0) ? a : b, TIPOS[0])
    const delta = prev.tasa_x100k ? (yr.tasa_x100k - prev.tasa_x100k) / prev.tasa_x100k * 100 : null
    return {
      nombre:     d.nombre,
      codigo:     d.codigo,
      tasa_x100k: yr.tasa_x100k   || 0,
      total:      yr.total        || 0,
      delta,
      tipo_max,
    }
  })

  rows.sort((a, b) => {
    let av = a[state.sortCol], bv = b[state.sortCol]
    if (av === null) av = state.sortAsc ? Infinity : -Infinity
    if (bv === null) bv = state.sortAsc ? Infinity : -Infinity
    return state.sortAsc ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
  })

  document.getElementById('tabla-body').innerHTML = rows.map(r => {
    const deltaClass = r.delta === null ? '' : r.delta > 0 ? 'delta-up' : 'delta-down'
    const deltaText  = r.delta === null ? '—'
      : (r.delta > 0 ? '▲ ' : '▼ ') + Math.abs(r.delta).toFixed(1) + '%'
    return `<tr>
      <td>${r.nombre}</td>
      <td>${r.tasa_x100k.toLocaleString('es-CO')}</td>
      <td>${r.total.toLocaleString('es-CO')}</td>
      <td class="${deltaClass}">${deltaText}</td>
      <td>${TIPOS_LABEL[r.tipo_max] || r.tipo_max}</td>
    </tr>`
  }).join('')

  document.querySelectorAll('#data-table th.sortable').forEach(th => {
    th.classList.remove('sorted-asc', 'sorted-desc')
    const icon = th.querySelector('.sort-icon')
    if (icon) icon.textContent = ''
    if (th.dataset.col === state.sortCol) {
      th.classList.add(state.sortAsc ? 'sorted-asc' : 'sorted-desc')
    }
  })

  document.getElementById('tabla-subtitle').textContent = `Todos los departamentos · ${year}`
}

function initTableSort() {
  document.querySelectorAll('#data-table th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      if (state.sortCol === th.dataset.col) {
        state.sortAsc = !state.sortAsc
      } else {
        state.sortCol = th.dataset.col
        state.sortAsc = th.dataset.col === 'nombre'
      }
      renderTable()
    })
  })
}

// ─── Selector de año ──────────────────────────────────────────────────────────
document.getElementById('year-select').addEventListener('change', ev => {
  state.year = +ev.target.value
  buildDeptColorScale()
  buildLegend()
  redrawDeptColors()
  updateKPIs()
  updateStats()
  updateBarChart()
  renderTable()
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
  updateBreadcrumb()
  updateCompareBtn()
  updateBarChart()
  updateEvolChart(null)
  updateTipoChart(null)
}

document.getElementById('reset-zoom').addEventListener('click', resetView)

// ─── Poblar año desde datos (soporte dinámico para más años) ──────────────────
function populateYearSelect() {
  const years = Object.keys(state.deptData[0]?.años ?? {}).sort().reverse()
  if (years.length === 0) return
  const sel = document.getElementById('year-select')
  sel.innerHTML = years.map(y =>
    `<option value="${y}"${y === years[0] ? ' selected' : ''}>${y}</option>`
  ).join('')
  state.year = +years[0]
  document.getElementById('periodo-texto').textContent =
    `${years[years.length - 1]}-${years[0]}`
}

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

    populateYearSelect()
    buildDeptColorScale()
    buildLegend()
    drawDepartments()
    updateKPIs(true)
    updateStats()
    updateBarChart()
    updateEvolChart(null)
    updateTipoChart(null)
    renderTable()
    initSearch()
    initTipoFilter()
    initTableSort()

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
