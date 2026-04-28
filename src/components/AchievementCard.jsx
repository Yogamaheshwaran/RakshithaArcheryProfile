function medalLabel(medal) {
  if (medal === 'gold') return '1st Place'
  if (medal === 'silver') return '2nd Place'
  if (medal === 'bronze') return '3rd Place'
  if (medal === 'gold-silver') return '1st & 2nd'
  return null
}

function AchievementCard({ achievement }) {
  const label = medalLabel(achievement.medal)

  return (
    <article className="achievement-card card">
      <p className="event-title">{achievement.event}</p>
      <p className="event-result">{achievement.result}</p>
      {label ? <span className={`medal-badge ${achievement.medal}`}>{label}</span> : null}
    </article>
  )
}

export default AchievementCard
