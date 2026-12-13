import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page container section center">
      <h1 className="section-title">Página no encontrada</h1>
      <p className="muted">La página que buscas no existe o cambió de lugar.</p>
      <Link to="/" className="btn">
        Volver al inicio
      </Link>
    </div>
  )
}
