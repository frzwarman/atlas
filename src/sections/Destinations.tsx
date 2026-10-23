import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, scrollPageTo, warmSceneImages } from '../lib/motion'
import { galleryStops, nearestGalleryStop } from '../lib/gallery'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from '../components/ui/Photo'
import { destinations } from '../data/destinations'
import type { Destination } from '../types'

export function Destinations({ onExplore }: { onExplore: (destination: Destination) => void }) {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const progress = useRef<ScrollTrigger | null>(null)
  const currentRef = useRef(0)
  const [current, setCurrent] = useState(0)
  const reduced = useReducedMotion()
  const featured = destinations.slice(0, 4)
  const last = featured.length - 1
  function updateCurrent(next: number) {
    if (currentRef.current === next) return
    currentRef.current = next
    setCurrent(next)
  }
  function positions() {
    if (!rail.current || !track.current) return []
    return galleryStops(Array.from(track.current.children) as HTMLElement[], rail.current.clientWidth, track.current.scrollWidth)
  }
  useEffect(() => {
    if (!ref.current) return
    const section = ref.current
    const stopWarming = warmSceneImages(section)
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      if (!reduced) mm.add('(min-width: 1000px) and (min-height: 780px) and (pointer: fine)', () => {
        if (!rail.current || !track.current) return
        const galleryRail = rail.current
        const galleryTrack = track.current
        section.classList.add('is-scroll-enhanced')
        galleryRail.scrollLeft = 0
        const distance = () => Math.max(0, galleryTrack.scrollWidth - galleryRail.clientWidth)
        if (distance() === 0) { section.classList.remove('is-scroll-enhanced'); return }
        let stops = galleryStops(Array.from(galleryTrack.children) as HTMLElement[], galleryRail.clientWidth, galleryTrack.scrollWidth)
        const measure = () => { stops = galleryStops(Array.from(galleryTrack.children) as HTMLElement[], galleryRail.clientWidth, galleryTrack.scrollWidth) }
        const animation = gsap.to(track.current, { x: () => -distance(), ease: 'none', onUpdate: () => updateCurrent(nearestGalleryStop(Math.abs(Number(gsap.getProperty(galleryTrack, 'x'))), stops)), scrollTrigger: {
          trigger: section, start: () => section.offsetHeight > document.documentElement.clientHeight ? 'bottom bottom' : 'top top', end: () => `+=${distance()}`, pin: true, scrub: .35, anticipatePin: 1, invalidateOnRefresh: true,
          onRefreshInit: measure,
        } })
        progress.current = animation.scrollTrigger || null
        return () => { progress.current = null; section.classList.remove('is-scroll-enhanced') }
      })
    }, ref)
    return () => { ctx.revert(); stopWarming() }
  }, [reduced])
  function goTo(next: number) {
    const stops = positions()
    const target = stops[next]
    if (target === undefined) return
    const trigger = progress.current
    if (trigger) {
      const distance = stops[stops.length - 1] || 1
      scrollPageTo(trigger.start + (trigger.end - trigger.start) * target / distance, reduced)
    }
    else if (rail.current && track.current) {
      rail.current.scrollTo({ left: target, behavior: reduced ? 'instant' : 'smooth' })
    }
    updateCurrent(next)
  }
  function navigate(direction: number) { goTo(Math.min(last, Math.max(0, currentRef.current + direction))) }
  return <section className="destinations section-padding" id="destinations" ref={ref} aria-labelledby="destination-title">
    <div className="destination-heading">
      <div><p className="section-label">03 / Places that stay with you</p><h2 id="destination-title">Extraordinary places.<br />Endless possibilities.</h2></div>
      <div className="destination-heading-aside"><p>A few places to begin.<br />A thousand ways to make them yours.</p><div className="gallery-controls"><span>0{current + 1}<span> / 0{featured.length}</span></span><button className="icon-button" onClick={() => navigate(-1)} disabled={current === 0} aria-label="Previous destination"><ArrowLeft size={20} /></button><button className="icon-button" onClick={() => navigate(1)} disabled={current === last} aria-label="Next destination"><ArrowRight size={20} /></button></div></div>
    </div>
    <div className="destination-rail" ref={rail} onScroll={() => {
      if (progress.current || !rail.current || !track.current) return
      updateCurrent(nearestGalleryStop(rail.current.scrollLeft, positions()))
    }}>
      <div className="destination-track" ref={track}>
        {featured.map((destination, i) => <button className="destination-feature" key={destination.id} onClick={() => onExplore(destination)} onFocus={event => { if (event.currentTarget.matches(':focus-visible')) goTo(i) }} data-cursor="VIEW" aria-label={`Explore ${destination.name}`}>
          <Photo name={destination.image} alt={destination.alt} sizes="(max-width: 700px) 90vw, 62vw" />
          <div className="destination-shade" /><div className="destination-top"><span>{destination.region}</span><span>{destination.coordinatesLabel}</span></div>
          <div className="destination-feature-bottom"><div><span className="destination-index">0{i + 1}</span><h3>{destination.name}</h3><p>{destination.tagline}</p></div><span className="feature-arrow"><ArrowUpRight size={28} /></span></div>
        </button>)}
      </div>
    </div>
    <div className="destination-footer"><span>Thoughtfully chosen. Personally experienced.</span><span>Explore at your own pace <ArrowRight size={16} /></span></div>
  </section>
}
