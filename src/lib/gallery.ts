interface GalleryItem {
  offsetLeft: number
}

/** The final card stops at the rail edge, even when several cards fit onscreen. */
export function galleryStops(items: readonly GalleryItem[], viewportWidth: number, contentWidth: number) {
  const first = items[0]?.offsetLeft ?? 0
  const maximum = Math.max(0, contentWidth - viewportWidth)
  return items.map(item => Math.min(maximum, Math.max(0, item.offsetLeft - first)))
}

export function nearestGalleryStop(position: number, stops: readonly number[]) {
  return stops.reduce((nearest, stop, index) => Math.abs(stop - position) < Math.abs((stops[nearest] ?? 0) - position) ? index : nearest, 0)
}
