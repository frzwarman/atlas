import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function ContextCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const move = (event: PointerEvent) => {
      const cursor = ref.current
      if (!cursor) return
      const target = (event.target as Element).closest<HTMLElement>('[data-cursor]')
      cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`
      cursor.classList.toggle('visible', !!target)
      cursor.textContent = target?.dataset.cursor || ''
    }
    const hide = () => ref.current?.classList.remove('visible')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    window.addEventListener('scroll', hide, { passive: true })
    window.addEventListener('blur', hide)
    window.addEventListener('atlas:dialog-open', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
      window.removeEventListener('scroll', hide)
      window.removeEventListener('blur', hide)
      window.removeEventListener('atlas:dialog-open', hide)
      hide()
    }
  }, [reduced])
  return <div ref={ref} className="context-cursor" aria-hidden="true" />
}
