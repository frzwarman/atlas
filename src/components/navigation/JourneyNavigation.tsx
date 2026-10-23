import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Compass } from 'lucide-react'

const chapters = [
  ['home', 'The beginning'],
  ['exploration', 'The art of exploration'],
  ['globe', 'A world of possibilities'],
  ['destinations', 'Extraordinary places'],
  ['journey', 'Every journey has a story'],
  ['experiences', 'Find your kind of journey'],
  ['our-story', 'The ATLAS philosophy'],
  ['traveler-stories', 'Stories we bring home'],
  ['contact', 'Your next chapter'],
] as const

/** Reading progress follows the document, including cinematic scroll chapters. */
export function JourneyNavigation() {
  const [active, setActive] = useState(0)
  const progress = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)
  const summary = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.current?.style.setProperty('--journey-progress', String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0))
      let index = 0
      chapters.forEach(([id], i) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= window.innerHeight * .42) index = i
      })
      setActive(current => current === index ? current : index)
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    const dismiss = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false
    }
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request, { passive: true })
    document.addEventListener('pointerdown', dismiss)
    request()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [])

  return <>
    <div className="reading-progress" ref={progress} aria-hidden="true"><span /></div>
    <details className="journey-navigation" ref={menu} onKeyDown={event => {
      if (event.key === 'Escape' && menu.current?.open) {
        event.preventDefault()
        menu.current.open = false
        summary.current?.focus()
      }
    }}>
      <summary ref={summary} aria-label={`Journey index. Currently: ${chapters[active][1]}`}>
        <Compass size={16} strokeWidth={1.2} />
        <span className="journey-navigation__current">{chapters[active][1]}</span>
        <span className="journey-navigation__count">{String(active + 1).padStart(2, '0')} / 09</span>
        <ChevronDown size={13} />
      </summary>
      <nav aria-label="Journey chapters" data-lenis-prevent>
        <p>Take the scenic route.<br /><span>Or follow your curiosity.</span></p>
        {chapters.map(([id, label], index) => <a key={id} href={`#${id}`} aria-current={active === index ? 'location' : undefined} onClick={() => {
          if (menu.current) menu.current.open = false
          summary.current?.focus({ preventScroll: true })
        }}><span>{String(index + 1).padStart(2, '0')}</span>{label}<ArrowUpRight size={14} /></a>)}
      </nav>
    </details>
  </>
}
