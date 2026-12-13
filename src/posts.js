import { parse } from 'yaml'

// Lee automáticamente TODOS los archivos .md de la carpeta src/posts.
// Para publicar una nueva entrada del blog, solo crea un archivo nuevo
// en esa carpeta con el formato:  AAAA-MM-DD-nombre-corto.md
const archivos = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true })

const BASE = import.meta.env.BASE_URL // '/' o '/nombre-del-repo/'

// Separa el encabezado (front matter, entre ---) del contenido.
function separar(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { datos: {}, contenido: texto }
  let datos = {}
  try {
    datos = parse(m[1]) || {}
  } catch {
    // Si el encabezado tiene algún error, al menos recupera título y fecha.
    const t = m[1].match(/^title:\s*['"]?(.*?)['"]?\s*$/m)
    const d = m[1].match(/^date:\s*['"]?([\d-]+)/m)
    datos = { title: t?.[1], date: d?.[1] }
  }
  return { datos, contenido: m[2] }
}

// Arregla rutas de imágenes y PDF del sitio anterior (Jekyll):
//  "\files\svg\x.svg" -> "/files/svg/x.svg"  y  "/images/..." -> BASE + "images/..."
function arreglarRutas(md) {
  return md
    .replace(/(src|href)\s*=\s*"([^"]*)"/g, (_, attr, url) => {
      let u = url.replace(/\\/g, '/')
      if (/^\/(files|images)\//.test(u)) u = BASE + u.slice(1)
      return `${attr}="${u}"`
    })
    .replace(/\]\(\/(files|images)\//g, `](${BASE}$1/`)
}

// Quita *, ** y `` del título para mostrarlo como texto plano.
const limpiar = (t) => String(t || '').replace(/[*`_]/g, '').replace(/\s+/g, ' ').trim()

export const posts = Object.entries(archivos)
  .map(([ruta, texto]) => {
    const nombre = ruta.split('/').pop().replace(/\.md$/, '')
    const { datos, contenido } = separar(texto)
    const fechaTexto = String(datos.date || nombre.slice(0, 10))
    const f = fechaTexto.match(/(\d{4})-(\d{1,2})-(\d{1,2})/)
    const fecha = f ? new Date(+f[1], +f[2] - 1, +f[3]) : new Date(NaN)
    const cuerpo = arreglarRutas(contenido.replace(/<!--more-->/g, ''))
    // Resumen: primer párrafo de texto "normal" del post.
    const resumen =
      cuerpo
        .split(/\n\s*\n/)
        .map((p) => p.replace(/<[^>]+>/g, '').replace(/[#*`>_[\]]|\(http[^)]*\)/g, '').trim())
        .find((p) => p.length > 40 && !p.startsWith('-')) || ''
    return {
      slug: nombre,
      titulo: limpiar(datos.title) || nombre,
      fecha: isNaN(fecha) ? null : fecha,
      etiquetas: [datos.tags || []]
        .flat()
        .map((t) => (t && typeof t === 'object' ? Object.keys(t)[0] : String(t)))
        .map((t) => t.replace(/:snake:?/g, 'Python').trim()),
      resumen: resumen.length > 180 ? resumen.slice(0, 177) + '…' : resumen,
      contenido: cuerpo,
    }
  })
  .sort((a, b) => (b.fecha || 0) - (a.fecha || 0))

export const formatoFecha = (f) =>
  f ? f.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }) : ''
