import { useMemo, useState } from 'react'
import { areas, cursos } from '../data/cursos.js'

// Página de cursos y formación complementaria.
// Los cursos se editan en src/data/cursos.js (no hace falta tocar este archivo).

const areaDe = (id) => areas.find((a) => a.id === id) || { label: id, color: '#64748b' }

// Quita tildes y pasa a minúsculas para que la búsqueda no dependa de ellas.
const normalizar = (t) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export default function Cursos() {
  const [area, setArea] = useState(null) // null = todas
  const [texto, setTexto] = useState('')

  const visibles = useMemo(
    () => cursos.filter((c) => c.mostrar !== false).sort((a, b) => b.anio - a.anio),
    [],
  )

  const totalHoras = visibles.reduce((n, c) => n + (c.horas || 0), 0)
  const instituciones = new Set(visibles.map((c) => c.institucion)).size
  const primerAnio = Math.min(...visibles.map((c) => c.anio))

  const busqueda = normalizar(texto.trim())
  const filtrados = visibles.filter(
    (c) =>
      (!area || c.area === area) &&
      (!busqueda || normalizar(`${c.titulo} ${c.institucion}`).includes(busqueda)),
  )

  // Agrupa por año: [[2026, [...]], [2025, [...]], ...]
  const porAnio = []
  filtrados.forEach((c) => {
    const ultimo = porAnio[porAnio.length - 1]
    if (ultimo && ultimo[0] === c.anio) ultimo[1].push(c)
    else porAnio.push([c.anio, [c]])
  })

  const cuantos = (id) => visibles.filter((c) => c.area === id).length

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow-light">Formación complementaria</p>
          <h1>Cursos y certificaciones</h1>
          <p className="lead">
            Cursos, talleres y diplomados que complementan mi formación como biólogo: ciencia de datos, SIG y
            sensores remotos, oceanografía, biodiversidad y calidad de laboratorios.
          </p>
        </div>
      </div>

      <div className="container section">
        <div className="mapa-cifras cursos-cifras">
          <div><strong>{visibles.length}</strong><span>cursos y talleres</span></div>
          <div><strong>{Math.round(totalHoras).toLocaleString('es-CO')}</strong><span>horas certificadas</span></div>
          <div><strong>{instituciones}</strong><span>instituciones</span></div>
          <div><strong>{primerAnio}</strong><span>primer curso</span></div>
        </div>

        <div className="cursos-filtros">
          <div className="chips">
            <button className={`chip ${!area ? 'active' : ''}`} onClick={() => setArea(null)}>
              Todos ({visibles.length})
            </button>
            {areas.map((a) => (
              <button
                key={a.id}
                className={`chip ${area === a.id ? 'active' : ''}`}
                onClick={() => setArea(area === a.id ? null : a.id)}
              >
                <span className="mapa-punto" style={{ background: a.color }} /> {a.label} ({cuantos(a.id)})
              </button>
            ))}
          </div>
          <input
            className="cursos-buscar"
            type="search"
            placeholder="Buscar curso o institución…"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            aria-label="Buscar curso o institución"
          />
        </div>

        {porAnio.map(([anio, lista]) => (
          <section key={anio} className="cursos-anio">
            <h2 className="cursos-anio-titulo">{anio}</h2>
            <div className="cursos-grid">
              {lista.map((c) => {
                const a = areaDe(c.area)
                return (
                  <article
                    key={`${c.anio}-${c.titulo}`}
                    className={`card curso ${c.destacado ? 'curso-destacado' : ''}`}
                    style={{ borderLeftColor: a.color }}
                  >
                    <p className="curso-meta">
                      <span className="curso-area" style={{ color: a.color }}>{a.label}</span>
                      <span>{c.fecha}</span>
                    </p>
                    <h3>{c.titulo}</h3>
                    <p className="muted curso-inst">{c.institucion}</p>
                    <p className="curso-detalle">
                      {c.horas ? <span>{c.horas.toLocaleString('es-CO')} h</span> : null}
                      {!c.horas && c.duracion ? <span>{c.duracion}</span> : null}
                      {c.lugar ? <span>{c.lugar}</span> : null}
                    </p>
                  </article>
                )
              })}
            </div>
          </section>
        ))}

        {!filtrados.length && <p className="muted center">No hay cursos que coincidan con la búsqueda.</p>}
      </div>
    </div>
  )
}
