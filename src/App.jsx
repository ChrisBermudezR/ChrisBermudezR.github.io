import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import NotFound from './pages/NotFound.jsx'
import { lazy, Suspense } from 'react'

// La página de cada entrada se carga solo cuando se abre (sitio más rápido).
const Post = lazy(() => import('./pages/Post.jsx'))
// El geovisor (Leaflet) también se carga solo cuando se abre.
const Mapa = lazy(() => import('./pages/Mapa.jsx'))
// La página de cursos también se carga solo cuando se abre.
const Cursos = lazy(() => import('./pages/Cursos.jsx'))

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route
            path="/blog/:slug"
            element={
              <Suspense fallback={<div className="page container section center muted">Cargando…</div>}>
                <Post />
              </Suspense>
            }
          />
          <Route
            path="/mapa"
            element={
              <Suspense fallback={<div className="page container section center muted">Cargando mapa…</div>}>
                <Mapa />
              </Suspense>
            }
          />
          <Route
            path="/cursos"
            element={
              <Suspense fallback={<div className="page container section center muted">Cargando cursos…</div>}>
                <Cursos />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
