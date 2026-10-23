import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Photo } from '../components/ui/Photo'
import { MagneticButton } from '../components/ui/MagneticButton'
import { Compass } from '../components/ui/Brand'

export function FinalCTA({ onPlan }: { onPlan: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } })
      timeline.fromTo('.photo', { clipPath: 'inset(8% 8% 8% 8%)', scale: 1.06 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.6, ease: 'power3.out' })
        .fromTo('h2', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, .2)
        .fromTo('.final-content > .button', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, .6)
    }, ref)
    return () => context.revert()
  }, [reduced])
  return <section id="contact" ref={ref} className="final-cta" aria-labelledby="final-title">
    <Photo name="sunset" alt="The last warm light of the day stretching over an ocean horizon" /><div className="scene-shade" />
    <div className="final-content"><Compass /><p className="section-label">There is a whole world out there.</p><h2 id="final-title">YOUR NEXT<br />STORY STARTS<br />HERE.</h2><p>The world is waiting. Where will you go?</p><MagneticButton className="button-light" onClick={onPlan}>Plan your journey <ArrowUpRight size={20} /></MagneticButton><button className="text-link light" onClick={onPlan}>Talk to our travel experts <ArrowUpRight size={16} /></button></div>
  </section>
}
