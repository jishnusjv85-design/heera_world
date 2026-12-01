import React from 'react'
import { Heart, Check, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from '../router.jsx'
import { HAPPY_HOUSE } from '../data/site.js'

export default function HappyHouse() {
  return (
    <>
      <section className="page-hero hhh-hero">
        <div className="container hhh-hero-inner">
          <img className="hhh-hero-logo" src={HAPPY_HOUSE.logo} alt="" width="120" height="120" />
          <div>
            <div className="eyebrow hero-eyebrow">A Heera World Foundation project</div>
            <h1>Heera Happy House</h1>
            <p>{HAPPY_HOUSE.tagline}</p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Two homes, one promise</div>
              <h2>30 Homes <em>&amp;</em> Ammaveedu</h2>
            </div>
            <p>{HAPPY_HOUSE.intro}</p>
          </div>

          <div className="hhh-projects">
            {HAPPY_HOUSE.projects.map((p) => (
              <article className="hhh-project" key={p.key} aria-labelledby={`hhh-${p.key}`}>
                <div className="hhh-project-visual">
                  {p.image ? (
                    <img src={p.image} alt={p.title} loading="lazy" />
                  ) : (
                    <div className="hhh-stat">
                      <img src={HAPPY_HOUSE.logo} alt="" width="64" height="64" />
                      <strong>{p.stat.value}</strong>
                      <span>{p.stat.label}</span>
                    </div>
                  )}
                </div>
                <div className="hhh-project-body">
                  <span className="hhh-num">{p.num} · {p.eyebrow}</span>
                  <h3 id={`hhh-${p.key}`}>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="check-list">
                    {p.points.map((t) => <li key={t}><Check size={16} /> {t}</li>)}
                  </ul>
                  <Link className="btn btn-green" to={p.cta.to}>{p.cta.label} <ArrowRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <div className="eyebrow eyebrow-light">Be part of Heera Happy House</div>
            <h2>Help us build homes<br /><em>and hope.</em></h2>
            <p>Every contribution, big or small, helps a family move into a safe home and keeps a mother cared for at Ammaveedu.</p>
            <div className="hero-actions">
              <Link className="btn btn-cream" to="/donations">Donate Now <Heart size={17} /></Link>
              <Link className="text-link light-link" to="/contact-us">Partner With Us <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="cta-decoration" aria-hidden="true">
            <span className="ring r1" /><span className="ring r2" /><span className="ring r3" /><span className="ring r4" />
          </div>
        </div>
      </section>
    </>
  )
}
