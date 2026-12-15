// =====================================================================
//  CURSOS Y FORMACIÓN COMPLEMENTARIA (datos de la página /cursos)
//  Edita este archivo para agregar, quitar o corregir cursos.
//  Fuente: certificados de la carpeta D:\CV_Latex\Cursos (dic 2026).
//
//  Cada curso tiene:
//   - anio:         año en que terminó el curso (sirve para ordenar).
//   - fecha:        texto corto con el mes o el periodo (ej. 'feb – abr 2003').
//   - titulo:       nombre del curso.
//   - institucion:  quién lo dictó o certificó.
//   - area:         uno de los ids de "areas" (define el color y el filtro).
//   - horas:        (opcional) intensidad en horas, solo el número.
//   - duracion:     (opcional) texto si el certificado no da horas (ej. '6 semanas').
//   - lugar:        (opcional) ciudad/país o 'Virtual'.
//   - destacado:    (opcional) true para resaltarlo.
//   - mostrar:      false para ocultarlo sin borrarlo.
// =====================================================================

export const areas = [
  { id: 'datos', label: 'Ciencia de datos y programación', color: '#1d5fd1' },
  { id: 'sig', label: 'SIG y sensores remotos', color: '#0ea5a4' },
  { id: 'oceano', label: 'Océano, clima y gestión marina', color: '#0b4f8a' },
  { id: 'biodiversidad', label: 'Biodiversidad y conservación', color: '#16a34a' },
  { id: 'calidad', label: 'Calidad y metrología', color: '#9333ea' },
  { id: 'gestion', label: 'Proyectos y habilidades', color: '#f59e0b' },
]

export const cursos = [
  // ---------------- 2026 ----------------
  { anio: 2026, fecha: 'jun 2026', titulo: 'Generación de ideas innovadoras con design thinking', institucion: 'SENA', area: 'gestion', horas: 48 },
  { anio: 2026, fecha: 'abr 2026', titulo: 'Marco lógico de proyectos: identificación y análisis', institucion: 'SENA', area: 'gestion', horas: 40 },
  { anio: 2026, fecha: 'feb 2026', titulo: "Met 101: Introduction to the World's Oceans", institucion: 'UCAR – The COMET Program', area: 'oceano', duracion: 'menos de 1 hora', lugar: 'Virtual' },

  // ---------------- 2025 ----------------
  { anio: 2025, fecha: 'dic 2025', titulo: 'Introducción a la terminal y línea de comandos', institucion: 'Platzi', area: 'datos', horas: 18, lugar: 'Virtual' },
  { anio: 2025, fecha: 'may – jul 2025', titulo: 'Piloto UAS – aeronaves no tripuladas (drones), norma RAC 100', institucion: 'Instituto Educativo Aeronáutico de Colombia', area: 'sig', destacado: true },
  { anio: 2025, fecha: 'abr – may 2025', titulo: 'Google Earth Engine para monitoreo de socioecosistemas terrestres', institucion: 'Universidad del Valle', area: 'sig', horas: 32, lugar: 'Virtual', destacado: true },

  // ---------------- 2024 ----------------
  { anio: 2024, fecha: 'dic 2024', titulo: 'Variables y estructuras de control en Python', institucion: 'SENA', area: 'datos', horas: 48 },
  { anio: 2024, fecha: 'ago – nov 2024', titulo: 'Diplomado teórico-práctico en cuantificación de carbono en ambientes oceánicos del Pacífico colombiano: métodos y análisis', institucion: 'Universidad del Valle · DIMAR', area: 'oceano', horas: 100, destacado: true },
  { anio: 2024, fecha: 'ago – oct 2024', titulo: 'Redacción de artículos académicos y científicos', institucion: 'Pontificia Universidad Javeriana', area: 'gestion', horas: 40 },
  { anio: 2024, fecha: 'ago 2024', titulo: 'Introduction to Spatial Data', institucion: 'Esri', area: 'sig', horas: 1.5, lugar: 'Virtual' },
  { anio: 2024, fecha: 'feb 2024', titulo: 'Análisis de negocios para ciencia de datos', institucion: 'Platzi', area: 'datos', horas: 10, lugar: 'Virtual' },

  // ---------------- 2023 ----------------
  { anio: 2023, fecha: 'oct 2023', titulo: 'Spatial Data Science: The New Frontier in Analytics (MOOC)', institucion: 'Esri', area: 'sig', duracion: '6 semanas', lugar: 'Virtual', destacado: true },
  { anio: 2023, fecha: 'oct 2023', titulo: 'Imágenes satelitales y monitoreo de hidrocarburos: detección de derrames de petróleo', institucion: 'NOAA Satellite Analysis Branch · AmeriGEO', area: 'sig', horas: 36, lugar: 'Virtual' },
  { anio: 2023, fecha: 'may 2023', titulo: 'Manejo de datos geoespaciales con QGIS', institucion: 'Platzi', area: 'sig', horas: 9, lugar: 'Virtual' },
  { anio: 2023, fecha: 'abr 2023', titulo: 'Cartography (MOOC)', institucion: 'Esri', area: 'sig', duracion: '6 semanas', lugar: 'Virtual' },
  { anio: 2023, fecha: 'abr 2023', titulo: 'Excel intermedio', institucion: 'Platzi', area: 'datos', horas: 21, lugar: 'Virtual' },
  { anio: 2023, fecha: 'mar 2023', titulo: 'Excel avanzado con macros', institucion: 'Platzi', area: 'datos', horas: 8, lugar: 'Virtual' },
  { anio: 2023, fecha: 'feb 2023', titulo: 'Excel básico', institucion: 'Platzi', area: 'datos', horas: 10, lugar: 'Virtual' },
  { anio: 2023, fecha: 'feb 2023', titulo: 'Introducción a Excel', institucion: 'Platzi', area: 'datos', horas: 14, lugar: 'Virtual' },
  { anio: 2023, fecha: 'ene 2023', titulo: 'Fundamentos de matemáticas', institucion: 'Platzi', area: 'datos', horas: 13, lugar: 'Virtual' },
  { anio: 2023, fecha: 'ene 2023', titulo: 'Fundamentos de project management', institucion: 'Platzi', area: 'gestion', horas: 13, lugar: 'Virtual' },

  // ---------------- 2022 ----------------
  { anio: 2022, fecha: 'dic 2022', titulo: 'Guía para empezar una carrera en data science e inteligencia artificial', institucion: 'Platzi', area: 'datos', horas: 11, lugar: 'Virtual' },
  { anio: 2022, fecha: 'dic 2022', titulo: 'Cómo y por qué aprender data science e inteligencia artificial', institucion: 'Platzi', area: 'datos', horas: 14, lugar: 'Virtual' },
  { anio: 2022, fecha: 'dic 2022', titulo: 'Prework: configuración de entorno de desarrollo en Windows', institucion: 'Platzi', area: 'datos', horas: 10, lugar: 'Virtual' },
  { anio: 2022, fecha: 'oct – dic 2022', titulo: 'Diplomado Misión TIC 2022 – Ciclo 4B: profundización en desarrollo de aplicaciones móviles', institucion: 'Universidad Nacional de Colombia · MinTIC', area: 'datos', horas: 200, lugar: 'Virtual' },
  { anio: 2022, fecha: 'ago – oct 2022', titulo: 'Diplomado Misión TIC 2022 – Ciclo 3: desarrollo de software', institucion: 'Universidad Nacional de Colombia · MinTIC', area: 'datos', horas: 200, lugar: 'Virtual' },
  { anio: 2022, fecha: 'sep 2022', titulo: '3er Taller de fortalecimiento de capacidades en el manejo de colecciones biológicas', institucion: 'Instituto Humboldt · ICN Universidad Nacional · RNC', area: 'biodiversidad', horas: 40, lugar: 'Bogotá' },
  { anio: 2022, fecha: 'jul 2022', titulo: 'Taller: modelo para evaluación de exposición a fenómenos erosivos costeros y papel de los ecosistemas estratégicos en la reducción del riesgo', institucion: 'WWF Colombia · DIMAR – CCCP', area: 'oceano', lugar: 'Tumaco' },
  { anio: 2022, fecha: 'jul 2022', titulo: 'Variables y estructuras de control en la programación orientada a objetos: Java', institucion: 'SENA', area: 'datos', horas: 40 },
  { anio: 2022, fecha: 'abr – jun 2022', titulo: 'Diplomado Misión TIC 2022 – Ciclo 1: fundamentos de programación', institucion: 'Universidad Nacional de Colombia · MinTIC', area: 'datos', horas: 200, lugar: 'Virtual' },
  { anio: 2022, fecha: 'mar 2022', titulo: 'Construcción de escenarios de cambio climático para la toma de decisiones', institucion: 'PINCC – UNAM (México)', area: 'oceano', horas: 4, lugar: 'Virtual' },
  { anio: 2022, fecha: 'mar 2022', titulo: 'Metodología de la programación de sistemas informáticos', institucion: 'SENA', area: 'datos', horas: 40 },

  // ---------------- 2021 ----------------
  { anio: 2021, fecha: '2021', titulo: 'Curso BIOMACC: nuevos métodos y herramientas para el análisis integral de datos biológicos', institucion: 'INVEMAR · Instituto Milenio de Oceanografía (Chile)', area: 'datos', horas: 25, lugar: 'Virtual', destacado: true },
  { anio: 2021, fecha: 'sep 2021', titulo: 'Lenguaje claro para servidores y colaboradores públicos de Colombia', institucion: 'Grupo de Modernización del Estado', area: 'gestion', horas: 35, lugar: 'Virtual' },
  { anio: 2021, fecha: 'jul 2021', titulo: 'Interpretación de certificados y determinación de intervalos de calibración', institucion: 'GQSP Colombia – ONUDI', area: 'calidad', horas: 12, lugar: 'Virtual' },

  // ---------------- 2020 ----------------
  { anio: 2020, fecha: 'nov – dic 2020', titulo: 'Curso de variables oceanográficas', institucion: 'Escuela Naval de Cadetes "Almirante Padilla"', area: 'oceano', horas: 40 },
  { anio: 2020, fecha: 'nov 2020', titulo: 'Curso de análisis univariado', institucion: 'Escuela Naval de Cadetes "Almirante Padilla"', area: 'datos', horas: 48 },
  { anio: 2020, fecha: 'ago – oct 2020', titulo: 'Gestión y publicación de datos sobre biodiversidad', institucion: 'SiB Colombia', area: 'datos', horas: 22, lugar: 'Virtual', destacado: true },
  { anio: 2020, fecha: 'ene – mar 2020', titulo: 'Uso y aplicación del Sistema de Modelado Costero (SMC)', institucion: 'IH Cantabria – Universidad de Cantabria (España)', area: 'oceano', horas: 48, lugar: 'Virtual' },

  // ---------------- 2019 ----------------
  { anio: 2019, fecha: 'oct 2019', titulo: 'Auditor interno ISO/IEC 17025:2017 – requisitos para laboratorios de ensayo y calibración', institucion: 'SGS Colombia – Academy', area: 'calidad', horas: 32 },
  { anio: 2019, fecha: 'jul 2019', titulo: 'Curso para empleados de carrera administrativa (sistema tipo de evaluación CNSC)', institucion: 'SENA', area: 'gestion', horas: 40 },

  // ---------------- 2018 ----------------
  { anio: 2018, fecha: 'ago 2018', titulo: 'Curso Pre Antártico 2018 – Programa Antártico Colombiano', institucion: 'Escuela Naval de Cadetes "Almirante Padilla" · Comisión Colombiana del Océano', area: 'oceano', lugar: 'Cartagena', destacado: true },
  { anio: 2018, fecha: 'abr 2018', titulo: 'Taller de actualización del proceso de protección del medio marino', institucion: 'DIMAR', area: 'oceano', lugar: 'Bogotá' },

  // ---------------- 2017 ----------------
  { anio: 2017, fecha: 'jun 2017', titulo: 'Marine Biogeographic Data Management (contributing and using OBIS)', institucion: 'UNESCO/IOC – OceanTeacher Global Academy · INVEMAR', area: 'datos', horas: 40, lugar: 'Santa Marta', destacado: true },
  { anio: 2017, fecha: 'ene 2017', titulo: 'Herramientas estadísticas para el análisis de datos oceanográficos y meteorológicos', institucion: 'Universidad del Valle', area: 'datos', horas: 30 },

  // ---------------- 2016 ----------------
  { anio: 2016, fecha: 'nov 2016', titulo: 'Seminario procesos biogeoquímicos', institucion: 'Universidad del Valle', area: 'oceano', horas: 24 },
  { anio: 2016, fecha: 'oct 2016', titulo: 'Seminario sistemas de gestión de calidad en laboratorios de ensayo y calibración (NTC-ISO/IEC 17025:2005)', institucion: 'Universidad del Valle', area: 'calidad', horas: 40 },
  { anio: 2016, fecha: 'jun 2016', titulo: 'Masas según OIML R 111 y calibración de instrumentos de pesaje no automático (guía SIM)', institucion: 'Laboratorios de Metrología Sigma', area: 'calidad', horas: 24 },
  { anio: 2016, fecha: 'abr 2016', titulo: 'Curso modelo OMI: control, monitoreo y ejecución (CME) con énfasis en inspección por el Estado rector de puerto y muestreo a bordo', institucion: 'Escuela Naval de Cadetes "Almirante Padilla" · DIMAR', area: 'oceano', horas: 48, lugar: 'Cartagena' },

  // ---------------- 2015 ----------------
  { anio: 2015, fecha: 'oct 2015', titulo: '"Train-the-Trainer" Seminar on Port State Control under the Ballast Water Management Convention', institucion: 'GEF-UNDP-IMO GloBallast Partnerships', area: 'oceano', lugar: 'Duluth, EE. UU.' },
  { anio: 2015, fecha: 'may 2015', titulo: 'Oceanografía por sensores remotos', institucion: 'Comisión Colombiana del Océano · NOAA – GEO – CIEHLYC · Escuela Naval', area: 'sig', lugar: 'Cartagena' },

  // ---------------- 2014 ----------------
  { anio: 2014, fecha: 'feb 2014', titulo: 'Jornada de capacitación en LiDAR', institucion: 'UNIGIS América Latina', area: 'sig', lugar: 'Tumaco' },

  // ---------------- 2013 ----------------
  { anio: 2013, fecha: 'oct – nov 2013', titulo: 'Sistemas de información geográfica (SIG) aplicados al ordenamiento territorial', institucion: 'IGAC – CIAF', area: 'sig', horas: 40, lugar: 'Tumaco' },
  { anio: 2013, fecha: 'nov 2013', titulo: 'Fundamentos de infraestructura de datos espaciales', institucion: 'IGAC – CIAF', area: 'sig', horas: 40, lugar: 'Tumaco' },

  // ---------------- 2009 ----------------
  { anio: 2009, fecha: 'nov 2009', titulo: 'III Curso Regional "Actualización en Biología de la Conservación"', institucion: 'Red Latinoamericana de Botánica · OEA', area: 'biodiversidad', lugar: 'Río Clarillo, Chile', destacado: true },
  { anio: 2009, fecha: 'sep 2009', titulo: 'Taxonomía y biología de Staphylinidae', institucion: 'Universidad del Quindío', area: 'biodiversidad', lugar: 'Armenia' },

  // ---------------- 2008 ----------------
  { anio: 2008, fecha: 'ago 2008', titulo: 'The Ant Course', institucion: 'California Academy of Sciences · Universidad Central de Venezuela', area: 'biodiversidad', lugar: 'Aragua, Venezuela', destacado: true },
  { anio: 2008, fecha: 'jun – jul 2008', titulo: 'Métodos estadísticos para el análisis de datos aplicados a la biología moderna (módulos I y II)', institucion: 'Universidad del Valle – Posgrado en Ciencias-Biología', area: 'datos', horas: 48, lugar: 'Cali' },

  // ---------------- 2003 ----------------
  { anio: 2003, fecha: 'feb – abr 2003', titulo: 'Curso teórico-práctico de ecología, diseño experimental y conservación', institucion: 'Fundación Azul y Verde (GIAV)', area: 'biodiversidad', horas: 91, lugar: 'Cali' },
]
