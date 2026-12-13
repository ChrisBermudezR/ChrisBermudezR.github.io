import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { posts, formatoFecha } from '../posts.js'

export default function Blog() {
  const [etiqueta, setEtiqueta] = useState(null)

  const etiquetas = useMemo(() => [...new Set(posts.flatMap((p) => p.etiquetas))].sort(), [])
  const lista = etiqueta ? posts.filter((p) => p.etiquetas.includes(etiqueta)) : posts

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow-light">Blog</p>
          <h1>Notas, tutoriales y divulgación</h1>
          <p className="lead">
            Tutoriales de R y Python para biólogos, herramientas para datos de biodiversidad y artículos de divulgación sobre el océano.
          </p>
        </div>
      </div>

      <div className="container section">
        <div className="chips">
          <button className={`chip ${!etiqueta ? 'active' : ''}`} onClick={() => setEtiqueta(null)}>
            Todas ({posts.length})
          </button>
          {etiquetas.map((t) => (
            <button key={t} className={`chip ${etiqueta === t ? 'active' : ''}`} onClick={() => setEtiqueta(t)}>
              {t}
            </button>
          ))}
        </div>

        <div className="post-grid">
          {lista.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="card post-card">
              <p className="post-date">{formatoFecha(p.fecha)}</p>
              <h3>{p.titulo}</h3>
              {p.resumen && <p className="muted">{p.resumen}</p>}
              <div className="tags">
                {p.etiquetas.slice(0, 3).map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <span className="read-more">
                Leer <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
