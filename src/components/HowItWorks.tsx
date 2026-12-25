import { howItWorks } from '../content'

export function HowItWorks() {
  return (
    <section className="section section-alt" id={howItWorks.id}>
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2>{howItWorks.heading}</h2>
          <p className="section-intro">{howItWorks.intro}</p>
        </header>
        <ol className="steps">
          {howItWorks.steps.map((step) => (
            <li className="step" key={step.step}>
              <p className="step-label">{step.step}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
