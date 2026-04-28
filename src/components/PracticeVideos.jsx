import Section from './Section'

function PracticeVideos({ data }) {
  const videos = data.videos || []

  return (
    <Section id="videos" title="Videos" subtitle="Hover to preview practice and tournament clips">
      {videos.length === 0 ? (
        <div className="card">
          <p className="video-empty">
            Add Rakshitha&apos;s clips in <strong>public/videos</strong> and list them in the videos
            array to show hover previews here.
          </p>
        </div>
      ) : (
        <div className="video-grid">
          {videos.map((video) => (
            <article key={video.src} className="video-card card">
              <video
                src={video.src}
                poster={video.poster}
                muted
                loop
                playsInline
                preload="metadata"
                onMouseEnter={(event) => event.currentTarget.play()}
                onMouseLeave={(event) => {
                  event.currentTarget.pause()
                  event.currentTarget.currentTime = 0
                }}
                onClick={(event) => {
                  if (event.currentTarget.paused) {
                    event.currentTarget.play()
                  } else {
                    event.currentTarget.pause()
                  }
                }}
              />
              <p>{video.title}</p>
            </article>
          ))}
        </div>
      )}
    </Section>
  )
}

export default PracticeVideos
