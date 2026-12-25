import { hero } from '../content'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <p className="eyebrow eyebrow-on-dark">{hero.eyebrow}</p>
        <h1>
          {hero.headlineLead}
          <br className="hero-break" /> {hero.headlineRest}
        </h1>
        <p className="hero-sub">{hero.subheadline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  )
}
