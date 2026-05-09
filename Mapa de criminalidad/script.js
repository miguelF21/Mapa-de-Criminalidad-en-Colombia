
const dataset = [
  { departamento: "Bogotá D.C.", tasa: 75, lat: 4.7110, lng: -74.0721, ciudades: [
    { ciudad: "Bogotá", tasa: 77, lat: 4.7110, lng: -74.0721 },
    { ciudad: "Soacha", tasa: 73, lat: 4.5795, lng: -74.2168 },
    { ciudad: "Chía", tasa: 70, lat: 4.8574, lng: -74.0589 },
    { ciudad: "Funza", tasa: 72, lat: 4.7164, lng: -74.2119 },
    { ciudad: "Madrid", tasa: 68, lat: 4.7324, lng: -74.2642 },
    { ciudad: "Mosquera", tasa: 69, lat: 4.7059, lng: -74.2306 }
  ]},
  { departamento: "Antioquia", tasa: 72, lat: 6.2442, lng: -75.5812, ciudades: [
    { ciudad: "Medellín", tasa: 74, lat: 6.2442, lng: -75.5812 },
    { ciudad: "Bello", tasa: 70, lat: 6.3373, lng: -75.5579 },
    { ciudad: "Itagüí", tasa: 71, lat: 6.1719, lng: -75.6114 },
    { ciudad: "Envigado", tasa: 69, lat: 6.1759, lng: -75.5917 },
    { ciudad: "Sabaneta", tasa: 68, lat: 6.1515, lng: -75.6164 },
    { ciudad: "La Estrella", tasa: 67, lat: 6.1577, lng: -75.6431 }
  ]},
  { departamento: "Valle del Cauca", tasa: 68, lat: 3.4372, lng: -76.5225, ciudades: [
    { ciudad: "Cali", tasa: 70, lat: 3.4372, lng: -76.5225 },
    { ciudad: "Buenaventura", tasa: 66, lat: 3.8801, lng: -77.0312 },
    { ciudad: "Palmira", tasa: 67, lat: 3.5394, lng: -76.3036 },
    { ciudad: "Tuluá", tasa: 65, lat: 4.0847, lng: -76.1954 },
    { ciudad: "Buga", tasa: 64, lat: 3.9009, lng: -76.3028 },
    { ciudad: "Yumbo", tasa: 63, lat: 3.5849, lng: -76.4915 }
  ]},
  { departamento: "Atlántico", tasa: 65, lat: 10.9685, lng: -74.7813, ciudades: [
    { ciudad: "Barranquilla", tasa: 67, lat: 10.9685, lng: -74.7813 },
    { ciudad: "Soledad", tasa: 64, lat: 10.9170, lng: -74.7646 },
    { ciudad: "Malambo", tasa: 63, lat: 10.8579, lng: -74.7737 },
    { ciudad: "Puerto Colombia", tasa: 62, lat: 10.9878, lng: -74.9547 },
    { ciudad: "Galapa", tasa: 61, lat: 10.8969, lng: -74.8818 },
    { ciudad: "Sabanagrande", tasa: 60, lat: 10.7910, lng: -74.7594 }
  ]},
  { departamento: "Cundinamarca", tasa: 60, lat: 4.7827, lng: -74.2900, ciudades: [
    { ciudad: "Girardot", tasa: 62, lat: 4.3050, lng: -74.8019 },
    { ciudad: "Fusagasugá", tasa: 58, lat: 4.3370, lng: -74.3638 },
    { ciudad: "Zipaquirá", tasa: 59, lat: 5.0221, lng: -74.0048 },
    { ciudad: "Facatativá", tasa: 57, lat: 4.8133, lng: -74.3544 },
    { ciudad: "Soacha", tasa: 56, lat: 4.5795, lng: -74.2168 },
    { ciudad: "Chía", tasa: 55, lat: 4.8574, lng: -74.0589 }
  ]},
  { departamento: "Santander", tasa: 62, lat: 7.1254, lng: -73.1198, ciudades: [
    { ciudad: "Bucaramanga", tasa: 64, lat: 7.1254, lng: -73.1198 },
    { ciudad: "Floridablanca", tasa: 61, lat: 7.0643, lng: -73.0897 },
    { ciudad: "Girón", tasa: 60, lat: 7.0730, lng: -73.1699 },
    { ciudad: "Piedecuesta", tasa: 59, lat: 6.9870, lng: -73.0500 },
    { ciudad: "Barrancabermeja", tasa: 58, lat: 7.0653, lng: -73.8544 },
    { ciudad: "San Gil", tasa: 57, lat: 6.5553, lng: -73.1336 }
  ]},
  { departamento: "Bolívar", tasa: 50, lat: 8.7590, lng: -74.0300, ciudades: [
    { ciudad: "Cartagena", tasa: 52, lat: 10.3910, lng: -75.4794 },
    { ciudad: "Magangué", tasa: 48, lat: 9.2419, lng: -74.7539 },
    { ciudad: "El Carmen de Bolívar", tasa: 49, lat: 9.7174, lng: -75.1202 },
    { ciudad: "Sincelejo", tasa: 47, lat: 9.3047, lng: -75.3978 },
    { ciudad: "Mompós", tasa: 46, lat: 9.2419, lng: -74.4267 },
    { ciudad: "Turbaco", tasa: 45, lat: 10.3294, lng: -75.4114 }
  ]},
  { departamento: "Norte de Santander", tasa: 45, lat: 7.8939, lng: -72.5078, ciudades: [
    { ciudad: "Cúcuta", tasa: 47, lat: 7.8939, lng: -72.5078 },
    { ciudad: "Villa del Rosario", tasa: 43, lat: 7.8339, lng: -72.4742 },
    { ciudad: "Ocaña", tasa: 44, lat: 8.2378, lng: -73.3558 },
    { ciudad: "Pamplona", tasa: 42, lat: 7.3757, lng: -72.6479 },
    { ciudad: "Tibú", tasa: 41, lat: 8.6394, lng: -72.7358 },
    { ciudad: "Los Patios", tasa: 40, lat: 7.8378, lng: -72.5039 }
  ]},
  { departamento: "Córdoba", tasa: 40, lat: 8.7479, lng: -75.8814, ciudades: [
    { ciudad: "Montería", tasa: 42, lat: 8.7479, lng: -75.8814 },
    { ciudad: "Cereté", tasa: 38, lat: 8.8848, lng: -75.7905 },
    { ciudad: "Sahagún", tasa: 39, lat: 8.9462, lng: -75.4427 },
    { ciudad: "Lorica", tasa: 37, lat: 9.2365, lng: -75.8139 },
    { ciudad: "Montelíbano", tasa: 36, lat: 7.9792, lng: -75.4202 },
    { ciudad: "Tierralta", tasa: 35, lat: 8.1736, lng: -76.0594 }
  ]},
  { departamento: "Meta", tasa: 35, lat: 3.4000, lng: -73.0833, ciudades: [
    { ciudad: "Villavicencio", tasa: 37, lat: 4.1420, lng: -73.6266 },
    { ciudad: "Acacías", tasa: 33, lat: 3.9864, lng: -73.7572 },
    { ciudad: "Granada", tasa: 34, lat: 3.5463, lng: -73.7071 },
    { ciudad: "Puerto López", tasa: 32, lat: 4.0847, lng: -72.9562 },
    { ciudad: "Puerto Gaitán", tasa: 31, lat: 4.3133, lng: -72.0819 },
    { ciudad: "Restrepo", tasa: 30, lat: 4.2583, lng: -73.5614 }
  ]}
];
// 🔥 Mapa rápido optimizado (evita buscar todo cada vez)
const datasetMap = new Map();
dataset.forEach(d => {
  datasetMap.set(normalizeName(d.departamento), d);
});


// ================= ELEMENTOS =================
const tooltip = d3.select('#tooltip');
const countryInfo = d3.select('#country-info');
const maxCrime = d3.select('#max-crime');
const minCrime = d3.select('#min-crime');
const medianCrime = d3.select('#median-crime');
const resetBtn = d3.select('#reset-zoom');

// ================= DIMENSIONES =================
let width = Math.max(document.getElementById('map-chart').clientWidth, 800);
let height = width * 0.6;
console.log("Width:", width, "Height:", height);

// ================= PROYECCIÓN =================
let projection = d3.geoMercator()
  .center([-74, 4]) // Colombia
  .scale(800)
  .translate([width / 2, height / 2]);

let path = d3.geoPath().projection(projection);

// ================= SVG =================
const svg = d3.select('#map-chart')
  .append('svg')
  .attr('width', '100%')
  .attr('viewBox', `0 0 ${width} ${height}`)
  .style('overflow', 'visible');

const countries = svg.append('g');
const departmentsGroup = svg.append('g');
const citiesGroup = svg.append('g');

// ================= ZOOM =================
let currentZoom = d3.zoomIdentity;

const zoom = d3.zoom()
  .scaleExtent([1, 8])
  .translateExtent([[-width, -height], [width * 2, height * 2]])
  .on('zoom', (event) => {
    currentZoom = event.transform;
    countries.attr('transform', currentZoom);
    departmentsGroup.attr('transform', currentZoom);
    citiesGroup.attr('transform', currentZoom);
  });

svg.call(zoom);

// ================= COLOR =================
const colorScale = d3.scaleThreshold()
  .domain([19, 39, 59, 79])
  .range([
    "#FFFFFF", // 0–19 → verde (muy bajo)#FFFFFF
    "#91cf60", // 20–39 → amarillo (bajo)#91cf60
    "#fee08b", // 40–59 → naranja (Moderado)#fee08b
    "#fc8d59",  // 60–79 → rojo (Alto)#fc8d59
    "#d73027"  //80-100 → rojo (muy Alto)#d73027
  ]);

// ================= CARGAR MAPA =================
d3.json('https://gist.githubusercontent.com/john-guerra/43c7656821069d00dcbc/raw/be6a6e239cd5b5b803c6e7c2ec405b793a9064dd0/Colombia.geo.json')
  .then(colombia => {
    console.log(colombia.features);
    drawMap(colombia);
    drawDepartments();
    showGlobalStats();
  })
  .catch(error => {
    console.error("Error cargando Colombia:", error);
  });

// ================= MAPA =================
function drawMap(colombia) {
  countries.selectAll('path')
    .data(colombia.features)
    .join('path')
    .attr('d', path)
    .attr("fill", "#ffffff")
    .attr("stroke", "#000000")
    .attr('stroke-width', 1);
  console.log("Mapa dibujado", colombia.features);
}

function drawDepartments() {
  departmentsGroup.selectAll('circle')
    .data(dataset)
    .join('circle')
    .attr('cx', d => projection([d.lng, d.lat])[0])
    .attr('cy', d => projection([d.lng, d.lat])[1])
    .attr('r', 15)
    .attr('fill', d => colorScale(d.tasa))
    .attr('stroke', 'white')
    .attr('stroke-width', 2)
    .style('cursor', 'pointer')
    .on('mouseenter', handleMouseEnter)
    .on('mousemove', handleMouseMove)
    .on('mouseleave', handleMouseLeave)
    .on('click', (event, d) => handleDepartmentClick(d))
    .transition()
    .duration(1000)
    .attrTween('r', () => d3.interpolate(0, 15));

  resetBtn.on('click', () => {
    svg.transition().duration(750).call(zoom.transform, d3.zoomIdentity);
    currentZoom = d3.zoomIdentity;
    citiesGroup.selectAll('.city-marker').remove();

    countryInfo.html(`
      <h3>Selección de departamento</h3>
      <strong>Haz clic en un departamento para ver detalles</strong>
      <p>La información de criminalidad por ciudad aparecerá aquí con análisis resumidos.</p>
    `);
  });
}

// ================= CLICK =================
function handleDepartmentClick(registro) {
  const lats = registro.ciudades.map(c => c.lat);
  const lngs = registro.ciudades.map(c => c.lng);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);

  const p0 = projection([minLng, maxLat]);
  const p1 = projection([maxLng, minLat]);
  const scale = Math.min(8, 0.9 / Math.max((p1[0] - p0[0]) / width, (p1[1] - p0[1]) / height));
  const translate = [width / 2 - scale * (p0[0] + p1[0]) / 2, height / 2 - scale * (p0[1] + p1[1]) / 2];

  svg.transition().duration(750).call(
    zoom.transform,
    d3.zoomIdentity.translate(translate[0], translate[1]).scale(scale)
  );

  showCities(registro);

  countryInfo.html(`
    <h3>${registro.departamento}</h3>
    <strong>${registro.tasa}%</strong>
    <ul>
      ${registro.ciudades.map(c => `<li>${c.ciudad}: ${c.tasa}%</li>`).join('')}
    </ul>
  `);
}

// ================= CIUDADES =================
function showCities(registro) {
  citiesGroup.selectAll('.city-marker').remove();

  citiesGroup.selectAll('.city-marker')
    .data(registro.ciudades)
    .join('circle')
    .attr('class', 'city-marker')
    .attr('cx', d => projection([d.lng, d.lat])[0])
    .attr('cy', d => projection([d.lng, d.lat])[1])
    .attr('r', 0)
    .attr('fill', 'red')
    .transition()
    .duration(500)
    .attr('r', 6);
}

// ================= COLOR =================
function getCountryColor(nombreGeoJSON) {
  let nombre = normalizeName(nombreGeoJSON);

  // aplicar alias si existe
  if (countryAliases[nombre]) {
    nombre = countryAliases[nombre];
  }

  const registro = datasetMap.get(nombre);

  const tasa = registro ? registro.tasa : 50;


  return colorScale(tasa);
}
// ================= TOOLTIP =================
function handleMouseMove(event, d) {
  let nivel = 'Muy Bajo';
  if (d.tasa >= 80) nivel = 'Muy Alto';
  else if (d.tasa >= 60) nivel = 'Alto';
  else if (d.tasa >= 40) nivel = 'Medio';
  else if (d.tasa >= 20) nivel = 'Bajo';
  else nivel = 'Muy Bajo';

  tooltip
    .style('left', `${event.pageX}px`)
    .style('top', `${event.pageY - 16}px`)
    .html(`<strong>${d.departamento}</strong><br>${d.tasa}%<br>${nivel}`)
    .classed('visible', true);
}

function handleMouseEnter(event) {
  d3.select(event.currentTarget).classed('country-highlight', true).raise();
}

function handleMouseLeave(event) {
  d3.select(event.currentTarget).classed('country-highlight', false);
  tooltip.classed('visible', false);
}

// ================= STATS =================
function showGlobalStats() {
  const tasas = dataset.map(d => d.tasa);
  maxCrime.text(Math.max(...tasas) + '%');
  minCrime.text(Math.min(...tasas) + '%');
  medianCrime.text(d3.median(tasas).toFixed(0) + '%');
}
const todasLasCiudades = dataset.flatMap(departamento =>
  departamento.ciudades.map(ciudad => ({
    departamento: departamento.departamento,
    ciudad: ciudad.ciudad,
    tasa: ciudad.tasa,
    lat: ciudad.lat,
    lng: ciudad.lng
  }))
);

// 
const top5Ciudades = todasLasCiudades
  .sort((a, b) => b.tasa - a.tasa)
  .slice(0, 5);

console.log(top5Ciudades);
const ctx = document.getElementById('crimeChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    // Dejamos solo la ciudad en el eje X
    labels: top5Ciudades.map(c => c.ciudad), 
    datasets: [{
      label: 'Criminalidad (tasa)',
      data: top5Ciudades.map(c => c.tasa),
      backgroundColor: 'rgba(255, 4, 4, 0.5)',
      borderColor: 'rgba(255, 4, 4, 1)',
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Top 5 ciudades con mayor criminalidad en Colombia'
      },
      tooltip: {
        callbacks: {
          // 'title' modifica la parte superior del cuadro flotante
          title: function(context) {
            const index = context[0].dataIndex;
            const info = top5Ciudades[index];
            return `${info.ciudad} (${info.departamento})`;
          },
          // 'label' modifica el cuerpo donde aparece el valor numérico
          label: function(context) {
            return ` Tasa de criminalidad: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

// ================= RESPONSIVE =================
window.addEventListener('resize', () => {
  width = document.getElementById('map-chart').clientWidth;
  height = width * 0.6;

  projection
    .scale(width / 6.2)
    .translate([width / 2, height / 1.6]);

  svg.attr('viewBox', `0 0 ${width} ${height}`);

  svg.selectAll('path').attr('d', path);

  citiesGroup.selectAll('.city-marker')
    .attr('cx', d => projection([d.lng, d.lat])[0])
    .attr('cy', d => projection([d.lng, d.lat])[1]);
});