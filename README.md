# Mapa de Criminalidad en Colombia

Dashboard interactivo de criminalidad en Colombia por departamento y municipio,
con datos oficiales de fuentes públicas. Proyecto de la asignatura Electiva 2
(visualización de datos).

## Estructura

```
public/        Sitio estático que se despliega (HTML/CSS/JS, datos y geometría)
  index.html   Página principal
  app.js       Lógica del mapa (D3.js) y gráficos (Chart.js)
  styles.css   Estilos
  data/        Datos procesados (JSON generados por tools/)
  geo/         GeoJSON de departamentos y municipios (local)
tools/         Scripts de procesamiento de datos (ejecución única, offline)
docs/          Auditoría técnica y documentación de referencia
  FUENTES.md   Fuentes oficiales, metodología y fechas de corte
```

## Ejecutar localmente

No requiere build. Servir la carpeta `public/` con cualquier servidor estático:

```bash
npx serve public
# o
python -m http.server 8000 --directory public
```

Abrir luego la URL que indique el servidor. (Abrir `index.html` con doble clic
falla por CORS al cargar GeoJSON/JSON: usar siempre un servidor.)

## Regenerar los datos

Los archivos de `public/data/` se generan a partir de fuentes oficiales con:

```bash
node tools/build-data.mjs
```

Ver `docs/FUENTES.md` para fuentes, metodología (tasa por 100.000 habitantes)
y fechas de corte.

## Despliegue

Sitio estático. En Netlify/Vercel configurar el directorio de publicación a
`public/` (ver `netlify.toml`). No hay paso de build en el despliegue: los
datos se generan previamente y se versionan en `public/data/`.

## Fuentes de datos

Policía Nacional de Colombia · datos.gov.co · DANE (población y geometría
MGN/DIVIPOLA). Detalle y fechas de corte en `docs/FUENTES.md`.
