# 🔧 RECOMENDACIONES TÉCNICAS Y LIMPIEZA

---

## ❌ COSAS QUE SOBRAN - ACCIÓN INMEDIATA

### 1. **ARCHIVOS DUPLICADOS** 🗑️

```
Encontrado:
├── script.js         ← MANTENER (actualmente usado)
├── script-fixed.js   ← DUPLICADO ❌
├── script-new.js     ← DUPLICADO ❌
└── world110m.json    ← ¿Se usa?

ACCIÓN:
1. Verificar si script-fixed.js o script-new.js tienen código diferente
2. SI: Fusionar cambios en script.js
3. SI NO: Eliminar ambos archivos
4. Eliminar world110m.json si no se usa (GeoJSON viene del CDN)

COMANDO (cuando apruebes):
rm script-fixed.js script-new.js

BENEFICIO: -30% complejidad en mantenimiento
```

### 2. **ARCHIVO MISTERIOSO** 🤔

```
Encontrado:
└── geojson_check.txt

RECOMENDACIÓN:
- Documentar qué es en README
- O eliminar si es basura de testing

BENEFICIO: Claridad del proyecto
```

### 3. **CONSOLE.LOG EN CÓDIGO** 🔴

```
Encontrado en script.js:
━━━━━━━━━━━━━━━━━━━━━━━━
console.log("Width:", width, "Height:", height);
console.log(colombia.features);
console.log("Mapa dibujado", colombia.features);
console.log(top5Ciudades);
━━━━━━━━━━━━━━━━━━━━━━━━

PROBLEMA: En producción muestra "noisy" console
RECOMENDACIÓN: 
- Crear logger configurado:
  const DEBUG = process.env.DEBUG === 'true';
  if (DEBUG) console.log(...);
  
- O usar: localStorage.getItem('debug') para activar en consola

ACCIÓN: Remover todos (o usar condicional)
BENEFICIO: Código limpio, mejor performance
```

### 4. **ESTILOS INLINE EN HTML** 🎨

```
Encontrado:
❌ <div class="chart-holder" style="
    min-height: 560px !important; 
    margin-bottom: 130px; 
    transform: scale(1); 
    transform-origin: top center;">

❌ <div class="panel" id="summary-stats" style="display: block;">

PROBLEMA:
- Difícil de mantener
- Especificidad confusa
- No reutilizable
- !important es bad practice

ACCIÓN:
Mover a CSS:
━━━━━━━━━━━━━━━━━━━━━━━━
.chart-holder {
  min-height: 560px;
  margin-bottom: 130px;
  transform: scale(1);
  transform-origin: top center;
}

.panel.panel-visible {
  display: block;
}
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: CSS separado, fácil de modificar
```

### 5. **IDS DUPLICADOS EN HTML** 🔴

```
Encontrado:
❌ <div class="panel" id="summary-stats">
     <h3>Resumen nacional</h3>
     ...
   </div>

❌ <div class="panel" id="summary-stats" style="display: block;">
     <h2>Top 5 ciudades...</h2>
     ...
   </div>

PROBLEMA: Dos elementos con mismo ID
- Inválido HTML
- JavaScript agarra solo primero
- Confusión

SOLUCIÓN:
━━━━━━━━━━━━━━━━━━━━━━━━
<div class="panel" id="summary-stats">
  <h3>Resumen nacional</h3>
  ...
</div>

<div class="panel panel-chart" id="chart-panel">
  <h2>Top 5 ciudades...</h2>
  ...
</div>
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: HTML válido, sin conflictos
```

### 6. **HARDCODING EN JAVASCRIPT** 📌

```
ACTUAL:
━━━━━━━━━━━━━━━━━━━━━━━━
const dataset = [
  { departamento: "Bogotá D.C.", tasa: 75, ... },
  { departamento: "Antioquia", tasa: 72, ... },
  ...
];
━━━━━━━━━━━━━━━━━━━━━━━━

PROBLEMAS:
- Cambiar datos = editar JavaScript
- No separación de concerns
- Difícil de validar
- No escalable

SOLUCIÓN:
Crear archivo data.js:
━━━━━━━━━━━━━━━━━━━━━━━━
// data.js
export const dataset = [
  { departamento: "Bogotá D.C.", tasa: 75, ... },
  ...
];
━━━━━━━━━━━━━━━━━━━━━━━━

Importar en script.js:
━━━━━━━━━━━━━━━━━━━━━━━━
import { dataset } from './data.js';
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: Datos separados, fácil actualizar
```

---

## 🎨 PROBLEMAS DE DISEÑO A ARREGLAR

### 1. **Panel derecho no responsive** 🔴

```
ACTUAL:
.info-panel {
  position: sticky;
  top: 24px;
}

PROBLEMA: En mobile, sticky no cabe
RESULTADO: Se corta o se desborda

SOLUCIÓN:
@media (max-width: 768px) {
  .info-panel {
    position: static;
    top: auto;
  }
  
  .layout {
    grid-template-columns: 1fr;
  }
}

BENEFICIO: Funciona en móvil
```

### 2. **Botones no son touch-friendly** ⚠️

```
ACTUAL:
.reset-btn {
  padding: 12px 20px;
}

PROBLEMA: En touch, difícil clickear
RECOMENDACIÓN: Mínimo 44x44px (WCAG)

SOLUCIÓN:
.reset-btn {
  padding: 12px 20px;
  min-height: 44px;
  min-width: 44px;
}

@media (max-width: 768px) {
  .reset-btn {
    padding: 16px 24px;
  }
}

BENEFICIO: Usable en teléfono
```

### 3. **Tipografía no escala bien** ⚠️

```
ACTUAL:
.hero h1 {
  font-size: clamp(2rem, 3vw, 3.2rem);
}

BUENO: Usa clamp() ✅

PERO: No aplicado a todos los títulos
RECOMENDACIÓN: Usar para h2, h3 también

.card-title h2 {
  font-size: clamp(1.25rem, 2vw, 1.45rem);
}

BENEFICIO: Mejor legibilidad en cualquier pantalla
```

---

## ⚡ PERFORMANCE - MEJORAS RÁPIDAS

### 1. **GeoJSON se carga cada vez** ⚠️

```
ACTUAL:
d3.json('https://gist.githubusercontent.com/...')
  .then(colombia => {
    drawMap(colombia);
    ...
  });

PROBLEMA: Se descarga cada vez que se carga la página

SOLUCIÓN (sin backend):
1. Descargar GeoJSON manualmente
2. Guardarlo como JSON local
3. Importar en lugar de fetch

js-modules/map/data/colombia.geojson

Luego:
import colombiaGeo from './data/colombia.geojson';

BENEFICIO: Carga 3-5x más rápido
```

### 2. **Recrear datasetMap cada carga** ⚠️

```
ACTUAL:
const dataset = [...];
const datasetMap = new Map();
dataset.forEach(d => {
  datasetMap.set(normalizeName(d.departamento), d);
});

MEJOR:
Cachear la construcción:
const datasetMap = (() => {
  const map = new Map();
  dataset.forEach(d => {
    map.set(normalizeName(d.departamento), d);
  });
  return map;
})();

O simplemente crear una sola vez al cargar

BENEFICIO: Micro-optimización de memoria
```

### 3. **Sin minificación** ⚠️

```
ACTUAL: 
Los archivos CSS y JS están sin comprimir
- script.js: Probablemente 15-20kb
- styles.css: Probablemente 10-12kb

RECOMENDACIÓN:
1. Minificar manualmente o con herramienta
2. O usar build tool (Webpack, Vite)

BENEFICIO: 40-60% reducción tamaño
```

---

## 🔴 PROBLEMAS CRÍTICOS A ARREGLAR

### 1. **Sin validación de datos**

```
RIESGO:
Si alguien agrega objeto incompleto al dataset:
{ departamento: "X" }  // ¡Falta tasa!

No hay verificación

SOLUCIÓN:
Crear validador:
━━━━━━━━━━━━━━━━━━━━━━━━
function validateDataset(data) {
  return data.every(d => 
    d.departamento && 
    d.tasa !== undefined &&
    d.lat && d.lng &&
    Array.isArray(d.ciudades)
  );
}

if (!validateDataset(dataset)) {
  throw new Error('Invalid dataset format');
}
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: Evita bugs silenciosos
```

### 2. **Sin manejo de errores**

```
PROBLEMA:
Si D3.json() falla:
❌ Nada se renderiza
❌ Sin mensaje al usuario
❌ Console error invisible

SOLUCIÓN:
━━━━━━━━━━━━━━━━━━━━━━━━
d3.json('...')
  .then(colombia => {
    if (!colombia?.features) {
      throw new Error('Invalid GeoJSON');
    }
    drawMap(colombia);
  })
  .catch(error => {
    console.error('Map load failed:', error);
    showErrorMessage('Error cargando mapa');
  });
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: Mejor UX, debug más fácil
```

### 3. **Sin namespace para variables globales**

```
ACTUAL:
const tooltip = d3.select('#tooltip');
const countryInfo = d3.select('#country-info');
const svg = d3.select('#map-chart')...
const projection = d3.geoMercator()...

PROBLEMA: Muchas variables globales
- Contaminación del namespace
- Riesgo de conflictos

MEJOR:
━━━━━━━━━━━━━━━━━━━━━━━━
const DashboardState = {
  ui: {
    tooltip: null,
    countryInfo: null,
  },
  svg: null,
  projection: null,
  zoom: null,
  ...
};

// Inicializar
DashboardState.tooltip = d3.select('#tooltip');
DashboardState.svg = d3.select('#map-chart')...;
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: Organización, evita conflictos
```

---

## 🎓 PRÁCTICAS PROFESIONALES A AGREGAR

### 1. **JSDoc Comments**

```
ACTUAL:
function handleDepartmentClick(registro) {
  ...
}

PROFESIONAL:
/**
 * Maneja clic en departamento - zoom y detalles
 * @param {Object} registro - Objeto departamento con ciudades
 * @param {string} registro.departamento - Nombre departamento
 * @param {number} registro.tasa - Tasa criminalidad 0-100
 * @param {Array<Object>} registro.ciudades - Ciudades en departamento
 * @returns {void}
 */
function handleDepartmentClick(registro) {
  ...
}

BENEFICIO: IDE autocomplete, mejor documentación
```

### 2. **Configuración centralizada**

```
Crear config.js:
━━━━━━━━━━━━━━━━━━━━━━━━
export const CONFIG = {
  // Colores
  colors: {
    veryHigh: '#d73027',  // 80-100%
    high: '#fc8d59',       // 60-79%
    medium: '#fee08b',     // 40-59%
    low: '#91cf60',        // 20-39%
    veryLow: '#FFFFFF',    // 0-19%
  },
  
  // Mapeo
  map: {
    center: [-74, 4],
    initialScale: 800,
    maxZoom: 8,
  },
  
  // Temas
  theme: {
    breakpoints: {
      mobile: 480,
      tablet: 768,
      desktop: 1024,
      large: 1920,
    },
  },
};
━━━━━━━━━━━━━━━━━━━━━━━━

BENEFICIO: Fácil cambiar valores globales
```

### 3. **Testing básico**

```
Crear test.js o usar framework (Jest):

test('dataset contiene 10 departamentos', () => {
  expect(dataset).toHaveLength(10);
});

test('todas tasas entre 0-100', () => {
  dataset.forEach(d => {
    expect(d.tasa).toBeGreaterThanOrEqual(0);
    expect(d.tasa).toBeLessThanOrEqual(100);
  });
});

BENEFICIO: Confianza en código
```

---

## 📋 CHECKLIST DE LIMPIEZA

Antes de aprobación final:

```
ARCHIVOS:
☐ Eliminar script-fixed.js, script-new.js (si son duplicados)
☐ Documentar o eliminar geojson_check.txt
☐ Eliminar world110m.json (si no se usa)

CÓDIGO HTML:
☐ Remover estilos inline
☐ Eliminar IDs duplicados
☐ Validar HTML con validator.w3.org

CÓDIGO CSS:
☐ Consolidar estilos duplicados
☐ Verificar especificidad
☐ Remover !important

CÓDIGO JAVASCRIPT:
☐ Eliminar console.log (o hacer condicional)
☐ Extraer dataset a data.js
☐ Crear config.js centralizado
☐ Agregar JSDoc a funciones principales
☐ Mejorar manejo de errores
☐ Namespacing de variables globales

RESPONSIVENESS:
☐ Testear en 360px, 768px, 1024px, 1920px
☐ Verificar orientación portrait/landscape
☐ Touch testing en tablet

ACCESIBILIDAD:
☐ Verificar contraste colores (ratio 4.5:1)
☐ Agregar aria-labels
☐ Testear con teclado
```

---

## 🚀 ACCIÓN INMEDIATA

### Día 1: Limpieza (2 horas)

```
1. Eliminar archivos duplicados
2. Remover console.log
3. Mover estilos inline a CSS
4. Crear data.js y mover dataset
5. Arreglar IDs duplicados
```

### Día 2-3: Responsive (6 horas)

```
1. Breakpoints adicionales
2. Mobile sidebar menu
3. Touch optimization
4. Testear en dispositivos reales
```

### Día 4-5: Nuevas visualizaciones (8 horas)

```
1. Agregar KPI cards
2. Nuevos gráficos
3. Interactividad en puntos
```

---

## 📚 REFERENCIAS Y BUENAS PRÁCTICAS

- **Clean Code:** Funciones pequeñas, nombres claros, comentarios necesarios
- **SOLID:** Single responsibility, Open/closed, Liskov, Interface segregation, Dependency inversion
- **DRY:** Don't repeat yourself
- **YAGNI:** You Ain't Gonna Need It (no over-engineer)
- **Performance:** Lazy load, minify, cache, optimize images
- **Accessibility:** WCAG 2.1 AA standard mínimo

---

**Documento preparado para mejoras técnicas. Esperar aprobación antes de implementar.**
