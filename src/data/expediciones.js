// =====================================================================
//  EXPEDICIONES Y SALIDAS DE CAMPO (datos del geovisor)
//  Edita este archivo para agregar, quitar o corregir lugares del mapa.
//
//  Cada lugar tiene:
//   - id:          nombre corto sin espacios ni tildes (debe ser único).
//   - nombre:      nombre del lugar que se ve en el mapa.
//   - tipo:        uno de los ids de "tipos" (define el color del punto).
//   - pais:        país o región.
//   - coords:      [latitud, longitud] en grados decimales.
//                  Sur y oeste van con signo negativo.
//   - aproximado:  true si la ubicación es solo una referencia general.
//   - area:        (opcional) rectángulo [[latSur, lonOeste], [latNorte, lonEste]]
//                  para dibujar la zona de trabajo.
//   - mostrar:     false para ocultar el lugar sin borrarlo.
//   - campanas:    lista de salidas en ese lugar (año, institución, descripción).
// =====================================================================

export const tipos = [
  { id: 'antartida', label: 'Expedición antártica', color: '#22d3ee' },
  { id: 'crucero', label: 'Crucero oceanográfico', color: '#1d5fd1' },
  { id: 'costa', label: 'Trabajo de campo costero', color: '#0ea5a4' },
  { id: 'terrestre', label: 'Trabajo de campo terrestre', color: '#16a34a' },
  { id: 'curso', label: 'Curso de campo', color: '#f59e0b' },
  { id: 'docencia', label: 'Docencia y divulgación', color: '#8b5cf6' },
]

export const lugares = [
  {
    id: 'gerlache',
    nombre: 'Estrecho de Gerlache, Península Antártica',
    tipo: 'antartida',
    pais: 'Antártida',
    coords: [-64.55, -62.35],
    campanas: [
      {
        fecha: 'dic 2018 – feb 2019',
        anio: 2018,
        titulo: 'V Expedición Antártica "Almirante Campos" – Proyecto ICEMAN',
        institucion: 'Programa Antártico Colombiano · DIMAR · ARC 20 de Julio',
        descripcion:
          'Investigación Científica Marina para la Seguridad Marítima en la Antártica. 9700 millas náuticas navegadas hasta la Península Antártica.',
      },
    ],
  },
  {
    id: 'erfen',
    nombre: 'Cuenca Pacífica Colombiana (cruceros ERFEN)',
    tipo: 'crucero',
    pais: 'Colombia',
    coords: [4.2, -79.6],
    aproximado: true,
    area: [
      [1.5, -82.0],
      [7.2, -77.6],
    ],
    campanas: [
      { fecha: 'sep 2022', anio: 2022, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Providencia', descripcion: '2700 mn. Colecta de plancton y datos oceanográficos para el monitoreo de El Niño.' },
      { fecha: 'sep 2021', anio: 2021, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Malpelo', descripcion: '700 mn.' },
      { fecha: 'oct 2020', anio: 2020, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Malpelo', descripcion: '2700 mn.' },
      { fecha: 'mar 2019', anio: 2019, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Roncador', descripcion: '1800 mn.' },
      { fecha: 'sep 2017', anio: 2017, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Gorgona', descripcion: '3000 mn.' },
      { fecha: 'dic 2016', anio: 2016, titulo: 'Crucero ERFEN', institucion: 'DIMAR · ARC Gorgona', descripcion: '2862 mn.' },
    ],
  },
  {
    id: 'sanquianga',
    nombre: 'PNN Sanquianga, Nariño',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [2.6, -78.3],
    campanas: [
      {
        fecha: 'oct 2021',
        anio: 2021,
        titulo: 'Expedición Pacífico Sanquianga',
        institucion: 'Comisión Colombiana del Océano · DIMAR · ARC Malpelo',
        descripcion:
          'Muestreo de plancton y variables biogeoquímicas costeras según la marea en la subregión Sanquianga-Gorgona (100 mn).',
      },
    ],
  },
  {
    id: 'punta-ardita',
    nombre: 'Punta Ardita, Juradó (Chocó)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [7.13, -77.8],
    aproximado: true,
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'bahia-solano',
    nombre: 'Bahía Solano (Chocó)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [6.22, -77.4],
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'utria',
    nombre: 'PNN Ensenada de Utría (Chocó)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [6.02, -77.34],
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'nuqui',
    nombre: 'Nuquí (Chocó)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [5.71, -77.27],
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'uramba',
    nombre: 'PNN Uramba Bahía Málaga (Valle del Cauca)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [4.05, -77.3],
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'isla-aji',
    nombre: 'Isla Ají, río Naya (Valle del Cauca)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [3.2, -77.5],
    aproximado: true,
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'gorgona',
    nombre: 'PNN Gorgona (Cauca)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [2.97, -78.18],
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'candelillas',
    nombre: 'Candelillas de la Mar, Tumaco (Nariño)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [1.73, -78.72],
    aproximado: true,
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'pasacaballos',
    nombre: 'Pasacaballos (ubicación por confirmar)',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [1.8, -78.8],
    aproximado: true,
    mostrar: false,
    campanas: [
      {
        fecha: '2013 – 2014',
        anio: 2014,
        titulo: 'Validación en campo de coberturas vegetales',
        institucion: 'CCCP – DIMAR',
        descripcion: 'Zonificación Fisiográfica del Litoral Pacífico Colombiano: verificación en campo de coberturas vegetales costeras.',
      },
    ],
  },
  {
    id: 'mitu',
    nombre: 'Mitú (Vaupés)',
    tipo: 'docencia',
    pais: 'Colombia',
    coords: [1.2537, -70.2346],
    campanas: [
      {
        fecha: '2008',
        anio: 2008,
        titulo: 'Curso de taxonomía de libélulas (Odonata)',
        institucion: 'Programa Ondas – Colciencias',
        descripcion: 'Curso dictado a niños y niñas indígenas de la comunidad Tucano.',
      },
    ],
  },
  {
    id: 'yasuni',
    nombre: 'Parque Nacional Yasuní',
    tipo: 'terrestre',
    pais: 'Ecuador',
    coords: [-0.674, -76.397],
    campanas: [
      {
        fecha: 'oct 2012 – mar 2013',
        anio: 2012,
        titulo: 'Muestreo de artrópodos de dosel',
        institucion: 'Ecuambiente Consulting Group',
        descripcion:
          'Muestreo de artrópodos de dosel con la técnica de fogging en el transecto permanente del parque y análisis de las muestras.',
      },
    ],
  },
  {
    id: 'azul-y-verde',
    nombre: 'Cali, Valle del Cauca',
    tipo: 'curso',
    pais: 'Colombia',
    coords: [3.45, -76.53],
    aproximado: true,
    campanas: [
      {
        fecha: 'feb – abr 2003',
        anio: 2003,
        titulo: 'Curso teórico-práctico de ecología, diseño experimental y conservación',
        institucion: 'Fundación Azul y Verde – Grupo de Investigación Azul y Verde (GIAV)',
        descripcion: 'Curso teórico-práctico de 91 horas en ecología, diseño experimental y conservación.',
      },
    ],
  },
  {
    id: 'henri-pittier',
    nombre: 'Parque Nacional Henri Pittier',
    tipo: 'curso',
    pais: 'Venezuela',
    coords: [10.35, -67.68],
    campanas: [
      {
        fecha: '2008',
        anio: 2008,
        titulo: 'Ant Course 2008',
        institucion: 'Dr. Brian Fisher (California Academy of Sciences)',
        descripcion: 'Curso internacional de campo sobre taxonomía, colecta y ecología de hormigas.',
      },
    ],
  },
  {
    id: 'rio-blanco',
    nombre: 'Reserva Nacional Río Blanco, Los Andes',
    tipo: 'curso',
    pais: 'Chile',
    coords: [-32.92, -70.28],
    aproximado: true,
    campanas: [
      {
        fecha: '2009',
        anio: 2009,
        titulo: 'III Curso Regional de Actualización en Biología de la Conservación',
        institucion: 'Universidad de Chile',
        descripcion: 'Curso de campo en biología de la conservación en la cordillera de los Andes.',
      },
    ],
  },
  {
    id: 'rio-nima',
    nombre: 'Cuenca del río Nima, Valle del Cauca',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.55, -76.15],
    aproximado: true,
    campanas: [
      {
        fecha: '2006 – 2007',
        anio: 2007,
        titulo: 'Paisajes Rurales de los Andes',
        institucion: 'Instituto Alexander von Humboldt · Universidad del Valle',
        descripcion:
          'Muestreo de biodiversidad terrestre para analizar la conectividad ecológica y la relación entre el paisaje y la biodiversidad.',
      },
    ],
  },

  {
    id: 'rio-chamberi',
    nombre: 'Cuenca del río Chamberí, Caldas',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [5.45, -75.65],
    aproximado: true,
    campanas: [
      {
        fecha: '2006 – 2007',
        anio: 2007,
        titulo: 'Paisajes Rurales de los Andes',
        institucion: 'Instituto Alexander von Humboldt · Universidad del Valle',
        descripcion:
          'Muestreo de biodiversidad terrestre para analizar la conectividad ecológica y los patrones de distribución de especies clave.',
      },
    ],
  },
  {
    id: 'malpelo',
    nombre: 'Santuario de Fauna y Flora Malpelo',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [4.0, -81.6],
    campanas: [
      {
        fecha: '2009',
        anio: 2009,
        titulo: 'Primeros registros de libélulas en la isla Malpelo',
        institucion: 'Universidad del Valle',
        descripcion: 'Registro de libélulas (Odonata: Anisoptera) publicado en la Revista Colombiana de Entomología.',
      },
    ],
  },
  {
    id: 'cabo-manglares',
    nombre: 'DNMI Cabo Manglares, Nariño',
    tipo: 'costa',
    pais: 'Colombia',
    coords: [1.6, -78.95],
    campanas: [
      {
        fecha: '2018',
        anio: 2018,
        titulo: 'Expedición Pacífico 2018',
        institucion: 'Comisión Colombiana del Océano · DIMAR',
        descripcion: 'Registros de fitoplancton en pleamar y bajamar.',
      },
    ],
  },
  {
    id: 'bs-aguas-claras',
    nombre: 'Aguas Claras (Risaralda)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [4.93, -75.89],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-miralindo',
    nombre: 'Miralindo (Risaralda)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [4.9, -75.83],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-alejandria',
    nombre: 'Alejandría (Risaralda)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [4.86, -75.87],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-el-medio',
    nombre: 'Finca El Medio, Zarzal (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [4.38, -76.07],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-las-pilas',
    nombre: 'Finca Las Pilas (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [4.42, -75.98],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-las-chatas',
    nombre: 'Finca Las Chatas, Buga (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.98, -76.31],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-el-vinculo',
    nombre: 'El Vínculo, Buga (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.84, -76.29],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-el-hatico',
    nombre: 'Finca El Hatico, El Cerrito (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.69, -76.31],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-colindres',
    nombre: 'Finca Colindres, Jamundí (Valle del Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.24, -76.55],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
  {
    id: 'bs-san-julian',
    nombre: 'San Julián (Cauca)',
    tipo: 'terrestre',
    pais: 'Colombia',
    coords: [3.14, -76.45],
    aproximado: true,
    campanas: [
      {
        fecha: '2005',
        anio: 2005,
        titulo: 'Hormigas y estafilínidos en remanentes de bosque seco tropical',
        institucion: 'Universidad del Valle · Instituto Alexander von Humboldt',
        descripcion: 'Colecta de artrópodos de hojarasca en fragmentos de bosque seco y trabajo de campo sobre Wasmannia auropunctata.',
      },
    ],
  },
]
