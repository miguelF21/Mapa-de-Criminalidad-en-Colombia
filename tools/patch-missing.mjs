/**
 * Parche: agrega lesiones y violencia intrafamiliar a los JSON existentes.
 * Usa count(*) porque cantidad es texto en esos datasets Socrata.
 * Ejecutar: node tools/patch-missing.mjs
 */
import { readFileSync, writeFileSync } from 'fs'

const YEARS = [2019, 2020, 2021, 2022, 2023]
const MISSING = [
  { id: '72sg-cybi', tipo: 'lesiones',          label: 'Lesiones personales' },
  { id: 'vuyt-mqpw', tipo: 'viol_intrafamiliar', label: 'Violencia intrafamiliar' },
]

function sleep(ms) { return new Promise(r => setTimeout(r, ms)) }

async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`)
  return res.json()
}

async function fetchCrime(id, year) {
  const url = [
    `https://www.datos.gov.co/resource/${id}.json`,
    `?$select=codigo_dane,count(*) as total`,
    `&$group=codigo_dane`,
    `&$where=fecha_hecho like '%25%2F${year}'`,
    `&$limit=1500`,
  ].join('')
  try {
    const rows = await fetchJSON(url)
    if (!Array.isArray(rows)) { console.warn(`  ⚠ ${id} ${year}: respuesta inesperada`); return {} }
    const result = {}
    for (const r of rows) {
      if (!r.codigo_dane) continue
      const munCode = String(r.codigo_dane).substring(0, 5)
      result[munCode] = (result[munCode] || 0) + (parseInt(r.total, 10) || 0)
    }
    return result
  } catch (e) {
    console.warn(`  ⚠ ${id} ${year}: ${e.message}`)
    return {}
  }
}

async function main() {
  const mpioData = JSON.parse(readFileSync('public/data/municipios.json', 'utf-8'))
  const dptoData = JSON.parse(readFileSync('public/data/departamentos.json', 'utf-8'))

  for (const ds of MISSING) {
    for (const year of YEARS) {
      process.stdout.write(`  ${ds.tipo} ${year}...`)
      const rows = await fetchCrime(ds.id, year)
      let count = 0
      for (const [munCode, total] of Object.entries(rows)) {
        const dpto = munCode.substring(0, 2)
        if (!mpioData[dpto]) mpioData[dpto] = {}
        if (!mpioData[dpto][munCode]) mpioData[dpto][munCode] = {}
        if (!mpioData[dpto][munCode][year]) mpioData[dpto][munCode][year] = {}
        mpioData[dpto][munCode][year][ds.tipo] = total
        count++
      }
      console.log(` ${count} municipios`)
      await sleep(300)
    }
  }

  // Reagregar a nivel dpto desde municipios
  const tipos = ['hurto', 'lesiones', 'delitos_sexuales', 'viol_intrafamiliar', 'amenazas']
  for (const depto of dptoData) {
    const munsDpto = mpioData[depto.codigo] || {}
    for (const year of YEARS) {
      const agg = {}
      for (const munAños of Object.values(munsDpto)) {
        const crimes = munAños[year] || {}
        for (const tipo of tipos) {
          agg[tipo] = (agg[tipo] || 0) + (crimes[tipo] || 0)
        }
      }
      const total = tipos.reduce((s, t) => s + (agg[t] || 0), 0)
      const pob = depto.poblacion || 1
      depto.años[year] = {
        ...tipos.reduce((o, t) => ({ ...o, [t]: agg[t] || 0 }), {}),
        total,
        tasa_x100k: Math.round((total / pob) * 100000 * 10) / 10,
      }
    }
  }

  writeFileSync('public/data/municipios.json', JSON.stringify(mpioData))
  writeFileSync('public/data/departamentos.json', JSON.stringify(dptoData, null, 2))
  console.log('\n✅ Parche aplicado.')
}

main().catch(e => { console.error('❌', e.message); process.exit(1) })
