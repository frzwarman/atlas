import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand, Compass } from '../ui/Brand'
import { JourneyNavigation } from './JourneyNavigation'

const links = [['Destinations', '#destinations'], ['Experiences', '#experiences'], ['Our story', '#our-story'], ['Contact', '#contact']]
export function Navigation({ onPlan }: { onPlan: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 60)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const dialog = menu.current
    if (!dialog || !open) return
    const previousOverflow = document.body.style.overflow
    const returnFocus = toggle.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    window.dispatchEvent(new Event('atlas:dialog-open'))
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      window.dispatchEvent(new Event('atlas:dialog-close'))
      queueMicrotask(() => {
        if (!document.querySelector('dialog[open]')) returnFocus?.focus({ preventScroll: true })
      })
    }
  }, [open])
  const close = () => setOpen(false)
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`navigation ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" aria-label="ATLAS home"><Brand /></a>
      <nav className="desktop-links" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <button className="nav-plan" onClick={onPlan}>Plan a journey <ArrowUpRight size={15} /></button>
      <button className="menu-toggle" ref={toggle} onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-menu"><Menu size={24} /></button>
      <JourneyNavigation />
    </header>
    <dialog ref={menu} id="mobile-menu" className="mobile-menu" aria-label="Navigation" onCancel={event => { event.preventDefault(); close() }} onClose={close} data-lenis-prevent>
      <div className="mobile-menu-top"><Brand /><button className="icon-button" onClick={close} aria-label="Close navigation"><X /></button></div>
      <nav aria-label="Mobile navigation">{links.map(([label, href], index) => <a key={href} href={href} onClick={close} style={{ animationDelay: `${index * .06}s` }}><span>0{index + 1}</span>{label}<ArrowUpRight /></a>)}</nav>
      <button className="button button-light" onClick={() => { close(); window.setTimeout(onPlan, 0) }}>Plan your journey <ArrowUpRight size={18} /></button>
      <div className="mobile-menu-bottom"><Compass /><p>A world waiting to be discovered.</p></div>
    </dialog>
  </>
}
