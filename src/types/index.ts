export interface Destination {
  id: string
  name: string
  region: string
  tagline: string
  description: string
  image: string
  alt: string
  coordinates: [number, number]
  coordinatesLabel: string
  duration: string
  season: string
  highlights: string[]
  itinerary: { days: string; title: string; description: string }[]
}
