import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, MoveUpRight, X } from 'lucide-react'
import { gsap } from '../lib/motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from '../components/ui/Photo'
import { Compass } from '../components/ui/Brand'
import { destinations } from '../data/destinations'
import type { Destination } from '../types'

export function Hero({ onExplore }: { onExplore: (destination: Destination) => void }) {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [intro, setIntro] = useState(() => {
    try { return !sessionStorage.getItem('atlas-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
  })
  const finishIntro = () => {
    setIntro(false)
    try { sessionStorage.setItem('atlas-intro', 'seen') } catch { /* Session memory is optional. */ }
  }
  useEffect(() => {
    if (!intro || reduced) return
    // This is a brand flourish over an already usable hero, never a loading gate.
    try { sessionStorage.setItem('atlas-intro', 'seen') } catch { /* Optional. */ }
    const animation = gsap.timeline({ onComplete: () => setIntro(false) })
      .fromTo('.intro-wordmark i', { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power2.out' })
      .to('.intro', { opacity: 0, y: -8, duration: .35 })
    return () => { animation.kill() }
  }, [intro, reduced])
  useEffect(() => {
    const element = root.current
    if (!element || reduced) return
    const context = gsap.context(() => {
      if (window.scrollY < element.offsetHeight) {
        gsap.fromTo('.hero-line span', { yPercent: 65 }, { yPercent: 0, duration: 1.05, stagger: .12, ease: 'power4.out' })
        gsap.fromTo('.hero-description, .hero-actions', { opacity: .5, y: 12 }, { opacity: 1, y: 0, duration: .8, stagger: .1 })
        gsap.fromTo('.hero-photo', { scale: 1.055 }, { scale: 1, duration: 2.2, ease: 'power2.out' })
      }
      const media = gsap.matchMedia()
      media.add('(min-width: 900px) and (pointer: fine)', () => {
        gsap.to('.hero-photo', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: .3 } })
        gsap.to('.hero-content', { y: 55, ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: .3 } })
        const photo = element.querySelector('.hero-photo-wrap')
        const moveX = gsap.quickTo(photo, 'x', { duration: 1, ease: 'power2.out' })
        const moveY = gsap.quickTo(photo, 'y', { duration: 1, ease: 'power2.out' })
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          moveX((event.clientX / element.clientWidth - .5) * 10)
          moveY((event.clientY / window.innerHeight - .5) * 6)
        }
        const reset = () => { moveX(0); moveY(0) }
        element.addEventListener('pointermove', move, { passive: true })
        element.addEventListener('pointerleave', reset)
        return () => {
          element.removeEventListener('pointermove', move)
          element.removeEventListener('pointerleave', reset)
        }
      })
    }, element)
    return () => context.revert()
  }, [reduced])
  return <>
    {intro && !reduced && <div className="intro" aria-label="The world awaits">
      <div className="intro-wordmark"><Compass /><span>The world awaits.</span><i /></div>
      <button onClick={finishIntro} aria-label="Skip introduction"><X size={15} /></button>
    </div>}
    <section id="home" className="hero" ref={root}>
      <div className="hero-photo-wrap"><Photo name="hero-mountains" alt="Sunlight falling on dramatic green ridges in the Dolomites" className="hero-photo" sizes="(max-width: 600px) 900px, 100vw" eager /></div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-kicker"><span /> For the endlessly curious</p>
        <h1><span className="hero-line"><span>BEYOND</span></span><span className="hero-line"><span>THE ORDINARY.</span></span></h1>
        <div className="hero-copy-row">
          <p className="hero-description">Extraordinary journeys. Unforgettable stories.<br />A world waiting to be discovered.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#globe">Explore the world <ArrowUpRight size={19} /></a>
            <a className="text-link light" href="#our-story">Discover our story <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <a className="scroll-cue" href="#exploration"><span className="scroll-circle"><ArrowDown size={18} /></span><span>Scroll to<br />discover</span></a>
        <div className="hero-location"><span className="location-dot" /><span>Somewhere you'd rather be.<small>The Dolomites, Italy · 46°29′ N 11°51′ E</small></span></div>
        <button className="hero-postcard" onClick={() => onExplore(destinations[4])} aria-label="Discover Italy">
          <Photo name="italy" alt="" sizes="100px" /><span>This could be your next chapter.<strong>A little further. A little freer.</strong></span><MoveUpRight size={24} />
        </button>
      </div>
      <div className="hero-side-note" aria-hidden="true">EST. FOR THE EXPLORER IN YOU</div>
    </section>
  </>
}
