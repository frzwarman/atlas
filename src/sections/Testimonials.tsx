import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Photo } from '../components/ui/Photo'

const stories = [
  { image: 'switzerland', quote: 'We went to see the mountains. We came back seeing everything differently.', name: 'An Alpine perspective', journey: 'A sample traveler story · Switzerland', alt: 'The sunlit mountains and valleys of Switzerland' },
  { image: 'japan', quote: 'It was the moments we never could have planned that we remember most.', name: 'The beauty of the unexpected', journey: 'A sample traveler story · Japan', alt: 'Traditional buildings and a peaceful Japanese landscape' },
  { image: 'indonesia', quote: 'For the first time in a long time, we forgot to look at the clock.', name: 'A slower kind of beautiful', journey: 'A sample traveler story · Indonesia', alt: 'Green tropical islands in clear Indonesian water' },
]
export function Testimonials() {
  const [active, setActive] = useState(0)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const change = (direction: number) => setActive(current => (current + direction + stories.length) % stories.length)
  return <section id="traveler-stories" className="testimonials" aria-roledescription="carousel" aria-label="Illustrative traveler stories"
    onTouchStart={event => {
      const touch = event.touches[0]
      touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    }}
    onTouchCancel={() => { touchStart.current = null }}
    onTouchEnd={event => {
      const start = touchStart.current
      touchStart.current = null
      if (!start) return
      const touch = event.changedTouches[0]
      const x = start.x - touch.clientX
      const y = start.y - touch.clientY
      if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.5) change(x > 0 ? 1 : -1)
    }}
    onKeyDown={event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      event.preventDefault()
      change(event.key === 'ArrowRight' ? 1 : -1)
    }}>
    {stories.map((story, i) => <div className={`testimonial-image ${i === active ? 'active' : ''}`} key={story.image} aria-hidden={i !== active}><Photo name={story.image} alt={story.alt} /></div>)}
    <div className="scene-shade" />
    <div className="testimonial-content section-padding">
      <div className="testimonial-top"><p className="section-label">07 / The stories we bring home</p><span className="sample-label">Illustrative stories · not customer reviews</span></div>
      <div className="quote-content" aria-live="polite" aria-atomic="true"><span className="quote-mark" aria-hidden="true">“</span><blockquote key={active}>{stories[active].quote}</blockquote><p className="quote-name">{stories[active].name}<span>{stories[active].journey}</span></p></div>
      <div className="testimonial-controls"><span>0{active + 1} / 03</span><div className="story-dots">{stories.map((story, i) => <button key={story.name} aria-label={`Show story ${i + 1}`} aria-current={active === i ? 'true' : undefined} className={active === i ? 'active' : ''} onClick={() => setActive(i)} />)}</div><div><button className="icon-button" aria-label="Previous story" onClick={() => change(-1)}><ArrowLeft size={20} /></button><button className="icon-button" aria-label="Next story" onClick={() => change(1)}><ArrowRight size={20} /></button></div></div>
    </div>
  </section>
}
