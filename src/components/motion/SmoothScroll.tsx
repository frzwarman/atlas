import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { connectPageScroll, gsap, ScrollTrigger } from '../../lib/motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function SmoothScroll() {
  const reduced = useReducedMotion()
  const initialLocationHandled = useRef(false)
  useEffect(() => {
    let disposed = false
    let refreshing = false
    let refreshTimer = 0
    let bodyWidth = document.body.offsetWidth
    let bodyHeight = document.body.offsetHeight
    let lenis: Lenis | null = null
    let disconnectScroll: (() => void) | undefined
    const pointer = window.matchMedia('(pointer: fine)')
    const configure = () => {
      disconnectScroll?.()
      lenis?.destroy()
      lenis = null
      if (reduced || !pointer.matches) return
      lenis = new Lenis({ duration: .85, smoothWheel: true, syncTouch: false, anchors: true, stopInertiaOnNavigate: true })
      lenis.on('scroll', ScrollTrigger.update)
      disconnectScroll = connectPageScroll((top, immediate) => lenis?.scrollTo(top, { immediate, duration: .8 }))
      if (document.querySelector('dialog[open]')) lenis.stop()
    }
    configure()
    pointer.addEventListener('change', configure)
    const update = (time: number) => lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    const stop = () => lenis?.stop()
    const start = () => queueMicrotask(() => {
      // A destination dialog may close in the same commit that opens an inquiry.
      if (!disposed && !document.querySelector('dialog[open]')) lenis?.start()
    })
    window.addEventListener('atlas:dialog-open', stop)
    window.addEventListener('atlas:dialog-close', start)
    const scheduleRefresh = () => {
      if (disposed || refreshing) return
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => {
        if (!disposed) ScrollTrigger.refresh(true)
      }, 160)
    }
    const beforeRefresh = () => { refreshing = true }
    const afterRefresh = () => {
      // Pin spacers change body height during refresh. Record their final size so
      // the observer cannot recursively refresh in response to our own writes.
      bodyWidth = document.body.offsetWidth
      bodyHeight = document.body.offsetHeight
      lenis?.resize()
      refreshing = false
    }
    ScrollTrigger.addEventListener('refreshInit', beforeRefresh)
    ScrollTrigger.addEventListener('refresh', afterRefresh)
    const resize = new ResizeObserver(() => {
      const width = document.body.offsetWidth
      const height = document.body.offsetHeight
      if (refreshing || (width === bodyWidth && height === bodyHeight)) return
      bodyWidth = width
      bodyHeight = height
      scheduleRefresh()
    })
    resize.observe(document.body)
    const onImageLoad = (event: Event) => { if (event.target instanceof HTMLImageElement) scheduleRefresh() }
    const onVisible = () => { if (!document.hidden) scheduleRefresh() }
    document.addEventListener('load', onImageLoad, true)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('pageshow', scheduleRefresh)
    // A URL fragment can arrive before React has created its target. Restore it
    // after fonts and pin geometry settle, unless the reader has already acted.
    const cancelInitialJump = () => { initialLocationHandled.current = true }
    const inputEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const
    inputEvents.forEach(event => window.addEventListener(event, cancelInitialJump, { once: true, passive: true }))
    document.fonts.ready.then(() => {
      if (disposed) return
      if (initialLocationHandled.current || !window.location.hash) { scheduleRefresh(); return }
      initialLocationHandled.current = true
      let id: string
      try { id = decodeURIComponent(window.location.hash.slice(1)) } catch { return }
      const target = document.getElementById(id)
      if (!target) return
      ScrollTrigger.refresh()
      if (lenis) lenis.scrollTo(target, { immediate: true })
      else {
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - padding, behavior: 'instant' })
      }
    })
    return () => {
      disposed = true
      inputEvents.forEach(event => window.removeEventListener(event, cancelInitialJump))
      window.clearTimeout(refreshTimer)
      resize.disconnect()
      pointer.removeEventListener('change', configure)
      ScrollTrigger.removeEventListener('refreshInit', beforeRefresh)
      ScrollTrigger.removeEventListener('refresh', afterRefresh)
      document.removeEventListener('load', onImageLoad, true)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('pageshow', scheduleRefresh)
      gsap.ticker.remove(update)
      window.removeEventListener('atlas:dialog-open', stop)
      window.removeEventListener('atlas:dialog-close', start)
      disconnectScroll?.()
      lenis?.destroy()
    }
  }, [reduced])
  return null
}
