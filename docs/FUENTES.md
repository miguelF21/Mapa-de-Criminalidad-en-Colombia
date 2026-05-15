# Fuentes de datos — Mapa de Criminalidad en Colombia

Todos los datos utilizados en este dashboard son públicos, oficiales y verificables.

## Fuentes de criminalidad

Proveedor: **Policía Nacional de Colombia** vía **datos.gov.co** (plataforma Socrata).  
Última consulta: 2026-05-15. Periodo cubierto: 2019-2023.

| Tipo de delito | Dataset | ID Socrata | URL |
|---|---|---|---|
| Hurto (todas las modalidades) | Reporte Hurto por Modalidades Policía Nacional | `9vha-vh9n` | https://www.datos.gov.co/resource/9vha-vh9n |
| Lesiones personales / accidentes | Reporte Lesiones Personales y en Accidente de Tránsito | `72sg-cybi` | https://www.datos.gov.co/resource/72sg-cybi |
| Delitos sexuales | Reporte Delitos Sexuales Policía Nacional | `fpe5-yrmw` | https://www.datos.gov.co/resource/fpe5-yrmw |
| Violencia intrafamiliar | Reporte Delito Violencia Intrafamiliar Policía Nacional | `vuyt-mqpw` | https://www.datos.gov.co/resource/vuyt-mqpw |
| Amenazas | Amenazas Policía Nacional de Colombia | `meew-mguv` | https://www.datos.gov.co/resource/meew-mguv |

**Página oficial de estadística delictiva:** https://www.policia.gov.co/estadistica-delictiva  
**Grupo Información de Criminalidad (GICRI):** https://www.policia.gov.co/grupo-informacion-criminalidad

## Población (para cálculo de tasa)

Proveedor: **DANE — Departamento Administrativo Nacional de Estadística**  
Publicación: *Proyecciones de Población por Departamento 2018-2070*  
URL: https://www.dane.gov.co/index.php/estadisticas-por-tema/demografia-y-poblacion/proyecciones-de-poblacion  
Año de referencia utilizado: **2023**

## Límites geográficos

Proveedor: **DANE** — Marco Geoestadístico Nacional (MGN) 2018  
Fuente: https://github.com/caticoa3/colombia_mapa (conversión a GeoJSON de los archivos oficiales DANE)  
URL original DANE: https://geoportal.dane.gov.co/

- Departamentos: `co_2018_MGN_DPTO_POLITICO.geojson` (33 features, campo `DPTO_CCDGO`)
- Municipios: `co_2018_MGN_MPIO_POLITICO.geojson` (1.122 features, campo `MPIO_CCNCT`)

## Metodología

```
Tasa por 100.000 hab = (total delitos reportados / población proyectada DANE 2023) × 100.000
```

- La tasa se calcula con la población proyectada para el año 2023 (referencia fija).
- Los conteos de delitos son los reportados por la Policía Nacional (no incluye delitos no denunciados).
- Los 5 tipos de delito se suman para obtener el índice general de actividad delictiva.
- El periodo 2019-2023 permite observar tendencias de 5 años.

## Fuentes de validación cruzada (no fuentes primarias)

- Corporación Excelencia en la Justicia — Tasa de criminalidad:  
  https://cej.org.co/indicadores-de-justicia/criminalidad/tasa-de-criminalidad-en-colombia/
- Ministerio de Justicia — SIPC Tasa de Homicidios:  
  https://www.minjusticia.gov.co/programas-co/politica-criminal/
- Observadores Colombia — Tasa x 100.000 hab por municipio:  
  https://observadorescol.org/tasa100k/

## Limitaciones

- Los datos de la Policía Nacional corresponden a **delitos denunciados** — la cifra negra (no denunciados) no está incluida.
- El GeoJSON municipal es de 2018; pueden existir pequeñas discrepancias con límites actuales.
- Algunos municipios con muy baja población o datos faltantes pueden mostrar tasas atípicamente altas o nulas.
- No se incluyen datos de homicidio doloso (no se encontró dataset nacional unificado en Socrata para el periodo analizado).

## Reproducibilidad

Para regenerar los datos procesados:
```bash
node tools/build-data.mjs
```
El script descarga los datos crudos, los agrega y guarda los resultados en `public/data/` y `public/geo/`.
