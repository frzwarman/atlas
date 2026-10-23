import { useId } from 'react'
import { ArrowUpRight, Compass } from 'lucide-react'
import type { Destination } from '../../types'
import { Dialog } from './Dialog'
import { Photo } from './Photo'

interface DestinationDialogProps {
  destination: Destination | null
  onClose: () => void
  onInquire: (destination: string) => void
}

export function DestinationDialog({ destination, onClose, onInquire }: DestinationDialogProps) {
  const titleId = useId()
  return (
    <Dialog open={Boolean(destination)} onClose={onClose} labelledBy={titleId} className="atlas-destination-dialog">
      {destination && <>
        <div className="destination-dialog-hero">
          <Photo name={destination.image} alt={destination.alt} eager sizes="(max-width: 900px) 100vw, 900px" />
          <div className="destination-dialog-heading">
            <span className="dialog-eyebrow">{destination.region} <span>—</span> {destination.coordinatesLabel}</span>
            <h2 id={titleId}>{destination.name}</h2>
            <p>{destination.tagline}</p>
          </div>
        </div>
        <div className="destination-dialog-body">
          <div className="destination-dialog-intro">
            <p>{destination.description}</p>
            <dl>
              <div><dt>A little time away</dt><dd>{destination.duration}</dd></div>
              <div><dt>A beautiful time to go</dt><dd>{destination.season}</dd></div>
            </dl>
          </div>
          <div className="destination-dialog-highlights">
            <h3><Compass size={18} /> Moments to make your own</h3>
            <ul>{destination.highlights.map((highlight, index) => <li key={highlight}><span>0{index + 1}</span>{highlight}</li>)}</ul>
          </div>
          <div className="destination-dialog-itinerary">
            <div className="itinerary-heading"><h3>A possible journey</h3><span className="dialog-eyebrow">Sample itinerary</span></div>
            <p className="itinerary-note">A little inspiration. Every route, stay, and experience can be shaped around you.</p>
            <ol>{destination.itinerary.map((stop) => (
              <li key={stop.days}>
                <span>{stop.days}</span>
                <div><h4>{stop.title}</h4><p>{stop.description}</p></div>
              </li>
            ))}</ol>
          </div>
          <button className="dialog-action" type="button" onClick={() => { onClose(); onInquire(destination.name) }}>
            Make {destination.name} your next chapter <ArrowUpRight size={19} />
          </button>
        </div>
      </>}
    </Dialog>
  )
}
