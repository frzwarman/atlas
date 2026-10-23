import { useEffect, useRef } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { gsap, warmSceneImages } from '../lib/motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from '../components/ui/Photo'

const worlds = [
  { image: 'ocean', title: 'Find your own horizon.', location: 'The ocean calls', alt: 'A tranquil turquoise tropical coastline' },
  { image: 'desert', title: 'Get beautifully lost.', location: 'Into the great wide open', alt: 'Golden dunes stretching toward a distant desert horizon' },
  { image: 'forest', title: 'Feel a little closer.', location: 'Return to what matters', alt: 'An atmospheric green forest full of natural light' },
]
export function Exploration() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!ref.current) return
    const stopWarming = warmSceneImages(ref.current)
    if (reduced) return stopWarming
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px) and (min-height: 700px) and (pointer: fine)', () => {
        const stage = ref.current?.querySelector<HTMLElement>('.worlds')
        if (!stage) return
        const slides = gsap.utils.toArray<HTMLElement>('.world-scene')
        stage.classList.add('is-scroll-enhanced')
        gsap.set(slides.slice(1), { clipPath: 'inset(100% 0 0 0)' })
        const timeline = gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top top', end: () => `+=${stage.clientHeight * 1.65}`, scrub: .35, pin: true, anticipatePin: 1, invalidateOnRefresh: true } })
        const boundaries = [0]
        timeline.to({}, { duration: .35 })
        slides.slice(1).forEach((slide) => {
          boundaries.push(timeline.duration() + .5)
          timeline.to(slide, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power1.inOut' })
            .fromTo(slide.querySelector('img'), { scale: 1.09 }, { scale: 1, duration: 1.3, ease: 'none' }, '<')
            .fromTo(slide.querySelector('.world-copy'), { y: 35 }, { y: 0, duration: 1, ease: 'power1.out' }, '<')
            .to({}, { duration: .3 })
        })
        timeline.eventCallback('onUpdate', () => slides.forEach((slide, index) => {
          const end = boundaries[index + 1] ?? timeline.duration()
          const progress = gsap.utils.clamp(0, 1, (timeline.time() - boundaries[index]) / (end - boundaries[index]))
          slide.style.setProperty('--scene-progress', String(progress))
        }))
        return () => {
          stage.classList.remove('is-scroll-enhanced')
          slides.forEach(slide => slide.style.removeProperty('--scene-progress'))
        }
      })
    }, ref)
    return () => { ctx.revert(); stopWarming() }
  }, [reduced])
  return <section id="exploration" ref={ref} className={`exploration ${reduced ? 'motion-reduced' : ''}`} aria-labelledby="exploration-title">
    <div className="exploration-intro section-padding">
      <p className="section-label"><span>01 / The art of exploration</span><ArrowDownRight size={22} /></p>
      <h2 id="exploration-title">Some journeys change<br />your location.</h2>
      <div className="exploration-bottom"><span className="small-compass">↗</span><p>Others change the way<br />you see the world.</p><p className="body-copy">We believe the best journeys move you.<br />Beyond the familiar. Into the extraordinary.<br />And a little closer to yourself.</p></div>
    </div>
    <div className="worlds">
      {worlds.map((world, i) => <article className="world-scene" key={world.image}>
        <Photo name={world.image} alt={world.alt} /><div className="scene-shade" />
        <div className="world-copy"><p className="section-label">{world.location}</p><h3>{world.title}</h3><span className="world-position">0{i + 1} <i /> 03</span></div>
      </article>)}
    </div>
  </section>
}
