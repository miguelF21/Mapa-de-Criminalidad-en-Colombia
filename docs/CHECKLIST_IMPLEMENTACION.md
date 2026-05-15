# ✅ CHECKLIST DE IMPLEMENTACIÓN - Paso a Paso

**Guía práctica: Qué hacer, en qué orden, con referencias a cada documento**

---

## 📌 ANTES DE EMPEZAR - DECISIONES

Revisar estas respuestas primero:

- [ ] ¿Hacemos TODAS las fases o solo algunas?
- [ ] ¿Plazo límite del proyecto?
- [ ] ¿Tienes más datos para integrar?
- [ ] ¿Necesitas datos históricos/temporal?

**Recomendación:** Hacer todo (40-50 horas total). Es para portafolio/evaluación.

---

## 🔴 FASE 1: LIMPIEZA INICIAL (2-3 horas)

### Paso 1.1: Eliminar Duplicados
```
☐ Verificar si script-fixed.js tiene código diferente
☐ Verificar si script-new.js tiene código diferente
☐ SI diferente: Fusionar cambios en script.js
☐ SI NO: Eliminar script-fixed.js
☐ SI NO: Eliminar script-new.js
☐ Eliminar o documentar: geojson_check.txt
☐ Verificar: ¿Se usa world110m.json? (Probablemente no)
```

### Paso 1.2: Remover Console.log
```
☐ Abrir script.js
☐ Encontrar líneas: console.log(...) 
☐ Comentar o remover todas (Buscar: "console.log")
☐ Verificar no quedan logs en producción
```

### Paso 1.3: Mover Estilos Inline a CSS
```
☐ Encontrar: <div style="..."> en HTML
☐ Crear clases correspondientes en CSS
☐ Actualizar HTML para usar clases
☐ Verificar sin style="" attributes

REFERENCIA: Ver RECOMENDACIONES_TECNICAS.md - "ESTILOS INLINE"
```

### Paso 1.4: Arreglar IDs Duplicados
```
☐ Encontrar <div id="summary-stats"> duplicado
☐ Renombrar segundo a: <div id="chart-panel">
☐ Actualizar referencias en JavaScript
☐ Validar HTML en: validator.w3.org

REFERENCIA: Ver RECOMENDACIONES_TECNICAS.md - "IDS DUPLICADOS"
```

---

## 🔵 FASE 2: RESPONSIVENESS COMPLETO (6-8 horas)

### Paso 2.1: Agregar Breakpoints
```
☐ Agregar CSS media queries:
   • 360px (mobile pequeño)
   • 480px (mobile)
   • 768px (tablet)
   • 1024px (desktop)
   • 1920px (ultra-wide)

CÓDIGO EJEMPLO:
@media (max-width: 768px) {
  .layout { grid-template-columns: 1fr; }
  .info-panel { position: static; }
}
```

### Paso 2.2: Mobile Menu Acordeón
```
☐ Crear botón hamburguesa (≡)
☐ Convertir sidebar a acordeón en mobile
☐ Agregar toggle JavaScript
☐ Estilos: aparecer/desaparecer suavemente

NOTA: Ver mockup en MOCKUPS_VISUALIZACION.md
```

### Paso 2.3: Mapa Responsive
```
☐ Altura del mapa variable según viewport
☐ SVG viewBox responsivo
☐ Recalcular proyección en resize
☐ Testear zoom en mobile: funciona

REFERENCIA: Ya existe window.addEventListener('resize', ...)
```

### Paso 2.4: Touch Optimization
```
☐ Botones: mínimo 44x44px en mobile
☐ Espaciado: 16px entre elementos táctiles
☐ Tooltips: tap para cerrar en mobile
☐ Sin hover-only interactions
```

### Paso 2.5: Testing Dispositivos Reales
```
☐ Testear: iPhone 12 (portrait + landscape)
☐ Testear: iPad (portrait + landscape)
☐ Testear: Android (landscape)
☐ Testear: Desktop 1920px
☐ Verificar: Sin elementos cortados
☐ Verificar: Texto legible
☐ Verificar: Botones clickeables
```

---

## 🟢 FASE 3: KPI CARDS Y GRÁFICOS (8-10 horas)

### Paso 3.1: Crear 5 KPI Cards
```
☐ En HTML: Agregar contenedor para cards
☐ Card 1: "Promedio Nacional" (62%)
☐ Card 2: "Departamento Crítico" (Bogotá 75%)
☐ Card 3: "Zona Más Segura" (Meta 35%)
☐ Card 4: "Cambio Semana" (↑ 2.3%)
☐ Card 5: "Ciudades Analizadas" (10 + 60)
☐ CSS: Grid 5 columnas, responsive a 1 columna
☐ JavaScript: Actualizar valores dinámicamente

REFERENCIA: Ver MOCKUPS_VISUALIZACION.md - "KPI CARDS"
```

### Paso 3.2: Agregar Gráfico 2 (Bar Horizontal)
```
☐ Crear contenedor: <canvas id="barChart"></canvas>
☐ JavaScript: Usar Chart.js
☐ Datos: Departamentos ranking por tasa
☐ Mostrar: Top 5 departamentos
☐ Hover: Números exactos

REFERENCIA: Ya existe chart.js, solo agregar nuevo
```

### Paso 3.3: Agregar Gráfico 3 (Donut)
```
☐ Crear contenedor: <canvas id="donutChart"></canvas>
☐ JavaScript: Usar Chart.js
☐ Datos: Distribución por nivel (5 categorías)
☐ Colores: Mantener paleta existente
☐ Click: Filtrar mapa por nivel

REFERENCIA: Ver código Chart.js existente (similar)
```

### Paso 3.4: Agregar Gráfico 4 (Scatter) - OPCIONAL
```
☐ SI tienes datos de población:
☐ Crear contenedor: <canvas id="scatterChart"></canvas>
☐ X: Población | Y: Tasa criminalidad
☐ Puntos: Departamentos
☐ Mostrar: Correlación
☐ SI NO tienes: Omitir o usar datos simulados

NOTA: Depende de disponibilidad de datos
```

---

## 🟡 FASE 4: INTERACTIVIDAD MEJORADA (5-6 horas)

### Paso 4.1: Hover en Ciudades
```
☐ Mejorar visual de city markers
☐ Aumentar tamaño en hover (r: 6 → r: 8)
☐ Agregar glow/sombra
☐ Tooltip: mostrar nombre + tasa + ranking

CÓDIGO YA EXISTE: modificar showCities()
```

### Paso 4.2: Click en Ciudad
```
☐ Al clickear ciudad: mostrar detalles en panel
☐ Detalles incluir:
   • Nombre ciudad
   • Departamento
   • Tasa + comparativos
   • Ranking en zona
   • Diferencia vs promedio
☐ Botón: "Volver" o cerrar detalles

REFERENCIA: Extender handleDepartmentClick()
```

### Paso 4.3: Filtros por Rango
```
☐ HTML: Agregar slider: [0%←───○───→100%]
☐ HTML: Checkboxes para cada nivel
☐ JavaScript: Filtrar mapa según rango
☐ Actualizar: gráficos también se filtran
☐ Botón: Aplicar + Reiniciar

REFERENCIA: Ver MOCKUPS_VISUALIZACION.md
```

### Paso 4.4: Búsqueda de Ciudad
```
☐ HTML: Campo input "Buscar ciudad..."
☐ JavaScript: Autocomplete mientras escribe
☐ Al seleccionar: Zoom automático en ciudad
☐ Mostrar: Todas las ciudades en sugerencias

NOTA: Usar lista de "todasLasCiudades"
```

---

## 🟣 FASE 5: REFACTORIZACIÓN Y ARQUITECTURA (6-8 horas)

### Paso 5.1: Crear Estructura Modular
```
Crear carpeta src/ con:
☐ src/main.js           (Punto entrada)
☐ src/config.js         (Configuración global)
☐ src/data.js           (Dataset)
☐ src/modules/mapChart.js
☐ src/modules/analytics.js
☐ src/modules/ui.js
☐ src/modules/utils.js

REFERENCIA: Ver ARCHITECTURE.md
```

### Paso 5.2: Extraer Configuración
```
En config.js crear:
☐ export const COLORS = { veryHigh, high, ... }
☐ export const SCALES = { map: {...} }
☐ export const BREAKPOINTS = { mobile, tablet, ... }
☐ export const MAP_CONFIG = { center, scale, ... }

En script.js: importar desde config.js
```

### Paso 5.3: Extraer Dataset
```
Mover en data.js:
☐ const dataset = [...]
☐ export function validateDataset() {...}
☐ export function getDatasetMap() {...}

En script.js: import { dataset } from './data.js'
```

### Paso 5.4: Crear Módulos Funcionales
```
mapChart.js:
☐ export function initMap() {...}
☐ export function drawDepartments() {...}
☐ export function drawCities() {...}

analytics.js:
☐ export function createCharts() {...}
☐ export function updateCharts() {...}

ui.js:
☐ export function updateKPIs() {...}
☐ export function updateFilters() {...}

utils.js:
☐ export function normalizeName() {...}
☐ export function colorScale() {...}
```

### Paso 5.5: Mejorar Manejo de Errores
```
☐ Envolver fetch de GeoJSON en try-catch
☐ Agregar mensaje al usuario si falla
☐ Validar datos antes de usar
☐ Logs de error (no console.log)

EJEMPLO:
try {
  const data = await d3.json('...');
  if (!data?.features) throw new Error('Invalid GeoJSON');
} catch (error) {
  showErrorMessage('Error cargando mapa');
  console.error('Map load failed:', error);
}
```

### Paso 5.6: Agregar JSDoc
```
En cada función principal:
/**
 * Descripción
 * @param {type} param - descripción
 * @returns {type} descripción
 */
function nameFunction(param) {...}

REFERENCIA: Ver PLAN_DOCUMENTACION.md - "Plantilla JSDoc"
```

---

## 📚 FASE 6: DOCUMENTACIÓN (4-5 horas)

### Paso 6.1: Crear README.md
```
☐ Título y descripción del proyecto
☐ Características principales
☐ Inicio rápido
☐ Cómo usar
☐ Especificación de datos
☐ Links a otros documentos

REFERENCIA: Plantilla en PLAN_DOCUMENTACION.md
```

### Paso 6.2: Crear USER_GUIDE.md
```
☐ Primeros pasos
☐ Navegación del mapa
☐ Entender los colores
☐ Interpretar gráficos
☐ Usar filtros y búsqueda
☐ Exportar datos
☐ FAQ
☐ Soporte

REFERENCIA: Plantilla en PLAN_DOCUMENTACION.md
```

### Paso 6.3: Crear ARCHITECTURE.md
```
☐ Visión general (diagrama)
☐ Stack tecnológico
☐ Estructura modular
☐ Flujo de datos
☐ Decisiones técnicas
☐ Performance

REFERENCIA: Plantilla en PLAN_DOCUMENTACION.md
```

### Paso 6.4: Crear DATA_SPEC.md
```
☐ Formato del dataset
☐ Ejemplo de registro
☐ Reglas de validación
☐ Cobertura actual
☐ Proceso de actualización
☐ Changelog

REFERENCIA: Plantilla en PLAN_DOCUMENTACION.md
```

### Paso 6.5: Crear DEVELOPMENT.md
```
☐ Setup local
☐ Estructura de carpetas
☐ Cómo agregar gráficos nuevos
☐ Cómo modificar estilos
☐ Testing
☐ Build & Deploy
☐ Debugging

REFERENCIA: Plantilla en PLAN_DOCUMENTACION.md
```

### Paso 6.6: Crear CHANGELOG.md
```
☐ Versión 1.1.0 (cambios actuales)
   • Agregado: [todas las mejoras]
   • Mejorado: [refactors]
   • Arreglado: [bugs]
☐ Versión 1.0.0 (inicial)

REFERENCIA: Ver PLAN_DOCUMENTACION.md - "CHANGELOG Template"
```

---

## ✨ FASE 7: ACCESIBILIDAD Y POLISH (4-6 horas) - OPCIONAL

### Paso 7.1: Accessibility (a11y)
```
☐ Agregar aria-labels a botones
☐ Agregar aria-describedby a gráficos
☐ Verificar contraste colores (ratio >= 4.5:1)
☐ Testear con teclado (Tab, Enter, Escape)
☐ Testear con lector de pantalla
☐ Validar con: wave.webaim.org

REFERENCIA: RECOMENDACIONES_TECNICAS.md
```

### Paso 7.2: Performance Optimization
```
☐ Minificar CSS y JavaScript
☐ Comprimir imágenes
☐ Lazy load para recursos pesados
☐ Verificar Lighthouse score > 85
☐ Optimizar TTI (Time to Interactive)

HERRAMIENTAS:
- lighthouse CLI
- terser (minify JS)
- cssnano (minify CSS)
```

### Paso 7.3: Testing
```
☐ Pruebas unitarias (Jest)
☐ Pruebas de validación de datos
☐ Pruebas de interactividad
☐ Pruebas visuales en diferentes resoluciones
☐ QA manual completo

COVERAGE GOAL: > 80%
```

---

## 📋 RESUMEN POR FASE

| Fase | Tarea | Horas | Prioridad | Estado |
|------|-------|-------|-----------|--------|
| 1 | Limpieza | 2-3 | 🔴 CRÍTICA | ☐ |
| 2 | Responsiveness | 6-8 | 🔴 CRÍTICA | ☐ |
| 3 | Gráficos/Cards | 8-10 | 🔴 CRÍTICA | ☐ |
| 4 | Interactividad | 5-6 | 🟡 MEDIA | ☐ |
| 5 | Refactor/Arquitectura | 6-8 | 🟡 MEDIA | ☐ |
| 6 | Documentación | 4-5 | 🟡 MEDIA | ☐ |
| 7 | A11y/Performance | 4-6 | 🟢 BAJA | ☐ |
| **TOTAL** | **40-50 horas** | | | |

---

## 🚀 CRONOGRAMA RECOMENDADO

```
SEMANA 1 (Lunes-Miércoles):
  DÍA 1: Limpieza (Fase 1)
  DÍA 2-3: Responsiveness (Fase 2)
  DÍA 4: Gráficos/Cards Parte 1 (Fase 3)

SEMANA 1 (Jueves-Viernes):
  DÍA 5: Gráficos/Cards Parte 2 (Fase 3)
  DÍA 6: Interactividad (Fase 4)

SEMANA 2 (Lunes-Miércoles):
  DÍA 7: Refactoring (Fase 5)
  DÍA 8: Documentación (Fase 6)
  DÍA 9: A11y/Performance (Fase 7)

SEMANA 2 (Jueves-Viernes):
  DÍA 10: Testing + QA Final
```

---

## 🎯 VERIFICACIÓN FINAL

Antes de considerar "COMPLETO":

```
CÓDIGO:
☐ Sin console.log
☐ JSDoc en funciones
☐ Manejo de errores
☐ Modulado en funciones
☐ Sin estilos inline
☐ IDs únicos

RESPONSIVENESS:
☐ Testado en 360px
☐ Testado en 768px
☐ Testado en 1024px
☐ Testado en 1920px
☐ Touch-friendly

FUNCIONALIDAD:
☐ 5 KPI Cards funcionan
☐ 4+ Gráficos funcionan
☐ Filtros funcionan
☐ Búsqueda funciona
☐ Zoom en mapa funciona
☐ Ciudades interactivas

RENDIMIENTO:
☐ Carga < 2 seg
☐ Lighthouse > 85
☐ Sin memoria leaks
☐ Responsive > 60fps

DOCUMENTACIÓN:
☐ README.md ✅
☐ USER_GUIDE.md ✅
☐ ARCHITECTURE.md ✅
☐ DATA_SPEC.md ✅
☐ DEVELOPMENT.md ✅
☐ CHANGELOG.md ✅

ACCESIBILIDAD:
☐ WCAG 2.1 AA
☐ Keyboard navigation
☐ Screen reader compatible
☐ Contraste OK
```

---

## 📞 REFERENCIA RÁPIDA

| Necesito... | Documento |
|-------------|-----------|
| Entender qué mejorar | AUDITORIA_Y_PLAN_DE_MEJORAS.md |
| Ver prioridades | RESUMEN_EJECUTIVO_Y_PRIORIZACION.md |
| Detalles técnicos | RECOMENDACIONES_TECNICAS.md |
| Ver mockups | MOCKUPS_VISUALIZACION.md |
| Plantillas docs | PLAN_DOCUMENTACION.md |
| Paso a paso | **ESTE DOCUMENTO** ✓ |

---

## ✅ PRÓXIMOS PASOS

1. **Revisar** este documento completamente
2. **Confirmar** que entiendes el plan
3. **Aprobación** de las mejoras propuestas
4. **ENTONCES:** Empezar con Fase 1 (Limpieza)

**¿Listo para comenzar?**

---

**Documento final de implementación. Esperar aprobación para iniciar Fase 1.**
