import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Photo } from '../components/ui/Photo'
import { useReducedMotion } from '../hooks/useReducedMotion'

const experiences = [
  { title: 'Adventure & exploration', image: 'iceland', copy: 'Glaciers. Summits. Wild places.', destination: 'Iceland', detail: 'For the wild at heart' },
  { title: 'Luxury escapes', image: 'italy', copy: 'Slow mornings. Nothing to do.', destination: 'Italy', detail: 'The pleasure of slowing down' },
  { title: 'Romantic getaways', image: 'ocean', copy: 'A quiet cove. A table for two.', destination: 'Indonesia', detail: 'Just the two of you' },
  { title: 'Cultural immersion', image: 'japan', copy: 'Meet the makers. Share the table.', destination: 'Japan', detail: 'Go a little deeper' },
  { title: 'Nature & wildlife', image: 'forest', copy: 'Living landscapes. Local guides.', destination: 'Switzerland', detail: 'A different kind of connection' },
  { title: 'Private journeys', image: 'morocco', copy: 'Your people. Your pace.', destination: 'Morocco', detail: 'Entirely, unmistakably yours' },
]
export function Experiences({ onPlan }: { onPlan: (destination?: string) => void }) {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const experience = experiences[active]
  return <section id="experiences" className="experiences section-padding" aria-labelledby="experiences-title">
    <div className="experience-heading"><p className="section-label">05 / Find your kind of extraordinary</p><h2 id="experiences-title">How do you want<br />to feel?</h2></div>
    <div className="experience-layout">
      <div className="experience-list" role="tablist" aria-label="Types of travel" aria-orientation="vertical">
        {experiences.map((item, i) => <button key={item.title} role="tab" id={`experience-tab-${i}`} aria-selected={active === i} aria-controls="experience-panel" tabIndex={active === i ? 0 : -1}
          data-rise className={`experience-item ${active === i ? 'active' : ''}`} onClick={() => setActive(i)}
          onKeyDown={event => {
            let next: number
            if (event.key === 'ArrowDown') next = (i + 1) % experiences.length
            else if (event.key === 'ArrowUp') next = (i + experiences.length - 1) % experiences.length
            else if (event.key === 'Home') next = 0
            else if (event.key === 'End') next = experiences.length - 1
            else return
            event.preventDefault(); setActive(next)
            document.getElementById(`experience-tab-${next}`)?.focus()
          }}><span>{item.title}</span><ArrowUpRight size={25} /></button>)}
      </div>
      <div id="experience-panel" className="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${active}`}>
        <div className="experience-image">
          {experiences.map((item, index) => <motion.div className="experience-image-layer" key={item.image} aria-hidden={index !== active}
            initial={false} animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 1.035 }}
            transition={{ duration: reduced ? 0 : .65, ease: [.22, .61, .36, 1] }}>
            <Photo name={item.image} alt={item.detail} sizes="(max-width: 800px) 90vw, 45vw" />
          </motion.div>)}
          <span>{experience.detail}</span>
        </div>
        <div className="experience-description"><p>{experience.copy}</p><button className="text-link" onClick={() => onPlan(experience.destination)}>Make it your journey <ArrowUpRight size={18} /></button></div>
      </div>
    </div>
  </section>
}
