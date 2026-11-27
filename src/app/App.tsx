import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigation } from '../components/navigation/Navigation'
import { Footer } from '../components/layout/Footer'
import { SmoothScroll } from '../components/motion/SmoothScroll'
import { ContextCursor } from '../components/motion/ContextCursor'
import { ErrorBoundary } from '../components/ui/ErrorBoundary'
import { DialogRecovery } from '../components/ui/Recovery'
import { Hero } from '../sections/Hero'
import { Exploration } from '../sections/Exploration'
import { Globe } from '../sections/Globe'
import { Destinations } from '../sections/Destinations'
import { Journey } from '../sections/Journey'
import { Experiences } from '../sections/Experiences'
import { About } from '../sections/About'
import { Testimonials } from '../sections/Testimonials'
import { FinalCTA } from '../sections/FinalCTA'
import { Marquee } from '../components/motion/Marquee'
import { revealOnScroll } from '../lib/motion'
import type { Destination } from '../types'

const DestinationDialog = lazy(() => import('../components/ui/DestinationDialog').then(module => ({ default: module.DestinationDialog })))
const InquiryDialog = lazy(() => import('../components/ui/InquiryDialog').then(module => ({ default: module.InquiryDialog })))

export default function App() {
  useEffect(() => { window.dispatchEvent(new Event('atlas:booted')) }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stop = revealOnScroll(document)
    return stop
  }, [])
  const [destination, setDestination] = useState<Destination | null>(null)
  const [inquiry, setInquiry] = useState(false)
  const [preferredDestination, setPreferredDestination] = useState('')
  const plan = (preferred = '') => {
    setDestination(null)
    setPreferredDestination(preferred)
    setInquiry(true)
  }
  const closeDialog = () => {
    setDestination(null)
    setInquiry(false)
  }
  return <>
    <ErrorBoundary fallback={null}><SmoothScroll /></ErrorBoundary>
    <ErrorBoundary fallback={null}><ContextCursor /></ErrorBoundary>
    <Navigation onPlan={() => plan()} />
    <main id="main">
      <Hero onExplore={setDestination} />
      <Exploration />
      <Globe onExplore={setDestination} />
      <Destinations onExplore={setDestination} />
      <Marquee />
      <Journey />
      <Experiences onPlan={plan} />
      <About />
      <Testimonials />
      <FinalCTA onPlan={() => plan()} />
    </main>
    <Footer onPlan={() => plan()} />
    {(destination || inquiry) && <ErrorBoundary key={destination?.id ?? 'inquiry'} fallback={<DialogRecovery failed onClose={closeDialog} />}>
      <Suspense fallback={<DialogRecovery onClose={closeDialog} />}>
        {destination && <DestinationDialog destination={destination} onClose={closeDialog} onInquire={plan} />}
        {inquiry && <InquiryDialog open={inquiry} initialDestination={preferredDestination} onClose={closeDialog} />}
      </Suspense>
    </ErrorBoundary>}
  </>
}
