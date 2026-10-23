export function Compass({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth=".7" />
    <path d="M24 5v5m0 28v5M5 24h5m28 0h5M11 11l4 4m18 18 4 4M37 11l-4 4M15 33l-4 4" stroke="currentColor" strokeWidth=".7" />
    <path d="m24 11 8 24-8-6-8 6 8-24Z" stroke="currentColor" strokeWidth="1" />
    <path d="m24 11 0 18-8 6 8-24Z" fill="currentColor" />
  </svg>
}
export function Brand() {
  return <span className="brand"><Compass /><span>ATLAS<small>THE WORLD AWAITS</small></span></span>
}
