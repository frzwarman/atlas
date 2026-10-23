import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { Compass } from '../components/ui/Brand'
import { useReducedMotion } from '../hooks/useReducedMotion'

const values = [
  ['Expertly curated', 'Places with character. People with stories. Every detail chosen with care, from your first arrival to your last unforgettable evening.'],
  ['Designed around you', 'No two travelers are alike. Your interests, your rhythm, and your idea of extraordinary are where we begin.'],
  ['Seamless experiences', 'The connections, the transfers, the little things. Thoughtful planning gives you the freedom to be completely present.'],
  ['Extraordinary destinations', 'Look beyond the obvious. Find the hidden corners and fresh perspectives that turn a beautiful place into a personal discovery.'],
]
export function About() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach(element => {
        const target = Number(element.dataset.count)
        const counter = { value: 0 }
        gsap.to(counter, { value: target, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true }, onUpdate: () => { element.textContent = String(Math.round(counter.value)).padStart(2, '0') } })
      })
    }, ref)
    return () => ctx.revert()
  }, [reduced])
  return <section className="about section-padding" id="our-story" ref={ref} aria-labelledby="about-title">
    <div className="about-top"><p className="section-label">06 / The ATLAS philosophy</p><Compass /></div>
    <div className="about-heading"><h2 id="about-title">NOT JUST A TRIP.<br />A STORY WORTH<br />TELLING.</h2><div><p>Travel is a feeling.<br />We’re here to help you find it.</p><p className="body-copy">The anticipation before you leave. The wonder when you arrive. The stories you tell for years. We design journeys around those moments, with curiosity at the heart of everything.</p></div></div>
    <div className="values">{values.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <div className="about-stats" aria-label="The initial ATLAS collection"><div><span data-count="6">06</span><p>Featured destinations</p></div><div><span data-count="6">06</span><p>Ways to experience the world</p></div><div><span>∞</span><p>Possibilities for your story</p></div><p className="stats-note">Our initial collection.<br />Not company performance metrics.</p></div>
  </section>
}
