import { useState } from 'react'
import Section from './Section'

function Gallery({ data }) {
  const [activeImage, setActiveImage] = useState(null)

  return (
    <Section id="gallery" title="Gallery" subtitle="Photos and certificates">
      <div className="gallery-grid">
        {data.gallery.map((item) => (
          <button
            key={item.src}
            type="button"
            className="gallery-item"
            onClick={() => setActiveImage(item)}
          >
            <img src={item.src} alt={item.title} loading="lazy" />
            <span>{item.type}</span>
          </button>
        ))}
      </div>

      {activeImage ? (
        <div
          className="modal-overlay"
          onClick={() => setActiveImage(null)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setActiveImage(null)
            }
          }}
        >
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setActiveImage(null)}>
              Close
            </button>
            <img src={activeImage.src} alt={activeImage.title} />
            <p>{activeImage.title}</p>
          </div>
        </div>
      ) : null}
    </Section>
  )
}

export default Gallery
