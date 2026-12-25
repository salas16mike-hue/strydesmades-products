import { handles } from '../content'

export function Handles() {
  return (
    <section className="section" id={handles.id}>
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">{handles.eyebrow}</p>
          <h2>{handles.heading}</h2>
          <p className="section-intro">{handles.intro}</p>
        </header>
        <div className="card-grid">
          {handles.cards.map((card) => (
            <article className="card" key={card.title}>
              <p className="card-index">{card.index}</p>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
