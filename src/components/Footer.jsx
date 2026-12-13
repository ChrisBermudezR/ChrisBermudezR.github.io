import Icon from './Icon.jsx'
import { perfil, enlaces } from '../data/cv.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {perfil.nombre} · Hecho con React y Vite
        </p>
        <div className="footer-links">
          {enlaces.map((e) => (
            <a key={e.nombre} href={e.url} target="_blank" rel="noreferrer" aria-label={e.nombre} title={e.nombre}>
              <Icon name={e.icono} size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
