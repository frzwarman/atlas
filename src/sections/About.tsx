import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { Compass } from '../components/ui/Brand'
import { useReducedMotion } from '../hooks/useReducedMotion'

const values = [
  ['Curated', 'Every detail, chosen.'],
  ['Personal', 'Built around you.'],
  ['Seamless', 'Nothing to think about.'],
  ['Unexpected', 'Beyond the obvious.'],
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
    <div className="about-heading"><h2 id="about-title">NOT JUST A TRIP.<br />A STORY WORTH<br />TELLING.</h2><div><p>Travel is a feeling.<br />We’re here to help you find it.</p></div></div>
    <div className="values">{values.map(([title, copy]) => <article key={title} data-rise><h3>{title}</h3><p>{copy}</p></article>)}</div>
    <div className="about-stats" aria-label="The initial ATLAS collection"><div><span data-count="6">06</span><p>Featured destinations</p></div><div><span data-count="6">06</span><p>Ways to experience the world</p></div><div><span>∞</span><p>Possibilities for your story</p></div></div>
  </section>
}
