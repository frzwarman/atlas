# ATLAS — The World Awaits

A cinematic travel frontend built with React 19, TypeScript, Vite, Tailwind CSS v4, GSAP, Lenis, Motion, and React Three Fiber. The experience moves from an Alpine opening through an interactive globe, destination stories, a four-act travel sequence, curated experiences, and a journey inquiry.

This repository contains a complete frontend. It does not include a booking engine, a CRM, or a lead-delivery backend. The default inquiry flow creates a downloadable brief and clearly explains that it has not been sent to ATLAS.

## Latest improvements

The opening landscape is visible before JavaScript loads, and the introduction no longer blocks it. Scene pinning activates only on suitable desktop viewports; ordinary readable sections are the default. A chapter index and reading-progress line let visitors move through the story at their own pace.

Scroll updates share one clock, layout refreshes are coalesced, gallery controls use measured card positions, and direct chapter links restore after layout settles. Images transition without an empty interval. Failed images and lazy dialogs have local fallbacks; a failed dialog cannot remove the landing page. Long destination dialogs retain their close control while scrolling.

The latest production build, lint, and 18 tests pass. See [verification evidence](docs/QA.md) for browser checks and their environment limits.

## Run locally

Use Node.js 22.12 or newer and npm. Vite's supported Node ranges are `^20.19.0 || >=22.12.0`.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The server binds to `127.0.0.1`; pass `--host 0.0.0.0` when deliberately testing from another device on the same network.

```sh
npm run lint
npm test
npm run build
npm run preview
```

`build` runs TypeScript checking and creates the production site in `dist/`. `preview` serves that build for verification. A fresh install requires package-registry access. Exact dependency versions and `package-lock.json` are included. The project `.npmrc` preserves the tested dependency resolution for the test runner alongside Vite 8.

## Architecture

| Location | Responsibility |
| --- | --- |
| `src/app/App.tsx` | Composes the nine chapters and coordinates destination/inquiry dialogs. |
| `src/sections/` | Hero, exploration, globe, destinations, journey, experiences, values, illustrative stories, and closing CTA. |
| `src/components/navigation/` | Adaptive desktop navigation and native mobile navigation dialog. |
| `src/components/motion/` | Lenis/GSAP clock integration and contextual desktop cursor. |
| `src/components/three/GlobeCanvas.tsx` | Earth material, atmosphere shader, geographic markers, orbit controls, and selection interpolation. |
| `src/components/ui/` | Responsive photographs, brand marks, magnetic controls, and accessible dialogs. |
| `src/data/destinations.ts` | The six destinations, geographic coordinates, imagery, highlights, and sample itineraries. |
| `src/lib/inquiry.ts` | Validation, normalized journey brief, submission adapter, and JSON download. |
| `src/lib/motion.ts` | Shared GSAP and ScrollTrigger registration. |
| `src/hooks/useReducedMotion.ts` | Responds to changes in the user's reduced-motion preference. |
| `src/styles/index.css` | Design tokens, typography, chapters, responsive layouts, and motion alternatives. |
| `public/` | Locally served photography, texture, licensed fonts, favicon, robots, and sitemap. |

The hero uses layered photography and camera-like parallax. The globe is the realtime 3D scene; no external model service or prerecorded video is needed. Globe code loads near its section, caps device pixel ratio, reduces geometry on compact layouts, and stops its render loop outside the visible page area. A static sphere and the same destination controls remain available when WebGL is unavailable or the scene fails.

GSAP contexts clean up scroll animations. Lenis advances from the GSAP ticker and forwards scroll updates to ScrollTrigger. Dialogs dispatch `atlas:dialog-open` and `atlas:dialog-close` to pause and resume smooth scrolling. Coarse-pointer devices use native scrolling. Reduced motion removes the intro, scroll pinning, parallax, magnetic movement, and unnecessary camera interpolation; content and controls retain their reading order.

Photographs have local 640/1280-pixel WebP variants, plus a 1920-pixel hero. The hero loads eagerly; other photographs load lazily. Fonts are local WOFF2 files. Keep the texture attribution and font license files when redistributing the project. See [asset provenance](docs/ASSETS.md) and the [creative implementation plan](docs/IMPLEMENTATION.md).

## Inquiry behavior and backend connection

Copy `.env.example` to `.env.local` only when configuring an endpoint. With `VITE_INQUIRY_ENDPOINT` unset, the form makes no submission network request. It saves the latest brief under the localStorage key `atlas:journey-brief`, then says:

> Your journey brief is ready. Saved on this device. It has not been sent to ATLAS.

The stored record contains the entered name, email address, destination, dates, traveler count, budget, and notes. It persists on that browser origin until overwritten or cleared; there is no automatic expiry or cross-device account. Reopening the form starts a new brief rather than restoring the stored record. Browser site-data controls can remove it; developers can also use `localStorage.removeItem('atlas:journey-brief')` in that origin's console.

When storage is unavailable, the UI explains that it could not save and still offers a JSON download. A download is a user-controlled file on the device. Neither local storage nor downloading means ATLAS received the inquiry. Sample traveler stories and sample itineraries are labeled, and collection counts are not presented as company performance metrics.

To enable real submissions, set a public endpoint URL before building:

```dotenv
VITE_INQUIRY_ENDPOINT=/api/inquiries
```

Vite embeds `VITE_` variables in browser code. Put service credentials, email API keys, and CRM secrets on the server. The frontend sends an HTTP `POST` with `Content-Type: application/json` and this typed `JourneyBrief` shape:

```json
{
  "version": 1,
  "createdAt": "2030-01-10T10:00:00.000Z",
  "fullName": "Example Traveler",
  "email": "traveler@example.com",
  "destination": "Japan",
  "startDate": "2030-04-10",
  "endDate": "2030-04-20",
  "travelers": 2,
  "budget": "$5,000–$10,000",
  "requirements": "A quiet ryokan stay."
}
```

The endpoint must validate the payload and durably accept the inquiry before returning a successful HTTP status and JSON `{ "received": true }`. Only that acknowledgement produces the received state. HTTP failures, network errors, malformed responses, and responses without that acknowledgement do not produce a delivery claim. The form keeps the user's entries and offers retry or download. It does not automatically retry requests. Closing the form aborts the browser request; cancellation does not prove the server stopped processing it.

A same-origin endpoint avoids an additional CORS setup. A separate service must explicitly allow the frontend origin. The server can forward to Supabase, an email service, or a CRM behind this contract. Add server-side validation, abuse controls, and a documented data-retention policy as part of that integration. The frontend is not an authorization boundary. Restart the development server or rebuild after changing environment variables.

## Deployment and search visibility

Deploy `dist/` to an HTTPS static host. Serve generated assets with their correct MIME types. Fingerprinted build assets can use long-lived immutable caching; let `index.html` revalidate so releases pick up new chunks. Serve the local photographs, fonts, and texture alongside the application.

The reserved canonical, Open Graph, and sitemap origin is configured as (publication is currently blocked by the build environment’s source-upload DNS restriction):

`https://atlas-world-awaits-fariz.pensieve-sup-5645.chatgpt.site`

When deploying to another origin, change these together before building:

1. `index.html`: canonical `href`, `og:url`, and the absolute `og:image` URL.
2. `public/sitemap.xml`: the homepage location.
3. `public/robots.txt`: the sitemap URL.

Only list URLs that are publicly deployed and intended for indexing. The supplied robots policy allows crawling; use hosting access controls or an appropriate `noindex` policy for a private preview. Do not assume that `robots.txt` makes a preview private. A deployment under a path prefix also needs a matching Vite `base` and prefix-aware public asset paths; the current app assumes the origin root.

Destination details currently open in dialogs and have no independent crawlable URLs. To expand into destination pages:

1. Add stable routes such as `/destinations/japan/`, driven by the existing destination data.
2. Prerender those routes, or render them on the server, so each URL returns its own heading and travel content in HTML.
3. Provide unique titles, descriptions, canonical URLs, social images, and meaningful links between pages. Keep dialog interactions as an optional enhancement to real links.
4. Add the actual routes to the sitemap and ensure direct navigation returns the correct page, not a generic missing-page response.
5. Add structured data only for real, verifiable business information. Do not encode sample stories as reviews, illustrative itineraries as bookable offers, or unverified prices and ratings.

The present landing page supplies title/description metadata, Open Graph tags, one main heading, semantic landmarks, image alternatives, robots configuration, and a homepage sitemap. It uses client-side rendering; prerendering is the next step when broader destination search visibility becomes a product requirement.

## Verification

See [QA evidence and remaining checks](docs/QA.md) for the current validation record. No FPS, Core Web Vitals, Lighthouse, or real-device performance score is claimed without measurement.
# atlas
