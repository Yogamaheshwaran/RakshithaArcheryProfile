import Section from './Section'

function PerformanceHighlights({ data }) {
  return (
    <Section
      id="highlights"
      title="Performance Highlights"
      subtitle="Competitive strengths and key indicators"
    >
      <div className="card-grid two-col">
        <article className="card">
          <h3>Highlights</h3>
          <ul className="icon-list">
            {data.performanceHighlights.map((item) => (
              <li key={item}>
                <span aria-hidden="true">🎯</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>Core Strengths</h3>
          <ul className="icon-list">
            {data.strengths.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✅</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  )
}

export default PerformanceHighlights
