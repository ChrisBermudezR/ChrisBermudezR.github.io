import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Section from '../components/Section.jsx'
import RichText from '../components/RichText.jsx'
import { posts, formatoFecha } from '../posts.js'
import {
  perfil,
  enlaces,
  competencias,
  experiencia,
  formacion,
  publicaciones,
  conferencias,
  docencia,
  reconocimientos,
  idiomas,
} from '../data/cv.js'

const tiposPublicacion = [
  { id: 'articulo', label: 'Artículos' },
  { id: 'libro', label: 'Libros e informes' },
  { id: 'datos', label: 'Conjuntos de datos' },
]

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow eyebrow-light">
            <Icon name="pin" size={16} /> {perfil.ubicacion}
          </p>
          <h1>{perfil.nombre}</h1>
          <p className="hero-role">{perfil.titulo}</p>
          <p className="lead">{perfil.resumen}</p>
          <div className="hero-actions">
            <a className="btn btn-white" href={perfil.cv} target="_blank" rel="noreferrer">
              <Icon name="download" size={18} /> CV 
            </a>
            <a className="btn btn-outline" href={perfil.resume} target="_blank" rel="noreferrer">
              <Icon name="download" size={18} /> Resumé
            </a>
          </div>
          <div className="hero-social">
            {enlaces.map((e) => (
              <a key={e.nombre} href={e.url} target="_blank" rel="noreferrer" title={e.nombre} aria-label={e.nombre}>
                <Icon name={e.icono} size={20} />
              </a>
            ))}
          </div>
        </div>
        <div className="hero-photo">
          <img src={perfil.foto} alt={`Fotografía de ${perfil.nombre}`} />
        </div>
      </div>
      <div className="container">
        <div className="stats">
          {perfil.cifras.map((c) => (
            <div key={c.etiqueta} className="stat">
              <strong>{c.valor}</strong>
              <span>{c.etiqueta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SobreMi() {
  return (
    <Section id="sobre-mi" eyebrow="Perfil" title="Sobre mí">
      <div className="two-col">
        <div className="prose-plain">
          {perfil.sobreMi.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="card side-card">
          <h3>Formación</h3>
          <ul className="edu-list">
            {formacion.map((f) => (
              <li key={f.titulo}>
                <span className="edu-year">{f.anio}</span>
                <div>
                  <strong>{f.titulo}</strong>
                  <p className="muted">{f.entidad}</p>
                </div>
              </li>
            ))}
          </ul>
          <h3>Idiomas</h3>
          <div className="tags">
            {idiomas.map((l) => (
              <span key={l.idioma} className="tag">
                {l.idioma}: {l.nivel}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </Section>
  )
}

function Competencias() {
  return (
    <Section id="competencias" eyebrow="Habilidades" title="Competencias clave" alt>
      <div className="skill-grid">
        {competencias.map((c) => (
          <div key={c.area} className="card skill-card">
            <div className="skill-icon">
              <Icon name={c.icono} size={24} />
            </div>
            <h3>{c.area}</h3>
            <div className="tags">
              {c.items.map((i) => (
                <span key={i} className="tag">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Experiencia() {
  return (
    <Section id="experiencia" eyebrow="Trayectoria" title="Experiencia profesional">
      <ol className="timeline">
        {experiencia.map((e) => (
          <li key={e.cargo + e.periodo} className="timeline-item">
            <span className="timeline-dot" />
            <div className="card">
              <div className="timeline-head">
                <h3>{e.cargo}</h3>
                <span className="badge">{e.periodo}</span>
              </div>
              <p className="muted">
                {e.entidad} · {e.lugar}
              </p>
              <ul className="bullets">
                {e.logros.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}


function Publicaciones() {
  const [tipo, setTipo] = useState('articulo')
  const lista = publicaciones.filter((p) => p.tipo === tipo).sort((a, b) => b.anio - a.anio)

  return (
    <Section id="publicaciones" eyebrow="Investigación" title="Publicaciones" alt>
      <div className="chips">
        {tiposPublicacion.map((t) => (
          <button key={t.id} className={`chip ${tipo === t.id ? 'active' : ''}`} onClick={() => setTipo(t.id)}>
            {t.label} ({publicaciones.filter((p) => p.tipo === t.id).length})
          </button>
        ))}
      </div>
      <ul className="pub-list">
        {lista.map((p, i) => (
          <li key={i} className="card pub-item">
            <span className="pub-year">{p.anio}</span>
            <p>
              <RichText text={p.cita} />
            </p>
            {p.url && (
              <a className="pub-link" href={p.url} target="_blank" rel="noreferrer">
                <Icon name="link" size={16} /> {p.url.includes('doi.org') ? 'DOI' : 'Ver'}
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="muted center">
        Lista completa en{' '}
        <a href="https://scholar.google.com/citations?user=TKLKBXUAAAAJ" target="_blank" rel="noreferrer">
          Google Scholar
        </a>
        .
      </p>
    </Section>
  )
}

function Docencia() {
  return (
    <Section id="docencia" eyebrow="Enseñanza" title="Docencia">
      <ol className="timeline">
        {docencia.map((d) => (
          <li key={d.curso + d.periodo} className="timeline-item">
            <span className="timeline-dot" />
            <div className="card">
              <div className="timeline-head">
                <h3>{d.curso}</h3>
                <span className="badge">{d.periodo}</span>
              </div>
              <p className="muted">
                {d.cargo} · {d.entidad} · {d.lugar}
              </p>
              <ul className="bullets">
                {d.detalles.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function ConferenciasReconocimientos() {
  return (
    <Section id="conferencias" eyebrow="Divulgación" title="Conferencias y reconocimientos" alt>
      <div className="two-col">
        <div>
          <h3 className="sub-title">Conferencias recientes</h3>
          <ul className="simple-list">
            {conferencias.map((c) => (
              <li key={c.evento}>
                <span className="badge">{c.anio}</span>
                <div>
                  <strong>{c.evento}</strong>
                  <p className="muted">
                    {c.detalle}{' '}
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noreferrer">
                        Ver video
                      </a>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="sub-title">Reconocimientos</h3>
          <ul className="simple-list">
            {reconocimientos.map((r) => (
              <li key={r.titulo}>
                <span className="badge">{r.anio}</span>
                <div>
                  <strong>{r.titulo}</strong>
                  <p className="muted">{r.entidad}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function UltimosPosts() {
  return (
    <Section id="blog" eyebrow="Blog" title="Últimas entradas">
      <div className="post-grid">
        {posts.slice(0, 3).map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="card post-card">
            <p className="post-date">{formatoFecha(p.fecha)}</p>
            <h3>{p.titulo}</h3>
            <span className="read-more">
              Leer <Icon name="arrow" size={16} />
            </span>
          </Link>
        ))}
      </div>
      <div className="center">
        <Link to="/blog" className="btn">
          Ver todas las entradas
        </Link>
      </div>
    </Section>
  )
}

function Contacto() {
  return (
    <section id="contacto" className="contact">
      <div className="container center">
        <p className="eyebrow eyebrow-light">Contacto</p>
        <h2 className="section-title light">¿Trabajamos juntos?</h2>
        <p className="lead">
          Busco proyectos y equipos que unan la biología, la conservación y la ciencia de datos. Escríbeme o conéctate conmigo.
        </p>
        <div className="contact-links">
          {enlaces.map((e) => (
            <a key={e.nombre} className="btn btn-outline" href={e.url} target="_blank" rel="noreferrer">
              <Icon name={e.icono} size={18} /> {e.nombre}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <SobreMi />
      <Competencias />
      <Experiencia />
      <Publicaciones />
      <Docencia />
      <ConferenciasReconocimientos />
      <UltimosPosts />
      <Contacto />
    </>
  )
}
