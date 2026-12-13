import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Al cambiar de página: si la dirección trae ?s=seccion, baja hasta esa
// sección; si no, vuelve al inicio de la página.
export default function ScrollManager() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    const id = new URLSearchParams(search).get('s')
    if (id) {
      // Pequeña espera para que la página termine de dibujarse.
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, search])
  return null
}
