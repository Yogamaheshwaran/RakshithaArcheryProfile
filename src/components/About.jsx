import Section from './Section'

function About({ data }) {
  return (
    <Section
      id="about"
      title="About the Athlete"
      subtitle="Athlete overview and competitive journey"
    >
      <div className="card-grid two-col">
        <article className="card">
          <h3>Athlete Overview</h3>
          <p>{data.athleteOverview}</p>
        </article>
        <article className="card">
          <h3>Career Summary</h3>
          <p>{data.careerSummary}</p>
        </article>
      </div>
    </Section>
  )
}

export default About
