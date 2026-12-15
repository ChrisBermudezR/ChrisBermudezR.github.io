import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { tipos, lugares } from '../data/expediciones.js'

// Geovisor de expediciones y salidas de campo.
// Los lugares se editan en src/data/expediciones.js (no hace falta tocar este archivo).

const colorDe = (tipo) => tipos.find((t) => t.id === tipo)?.color || '#64748b'
const etiquetaDe = (tipo) => tipos.find((t) => t.id === tipo)?.label || tipo

// Texto de la ventana emergente de cada punto.
function popupHtml(l) {
  const campanas = l.campanas
    .map(
      (c) => `
      <li>
        <strong>${c.fecha} · ${c.titulo}</strong><br/>
        <span class="mapa-inst">${c.institucion}</span>
        ${c.descripcion ? `<br/><span>${c.descripcion}</span>` : ''}
      </li>`,
    )
    .join('')
  return `
    <div class="mapa-popup">
      <span class="mapa-tipo" style="background:${colorDe(l.tipo)}">${etiquetaDe(l.tipo)}</span>
      <h4>${l.nombre}</h4>
      <p class="mapa-pais">${l.pais}${l.aproximado ? ' · ubicación aproximada' : ''}</p>
      <ul>${campanas}</ul>
    </div>`
}

export default function Mapa() {
  const divMapa = useRef(null)
  const mapa = useRef(null)
  const capas = useRef({}) // id del lugar -> marcador de Leaflet
  const [activos, setActivos] = useState(() => tipos.map((t) => t.id))

  const visibles = useMemo(() => lugares.filter((l) => l.mostrar !== false), [])
  const filtrados = visibles.filter((l) => activos.includes(l.tipo))
  const totalSalidas = visibles.reduce((n, l) => n + l.campanas.length, 0)
  const paises = new Set(visibles.map((l) => l.pais)).size

  // Crea el mapa una sola vez.
  useEffect(() => {
    const m = L.map(divMapa.current, { worldCopyJump: true, minZoom: 2 })

    const calles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    })
    const satelite = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 18, attribution: 'Imágenes &copy; Esri, Maxar, Earthstar Geographics' },
    )
    const oceano = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 13, attribution: 'Batimetría &copy; Esri, GEBCO, NOAA' },
    )
    oceano.addTo(m)
    L.control.layers({ Océano: oceano, Calles: calles, Satélite: satelite }).addTo(m)
    L.control.scale({ imperial: false }).addTo(m)

    mapa.current = m
    return () => {
      m.remove()
      mapa.current = null
      capas.current = {}
    }
  }, [])

  // Dibuja (o vuelve a dibujar) los puntos cuando cambian los filtros.
  useEffect(() => {
    const m = mapa.current
    if (!m) return
    Object.values(capas.current).forEach((c) => c.remove())
    capas.current = {}

    filtrados.forEach((l) => {
      const color = colorDe(l.tipo)
      const grupo = L.featureGroup()
      if (l.area) {
        L.rectangle(l.area, { color, weight: 1.5, dashArray: '6 6', fillOpacity: 0.08 }).addTo(grupo)
      }
      L.circleMarker(l.coords, {
        radius: 7 + Math.min(l.campanas.length, 6),
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.95,
      })
        .bindTooltip(l.nombre)
        .bindPopup(popupHtml(l), { maxWidth: 320 })
        .addTo(grupo)
      grupo.addTo(m)
      capas.current[l.id] = grupo
    })

    const puntos = filtrados.map((l) => l.coords)
    if (puntos.length) m.fitBounds(puntos, { padding: [40, 40], maxZoom: 6 })
    else m.setView([0, -70], 2)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activos])

  const irA = (l) => {
    const m = mapa.current
    const grupo = capas.current[l.id]
    if (!m || !grupo) return
    m.flyTo(l.coords, l.area ? 5 : 7, { duration: 1.2 })
    grupo.eachLayer((c) => c.openPopup && c.getPopup() && m.once('moveend', () => c.openPopup()))
  }

  const alternar = (id) =>
    setActivos((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))

  // Lista ordenada de la salida más reciente a la más antigua.
  const ordenados = [...filtrados].sort(
    (a, b) => Math.max(...b.campanas.map((c) => c.anio)) - Math.max(...a.campanas.map((c) => c.anio)),
  )

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow-light">Geovisor</p>
          <h1>Expediciones y salidas de campo</h1>
          <p className="lead">
            Del bosque amazónico del Yasuní a la Península Antártica: los lugares donde he hecho trabajo de campo,
            cruceros oceanográficos y cursos de campo.
          </p>
        </div>
      </div>

      <div className="container section">
        <div className="mapa-cifras">
          <div><strong>{totalSalidas}</strong><span>salidas y expediciones</span></div>
          <div><strong>{visibles.length}</strong><span>lugares</span></div>
          <div><strong>{paises}</strong><span>países y regiones</span></div>
        </div>

        <div className="chips">
          {tipos.map((t) => (
            <button
              key={t.id}
              className={`chip ${activos.includes(t.id) ? 'active' : ''}`}
              onClick={() => alternar(t.id)}
            >
              <span className="mapa-punto" style={{ background: t.color }} /> {t.label}
            </button>
          ))}
        </div>

        <div className="mapa-layout">
          <div ref={divMapa} className="mapa-lienzo" role="region" aria-label="Mapa de expediciones" />

          <aside className="mapa-lista">
            {ordenados.map((l) => (
              <button key={l.id} className="mapa-item" onClick={() => irA(l)}>
                <span className="mapa-punto" style={{ background: colorDe(l.tipo) }} />
                <span>
                  <strong>{l.nombre}</strong>
                  <small>
                    {l.pais} · {l.campanas.map((c) => c.fecha).join(' · ')}
                  </small>
                </span>
              </button>
            ))}
            {!ordenados.length && <p className="muted">Activa al menos una categoría.</p>}
          </aside>
        </div>
        <p className="muted mapa-nota">
          Las ubicaciones marcadas como aproximadas son referencias generales de la zona de trabajo. El rectángulo punteado
          muestra el área aproximada de los cruceros ERFEN.
        </p>
      </div>
    </div>
  )
}
