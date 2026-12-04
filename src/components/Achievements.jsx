const highlights = [
  {
    number: '01',
    title: 'Recognition',
    description: 'Add an award, certification, or public mention that matters to you.',
  },
  {
    number: '02',
    title: 'Work shipped',
    description: 'Share a launch, milestone, or result you are proud to have delivered.',
  },
  {
    number: '03',
    title: 'Community',
    description: 'Highlight an open-source contribution, talk, or community effort.',
  },
]

function Achievements() {
  return (
    <section className="achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="achievements-layout">
        <div className="achievement-intro">
          <span className="eyebrow">Along the way</span>
          <h2 className="section-heading" id="achievements-title">Small steps.<br /><em>Real progress.</em></h2>
          <p className="section-copy">
            The milestones that make the work meaningful, from a first launch to a generous collaboration.
          </p>
        </div>
        <ol className="achievement-list">
          {highlights.map((highlight) => (
            <li key={highlight.number}>
              <span className="achievement-number">{highlight.number}</span>
              <div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Achievements