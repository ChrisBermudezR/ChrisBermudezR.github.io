// =====================================================================
//  CONTENIDO DEL SITIO
//  Este es el ÚNICO archivo que necesitas editar para actualizar tu CV.
//  Reglas simples:
//   - El texto va entre comillas '...'. Si el texto tiene una comilla
//     simple (') usa comillas dobles "..." para ese texto.
//   - Cada elemento de una lista termina en coma.
//   - Guarda el archivo y el navegador se actualiza solo (con npm run dev).
// =====================================================================

export const perfil = {
  nombre: 'Christian Bermúdez-Rivas',
  titulo: 'Biólogo · Científico de datos · Especialista en SIG',
  ubicacion: 'Cali, Colombia',
  foto: 'images/Perfil_Github.jpg',
  resumen:
    'Transformo e interpreto datos biológicos, ambientales y geoespaciales en información para la conservación de la biodiversidad. 21 años de experiencia en planificación espacial marina, monitoreo de la variabilidad climática y datos abiertos de biodiversidad en el Pacífico colombiano.',
  // Texto largo de la sección "Sobre mí". Cada elemento es un párrafo.
  sobreMi: [
    'Soy biólogo con Maestría en Ciencias – Biología (Universidad del Valle), Maestría en Ingeniería – Ciencia de Datos (Pontificia Universidad Javeriana) y especialización en Sistemas de Información Geográfica (SENA).',
    'Desde la carrera me interesé por la biología de los invertebrados, la ecología y la biología de la conservación con un enfoque en el análisis espacial. Mi trabajo de pregrado trató sobre la distribución de las libélulas del Valle del Cauca, y mi tesis de maestría sobre los patrones de distribución de la biodiversidad de artrópodos de suelo.',
    'Desde 2013 trabajo en el Centro de Investigaciones Oceanográficas e Hidrográficas del Pacífico (CCCP) de la Dirección General Marítima (DIMAR), donde aplico R, Python y SIG a problemas como el riesgo de colisión entre cetáceos y buques, la pesca ilegal y el monitoreo de El Niño. Mi meta es aplicar la ciencia de datos a la conservación de la biodiversidad.',
  ],
  // Cifras destacadas que aparecen debajo de la presentación.
  cifras: [
    { valor: '21', etiqueta: 'años de experiencia' },
    { valor: '16', etiqueta: 'artículos científicos' },
    { valor: '6', etiqueta: 'conjuntos de datos en GBIF' },
    { valor: '9', etiqueta: 'expediciones oceanográficas' },
  ],
  cv: 'files/CV_Bermudez.pdf',
  resume: 'files/Resume_Bermudez.pdf',
}

// Enlaces de contacto y redes. "icono" debe ser uno de los nombres
// definidos en src/components/Icon.jsx.
export const enlaces = [
  { nombre: 'Correo', url: 'mailto:chrisbermudezr@gmail.com', icono: 'mail' },
  { nombre: 'GitHub', url: 'https://github.com/ChrisBermudezR', icono: 'github' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/chrisbermudezr', icono: 'linkedin' },
  { nombre: 'Google Scholar', url: 'https://scholar.google.com/citations?user=TKLKBXUAAAAJ', icono: 'scholar' },
  { nombre: 'ORCID', url: 'https://orcid.org/0000-0002-7363-7251', icono: 'orcid' },
  { nombre: 'ResearchGate', url: 'https://www.researchgate.net/profile/Christian-Bermudez-Rivas', icono: 'researchgate' },
  { nombre: 'GitLab', url: 'https://gitlab.com/ChrisBermudezR', icono: 'gitlab' },
]

export const competencias = [
  {
    area: 'Ciencia de datos',
    icono: 'code',
    items: ['R', 'Python', 'SQL', 'Bash', 'Estadística uni y multivariada', 'Series de tiempo', 'Automatización de datos', 'Git / GitHub'],
  },
  {
    area: 'Análisis espacial y sensores remotos',
    icono: 'map',
    items: ['ArcGIS Pro', 'QGIS', 'PostGIS', 'GDAL', 'Google Earth Engine', 'Landsat / Sentinel / MODIS', 'LiDAR', 'Drones y fotogrametría'],
  },
  {
    area: 'Ecología y conservación',
    icono: 'leaf',
    items: ['Modelos de distribución (MaxEnt)', 'Conectividad ecológica', 'Cambio de coberturas', 'InVEST', 'Riesgo para fauna marina'],
  },
  {
    area: 'Datos de biodiversidad y océano',
    icono: 'wave',
    items: ['Darwin Core', 'SiB Colombia / GBIF / OBIS', 'NetCDF y CDO', 'VMS / AIS (Global Fishing Watch, Skylight)'],
  },
  {
    area: 'Comunicación',
    icono: 'chat',
    items: ['Informes técnicos', 'R Markdown', 'LaTeX', 'Power BI', 'Docencia universitaria'],
  },
]

export const experiencia = [
  {
    cargo: 'Biólogo – Investigador Científico',
    entidad: 'Centro de Investigaciones Oceanográficas e Hidrográficas del Pacífico (CCCP) – DIMAR',
    lugar: 'Tumaco, Colombia',
    periodo: 'oct 2014 – actualidad',
    logros: [
      'Desarrollé la aplicación web VIOC (Vigilancia Integrada de Oscilaciones Climáticas) para gestionar, visualizar y analizar el fenómeno de El Niño y sus impactos ambientales en Colombia.',
      'Programa ERFEN (2014–2025): diseñé flujos de análisis en R y Python, organicé cruceros oceanográficos y elaboré informes técnicos.',
      'Lideré la evaluación del riesgo de colisión entre grandes cetáceos y buques en la ZEE de Colombia con MaxEnt y SIG, como apoyo a la planificación espacial marina.',
      'Procesé datos VMS/AIS (Global Fishing Watch, Skylight, MarineTraffic) para detectar patrones de pesca ilegal (INDNR).',
      'Contacto técnico de DIMAR ante el SiB Colombia y administrador de la Colección Biológica CB-CCCP; publiqué 6 conjuntos de datos en GBIF.',
      'Expedición Antártica ICEMAN (2018–2019) y 8 expediciones oceanográficas en el Pacífico colombiano.',
    ],
  },
  
  {
    cargo: 'Biólogo – Consultor SIG',
    entidad: 'CCCP – DIMAR',
    lugar: 'Tumaco, Colombia',
    periodo: 'mar 2013 – oct 2014',
    logros: [
      'Análisis de cambio de coberturas y conectividad ecológica con imágenes satelitales, LiDAR y fotografías aéreas para la Zonificación Fisiográfica del Litoral Pacífico.',
      'Construí las bases de datos espaciales del proyecto.',
    ],
  },
  {
    cargo: 'Biólogo de campo',
    entidad: 'Ecuambiente Consulting Group',
    lugar: 'Parque Nacional Yasuní, Ecuador',
    periodo: 'oct 2012 – mar 2013',
    logros: ['Muestreo de artrópodos de dosel (técnica de fogging) y análisis de biodiversidad en el transecto permanente.'],
  },
  {
    cargo: 'Biólogo coordinador y asistente de investigación',
    entidad: 'Universidad del Valle – Programa Paisajes Rurales, Instituto Alexander von Humboldt',
    lugar: 'Cali, Colombia',
    periodo: '2005 – 2007',
    logros: ['Lideré análisis espaciales de biodiversidad en las cuencas de los ríos Nima y Chamberí para identificar áreas prioritarias de conservación.'],
  },
]

export const formacion = [
  { titulo: 'Maestría en Ingeniería – Ciencia de Datos', entidad: 'Pontificia Universidad Javeriana, Cali', anio: '2025' },
  { titulo: 'Especialización técnica en desarrollo de SIG', entidad: 'SENA, Cali', anio: '2012' },
  { titulo: 'Maestría en Ciencias – Biología', entidad: 'Universidad del Valle, Cali', anio: '2011' },
  { titulo: 'Biólogo', entidad: 'Universidad del Valle, Cali', anio: '2005' },
]

// tipo: 'articulo' | 'libro' | 'datos'
// Escribe *texto* para cursiva y **texto** para negrita.
export const publicaciones = [
  { tipo: 'articulo', anio: 2024, cita: 'Herrera, M. A., Cardeñosa, D., Papastamatiou, Y. P., Vaudo, J., **Bermúdez-Rivas, C.** & Shivji, M. (2024). High residency of a Critically Endangered hammerhead shark to a small area: implications for marine protected area management and design. *Marine Ecology Progress Series*, 743, 47–63.', url: 'https://doi.org/10.3354/meps14658' },
  { tipo: 'articulo', anio: 2024, cita: 'Barragán-Barrera, D. C., Galvez, C., **Bermúdez-Rivas, C.**, Aguirre-Tapiero, M. P., Ávila, I., Arévalo-González, K. & Acosta-Pachón, T. (2024). Systematic review of pinniped sightings and strandings along the Pacific coast of Colombia: implications for pinnipeds conservation. *Aquatic Mammals*, 50(4).', url: 'https://doi.org/10.1578/AM.50.4.2024.284' },
  { tipo: 'articulo', anio: 2024, cita: 'Barragán-Barrera, D. C., Polo-Silva, C. J., González, C., Rodríguez, M., Baldrich, L., **Bermúdez-Rivas, C.**, Moncaleano-Niño, A. M., Bustamante, P., Caballero, S. & Luna-Acosta, A. (2024). First stable isotope and mercury assessment of bonnethead and Caribbean sharpnose sharks from a potential nursery ground in the Archipelago of Bocas del Toro, Panamanian Caribbean. *Frontiers in Marine Science*, 11, 1235876.', url: 'https://doi.org/10.3389/fmars.2024.1235876' },
  { tipo: 'articulo', anio: 2023, cita: 'Hoyos-Acuña, J. J., Quintana-Manotas, H. L., **Bermúdez-Rivas, C.** & Castrillón-Valencia, F. A. (2023). Primer registro del género *Metadinophysis* Nie y Wang (Dinophyceae: Dinophysiales) en áreas costeras del Pacífico colombiano. *Biota Colombiana*, 24(1), 1–15.', url: 'https://doi.org/10.21068/2539200X.1101' },
  { tipo: 'articulo', anio: 2022, cita: 'Molina-Triana, F., **Bermúdez-Rivas, C.**, Parada-Gutiérrez, J. L. & Castrillón, F. A. (2022). Monitoreo de un octocoral invasor (*Carijoa riisei*) en las dos principales áreas portuarias de la cuenca Pacífico colombiana. *Acta Oceanográfica del Pacífico*, 4(2), 21–34.', url: 'https://doi.org/10.54140/raop.v4i1.56' },
  { tipo: 'articulo', anio: 2021, cita: 'Hoyos-Acuña, J. J., Quintana-Manotas, H. L., **Bermúdez-Rivas, C.**, Molina-Triana, A. F., Castrillón-Valencia, F. A. & Parada-Gutiérrez, J. L. (2021). Listado de especies de fitoplancton en la bahía de Tumaco, Pacífico colombiano. *Intropica*, 16(2).', url: 'https://doi.org/10.21676/23897864.4064' },
  { tipo: 'articulo', anio: 2016, cita: 'Álvarez, M. C., **Bermúdez-Rivas, C.** & Niño, D. C. (2016). Caracterización de la geomorfología costera y sus coberturas vegetales asociadas, a través de sensores remotos, en la bahía de Buenaventura, Valle del Cauca. *Boletín Científico CIOH*, 34, 49–63.' },
  { tipo: 'articulo', anio: 2015, cita: 'Osorio, D., Valenzuela, L., **Bermúdez-Rivas, C.** & Castaño, S. (2015). Descripción de la dieta de una población de *Oophaga histrionica* (Anura: Dendrobatidae) en un enclave seco del Valle del Cauca, Colombia. *Revista Biodiversidad Neotropical*, 5(1), 29–35.' },
  { tipo: 'articulo', anio: 2014, cita: '**Bermúdez-Rivas, C.**, Álvarez-Machuca, M. C. & Niño-Pinzón, D. C. (2014). Caracterización de la geomorfología costera y sus coberturas vegetales asociadas, a través de sensores remotos, en la costa de Tumaco, Nariño. *Boletín Científico CIOH*, 32, 27–46.', url: 'https://doi.org/10.26640/01200542.32.27_46' },
  { tipo: 'articulo', anio: 2012, cita: 'Chacón, P. U., Osorio-García, A. M., Achury, R. & **Bermúdez-Rivas, C.** (2012). Hormigas (Hymenoptera: Formicidae) del bosque seco tropical (Bs-T) de la cuenca alta del río Cauca, Colombia. *Biota Colombiana*, 13(2).', url: 'https://ipt.biodiversidad.co/iavh/resource?r=biota_v13_n2_06' },
  { tipo: 'articulo', anio: 2012, cita: 'Cabra-García, J., **Bermúdez-Rivas, C.**, Osorio, A. M. & Chacón, P. (2012). Cross-taxon congruence of alpha and beta diversity among five leaf litter arthropod groups in Colombia. *Biodiversity and Conservation*, 21(6), 1493–1508.' },
  { tipo: 'articulo', anio: 2010, cita: 'Abadía, J. C., **Bermúdez-Rivas, C.**, Lozano-Zambrano, F. H. & Chacón, P. (2010). Hormigas cazadoras en un paisaje subandino de Colombia: riqueza, composición y especies indicadoras. *Revista Colombiana de Entomología*, 36(1), 127–134.' },
  { tipo: 'articulo', anio: 2010, cita: 'Bota-Sierra, C. A., Baena-Bejarano, N. & **Bermúdez-Rivas, C.** (2010). Primeros registros de *Gomphomacromia fallax* (Odonata: Corduliidae) en Colombia. *Revista Colombiana de Entomología*, 36(2), 333–334.' },
  { tipo: 'articulo', anio: 2010, cita: 'Vásquez-Vélez, L. M., **Bermúdez-Rivas, C.**, Chacón, P. & Lozano-Zambrano, F. H. (2010). Analysis of the richness of Staphylinidae (Coleoptera) on different scales of a sub-Andean rural landscape in Colombia. *Biodiversity and Conservation*, 19(7), 1917–1931.' },
  { tipo: 'articulo', anio: 2009, cita: '**Bermúdez-Rivas, C.** & López-Victoria, M. (2009). Primeros registros de libélulas (Odonata: Anisoptera) en la isla Malpelo, Colombia. *Revista Colombiana de Entomología*, 35(2), 286–287.' },
  { tipo: 'articulo', anio: 2005, cita: '**Bermúdez-Rivas, C.** (2005). Clave para los imagos de los géneros de Libellulidae (Odonata: Anisoptera) del Valle del Cauca, Colombia. *Boletín del Museo de Entomología de la Universidad del Valle*, 6(1), 7–22.' },

  { tipo: 'libro', anio: 2023, cita: 'Palacios, D., Félix, F., Montecinos, Y., … **Bermúdez-Rivas, C.**, … & Johnson, C. M. (2023). *Blue Corridor of the Eastern Pacific: Opportunities and actions for the protection of migratory whales. A technical report*. World Wide Fund for Nature (WWF).' },
  { tipo: 'libro', anio: 2020, cita: '**Bermúdez-Rivas, C.**, Aguirre-Tapiero, M. P. & Velasco, J. A. (2020). Tendencias en la biogeoquímica del océano Pacífico Oriental Tropical y Sureste bajo diferentes escenarios de cambio climático. En *Compilación Oceanográfica de la Cuenca Pacífica Colombiana II* (p. 231). DIMAR.' },
  { tipo: 'libro', anio: 2019, cita: 'Niño, D. C., **Bermúdez-Rivas, C.**, Londoño-Cruz, E., … & Giraldo, A. (2019). Capítulo II. Descripción física del Santuario de Fauna y Flora Malpelo. En *Malpelo es Colombia – Maravilla estratégica* (p. 179).' },
  { tipo: 'libro', anio: 2009, cita: '**Bermúdez, C.** (2009). Insectos migratorios de Colombia. En L. G. Naranjo & J. D. Amaya-Espinel (Eds.), *Plan Nacional de las Especies Migratorias* (pp. 133–137). Ministerio de Ambiente, Vivienda y Desarrollo Territorial y WWF.' },
  { tipo: 'libro', anio: 2008, cita: 'Arcila, A., Osorio, A. M., **Bermúdez, C.** & Chacón de Ulloa, P. (2008). Diversidad de hormigas cazadoras asociadas a los elementos del paisaje del bosque seco. En *Sistemática, biogeografía y conservación de las hormigas cazadoras de Colombia* (pp. 531–552). Instituto Alexander von Humboldt.' },

  { tipo: 'datos', anio: 2025, cita: '**Bermúdez-Rivas, C.**, Cujilema-Jiménez, M. C. & Beltrán-León, B. S. (2025). Ictioplancton (Chordata: Teleostei) de la superficie del océano encontrado en el Crucero Oceanográfico Cuenca Pacífica Colombiana del año 2019. DIMAR.', url: 'https://doi.org/10.15472/uoupnl' },
  { tipo: 'datos', anio: 2024, cita: 'Castrillón-Valencia, F. A., **Bermúdez-Rivas, C.** & Quintana-Manotas, H. L. (2024). Registros de fitoplancton obtenidos en los eventos de pleamar y bajamar en la Expedición Pacífico 2018 – DNMI Cabo Manglares. v1.1. DIMAR.', url: 'https://doi.org/10.15472/urhgx9' },
  { tipo: 'datos', anio: 2024, cita: 'Parada-Gutiérrez, J. L., Ortiz-Vallecilla, C. G., Payán-Bastidas, C. I., Durán-Machuca, E. Y., Bastidas-Caguazanga, J. A. & **Bermúdez-Rivas, C.** (2024). Microorganismos encontrados en el monitoreo de la calidad de aguas del año 2020 de la bahía de Tumaco, Nariño. v1.1. DIMAR.', url: 'https://doi.org/10.15472/4wkott' },
  { tipo: 'datos', anio: 2024, cita: '**Bermúdez-Rivas, C.** & Chaverra-Castañeda, F. A. (2024). La familia Pontellidae (Crustacea: Copepoda) de las aguas superficiales del Pacífico colombiano colectados en el crucero ENFEN del año 2019. v1.0. DIMAR.', url: 'https://doi.org/10.15472/r3yezu' },
  { tipo: 'datos', anio: 2023, cita: '**Bermúdez-Rivas, C.**, Cuéllar-Chacón, A., Herrera-Carmona, J. C., Reyes, J., Quintana, H., Giraldo, A., Moreno, Y., Castrillón, F., Gallego-Zerrato, J. J. & Ortiz-Mieles, L. (2023). Diversidad, abundancia y distribución del ictioplancton y su relación con las condiciones oceanográficas y los períodos mareales en la subregión Sanquianga-Gorgona, frente al delta del río Patía. v1.0. DIMAR.', url: 'https://doi.org/10.15472/xhfmaj' },
  { tipo: 'datos', anio: 2023, cita: '**Bermúdez-Rivas, C.**, Parada, J., Moreno, Y., Castrillón-Valencia, F. A. & Ángel, B. (2023). Presencia de *Vibrio* spp. en la subregión Sanquianga-Gorgona y su relación con las condiciones hidrográficas. DIMAR.', url: 'https://doi.org/10.15472/c4hck5' },
]

export const conferencias = [
  { anio: 2024, evento: 'XX SENALMAR, Santa Marta', detalle: 'Póster: "¿Llegadas inusuales? Avistamientos y varamientos de pinnípedos en el Pacífico colombiano". Ponencia sobre pesca incidental del delfín moteado pantropical.' },
  { anio: 2023, evento: 'XV Congreso Internacional de Manejo de Fauna Silvestre de la Amazonía y Latinoamérica (CIMFAUNA)', detalle: 'Ponencia: riesgo potencial de colisión de embarcaciones turísticas con cetáceos en la ZEE colombiana.' },
  { anio: 2022, evento: 'XIX SENALMAR, Cartagena', detalle: 'Ponencias sobre riesgo de colisión con cetáceos y el modelo InVEST para manglares (con WWF).' },
  { anio: 2021, evento: 'International Conference on Harmful Algae (virtual)', detalle: 'Póster: "Early HABs species detection in the Tumaco Bay, Colombia".' },
  { anio: 2019, evento: 'XVII SENALMAR, Barranquilla', detalle: 'Ponencia: "El tráfico internacional y los impactos sobre los cetáceos".' },
  { anio: 2018, evento: 'Esri Ocean GIS Forum, Redlands (EE. UU.)', detalle: 'Ponencia: "Building an evaluation model with GIS for Colombia\'s marine protected areas".', url: 'https://www.youtube.com/watch?v=u0s8yO-Evw8' },
  { anio: 2016, evento: 'Conferencia Colombiana de Usuarios Esri', detalle: 'Ponencia sobre SIG y especies invasoras marinas. Premio a la mejor conferencia del sector Defensa.' },
]

export const docencia = [
  {
    cargo: 'Docente de posgrado (hora cátedra)',
    curso: 'Diplomado en SIG y aplicaciones en conservación (virtual)',
    entidad: 'Universidad del Valle',
    lugar: 'Cali, Colombia',
    periodo: '2026',
    detalles: ['Clases de sistemas de información geográfica aplicados a la conservación.'],
  },
  {
    cargo: 'Docente de posgrado (hora cátedra)',
    curso: 'Diplomado en SIG y aplicaciones en conservación (virtual)',
    entidad: 'Universidad del Valle',
    lugar: 'Cali, Colombia',
    periodo: 'ago – dic 2025',
    detalles: ['10 horas de clase para 20 estudiantes.'],
  },
  {
    cargo: 'Docente universitario (hora cátedra)',
    curso: 'Biología de la Conservación',
    entidad: 'Universidad del Valle',
    lugar: 'Cali, Colombia',
    periodo: 'feb – jun 2012',
    detalles: ['Tecnología en Ecología y Manejo Ambiental: 7 h/semana, 15 estudiantes.'],
  },
  {
    cargo: 'Docente preuniversitario',
    curso: 'Biología General, programa "Plan Talentos" de la Alcaldía de Cali',
    entidad: 'Universidad del Valle',
    lugar: 'Cali, Colombia',
    periodo: 'ago 2010 – jun 2012',
    detalles: ['40 h/semana, cerca de 80 estudiantes por año.'],
  },
  {
    cargo: 'Docente universitario (hora cátedra)',
    curso: 'Biología de la Conservación',
    entidad: 'Universidad del Valle, Sede Pacífico',
    lugar: 'Buenaventura, Colombia',
    periodo: 'feb – jun 2010',
    detalles: ['7 h/semana, 40 estudiantes.'],
  },
  {
    cargo: 'Instructor',
    curso: 'Curso de taxonomía de libélulas (Odonata)',
    entidad: 'Programa Ondas – Colciencias',
    lugar: 'Mitú, Vaupés, Colombia',
    periodo: '2008',
    detalles: ['Curso para niños indígenas de la comunidad Tucano.'],
  },
  {
    cargo: 'Docente de capacitación',
    curso: 'Taller de control biológico de Aedes aegypti',
    entidad: 'Universidad del Valle',
    lugar: 'Cali, Colombia',
    periodo: 'ene 2006',
    detalles: ['Dirigido a funcionarios del Instituto Nacional de Salud y la Secretaría de Salud de Santander.'],
  },
  {
    cargo: 'Docente universitario (hora cátedra)',
    curso: 'Zoología de Artrópodos y su laboratorio',
    entidad: 'Universidad del Valle, Sede Pacífico',
    lugar: 'Buenaventura, Colombia',
    periodo: 'feb – jun 2005',
    detalles: ['7 h/semana, 20 estudiantes.'],
  },
]

export const reconocimientos = [
  { anio: '2026', titulo: 'Medalla a la excelencia', entidad: 'Dirección General Marítima, por el desempeño científico' },
  { anio: '2023', titulo: 'Medalla a la excelencia', entidad: 'Dirección General Marítima, por el desempeño científico' },
  { anio: '2016', titulo: 'Mejor conferencia del sector Defensa', entidad: 'Conferencia Colombiana de Usuarios Esri' },
]

export const idiomas = [
  { idioma: 'Español', nivel: 'Nativo' },
  { idioma: 'Inglés', nivel: 'C1' },
  { idioma: 'Francés', nivel: 'A1' },
  { idioma: 'Portugués', nivel: 'A1' },
]
