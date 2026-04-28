function Hero({ data }) {
  return (
    <section id="hero" className="hero-section">
      <img src={data.heroImage} alt="Rakshitha during an archery event" className="hero-bg-image" />
      <div className="hero-overlay" />
      <div className="hero-layout reveal">
        <div className="hero-content">
          <p className="tag">{data.discipline}</p>
          <h1>{data.name}</h1>
          <p className="hero-tagline">{data.tagline}</p>
          <div className="hero-meta">
            <span>Age: {data.age}</span>
            <span>{data.state}</span>
          </div>
          <a href="#contact" className="btn-primary">
            Support Her Journey
          </a>
        </div>
        <div className="hero-collage" aria-hidden="true">
          {data.profileCollage.map((image, index) => (
            <img key={image} src={image} alt="" className={`collage-item item-${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
