import { Compass } from './Brand'
import { Dialog } from './Dialog'
import './recovery.css'

export function AppRecovery() {
  return <main className="app-recovery" id="main">
    <div className="app-recovery-photo" aria-hidden="true" />
    <a className="recovery-brand" href="/" aria-label="ATLAS home"><Compass /><span>ATLAS</span></a>
    <div className="app-recovery-content">
      <p className="section-label">The world is still waiting</p>
      <h1>A little pause.<br /><em>A new beginning.</em></h1>
      <p>Something interrupted this journey. Reload the page to start exploring again.</p>
      <button className="button button-light" type="button" onClick={() => window.location.reload()}>Reload the experience <span aria-hidden="true">↗</span></button>
      <a className="text-link light" href="/credits.html">Meet the people behind the imagery <span aria-hidden="true">↗</span></a>
    </div>
  </main>
}

export function DialogRecovery({ onClose, failed = false }: { onClose: () => void; failed?: boolean }) {
  return <Dialog open onClose={onClose} labelledBy="journey-recovery-title" className="journey-recovery-dialog">
    <Compass />
    <p className="dialog-eyebrow">ATLAS · The world awaits</p>
    <h2 id="journey-recovery-title">{failed ? 'A moment to reconnect.' : 'Your journey is unfolding.'}</h2>
    <p role={failed ? 'alert' : 'status'}>{failed
      ? 'We couldn’t open this part of the experience. You can keep exploring, or reload the page and try again.'
      : 'Opening the details. You can return to exploring at any time.'}</p>
    <div className="journey-recovery-actions">
      <button className="button button-dark" type="button" onClick={onClose}>Keep exploring <span aria-hidden="true">↗</span></button>
      {failed && <button className="text-link" type="button" onClick={() => window.location.reload()}>Reload page</button>}
    </div>
  </Dialog>
}
