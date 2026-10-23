import { useState, type CSSProperties } from 'react'

// An original, local illustration keeps the composition intact even when every
// photographic candidate fails. It deliberately does not impersonate a place.
const landscapeFallback = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 853"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#718f91"/><stop offset="1" stop-color="#d9c5a3"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h1280v853H0z"/><circle cx="925" cy="225" r="75" fill="#e6d7b8"/><path d="M0 600 290 240 580 580 820 330 1280 680V853H0Z" fill="#667c73"/><path d="m0 700 380-320 345 340 230-225 325 205v153H0Z" fill="#3f5b53"/><path d="m0 790 300-190 420 253H0Zm450 63 485-200 345 95v105Z" fill="#243c35"/></svg>')}`
interface PhotoProps {
  name: string
  alt: string
  className?: string
  eager?: boolean
  sizes?: string
  style?: CSSProperties
}
export function Photo({ name, alt, className = '', eager, sizes = '100vw', style }: PhotoProps) {
  const hero = name === 'hero-mountains'
  const [failed, setFailed] = useState<{ name: string; stage: number } | null>(null)
  const stage = failed?.name === name ? failed.stage : 0
  return <img
    className={`photo ${className}`}
    src={stage === 2 ? landscapeFallback : `/images/${name}-${stage === 1 ? 640 : 1280}.webp`}
    srcSet={stage === 0 ? `/images/${name}-640.webp 640w, /images/${name}-1280.webp 1280w${hero ? `, /images/${name}-1920.webp 1920w` : ''}` : undefined}
    sizes={sizes} alt={stage === 2 && alt ? `Landscape illustration. Photograph unavailable: ${alt}` : alt} loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : 'auto'} decoding="async"
    width={hero ? 1920 : 1280} height={hero ? 1280 : 853} style={style}
    onError={() => { if (stage < 2) setFailed({ name, stage: stage + 1 }) }}
  />
}
