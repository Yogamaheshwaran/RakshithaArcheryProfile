function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section reveal ${className}`.trim()}>
      <div className="section-heading">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {children}
    </section>
  )
}

export default Section
