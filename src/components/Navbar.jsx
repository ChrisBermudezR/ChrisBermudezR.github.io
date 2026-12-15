import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import { perfil } from '../data/cv.js'

// Enlaces del menú. "s" es el id de la sección en la página de inicio.
const secciones = [
  { s: 'sobre-mi', label: 'Sobre mí' },
  { s: 'experiencia', label: 'Experiencia' },
  { s: 'publicaciones', label: 'Publicaciones' },
  { s: 'docencia', label: 'Docencia' },
  { s: 'contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={cerrar}>
          <span className="brand-mark">CB</span>
          <span className="brand-name">{perfil.nombre}</span>
        </Link>

        <button
          className="menu-btn"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          <Icon name={abierto ? 'close' : 'menu'} size={24} />
        </button>

        <nav className={`nav-links ${abierto ? 'open' : ''}`}>
          {secciones.map(({ s, label }) => (
            <Link key={s} to={`/?s=${s}`} onClick={cerrar}>
              {label}
            </Link>
          ))}
          <NavLink to="/cursos" onClick={cerrar}>
            Cursos
          </NavLink>
          <NavLink to="/mapa" onClick={cerrar}>
            Mapa
          </NavLink>
          <NavLink to="/blog" onClick={cerrar}>
            Blog
          </NavLink>
          <a className="btn btn-small" href={perfil.cv} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} /> CV
          </a>
        </nav>
      </div>
    </header>
  )
}
