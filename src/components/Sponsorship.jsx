import Section from './Section'

function Sponsorship({ data }) {
  return (
    <Section
      id="sponsorship"
      title="Sponsorship Requirements"
      subtitle="Support areas that can accelerate her progress"
      className="sponsorship"
    >
      <div className="card sponsorship-card">
        <ul className="icon-list">
          {data.sponsorshipNeeds.map((need) => (
            <li key={need}>
              <span aria-hidden="true">⭐</span>
              {need}
            </li>
          ))}
        </ul>
        <p className="objective">{data.objective}</p>
      </div>
    </Section>
  )
}

export default Sponsorship
