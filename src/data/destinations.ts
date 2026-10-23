import type { Destination } from '../types'

export const destinations: Destination[] = [
  {
    id: 'japan', name: 'Japan', region: 'East Asia', tagline: 'Beauty in every detail.',
    description: 'Where timeless traditions meet tomorrow. Follow lantern-lit lanes in Kyoto, find stillness in mountain temples, and discover the extraordinary in the everyday.',
    image: 'japan', alt: 'Traditional Japanese architecture with a mountain backdrop',
    coordinates: [35.68, 139.69], coordinatesLabel: '35°41′ N · 139°41′ E',
    duration: '10–14 days', season: 'Spring & autumn',
    highlights: ['A private tea ceremony in Kyoto', 'An overnight stay in a mountain ryokan', 'Tokyo through the eyes of a local'],
    itinerary: [
      { days: 'Days 1–4', title: 'Tokyo, at your own pace', description: 'Hidden galleries, neighborhood food walks, and a day exploring the city with a local host.' },
      { days: 'Days 5–7', title: 'The quieter side of Japan', description: 'Travel by rail to Hakone for forest walks, hot springs, and a traditional ryokan stay.' },
      { days: 'Days 8–12', title: 'Tradition, beautifully alive', description: 'Discover Kyoto gardens, artisan workshops, and the ancient paths around Nara.' },
    ],
  },
  {
    id: 'switzerland', name: 'Switzerland', region: 'Central Europe', tagline: 'Above the ordinary.',
    description: 'Alpine air. Mirror-still lakes. A slower kind of spectacular. Discover mountain villages, panoramic rail journeys, and days that leave plenty of room to wander.',
    image: 'switzerland', alt: 'Snow-covered peaks and a winding glacier in the Jungfrau region of Switzerland',
    coordinates: [46.82, 8.23], coordinatesLabel: '46°49′ N · 8°14′ E', duration: '7–10 days', season: 'Summer & winter',
    highlights: ['Panoramic rail through the Alps', 'A private mountain picnic', 'Lakeside stays with a view'],
    itinerary: [
      { days: 'Days 1–3', title: 'Lakeside beginnings', description: 'Arrive in Lucerne, explore its old town, and cruise the lake beneath the mountains.' },
      { days: 'Days 4–6', title: 'Into the high country', description: 'Follow scenic railways to the Bernese Oberland for walks and small Alpine villages.' },
      { days: 'Days 7–9', title: 'The Matterhorn moment', description: 'Finish in Zermatt with mountain views, local cuisine, and a day entirely your own.' },
    ],
  },
  {
    id: 'iceland', name: 'Iceland', region: 'Northern Europe', tagline: 'Beyond imagination.',
    description: 'A place that reminds you how extraordinary our planet can be. Black sand, glacial blue, and landscapes shaped by fire. Follow the road less traveled.',
    image: 'iceland', alt: 'Skógafoss waterfall cascading below a sunlit sky in Iceland',
    coordinates: [64.96, -19.02], coordinatesLabel: '64°58′ N · 19°01′ W', duration: '8–12 days', season: 'Year-round',
    highlights: ['A guided glacier walk', 'Geothermal bathing beneath open skies', 'The wild beauty of the south coast'],
    itinerary: [
      { days: 'Days 1–2', title: 'A northern welcome', description: 'Explore Reykjavík and ease into the journey with a geothermal lagoon visit.' },
      { days: 'Days 3–6', title: 'Land of contrasts', description: 'Travel the south coast through waterfalls, black sand beaches, and glacier country.' },
      { days: 'Days 7–10', title: 'Follow your curiosity', description: 'Explore quieter peninsulas and return to the capital with room for spontaneous stops.' },
    ],
  },
  {
    id: 'indonesia', name: 'Indonesia', region: 'Southeast Asia', tagline: 'Discover paradise.',
    description: 'An archipelago of possibility. Wake to the jungle, sail into turquoise coves, and meet the people whose traditions make these islands unforgettable.',
    image: 'indonesia', alt: 'Lush tropical islands surrounded by turquoise Indonesian water',
    coordinates: [-8.65, 115.22], coordinatesLabel: '8°39′ S · 115°13′ E', duration: '10–14 days', season: 'April–October',
    highlights: ['A slow morning in the rice terraces', 'Island sailing and reef snorkeling', 'A Balinese cooking experience'],
    itinerary: [
      { days: 'Days 1–4', title: 'The heart of Bali', description: 'Settle into Ubud with forest walks, village visits, and time to unwind.' },
      { days: 'Days 5–8', title: 'An island rhythm', description: 'Discover the quieter coast and explore reefs with a locally guided snorkeling trip.' },
      { days: 'Days 9–12', title: 'Beyond the horizon', description: 'Add a small-boat journey through the islands, shaped around your interests.' },
    ],
  },
  {
    id: 'italy', name: 'Italy', region: 'Southern Europe', tagline: 'The art of living well.',
    description: 'Long lunches, sun-warmed piazzas, and beauty around every corner. Find your Italy in the countryside, along the coast, and at the table.',
    image: 'italy', alt: 'Positano nestled into the steep Amalfi Coast above the Mediterranean',
    coordinates: [43.77, 11.25], coordinatesLabel: '43°46′ N · 11°15′ E', duration: '8–12 days', season: 'April–October',
    highlights: ['A Tuscan farmhouse kitchen', 'Art walks with local guides', 'A leisurely Mediterranean boat day'],
    itinerary: [
      { days: 'Days 1–3', title: 'The beauty of Florence', description: 'Discover art, craftsmanship, and neighborhood restaurants with local recommendations.' },
      { days: 'Days 4–6', title: 'Under the Tuscan sun', description: 'Stay in the countryside with cooking, hilltop villages, and unhurried afternoons.' },
      { days: 'Days 7–10', title: 'Coastal days', description: 'Follow the coast for seaside towns, local food, and a day on the water.' },
    ],
  },
  {
    id: 'morocco', name: 'Morocco', region: 'North Africa', tagline: 'A world of wonder.',
    description: 'From the intricate courtyards of Marrakech to the vast silence of the Sahara. Discover a country of vibrant craft, generous hospitality, and shifting horizons.',
    image: 'morocco', alt: 'Warm sand dunes and atmospheric Moroccan landscape',
    coordinates: [31.63, -7.98], coordinatesLabel: '31°38′ N · 7°59′ W', duration: '8–12 days', season: 'Spring & autumn',
    highlights: ['Marrakech with a local storyteller', 'An Atlas Mountains village walk', 'A night beneath Saharan stars'],
    itinerary: [
      { days: 'Days 1–3', title: 'Inside the medina', description: 'Explore Marrakech from a quiet riad, discovering gardens, souks, and local cooking.' },
      { days: 'Days 4–6', title: 'Across the Atlas', description: 'Travel through mountain passes, stopping in villages and historic kasbahs.' },
      { days: 'Days 7–9', title: 'The desert, after dark', description: 'Spend an evening in the dunes and a night under the vast desert sky.' },
    ],
  },
]
