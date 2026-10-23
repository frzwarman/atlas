import { describe, expect, it } from 'vitest'
import { galleryStops, nearestGalleryStop } from './gallery'

describe('gallery navigation geometry', () => {
  it('uses measured mobile gaps and clamps the final card to the rail edge', () => {
    const stops = galleryStops([{ offsetLeft: 0 }, { offsetLeft: 350 }, { offsetLeft: 700 }, { offsetLeft: 1050 }], 366, 1382)
    expect(stops).toEqual([0, 350, 700, 1016])
    expect(nearestGalleryStop(1016, stops)).toBe(3)
  })

  it('preserves actual desktop card positions instead of equal progress fractions', () => {
    expect(galleryStops([{ offsetLeft: 60 }, { offsetLeft: 1024 }, { offsetLeft: 1988 }, { offsetLeft: 2952 }], 1280, 3828)).toEqual([0, 964, 1928, 2548])
  })

  it('selects the nearest visible destination while scrolling in either direction', () => {
    const stops = [0, 964, 1928, 2548]
    expect(nearestGalleryStop(1700, stops)).toBe(2)
    expect(nearestGalleryStop(1000, stops)).toBe(1)
    expect(nearestGalleryStop(-100, stops)).toBe(0)
    expect(nearestGalleryStop(5000, stops)).toBe(3)
  })

  it('handles a gallery that fits and an empty collection', () => {
    expect(galleryStops([{ offsetLeft: 10 }, { offsetLeft: 90 }], 400, 200)).toEqual([0, 0])
    expect(nearestGalleryStop(0, [])).toBe(0)
  })
})
