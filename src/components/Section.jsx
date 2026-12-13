// Bloque de sección con título. "alt" le da un fondo azul muy claro.
export default function Section({ id, eyebrow, title, alt = false, children }) {
  return (
    <section id={id} className={`section ${alt ? 'section-alt' : ''}`}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {children}
      </div>
    </section>
  )
}
