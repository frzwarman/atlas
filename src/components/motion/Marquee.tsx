const names = ['Japan', 'Switzerland', 'Iceland', 'Indonesia', 'Italy', 'Morocco']

/** Decorative destination ticker; the destinations are already listed elsewhere. */
export function Marquee() {
  const row = names.map(name => <span key={name}>{name}<i aria-hidden="true">✦</i></span>)
  return <div className="marquee" aria-hidden="true"><div className="marquee-track"><div>{row}</div><div>{row}</div></div></div>
}
