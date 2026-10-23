import { useRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { gsap } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function MagneticButton({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  return <button ref={ref} {...props} className={`button ${className}`}
    onPointerMove={(event) => {
      if (reduced || event.pointerType !== 'mouse') return
      const r = event.currentTarget.getBoundingClientRect()
      gsap.to(event.currentTarget, { x: (event.clientX - r.left - r.width / 2) * .12, y: (event.clientY - r.top - r.height / 2) * .18, duration: .35 })
    }}
    onPointerLeave={() => { if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: .5, ease: 'power3.out' }) }}>
    {children}
  </button>
}
