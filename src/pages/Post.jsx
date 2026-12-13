import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import Icon from '../components/Icon.jsx'
import NotFound from './NotFound.jsx'
import { posts, formatoFecha } from '../posts.js'

// Los enlaces internos tipo "#seccion" (índices de los posts) se manejan
// aquí para que no choquen con el enrutador del sitio.
function Enlace({ href = '', children, node, ...props }) {
  if (href.startsWith('#')) {
    const ir = (e) => {
      e.preventDefault()
      const id = decodeURIComponent(href.slice(1))
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    return (
      <a href={href} onClick={ir} {...props}>
        {children}
      </a>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  )
}

// Crea un id para cada título (igual que GitHub/Jekyll) para que funcionen los índices.
const slugify = (texto) =>
  texto
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-')

const textoDe = (children) =>
  [children].flat(Infinity).map((c) => (typeof c === 'string' ? c : textoDe(c?.props?.children ?? ''))).join('')

const titulo = (Tag) =>
  function Titulo({ children, node, ...props }) {
    return (
      <Tag id={slugify(textoDe(children))} {...props}>
        {children}
      </Tag>
    )
  }

export default function Post() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <NotFound />

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container narrow">
          <Link to="/blog" className="back-link">
            <Icon name="back" size={16} /> Volver al blog
          </Link>
          <h1>{post.titulo}</h1>
          <p className="lead small">{formatoFecha(post.fecha)}</p>
          <div className="tags">
            {post.etiquetas.map((t) => (
              <span key={t} className="tag tag-light">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <article className="container narrow section prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          components={{ a: Enlace, h1: titulo('h1'), h2: titulo('h2'), h3: titulo('h3'), h4: titulo('h4') }}
        >
          {post.contenido}
        </ReactMarkdown>
      </article>
    </div>
  )
}
