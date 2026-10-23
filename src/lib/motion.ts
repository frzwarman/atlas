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

export { gsap, ScrollTrigger }
