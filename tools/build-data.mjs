/**
 * build-data.mjs — Genera los datos procesados del Mapa de Criminalidad.
 *
 * Ejecutar una sola vez, offline:
 *   node tools/build-data.mjs
 *
 * Salida: public/data/*.json  y  public/geo/*.geojson
 *
 * Fuentes:
 *   - Policía Nacional de Colombia (datos.gov.co, Socrata API)
 *   - DANE Proyecciones de Población 2018-2070
 *   - DANE Marco Geoestadístico Nacional 2018 (vía caticoa3/colombia_mapa)
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'

// ---------------------------------------------------------------------------
// Configuración
// ---------------------------------------------------------------------------
const YEARS = [2019, 2020, 2021, 2022, 2023]

// Datasets de Policía Nacional en datos.gov.co (Socrata)
// useCount:true → cantidad es texto en Socrata; usamos count(*) como proxy
const CRIME_DATASETS = [
  { id: '9vha-vh9n', tipo: 'hurto',            label: 'Hurto (todas las modalidades)' },
  { id: '72sg-cybi', tipo: 'lesiones',          label: 'Lesiones personales y accidentes de tránsito', useCount: true },
  { id: 'fpe5-yrmw', tipo: 'delitos_sexuales',  label: 'Delitos sexuales' },
  { id: 'vuyt-mqpw', tipo: 'viol_intrafamiliar',label: 'Violencia intrafamiliar', useCount: true },
  { id: 'meew-mguv', tipo: 'amenazas',          label: 'Amenazas' },
]

// Códigos DIVIPOLA de los 33 departamentos (incluye Bogotá D.C.)
const DEPT_NAMES = {
  '05': 'Antioquia',            '08': 'Atlántico',
  '11': 'Bogotá D.C.',          '13': 'Bolívar',
  '15': 'Boyacá',               '17': 'Caldas',
  '18': 'Caquetá',              '19': 'Cauca',
  '20': 'Cesar',                '23': 'Córdoba',
  '25': 'Cundinamarca',         '27': 'Chocó',
  '41': 'Huila',                '44': 'La Guajira',
  '47': 'Magdalena',            '50': 'Meta',
  '52': 'Nariño',               '54': 'Norte de Santander',
  '63': 'Quindío',              '66': 'Risaralda',
  '68': 'Santander',            '70': 'Sucre',
  '73': 'Tolima',               '76': 'Valle del Cauca',
  '81': 'Arauca',               '85': 'Casanare',
  '86': 'Putumayo',             '88': 'San Andrés y Providencia',
  '91': 'Amazonas',             '94': 'Guainía',
  '95': 'Guaviare',             '97': 'Vaupés',
  '99': 'Vichada',
}

// Proyecciones de Población DANE 2023 — por código DIVIPOLA de departamento
// Fuente: DANE "Proyecciones de Población por Departamento 2018-2070"
// https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/proyecciones-de-poblacion
const POPULATION_2023 = {
  '05': 6888058,  '08': 2754697,  '11': 8380801,  '13': 2232063,
  '15': 1302601,  '17': 1014093,  '18': 505847,   '19': 1468895,
  '20': 1165895,  '23': 1862175,  '25': 3342704,  '27': 540682,
  '41': 1206026,  '44': 1049019,  '47': 1350044,  '50': 1151940,
  '52': 1848571,  '54': 1543234,  '63': 590796,   '66': 993339,
  '68': 2308956,  '70': 963839,   '73': 1297819,  '76': 4760286,
  '81': 300890,   '85': 474711,   '86': 368400,   '88': 76442,
  '91': 77472,    '94': 49049,    '95': 118688,   '97': 47711,
  '99': 96690,
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`)
  return res.json()
}

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)) }

// ---------------------------------------------------------------------------
// 1. GeoJSON: departamentos y municipios
// ---------------------------------------------------------------------------
async function downloadGeoJSON() {
  console.log('\n=== GeoJSON ===')

  console.log('Descargando departamentos...')
  const dptoRaw = await fetchJSON(
    'https://raw.githubusercontent.com/caticoa3/colombia_mapa/master/co_2018_MGN_DPTO_POLITICO.geojson'
  )
  const dptoGeo = {
    type: 'FeatureCollection',
    features: dptoRaw.features.map(f => ({
      type: 'Feature',
      properties: {
        codigo: f.properties.DPTO_CCDGO,
        nombre: DEPT_NAMES[f.properties.DPTO_CCDGO] || f.properties.DPTO_CNMBR,
      },
      geometry: f.geometry,
    })),
  }
  writeFileSync('public/geo/departamentos.geojson', JSON.stringify(dptoGeo))
  console.log(`  ✓ ${dptoGeo.features.length} departamentos → public/geo/departamentos.geojson`)

  console.log('Descargando municipios (2.8 MB)...')
  const mpioRaw = await fetchJSON(
    'https://raw.githubusercontent.com/caticoa3/colombia_mapa/master/co_2018_MGN_MPIO_POLITICO.geojson'
  )

  const byDept = {}
  for (const f of mpioRaw.features) {
    const dtoCod = f.properties.DPTO_CCDGO
    const munCodLocal = String(f.properties.MPIO_CCDGO ?? '').padStart(3, '0')
    const munCode = f.properties.MPIO_CCNCT || (dtoCod + munCodLocal)
    if (!byDept[dtoCod]) byDept[dtoCod] = []
    byDept[dtoCod].push({
      type: 'Feature',
      properties: {
        codigo: munCode,
        nombre: f.properties.MPIO_CNMBR,
        dpto: dtoCod,
      },
      geometry: f.geometry,
    })
  }

  for (const [dpto, features] of Object.entries(byDept)) {
    writeFileSync(
      `public/geo/municipios-${dpto}.geojson`,
      JSON.stringify({ type: 'FeatureCollection', features })
    )
  }
  console.log(`  ✓ ${mpioRaw.features.length} municipios → ${Object.keys(byDept).length} archivos`)
}

// ---------------------------------------------------------------------------
// 2. Datos de crimen por municipio y año (una sola query por dataset + año)
// ---------------------------------------------------------------------------
async function fetchCrimeByMun(datasetId, year, useCount = false) {
  // Agrupa por codigo_dane (8 dígitos → usamos primeros 5 como cód. municipio)
  // useCount: cuando cantidad es tipo texto en Socrata, sum() falla; count(*) es el proxy
  const agg = useCount ? 'count(*) as total' : 'sum(cantidad) as total'
  const url = [
    `https://www.datos.gov.co/resource/${datasetId}.json`,
    `?$select=codigo_dane,${agg}`,
    `&$group=codigo_dane`,
    `&$where=fecha_hecho like '%25%2F${year}'`,
    `&$limit=1500`,
  ].join('')
  try {
    const rows = await fetchJSON(url)
    const result = {}
    for (const r of rows) {
      if (!r.codigo_dane) continue
      const munCode = String(r.codigo_dane).substring(0, 5)
      result[munCode] = (result[munCode] || 0) + (parseInt(r.total, 10) || 0)
    }
    return result
  } catch (e) {
    console.warn(`  ⚠ ${datasetId} ${year}: ${e.message}`)
    return {}
  }
}

// ---------------------------------------------------------------------------
// 3. Main
// ---------------------------------------------------------------------------
async function main() {
  ensureDir('public/geo')
  ensureDir('public/data')

  await downloadGeoJSON()

  console.log('\n=== Datos de criminalidad ===')
  // munData[munCode][year][tipo] = conteo
  const munData = {}

  for (const ds of CRIME_DATASETS) {
    for (const year of YEARS) {
      process.stdout.write(`  ${ds.tipo} ${year}...`)
      const rows = await fetchCrimeByMun(ds.id, year, ds.useCount)
      let count = 0
      for (const [munCode, total] of Object.entries(rows)) {
        munData[munCode] ??= {}
        munData[munCode][year] ??= {}
        munData[munCode][year][ds.tipo] = total
        count++
      }
      console.log(` ${count} municipios`)
      await sleep(300) // respetar límite del API
    }
  }

  const tipos = CRIME_DATASETS.map(d => d.tipo)

  // ---------------------------------------------------------------------------
  // 4. Agrega a nivel departamento desde datos municipales
  // ---------------------------------------------------------------------------
  const deptCrimes = {}  // { dptoCod: { year: { tipo: N } } }
  for (const [munCode, años] of Object.entries(munData)) {
    const dpto = munCode.substring(0, 2)
    for (const [year, crimes] of Object.entries(años)) {
      deptCrimes[dpto] ??= {}
      deptCrimes[dpto][year] ??= {}
      for (const tipo of tipos) {
        deptCrimes[dpto][year][tipo] = (deptCrimes[dpto][year][tipo] || 0) + (crimes[tipo] || 0)
      }
    }
  }

  // Output departamentos.json
  const dptoOutput = Object.entries(DEPT_NAMES).map(([codigo, nombre]) => {
    const añosOut = {}
    for (const year of YEARS) {
      const crimes = deptCrimes[codigo]?.[year] || {}
      const total = tipos.reduce((s, t) => s + (crimes[t] || 0), 0)
      const pob = POPULATION_2023[codigo] || 1
      añosOut[year] = {
        ...tipos.reduce((o, t) => ({ ...o, [t]: crimes[t] || 0 }), {}),
        total,
        tasa_x100k: Math.round((total / pob) * 100000 * 10) / 10,
      }
    }
    return { codigo, nombre, poblacion: POPULATION_2023[codigo] ?? null, años: añosOut }
  })
  writeFileSync('public/data/departamentos.json', JSON.stringify(dptoOutput, null, 2))
  console.log(`\n✓ public/data/departamentos.json (${dptoOutput.length} deptos)`)

  // Output municipios.json (agrupado por dpto para lazy-load)
  const mpioOutput = {}
  for (const [munCode, años] of Object.entries(munData)) {
    const dpto = munCode.substring(0, 2)
    mpioOutput[dpto] ??= {}
    const añosOut = {}
    for (const year of YEARS) {
      const crimes = años[year] || {}
      const total = tipos.reduce((s, t) => s + (crimes[t] || 0), 0)
      añosOut[year] = {
        ...tipos.reduce((o, t) => ({ ...o, [t]: crimes[t] || 0 }), {}),
        total,
      }
    }
    mpioOutput[dpto][munCode] = añosOut
  }
  writeFileSync('public/data/municipios.json', JSON.stringify(mpioOutput))
  const totalMun = Object.values(mpioOutput).reduce((s, m) => s + Object.keys(m).length, 0)
  console.log(`✓ public/data/municipios.json (${totalMun} municipios)`)

  // Meta
  writeFileSync('public/data/meta.json', JSON.stringify({
    generado: new Date().toISOString().split('T')[0],
    periodo: `${YEARS[0]}-${YEARS[YEARS.length - 1]}`,
    año_referencia_poblacion: 2023,
    metodologia: 'Tasa por 100.000 hab = (delitos reportados / población DANE proyectada 2023) × 100.000',
    fuentes: [
      ...CRIME_DATASETS.map(d => ({
        tipo: d.tipo,
        nombre: d.label,
        dataset_id: d.id,
        url: `https://www.datos.gov.co/resource/${d.id}`,
        proveedor: 'Policía Nacional de Colombia — datos.gov.co (Socrata)',
      })),
      {
        tipo: 'poblacion',
        nombre: 'Proyecciones de Población por Departamento 2018-2070',
        proveedor: 'DANE',
        url: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/proyecciones-de-poblacion',
        año_corte: 2023,
      },
      {
        tipo: 'geometria',
        nombre: 'Marco Geoestadístico Nacional 2018 — Departamentos y Municipios',
        proveedor: 'DANE / caticoa3',
        url: 'https://github.com/caticoa3/colombia_mapa',
        año_corte: 2018,
      },
    ],
  }, null, 2))
  console.log('✓ public/data/meta.json')
  console.log('\n✅ Listo. Ejecuta: npx serve public')
}

main().catch(e => { console.error('\n❌', e.message); process.exit(1) })
