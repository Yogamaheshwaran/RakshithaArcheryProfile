import { useState } from 'react'
import AchievementCard from './AchievementCard'
import Section from './Section'

function Achievements({ data }) {
  const years = Object.keys(data.achievements).sort((a, b) => Number(b) - Number(a))
  const [openYears, setOpenYears] = useState(() =>
    years.reduce((acc, year, index) => ({ ...acc, [year]: index === 0 }), {})
  )

  const toggleYear = (year) => {
    setOpenYears((prev) => ({ ...prev, [year]: !prev[year] }))
  }

  return (
    <Section
      id="achievements"
      title="Achievements"
      subtitle="State and national milestones grouped by year"
    >
      <div className="timeline">
        {years.map((year) => (
          <div key={year} className="year-group card">
            <button type="button" className="year-toggle" onClick={() => toggleYear(year)}>
              <span>{year}</span>
              <span>{openYears[year] ? '−' : '+'}</span>
            </button>
            {openYears[year] ? (
              <div className="achievement-list">
                {data.achievements[year].map((achievement) => (
                  <AchievementCard key={`${year}-${achievement.event}`} achievement={achievement} />
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Achievements
