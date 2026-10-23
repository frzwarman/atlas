import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight, MoveHorizontal, RotateCcw } from 'lucide-react'
import { destinations } from '../data/destinations'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from '../components/ui/Photo'
import type { Destination } from '../types'
import './globe.css'

const GlobeCanvas = lazy(() => import('../components/three/GlobeCanvas'))

function supportsWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2')
    if (!context) return false
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function GlobeFallback({ selected }: { selected: Destination }) {
  return <div className="atlas-globe__fallback" role="img" aria-label={`Our world. Selected destination: ${selected.name}.`}>
    <div className="atlas-globe__fallback-sphere" />
  </div>
}

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function Globe({ onExplore }: { onExplore: (destination: Destination) => void }) {
  const [selected, setSelected] = useState(destinations[0])
  const [focusRequest, setFocusRequest] = useState(0)
  const [entered, setEntered] = useState(false)
  const [active, setActive] = useState(false)
  const [webgl, setWebgl] = useState<boolean | null>(null)
  const [ready, setReady] = useState(false)
  const [compact, setCompact] = useState(() => typeof window === 'undefined' || window.innerWidth < 768)
  const section = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const selectedIndex = destinations.findIndex((destination) => destination.id === selected.id)
  const sceneReady = useCallback(() => setReady(true), [])
  const sceneFailed = useCallback(() => setWebgl(false), [])

  useEffect(() => {
    const element = section.current
    if (!element) return
    const preload = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setWebgl(supportsWebGL())
        setEntered(true)
        preload.disconnect()
      }
    }, { rootMargin: '350px' })
    let intersects = false
    const updateVisibility = () => setActive(intersects && document.visibilityState === 'visible')
    const visibility = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting
      updateVisibility()
    }, { threshold: 0 })
    preload.observe(element)
    visibility.observe(element)
    const media = window.matchMedia('(max-width: 767px)')
    const resize = () => setCompact(media.matches)
    media.addEventListener('change', resize)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      preload.disconnect()
      visibility.disconnect()
      media.removeEventListener('change', resize)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  const selectDestination = (destination: Destination) => {
    setSelected(destination)
    setFocusRequest((value) => value + 1)
  }

  return <section id="globe" ref={section} className="atlas-globe" aria-labelledby="globe-title">
    <div className="atlas-globe__heading">
      <div className="atlas-globe__eyebrow"><span /> A world of possibilities</div>
      <h2 id="globe-title">Follow your<br />curiosity.</h2>
      <p>Somewhere, a place you’ve never been<br className="atlas-globe__desktop-break" /> is waiting to feel like you.</p>
    </div>

    <div className="atlas-globe__layout">
      <div className="atlas-globe__planet-column">
        <div className="atlas-globe__planet" data-cursor="DRAG">
          <div className="atlas-globe__orbit atlas-globe__orbit--one" aria-hidden="true" />
          <div className="atlas-globe__orbit atlas-globe__orbit--two" aria-hidden="true" />
          <span className="atlas-globe__north" aria-hidden="true">N</span>
          <span className="atlas-globe__east" aria-hidden="true">E</span>
          <div className="atlas-globe__canvas" aria-hidden="true">
            {entered && webgl && !ready && <div className="atlas-globe__loading"><GlobeFallback selected={selected} /></div>}
            {entered && webgl ? <SceneBoundary fallback={<GlobeFallback selected={selected} />} onFailure={sceneFailed}>
              <Suspense fallback={null}>
                <GlobeCanvas
                  selected={selected}
                  focusRequest={focusRequest}
                  onSelect={selectDestination}
                  active={active}
                  reducedMotion={reducedMotion}
                  compact={compact}
                  onReady={sceneReady}
                />
              </Suspense>
            </SceneBoundary> : <GlobeFallback selected={selected} />}
          </div>
          <div className="atlas-globe__coordinates" aria-hidden="true">
            <span>{selected.coordinatesLabel}</span>
            <i />
          </div>
        </div>
        <div className="atlas-globe__interaction-hint">
          <span><MoveHorizontal size={15} strokeWidth={1.2} /> {webgl !== false ? 'Drag to discover. Select a destination.' : 'Choose a destination to discover more.'}</span>
          {webgl !== false && <button type="button" onClick={() => selectDestination(selected)} aria-label={`Center globe on ${selected.name}`}>
            <RotateCcw size={14} strokeWidth={1.5} /><span>Recenter</span>
          </button>}
        </div>
      </div>

      <div className="atlas-globe__destination-column">
        <div className="atlas-globe__destination-tabs" aria-label="Choose a destination">
          {destinations.map((destination) => <button
            type="button"
            key={destination.id}
            onClick={() => selectDestination(destination)}
            aria-pressed={selected.id === destination.id}
            aria-controls="globe-destination-details"
          ><span />{destination.name}</button>)}
        </div>

        <article className="atlas-globe__destination" id="globe-destination-details" aria-live="polite" aria-atomic="true">
          <div className="atlas-globe__destination-photo" key={selected.id}>
            <Photo name={selected.image} alt={selected.alt} sizes="(min-width: 900px) 32vw, 90vw" />
            <span className="atlas-globe__region">{selected.region}</span>
            <span className="atlas-globe__destination-index">{String(selectedIndex + 1).padStart(2, '0')} / 06</span>
          </div>
          <div className="atlas-globe__destination-heading">
            <h3>{selected.name}</h3>
            <span>{selected.duration}</span>
          </div>
          <p className="atlas-globe__tagline">{selected.tagline}</p>
          <p className="atlas-globe__description">{selected.description}</p>
          <button className="atlas-globe__explore" type="button" onClick={() => onExplore(selected)}>
            Explore {selected.name}<ArrowUpRight size={20} strokeWidth={1.5} />
          </button>
        </article>
      </div>
    </div>
    <div className="atlas-globe__footer"><span>Six places to begin.</span><span>Endless ways to make them your own.</span></div>
  </section>
}
