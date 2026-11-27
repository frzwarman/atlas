import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
// Lenis receives elapsed wall time from this ticker, including slower frames.
gsap.ticker.lagSmoothing(0)

type PageScrollController = (top: number, immediate: boolean) => void
let pageScrollController: PageScrollController | null = null

/** Keep buttons and wheel gestures on the same scroll clock. */
export function connectPageScroll(controller: PageScrollController) {
  pageScrollController = controller
  return () => {
    if (pageScrollController === controller) pageScrollController = null
  }
}

export function scrollPageTo(top: number, immediate = false) {
  if (pageScrollController) pageScrollController(top, immediate)
  else window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/** Fetch the next frames before a pinned sequence reaches the viewport. */
export function warmSceneImages(section: HTMLElement) {
  const load = () => section.querySelectorAll<HTMLImageElement>('img').forEach(image => { image.loading = 'eager' })
  if (!('IntersectionObserver' in window)) {
    load()
    return () => undefined
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return
    load()
    observer.disconnect()
  }, { rootMargin: '900px 0px' })
  observer.observe(section)
  return () => observer.disconnect()
}

/** Words rise out of a mask as each section heading enters; cards rise in a stagger. */
export function revealOnScroll(root: ParentNode) {
  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>('main h2:not([data-split])').forEach(heading => {
      const label = heading.textContent ?? ''
      heading.setAttribute('aria-label', label.replace(/\s+/g, ' ').trim())
      heading.dataset.split = ''
      const walk = (node: Node) => [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment()
          ;(child.textContent ?? '').split(/(\s+)/).forEach(part => {
            if (!part) return
            if (/^\s+$/.test(part)) { frag.append(' '); return }
            const outer = document.createElement('span'); outer.className = 'rv-w'; outer.setAttribute('aria-hidden', 'true')
            const inner = document.createElement('span'); inner.textContent = part
            outer.append(inner); frag.append(outer)
          })
          child.replaceWith(frag)
        } else if (child.nodeName !== 'BR') walk(child)
      })
      walk(heading)
      gsap.from(heading.querySelectorAll('.rv-w > span'), { yPercent: 115, rotate: 4, duration: 1, ease: 'power4.out', stagger: .07,
        scrollTrigger: { trigger: heading, start: 'top 88%', once: true } })
    })
    ScrollTrigger.batch('[data-rise]', { start: 'top 90%', once: true,
      onEnter: items => gsap.fromTo(items, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .12, overwrite: true }) })
    gsap.set('[data-rise]', { opacity: 0 })
  }, root as Element)
  return () => ctx.revert()
}

export { gsap, ScrollTrigger }
