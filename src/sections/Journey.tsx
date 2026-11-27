import { useEffect, useRef, useState } from 'react'
import { Plane } from 'lucide-react'
import { gsap, ScrollTrigger, warmSceneImages } from '../lib/motion'
import { Photo } from '../components/ui/Photo'
import { useReducedMotion } from '../hooks/useReducedMotion'

const acts = [
  { label: 'The departure', image: 'departure', heading: 'It begins with a little courage.', text: 'A ticket. A window seat. The beautiful feeling of possibility.', alt: 'An aircraft wing above softly illuminated clouds' },
  { label: 'The discovery', image: 'iceland', heading: 'Then, the world opens up.', text: 'A landscape that stops you. A road you have never taken.', alt: 'The wild dramatic scenery of Iceland' },
  { label: 'The experience', image: 'experience', heading: 'You find something real.', text: 'A shared meal. An unexpected friendship. A different way of seeing.', alt: 'A traditional Japanese setting revealing local culture' },
  { label: 'The memory', image: 'sunset', heading: 'And take it with you. Always.', text: 'Long after you return, a part of you is still out there.', alt: 'A warm sunset over a quiet ocean horizon' },
]
export function Journey() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  useEffect(() => {
    if (!root.current) return
    const stopWarming = warmSceneImages(root.current)
    if (reduced) return stopWarming
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-height: 500px)', () => {
        const stage = root.current?.querySelector<HTMLElement>('.journey-stage')
        if (!stage) return
        const slides = gsap.utils.toArray<HTMLElement>('.journey-act')
        const progressBars = gsap.utils.toArray<HTMLElement>('.journey-progress > div')
        stage.classList.add('is-scroll-enhanced')
        gsap.set(slides.slice(1), { opacity: 0 })
        const boundaries: number[] = []
        let visibleAct = 0
        setActive(0)
        const timeline = gsap.timeline({ onUpdate: () => {
          const next = boundaries.filter(boundary => timeline.time() >= boundary).length
          if (next !== visibleAct) { visibleAct = next; setActive(next) }
          progressBars.forEach((bar, index) => {
            const start = index === 0 ? 0 : boundaries[index - 1]
            const end = boundaries[index] ?? timeline.duration()
            const progress = gsap.utils.clamp(0, 1, (timeline.time() - start) / (end - start))
            bar.style.setProperty('--act-progress', String(progress))
          })
        } })
        timeline.to({}, { duration: .4 })
        slides.slice(1).forEach((slide, index) => {
          const start = timeline.duration()
          boundaries.push(start + .5)
          timeline.to(slide, { opacity: 1, duration: 1, ease: 'none' }, start)
            .fromTo(slide.querySelector('img'), { scale: 1.08 }, { scale: 1, duration: 1.15, ease: 'none' }, start)
            // Keep a paused crossfade readable: the previous headline leaves
            // before the next one appears, while the landscape stays visible.
            .to(slides[index].querySelector('.journey-act-copy'), { opacity: 0, duration: .25, ease: 'none' }, start)
            .fromTo(slide.querySelector('.journey-act-copy'), { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: .65, ease: 'power1.out' }, start + .35)
            .to({}, { duration: .35 })
        })
        ScrollTrigger.create({ animation: timeline, trigger: stage, start: 'top top', end: () => `+=${stage.clientHeight * 2.25}`, scrub: .4, pin: true, anticipatePin: 1, invalidateOnRefresh: true })
        return () => {
          stage.classList.remove('is-scroll-enhanced')
          progressBars.forEach(bar => bar.style.removeProperty('--act-progress'))
        }
      })
      // The plane flies on every screen size, not only where scenes pin.
      mm.add('(min-width: 0px)', () => {
        gsap.to('.journey-plane', { x: () => Math.min(root.current?.clientWidth ?? 600, 1200) * .6, y: -35, rotate: 10, ease: 'none', scrollTrigger: { trigger: '.journey-intro', start: 'top bottom', end: 'bottom top', scrub: .6, invalidateOnRefresh: true } })
      })
    }, root)
    return () => { ctx.revert(); stopWarming() }
  }, [reduced])
  return <section id="journey" className={`journey ${reduced ? 'motion-reduced' : ''}`} ref={root} aria-labelledby="journey-title">
    <div className="journey-intro section-padding"><span className="section-label">04 / More than a destination</span><h2 id="journey-title">Every journey<br />has a story.</h2><p>Let this one be yours.</p><Plane className="journey-plane" size={65} strokeWidth={.8} /></div>
    <div className="journey-stage">
      {acts.map((act, i) => <article key={act.label} className="journey-act">
        <Photo name={act.image} alt={act.alt} /><div className="scene-shade" />
        <div className="journey-act-copy"><p className="section-label">Act {['I', 'II', 'III', 'IV'][i]} / {act.label}</p><h3>{act.heading}</h3><p>{act.text}</p></div>
      </article>)}
      <div className="journey-progress" aria-hidden="true">{acts.map((act, i) => <div key={act.label} className={active === i ? 'active' : ''}><span>0{i + 1}</span><i /><span>{act.label}</span></div>)}</div>
    </div>
  </section>
}
