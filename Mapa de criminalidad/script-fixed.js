const dataset = [
  { departamento: "Amazonas", tasa: 25, lat: -1.4429, lng: -71.5724, ciudades: [
    { ciudad: "Leticia", tasa: 27, lat: -4.2153, lng: -69.9406, tipo_delito: "Tráfico" },
    { ciudad: "Puerto Nariño", tasa: 24, lat: -3.7703, lng: -70.3831, tipo_delito: "Hurto" },
    { ciudad: "La Chorrera", tasa: 23, lat: -4.1453, lng: -73.0881, tipo_delito: "Robo" },
    { ciudad: "Tarapacá", tasa: 22, lat: -2.8942, lng: -69.7342, tipo_delito: "Violencia" },
    { ciudad: "Puerto Santander", tasa: 21, lat: -0.6433, lng: -72.4042, tipo_delito: "Hurto" }
  ]},
  { departamento: "Antioquia", tasa: 72, lat: 6.2442, lng: -75.5812, ciudades: [
    { ciudad: "Medellín", tasa: 74, lat: 6.2442, lng: -75.5812, tipo_delito: "Homicidio" },
    { ciudad: "Bello", tasa: 70, lat: 6.3373, lng: -75.5579, tipo_delito: "Robo" },
    { ciudad: "Itagüí", tasa: 71, lat: 6.1719, lng: -75.6114, tipo_delito: "Hurto" },
    { ciudad: "Envigado", tasa: 69, lat: 6.1759, lng: -75.5917, tipo_delito: "Violencia" },
    { ciudad: "Sabaneta", tasa: 68, lat: 6.1515, lng: -75.6164, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Arauca", tasa: 35, lat: 7.0794, lng: -70.7559, ciudades: [
    { ciudad: "Arauca", tasa: 37, lat: 7.0794, lng: -70.7559, tipo_delito: "Tráfico" },
    { ciudad: "Saravena", tasa: 34, lat: 6.9478, lng: -71.8725, tipo_delito: "Hurto" },
    { ciudad: "Tame", tasa: 33, lat: 6.4603, lng: -71.7361, tipo_delito: "Robo" },
    { ciudad: "Arauquita", tasa: 32, lat: 7.0294, lng: -71.4289, tipo_delito: "Violencia" },
    { ciudad: "Fortul", tasa: 31, lat: 6.7939, lng: -71.7625, tipo_delito: "Hurto" }
  ]},
  { departamento: "Atlántico", tasa: 65, lat: 10.9685, lng: -74.7813, ciudades: [
    { ciudad: "Barranquilla", tasa: 67, lat: 10.9685, lng: -74.7813, tipo_delito: "Robo" },
    { ciudad: "Soledad", tasa: 64, lat: 10.9170, lng: -74.7646, tipo_delito: "Hurto" },
    { ciudad: "Malambo", tasa: 63, lat: 10.8579, lng: -74.7737, tipo_delito: "Violencia" },
    { ciudad: "Puerto Colombia", tasa: 62, lat: 10.9878, lng: -74.9547, tipo_delito: "Tráfico" },
    { ciudad: "Galapa", tasa: 61, lat: 10.8969, lng: -74.8818, tipo_delito: "Hurto" }
  ]},
  { departamento: "Bolívar", tasa: 50, lat: 8.7590, lng: -74.0300, ciudades: [
    { ciudad: "Cartagena", tasa: 52, lat: 10.3910, lng: -75.4794, tipo_delito: "Tráfico" },
    { ciudad: "Magangué", tasa: 48, lat: 9.2419, lng: -74.7539, tipo_delito: "Robo" },
    { ciudad: "El Carmen de Bolívar", tasa: 49, lat: 9.7174, lng: -75.1202, tipo_delito: "Hurto" },
    { ciudad: "Sincelejo", tasa: 47, lat: 9.3047, lng: -75.3978, tipo_delito: "Violencia" },
    { ciudad: "Mompós", tasa: 46, lat: 9.2419, lng: -74.4267, tipo_delito: "Hurto" }
  ]},
  { departamento: "Boyacá", tasa: 40, lat: 5.5353, lng: -73.3678, ciudades: [
    { ciudad: "Tunja", tasa: 42, lat: 5.5353, lng: -73.3678, tipo_delito: "Robo" },
    { ciudad: "Duitama", tasa: 38, lat: 5.8278, lng: -73.0342, tipo_delito: "Hurto" },
    { ciudad: "Sogamoso", tasa: 39, lat: 5.7147, lng: -72.9339, tipo_delito: "Violencia" },
    { ciudad: "Chiquinquirá", tasa: 37, lat: 5.6147, lng: -73.8189, tipo_delito: "Tráfico" },
    { ciudad: "Paipa", tasa: 36, lat: 5.7811, lng: -73.1172, tipo_delito: "Hurto" }
  ]},
  { departamento: "Caldas", tasa: 55, lat: 5.2983, lng: -75.2479, ciudades: [
    { ciudad: "Manizales", tasa: 57, lat: 5.0689, lng: -75.5174, tipo_delito: "Homicidio" },
    { ciudad: "Chinchiná", tasa: 53, lat: 4.9828, lng: -75.6039, tipo_delito: "Robo" },
    { ciudad: "Villamaría", tasa: 54, lat: 5.0447, lng: -75.5142, tipo_delito: "Hurto" },
    { ciudad: "Neira", tasa: 52, lat: 5.1667, lng: -75.5167, tipo_delito: "Violencia" },
    { ciudad: "Palestina", tasa: 51, lat: 5.0167, lng: -75.6333, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Caquetá", tasa: 30, lat: 0.8699, lng: -73.8419, ciudades: [
    { ciudad: "Florencia", tasa: 32, lat: 1.6144, lng: -75.6062, tipo_delito: "Tráfico" },
    { ciudad: "San Vicente del Caguán", tasa: 28, lat: 2.1153, lng: -74.7667, tipo_delito: "Hurto" },
    { ciudad: "Solano", tasa: 29, lat: 0.6994, lng: -75.2539, tipo_delito: "Robo" },
    { ciudad: "El Doncello", tasa: 27, lat: 1.6789, lng: -75.2847, tipo_delito: "Violencia" },
    { ciudad: "Puerto Rico", tasa: 26, lat: 1.9097, lng: -75.1458, tipo_delito: "Hurto" }
  ]},
  { departamento: "Casanare", tasa: 45, lat: 5.7589, lng: -71.5724, ciudades: [
    { ciudad: "Yopal", tasa: 47, lat: 5.3378, lng: -72.3958, tipo_delito: "Tráfico" },
    { ciudad: "Villanueva", tasa: 43, lat: 4.6097, lng: -72.9289, tipo_delito: "Robo" },
    { ciudad: "Aguazul", tasa: 44, lat: 5.1722, lng: -72.5472, tipo_delito: "Hurto" },
    { ciudad: "Tauramena", tasa: 42, lat: 5.0172, lng: -72.7467, tipo_delito: "Violencia" },
    { ciudad: "Paz de Ariporo", tasa: 41, lat: 5.8811, lng: -71.8917, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Cauca", tasa: 50, lat: 2.4382, lng: -76.6147, ciudades: [
    { ciudad: "Popayán", tasa: 52, lat: 2.4382, lng: -76.6147, tipo_delito: "Homicidio" },
    { ciudad: "Santander de Quilichao", tasa: 48, lat: 3.0094, lng: -76.4847, tipo_delito: "Robo" },
    { ciudad: "Timbío", tasa: 49, lat: 2.3467, lng: -76.6828, tipo_delito: "Hurto" },
    { ciudad: "Patía", tasa: 47, lat: 2.0694, lng: -77.0539, tipo_delito: "Violencia" },
    { ciudad: "El Tambo", tasa: 46, lat: 2.4539, lng: -76.8097, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Cesar", tasa: 60, lat: 9.3373, lng: -73.2532, ciudades: [
    { ciudad: "Valledupar", tasa: 62, lat: 10.4631, lng: -73.2532, tipo_delito: "Robo" },
    { ciudad: "Aguachica", tasa: 58, lat: 8.3089, lng: -73.6167, tipo_delito: "Hurto" },
    { ciudad: "Bosconia", tasa: 59, lat: 9.9739, lng: -73.8908, tipo_delito: "Violencia" },
    { ciudad: "Codazzi", tasa: 57, lat: 9.2367, lng: -73.2353, tipo_delito: "Tráfico" },
    { ciudad: "La Paz", tasa: 56, lat: 10.3847, lng: -73.1739, tipo_delito: "Hurto" }
  ]},
  { departamento: "Chocó", tasa: 35, lat: 5.2528, lng: -76.8253, ciudades: [
    { ciudad: "Quibdó", tasa: 37, lat: 5.6922, lng: -76.6589, tipo_delito: "Tráfico" },
    { ciudad: "Istmina", tasa: 33, lat: 5.1603, lng: -76.6867, tipo_delito: "Hurto" },
    { ciudad: "Condoto", tasa: 34, lat: 5.0939, lng: -76.6497, tipo_delito: "Robo" },
    { ciudad: "Tadó", tasa: 32, lat: 5.2667, lng: -76.5667, tipo_delito: "Violencia" },
    { ciudad: "Riosucio", tasa: 31, lat: 5.4211, lng: -76.7167, tipo_delito: "Hurto" }
  ]},
  { departamento: "Córdoba", tasa: 40, lat: 8.7479, lng: -75.8814, ciudades: [
    { ciudad: "Montería", tasa: 42, lat: 8.7479, lng: -75.8814, tipo_delito: "Robo" },
    { ciudad: "Cereté", tasa: 38, lat: 8.8848, lng: -75.7905, tipo_delito: "Hurto" },
    { ciudad: "Sahagún", tasa: 39, lat: 8.9462, lng: -75.4427, tipo_delito: "Violencia" },
    { ciudad: "Lorica", tasa: 37, lat: 9.2365, lng: -75.8139, tipo_delito: "Tráfico" },
    { ciudad: "Montelíbano", tasa: 36, lat: 7.9792, lng: -75.4202, tipo_delito: "Hurto" }
  ]},
  { departamento: "Cundinamarca", tasa: 60, lat: 4.7827, lng: -74.2900, ciudades: [
    { ciudad: "Girardot", tasa: 62, lat: 4.3050, lng: -74.8019, tipo_delito: "Robo" },
    { ciudad: "Fusagasugá", tasa: 58, lat: 4.3370, lng: -74.3638, tipo_delito: "Hurto" },
    { ciudad: "Zipaquirá", tasa: 59, lat: 5.0221, lng: -74.0048, tipo_delito: "Violencia" },
    { ciudad: "Facatativá", tasa: 57, lat: 4.8133, lng: -74.3544, tipo_delito: "Tráfico" },
    { ciudad: "Soacha", tasa: 56, lat: 4.5795, lng: -74.2168, tipo_delito: "Hurto" }
  ]},
  { departamento: "Guainía", tasa: 20, lat: 2.5854, lng: -68.5247, ciudades: [
    { ciudad: "Inírida", tasa: 22, lat: 3.8653, lng: -67.9239, tipo_delito: "Tráfico" },
    { ciudad: "Barranco Minas", tasa: 18, lat: 3.4167, lng: -69.3333, tipo_delito: "Hurto" },
    { ciudad: "Puerto Colombia", tasa: 19, lat: 2.6833, lng: -68.2833, tipo_delito: "Robo" },
    { ciudad: "La Guadalupe", tasa: 17, lat: 3.2833, lng: -68.2833, tipo_delito: "Violencia" },
    { ciudad: "Cacahual", tasa: 16, lat: 3.2833, lng: -67.2833, tipo_delito: "Hurto" }
  ]},
  { departamento: "Guaviare", tasa: 28, lat: 2.5729, lng: -72.6459, ciudades: [
    { ciudad: "San José del Guaviare", tasa: 30, lat: 2.5729, lng: -72.6459, tipo_delito: "Tráfico" },
    { ciudad: "Calamar", tasa: 26, lat: 1.9597, lng: -72.6539, tipo_delito: "Hurto" },
    { ciudad: "Miraflores", tasa: 27, lat: 1.3367, lng: -71.9517, tipo_delito: "Robo" },
    { ciudad: "El Retorno", tasa: 25, lat: 2.3303, lng: -72.6289, tipo_delito: "Violencia" },
    { ciudad: "Puerto Concordia", tasa: 24, lat: 2.2833, lng: -72.2833, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Huila", tasa: 45, lat: 2.5359, lng: -75.5277, ciudades: [
    { ciudad: "Neiva", tasa: 47, lat: 2.9273, lng: -75.2819, tipo_delito: "Robo" },
    { ciudad: "Pitalito", tasa: 43, lat: 1.8539, lng: -76.0517, tipo_delito: "Hurto" },
    { ciudad: "Garzón", tasa: 44, lat: 2.1961, lng: -75.6278, tipo_delito: "Violencia" },
    { ciudad: "La Plata", tasa: 42, lat: 2.3867, lng: -75.8922, tipo_delito: "Tráfico" },
    { ciudad: "Campoalegre", tasa: 41, lat: 2.6853, lng: -75.3267, tipo_delito: "Hurto" }
  ]},
  { departamento: "La Guajira", tasa: 55, lat: 11.3548, lng: -72.5205, ciudades: [
    { ciudad: "Riohacha", tasa: 57, lat: 11.5444, lng: -72.9072, tipo_delito: "Tráfico" },
    { ciudad: "Maicao", tasa: 53, lat: 11.3789, lng: -72.2417, tipo_delito: "Hurto" },
    { ciudad: "Uribia", tasa: 54, lat: 11.7139, lng: -72.2667, tipo_delito: "Robo" },
    { ciudad: "Fonseca", tasa: 52, lat: 10.8853, lng: -72.8458, tipo_delito: "Violencia" },
    { ciudad: "San Juan del Cesar", tasa: 51, lat: 10.7717, lng: -73.0042, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Magdalena", tasa: 58, lat: 10.4113, lng: -74.4057, ciudades: [
    { ciudad: "Santa Marta", tasa: 60, lat: 11.2408, lng: -74.2110, tipo_delito: "Robo" },
    { ciudad: "Ciénaga", tasa: 56, lat: 11.0072, lng: -74.2472, tipo_delito: "Hurto" },
    { ciudad: "Fundación", tasa: 57, lat: 10.5203, lng: -74.1853, tipo_delito: "Violencia" },
    { ciudad: "Aracataca", tasa: 55, lat: 10.5917, lng: -74.1908, tipo_delito: "Tráfico" },
    { ciudad: "El Banco", tasa: 54, lat: 9.0011, lng: -73.9758, tipo_delito: "Hurto" }
  ]},
  { departamento: "Meta", tasa: 35, lat: 3.4000, lng: -73.0833, ciudades: [
    { ciudad: "Villavicencio", tasa: 37, lat: 4.1420, lng: -73.6266, tipo_delito: "Tráfico" },
    { ciudad: "Acacías", tasa: 33, lat: 3.9864, lng: -73.7572, tipo_delito: "Robo" },
    { ciudad: "Granada", tasa: 34, lat: 3.5463, lng: -73.7071, tipo_delito: "Hurto" },
    { ciudad: "Puerto López", tasa: 32, lat: 4.0847, lng: -72.9562, tipo_delito: "Violencia" },
    { ciudad: "Puerto Gaitán", tasa: 31, lat: 4.3133, lng: -72.0819, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Nariño", tasa: 48, lat: 1.2136, lng: -77.2811, ciudades: [
    { ciudad: "Pasto", tasa: 50, lat: 1.2136, lng: -77.2811, tipo_delito: "Homicidio" },
    { ciudad: "Tumaco", tasa: 46, lat: 1.8089, lng: -78.7647, tipo_delito: "Tráfico" },
    { ciudad: "Ipiales", tasa: 47, lat: 0.8278, lng: -77.6408, tipo_delito: "Robo" },
    { ciudad: "Tuquerres", tasa: 45, lat: 1.0889, lng: -77.6189, tipo_delito: "Hurto" },
    { ciudad: "La Unión", tasa: 44, lat: 1.6039, lng: -77.1317, tipo_delito: "Violencia" }
  ]},
  { departamento: "Norte de Santander", tasa: 45, lat: 7.8939, lng: -72.5078, ciudades: [
    { ciudad: "Cúcuta", tasa: 47, lat: 7.8939, lng: -72.5078, tipo_delito: "Tráfico" },
    { ciudad: "Villa del Rosario", tasa: 43, lat: 7.8339, lng: -72.4742, tipo_delito: "Robo" },
    { ciudad: "Ocaña", tasa: 44, lat: 8.2378, lng: -73.3558, tipo_delito: "Hurto" },
    { ciudad: "Pamplona", tasa: 42, lat: 7.3757, lng: -72.6479, tipo_delito: "Violencia" },
    { ciudad: "Tibú", tasa: 41, lat: 8.6394, lng: -72.7358, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Putumayo", tasa: 32, lat: 0.4350, lng: -75.5277, ciudades: [
    { ciudad: "Mocoa", tasa: 34, lat: 1.1494, lng: -76.6467, tipo_delito: "Tráfico" },
    { ciudad: "Puerto Asís", tasa: 30, lat: 0.5053, lng: -76.5008, tipo_delito: "Hurto" },
    { ciudad: "Orito", tasa: 31, lat: 0.6653, lng: -76.8742, tipo_delito: "Robo" },
    { ciudad: "Sibundoy", tasa: 29, lat: 1.2039, lng: -76.9189, tipo_delito: "Violencia" },
    { ciudad: "Valle del Guamuez", tasa: 28, lat: 0.4522, lng: -76.9192, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Quindío", tasa: 52, lat: 4.4610, lng: -75.6674, ciudades: [
    { ciudad: "Armenia", tasa: 54, lat: 4.5339, lng: -75.6811, tipo_delito: "Robo" },
    { ciudad: "Calarcá", tasa: 50, lat: 4.5294, lng: -75.6408, tipo_delito: "Hurto" },
    { ciudad: "Quimbaya", tasa: 51, lat: 4.6239, lng: -75.7639, tipo_delito: "Violencia" },
    { ciudad: "Montenegro", tasa: 49, lat: 4.5667, lng: -75.7833, tipo_delito: "Tráfico" },
    { ciudad: "Pijao", tasa: 48, lat: 4.3347, lng: -75.7039, tipo_delito: "Hurto" }
  ]},
  { departamento: "Risaralda", tasa: 58, lat: 5.3158, lng: -75.9928, ciudades: [
    { ciudad: "Pereira", tasa: 60, lat: 4.8133, lng: -75.6961, tipo_delito: "Homicidio" },
    { ciudad: "Dosquebradas", tasa: 56, lat: 4.8347, lng: -75.6767, tipo_delito: "Robo" },
    { ciudad: "Santa Rosa de Cabal", tasa: 57, lat: 4.8689, lng: -75.6217, tipo_delito: "Hurto" },
    { ciudad: "La Virginia", tasa: 55, lat: 4.8994, lng: -75.8822, tipo_delito: "Violencia" },
    { ciudad: "Belén de Umbría", tasa: 54, lat: 5.2011, lng: -75.8689, tipo_delito: "Tráfico" }
  ]},
  { departamento: "San Andrés y Providencia", tasa: 30, lat: 12.5847, lng: -81.7006, ciudades: [
    { ciudad: "San Andrés", tasa: 32, lat: 12.5847, lng: -81.7006, tipo_delito: "Tráfico" },
    { ciudad: "Providencia", tasa: 28, lat: 13.3567, lng: -81.3739, tipo_delito: "Hurto" },
    { ciudad: "Santa Catalina", tasa: 29, lat: 12.4833, lng: -81.3833, tipo_delito: "Robo" },
    { ciudad: "San Luis", tasa: 27, lat: 12.4833, lng: -81.3833, tipo_delito: "Violencia" },
    { ciudad: "Old Providence", tasa: 26, lat: 13.3567, lng: -81.3739, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Santander", tasa: 62, lat: 7.1254, lng: -73.1198, ciudades: [
    { ciudad: "Bucaramanga", tasa: 64, lat: 7.1254, lng: -73.1198, tipo_delito: "Robo" },
    { ciudad: "Floridablanca", tasa: 61, lat: 7.0643, lng: -73.0897, tipo_delito: "Hurto" },
    { ciudad: "Girón", tasa: 60, lat: 7.0730, lng: -73.1699, tipo_delito: "Violencia" },
    { ciudad: "Piedecuesta", tasa: 59, lat: 6.9870, lng: -73.0500, tipo_delito: "Tráfico" },
    { ciudad: "Barrancabermeja", tasa: 58, lat: 7.0653, lng: -73.8544, tipo_delito: "Hurto" }
  ]},
  { departamento: "Sucre", tasa: 42, lat: 9.3047, lng: -75.3978, ciudades: [
    { ciudad: "Sincelejo", tasa: 44, lat: 9.3047, lng: -75.3978, tipo_delito: "Robo" },
    { ciudad: "Corozal", tasa: 40, lat: 9.3147, lng: -75.2939, tipo_delito: "Hurto" },
    { ciudad: "Sampués", tasa: 41, lat: 9.1817, lng: -75.3817, tipo_delito: "Violencia" },
    { ciudad: "Morroa", tasa: 39, lat: 9.3347, lng: -75.3067, tipo_delito: "Tráfico" },
    { ciudad: "San Marcos", tasa: 38, lat: 8.6597, lng: -75.1289, tipo_delito: "Hurto" }
  ]},
  { departamento: "Tolima", tasa: 55, lat: 4.4389, lng: -75.2322, ciudades: [
    { ciudad: "Ibagué", tasa: 57, lat: 4.4389, lng: -75.2322, tipo_delito: "Robo" },
    { ciudad: "Espinal", tasa: 53, lat: 4.1494, lng: -74.8842, tipo_delito: "Hurto" },
    { ciudad: "Honda", tasa: 54, lat: 5.2089, lng: -74.7367, tipo_delito: "Violencia" },
    { ciudad: "Mariquita", tasa: 52, lat: 5.1994, lng: -74.8892, tipo_delito: "Tráfico" },
    { ciudad: "Flandes", tasa: 51, lat: 4.2897, lng: -74.8167, tipo_delito: "Hurto" }
  ]},
  { departamento: "Valle del Cauca", tasa: 68, lat: 3.4372, lng: -76.5225, ciudades: [
    { ciudad: "Cali", tasa: 70, lat: 3.4372, lng: -76.5225, tipo_delito: "Homicidio" },
    { ciudad: "Buenaventura", tasa: 66, lat: 3.8801, lng: -77.0312, tipo_delito: "Tráfico" },
    { ciudad: "Palmira", tasa: 67, lat: 3.5394, lng: -76.3036, tipo_delito: "Robo" },
    { ciudad: "Tuluá", tasa: 65, lat: 4.0847, lng: -76.1954, tipo_delito: "Hurto" },
    { ciudad: "Buga", tasa: 64, lat: 3.9009, lng: -76.3028, tipo_delito: "Violencia" }
  ]},
  { departamento: "Vaupés", tasa: 22, lat: 0.8554, lng: -70.8110, ciudades: [
    { ciudad: "Mitú", tasa: 24, lat: 1.1989, lng: -70.1739, tipo_delito: "Tráfico" },
    { ciudad: "Caruru", tasa: 20, lat: 1.0167, lng: -71.2833, tipo_delito: "Hurto" },
    { ciudad: "Pacoa", tasa: 21, lat: 0.2833, lng: -71.2833, tipo_delito: "Robo" },
    { ciudad: "Yavaraté", tasa: 19, lat: 0.2833, lng: -69.2833, tipo_delito: "Violencia" },
    { ciudad: "Taraira", tasa: 18, lat: -0.5667, lng: -69.6333, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Vichada", tasa: 24, lat: 4.4234, lng: -69.2878, ciudades: [
    { ciudad: "Puerto Carreño", tasa: 26, lat: 6.1890, lng: -67.4859, tipo_delito: "Tráfico" },
    { ciudad: "La Primavera", tasa: 22, lat: 5.4833, lng: -70.4167, tipo_delito: "Hurto" },
    { ciudad: "Santa Rosalía", tasa: 23, lat: 4.8833, lng: -70.7167, tipo_delito: "Robo" },
    { ciudad: "Cumaribo", tasa: 21, lat: 4.4333, lng: -69.7833, tipo_delito: "Violencia" },
    { ciudad: "Puerto Gaitán", tasa: 20, lat: 4.3133, lng: -72.0819, tipo_delito: "Tráfico" }
  ]},
  { departamento: "Bogotá, D.C.", tasa: 75, lat: 4.7110, lng: -74.0721, ciudades: [
    { ciudad: "Bogotá", tasa: 77, lat: 4.7110, lng: -74.0721, tipo_delito: "Homicidio" },
    { ciudad: "Soacha", tasa: 73, lat: 4.5795, lng: -74.2168, tipo_delito: "Robo" },
    { ciudad: "Chía", tasa: 70, lat: 4.8574, lng: -74.0589, tipo_delito: "Hurto" },
    { ciudad: "Funza", tasa: 72, lat: 4.7164, lng: -74.2119, tipo_delito: "Violencia" },
    { ciudad: "Madrid", tasa: 68, lat: 4.7324, lng: -74.2642, tipo_delito: "Tráfico" }
  ]}
];

const departmentMap = new Map(dataset.map(d => [normalizeText(d.departamento), d]));
const tooltip = d3.select('#tooltip');
const countryInfo = d3.select('#country-info');
const maxCrime = d3.select('#max-crime');
const minCrime = d3.select('#min-crime');
const medianCrime = d3.select('#median-crime');
const resetBtn = d3.select('#reset-zoom');

let width = Math.max(document.getElementById('map-chart').clientWidth, 900);
let height = width * 0.65;

const projection = d3.geoMercator()
  .center([-74, 4])
  .scale(950)
  .translate([width / 2, height / 2]);

const path = d3.geoPath().projection(projection);

const svg = d3.select('#map-chart')
  .append('svg')
  .attr('width', '100%')
  .attr('viewBox', `0 0 ${width} ${height}`)
  .style('overflow', 'visible');

const mapGroup = svg.append('g');
const citiesGroup = svg.append('g');

const zoom = d3.zoom()
  .scaleExtent([1, 8])
  .translateExtent([[-width, -height], [width * 2, height * 2]])
  .on('zoom', event => {
    mapGroup.attr('transform', event.transform);
    citiesGroup.attr('transform', event.transform);
  });

svg.call(zoom);

const colorScale = d3.scaleThreshold()
  .domain([19, 39, 59, 79])
  .range(['#91cf60', '#fee08b', '#fc8d59', '#d73027', '#7f0000']);

const geoUrl = 'https://raw.githubusercontent.com/caticoa3/colombia_mapa/master/co_2018_MGN_DPTO_POLITICO.geojson';

fetch(geoUrl)
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => {
    const departments = data.features.filter(f => f.type === 'Feature');
    drawDepartments(departments);
    showGlobalStats();
  })
  .catch(error => {
    console.error('Error cargando el GeoJSON de departamentos:', error);
    countryInfo.html(`<h3>Error de mapa</h3><p>No se pudo cargar la geometría de departamentos. Revisa la consola para más detalles.</p>`);
  });

function normalizeText(value) {
  return value
    .toString()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[,]/g, '')  // Remove commas
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

function getDepartmentData(feature) {
  const name = feature.properties.DPTO_CNMBR || feature.properties.DeNombre || feature.properties.name || '';
  return departmentMap.get(normalizeText(name));
}

function getDepartmentColor(feature) {
  const data = getDepartmentData(feature);
  return data ? colorScale(data.tasa) : '#e6e6e6';
}

function drawDepartments(departments) {
  mapGroup.selectAll('path')
    .data(departments)
    .join('path')
    .attr('d', path)
    .attr('fill', d => getDepartmentColor(d))
    .attr('stroke', '#2a3a4b')
    .attr('stroke-width', 0.9)
    .attr('opacity', 0.95)
    .style('cursor', 'pointer')
    .on('mouseenter', function (event, d) {
      d3.select(this).attr('stroke-width', 2);
      showTooltip(event, d);
    })
    .on('mousemove', function (event, d) {
      showTooltip(event, d);
    })
    .on('mouseleave', function () {
      d3.select(this).attr('stroke-width', 0.9);
      hideTooltip();
    })
    .on('click', function (event, d) {
      selectDepartment(d);
    });
}

function selectDepartment(feature) {
  const bounds = path.bounds(feature);
  const dx = bounds[1][0] - bounds[0][0];
  const dy = bounds[1][1] - bounds[0][1];
  const x = (bounds[0][0] + bounds[1][0]) / 2;
  const y = (bounds[0][1] + bounds[1][1]) / 2;
  const scale = Math.max(1, Math.min(8, 0.75 / Math.max(dx / width, dy / height)));
  const translate = [width / 2 - scale * x, height / 2 - scale * y];

  svg.transition().duration(750).call(
    zoom.transform,
    d3.zoomIdentity.translate(translate[0], translate[1]).scale(scale)
  );

  const data = getDepartmentData(feature);
  const name = feature.properties.DPTO_CNMBR || feature.properties.DeNombre || feature.properties.name || 'Departamento';

  countryInfo.html(`
    <h3>${name}</h3>
    <p><strong>${data ? data.tasa + '%' : 'Sin datos'}</strong></p>
    ${data ? `<ul>${data.ciudades.map(c => `<li>${c.ciudad}: ${c.tasa}%</li>`).join('')}</ul>` : '<p>No hay datos de criminalidad para este departamento.</p>'}
  `);
}

function showCities(department) {
  citiesGroup.selectAll('.city-marker').remove();

  citiesGroup.selectAll('.city-marker')
    .data(department.ciudades)
    .join('circle')
    .attr('class', 'city-marker')
    .attr('cx', d => projection([d.lng, d.lat])[0])
    .attr('cy', d => projection([d.lng, d.lat])[1])
    .attr('r', 0)
    .attr('fill', '#ff6b6b')
    .attr('stroke', '#ffffff')
    .attr('stroke-width', 1)
    .transition()
    .duration(600)
    .attr('r', 6);
}

function showTooltip(event, feature) {
  const data = getDepartmentData(feature);
  const name = feature.properties.DPTO_CNMBR || feature.properties.DeNombre || feature.properties.name || 'Departamento';
  const value = data ? `${data.tasa}%` : 'sin datos';
  const label = data ? `Tasa: ${data.tasa}%` : 'Sin datos de criminalidad';

  tooltip
    .style('left', `${event.pageX + 12}px`)
    .style('top', `${event.pageY - 22}px`)
    .html(`<strong>${name}</strong><br>${label}`)
    .classed('visible', true);
}

function hideTooltip() {
  tooltip.classed('visible', false);
}

resetBtn.on('click', () => {
  svg.transition().duration(750).call(zoom.transform, d3.zoomIdentity);
  citiesGroup.selectAll('.city-marker').remove();
  countryInfo.html(`
    <h3>Selección de departamento</h3>
    <strong>Haz clic en un departamento para ver detalles</strong>
    <p>La información de criminalidad por ciudad aparecerá aquí con análisis resumidos.</p>
  `);
});

function showGlobalStats() {
  const tasas = dataset.map(d => d.tasa);
  maxCrime.text(`${Math.max(...tasas)}%`);
  minCrime.text(`${Math.min(...tasas)}%`);
  medianCrime.text(`${d3.median(tasas).toFixed(0)}%`);

  const top5Ciudades = dataset.flatMap(d => d.ciudades)
    .sort((a, b) => b.tasa - a.tasa)
    .slice(0, 5);

  const ctx = document.getElementById('crimeChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: top5Ciudades.map(c => c.ciudad),
      datasets: [{
        label: 'Tasa de criminalidad',
        data: top5Ciudades.map(c => c.tasa),
        backgroundColor: 'rgba(255, 99, 132, 0.55)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: { display: true, text: 'Top 5 ciudades con mayor criminalidad' }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

window.addEventListener('resize', () => {
  width = Math.max(document.getElementById('map-chart').clientWidth, 900);
  height = width * 0.65;
  projection
    .translate([width / 2, height / 2])
    .scale(950 * (width / 900));
  svg.attr('viewBox', `0 0 ${width} ${height}`);
  svg.selectAll('path').attr('d', path);
  citiesGroup.selectAll('circle')
    .attr('cx', d => projection([d.lng, d.lat])[0])
    .attr('cy', d => projection([d.lng, d.lat])[1]);
});
