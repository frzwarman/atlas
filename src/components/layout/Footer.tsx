import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { Compass } from '../ui/Brand'
export function Footer({ onPlan }: { onPlan: () => void }) {
  return <footer className="footer section-padding">
    <div className="footer-top"><p>For the places you’ve dreamed of.<br />And the ones you haven’t found yet.</p><div><a href="#destinations">Destinations <ArrowUpRight size={14} /></a><a href="#experiences">Experiences <ArrowUpRight size={14} /></a><a href="#our-story">Our story <ArrowUpRight size={14} /></a><button onClick={onPlan}>Plan a journey <ArrowUpRight size={14} /></button></div></div>
    <a href="#home" className="footer-wordmark" aria-label="ATLAS, back to top"><Compass /><span>ATLAS</span><ArrowUp className="footer-up" size={35} /></a>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} ATLAS. The world awaits.</span><a href="/credits.html">Image & asset credits <ArrowUpRight size={12} /></a><span>Made for the endlessly curious.</span></div>
  </footer>
}
