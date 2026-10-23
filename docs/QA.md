# ATLAS validation record

This record separates checks already executed from checks still requiring a browser or deployed environment. Updated 23 October 2026.

## Enhancement verification — 23 October 2026

Production build/TypeScript, full ESLint, and all **18 tests** pass after the enhancement. The four added tests cover measured gallery positions, mobile gaps, endpoint clamping, and forward/reverse selection.

This pass used a temporary Vite ES-module build with dynamic imports preserved. Public paths were rewritten for local-file access; fonts and the Earth texture were embedded solely in that QA copy to avoid file-origin CORS restrictions. Production assets remain normal local files. The local HTTP server still cannot bind (`EPERM`); HTTPS delivery, real-device performance, and field Core Web Vitals remain deployment checks. Fresh navigations were used after preview rebuilds to avoid stale module references.

| Check | Evidence |
| --- | --- |
| Continuous desktop scrolling | A 22-position forward/reverse traversal found no empty pinned stages. Landscape scenes fill the 960px viewport; the former 22vh empty strip is gone. Page height stays stable when idle. |
| Gallery controls | Next/previous traverse all four destinations and disable at the correct ends. Measured Switzerland offset is 964px at 1440px desktop; counter and image stay synchronized. |
| Scene text | Thirteen forward/reverse journey samples show one readable act headline at a time. Image crossfades continue underneath sequential text reveals. |
| Resize cleanup | 1440×650 removes all three pins and restores all seven scenes to ordinary relative positioning. Returning to 1440×960 recreates three pins. |
| Reduced motion | Emulated preference removes Lenis and all pins; all seven narrative scenes retain opacity 1, ordinary positioning, and no clip mask. |
| Chapter navigation | Index opens/closes by keyboard, links navigate, reading progress updates. Section links settle 90px below the top; a fresh `#globe` URL also restores that position after fonts/pins settle. |
| Responsive layout | 320px, 390px, and 1440px checks have matching viewport/document widths. The overscaled final image is clipped at its section. Existing 768/1024px baseline checks are recorded below. |
| Mobile forms/dialogs | Empty inquiry reports four errors and focuses destination; dialog client/scroll widths match (352px at 390px). Escape returns focus. The destination close control remains visible at the bottom of a long itinerary. |
| Mobile interactions | Globe wrapper and canvas both compute `touch-action: pan-y`. Synthetic predominantly vertical testimonial swipe leaves the quote unchanged; horizontal swipe advances it. Physical-device gesture checks remain. |
| Continuous experience photography | All six image layers load near the section; selecting a category crossfades overlapping layers rather than first removing the current photograph. |
| Missing entry script | An isolated fixture with its entry removed retains the full landscape, headline, explanation, and reload link. |
| Missing dialog module | Removing the inquiry module in an isolated copy produces a recovery dialog. “Keep exploring” restores the landing page, scroll state, and focus. |
| Failed photograph | Two unavailable photo candidates fall back to the original local landscape illustration; the headline and layout remain usable. |

Normal fresh desktop runs reported no application errors. Deliberate failure fixtures produce expected resource errors. Three emits a dependency-level Clock deprecation warning; no unmeasured FPS or accessibility certification is claimed. Vite reports advisory chunk-size warnings for the entry and deferred Three bundle. The entry HTML does not preload GlobeCanvas.

Updated previews: [desktop](previews/desktop.png), [mobile](previews/mobile.png), [exploration](previews/exploration.png), [chapter index](previews/journey-index.png), [journey](previews/journey.png). The production ZIP has been rebuilt. Nothing has been published during this enhancement pass.

Motion integration references: [Lenis GSAP integration](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger), [ScrollTrigger lifecycle and refresh](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).

## Original validation — 22 October 2026

## Executed checks

| Check | Result | Evidence and scope |
| --- | --- | --- |
| `npm run build` | Passed | Executed TypeScript checking and the Vite production build for the assembled application. |
| `npm test -- src/lib/inquiry.test.ts` | Passed | 14 unit tests passed. Covers required fields, same-day returns, invalid calendar dates, past departure, reversed dates, traveler bounds, normalization, local save, unavailable storage, explicit endpoint receipt, and failed/unacknowledged submission. |
| ESLint on dialog/inquiry files | Passed | `Dialog.tsx`, `DestinationDialog.tsx`, `InquiryDialog.tsx`, `inquiry.ts`, and `inquiry.test.ts`. |
| Full-project lint | Passed | `npm run lint` completed without errors across the entire source. |
| Local HTTP preview | Blocked in the sandbox | Binding the development/preview port returned `EPERM`. This is an environment restriction, not evidence that browser interactions passed. |

The adapter tests do not contact a live service. They verify that the local-only path makes no network request, storage failure remains recoverable, and a response without `{ received: true }` cannot produce a sent state.

## Browser verification

An alternate IIFE file-based browser build was used to inspect the assembled app despite the port restriction. Fonts and the Earth texture were embedded in that temporary build to avoid local-file CORS restrictions; the production build retains normal local assets and dynamic imports. A file preview can establish layout and many interactions; it does not establish production HTTP serving, cache headers, CORS, deployed module loading, or actual inquiry delivery.

| Scenario | Expected result | Current evidence |
| --- | --- | --- |
| Fresh hero load and repeat visit | Intro is skippable, ends when the image is ready, and does not replay in the same session. | Initial load revealed the hero after image readiness; subsequent reloads in the same browser session skipped the intro. The Skip introduction button was present during the initial state. |
| Desktop navigation and section links | Destinations, experiences, story, contact, and planning actions reach their intended content. | Section targets are present. The desktop Experiences link updated the hash and scrolled its target into view; planning and destination actions were exercised in dialog tests. |
| Mobile navigation | Menu opens, traps focus, closes with its close control/Escape, and restores focus. | Passed at 390px: native dialog opens, menu links appear, Escape closes it and restores focus to Open navigation. Scroll lock is released. |
| Globe interaction | All six destinations update copy and image; WebGL selection recenters the globe; dragging remains usable. | Passed in the assembled file preview at 1440px. Native mouse dragging changed the visible hemisphere, Recenter returned Japan to the center, and clicking the Indonesia marker selected Indonesia. All six selectors produced matching heading, image, pressed state, and CTA. Enter selected Switzerland through a focused button. Desktop and 390px globe screenshots were visually inspected. No application errors were logged. |
| WebGL unavailable | Static fallback and all destination buttons remain usable. | Passed in a separate 390px browser session with an init script forcing webgl/webgl2 context creation to return null. The static Earth remained visible, the hint changed to destination selection, and Recenter was removed. All six destination selections worked; Explore Morocco opened the matching details dialog. No application errors were logged. |
| Destination details | Image, highlights, labeled sample itinerary, and planning handoff match the selected destination. | Passed at 1440px: Italy opened with the correct photograph, description, highlights, and labeled sample itinerary; its CTA opened exactly one inquiry dialog with Italy selected. The full destination screenshot was visually inspected. |
| Dialog keyboard behavior | Tab stays in the active native dialog; Escape/backdrop closes it; focus returns to its trigger. | Reverse Tab remained within the native dialog. Direct inquiry Escape restored the desktop planning trigger. The destination→inquiry transition initially lost return focus; that defect was fixed and retested: Escape now restores Discover Italy. At 390px, menu→inquiry→Escape restores Open navigation. Backdrop dismissal is implemented but was not separately exercised. |
| Inquiry validation | First invalid field receives focus and a descriptive inline error; dates and party size obey the visible rules. | Passed: incomplete prefilled inquiry showed departure/return/budget errors and focused departure; blank contact details showed name/email errors and focused name. At 390px, submitting the blank first step showed four errors and focused destination. Calendar/bounds cases passed unit tests. Native date values for the completed browser flow were entered through the input setter with input/change events because the browser CLI's date fill left them blank; physical date-picker interaction remains a device check. |
| Inquiry local completion | No request is sent; success explicitly says it has not been sent; JSON contains the submitted brief. | Passed: completed Italy brief displayed “Saved on this device. It has not been sent to ATLAS.” The success heading received focus. The localStorage record and a real downloaded JSON file were inspected and matched destination, dates, name, email, budget, and traveler count. The no-network default is covered by the adapter unit test. |
| Testimonial controls | Previous/next, direct progress controls, keyboard arrows, and touch gestures change the sample story. | Passed in a fresh browser session: Next changed 1→2, ArrowRight changed 2→3 with matching quote/image, first progress button returned 3→1, Previous wrapped 1→3. Touch handlers are implemented; a physical-device swipe check remains. |
| Reduced motion | Intro, scroll pinning, parallax, and unnecessary transitions are removed; content and actions remain available. | Passed with emulated reduced motion: zero pin spacers; all three exploration scenes and four journey acts use ordinary relative positioning. Experience keyboard selection remains usable. |
| Responsive layout | Check 1440, 1024, 768, 390, and 320 CSS pixels; no document overflow or hidden form controls. | Document width matched viewport at 1440, 1024, 768, 390, and 320px. Hero, exploration, mobile menu, mobile gallery, experience selector, globe, and credits screenshots were visually inspected. Inquiry screenshots were inspected at 1440×960 and 390×844; at 390px the dialog's scroll/client widths both measured 352px, every control fit, and the document remained 390px wide before and after inline validation. |
| Console and network | No application errors, failed required media, or missing production assets. | No application errors observed in the file preview. All inspected images and fonts load; production HTTP/cache/CORS behavior still requires deployed verification. |

## Deployment and device checks

After deploying the production output, verify direct loading, reloads, social images, canonical origin, robots, sitemap, local font loading, all image variants, and the globe texture over HTTPS. Test the configured inquiry endpoint separately with an accepted inquiry and a deliberate failure; verify actual durable receipt before describing the integration as delivering leads.

Measure the built site on a typical phone as well as desktop. Record device, browser, viewport, network conditions, and any CPU throttling with performance results. Check the main-thread trace around the pinned chapters, globe entry/exit, and dialog opening. The code caps globe DPR and reduces compact geometry, but these controls alone do not prove a 60 FPS target or good Core Web Vitals.

Check keyboard-only use and at least one screen reader in the deployed application. Native dialogs, visible focus styling, meaningful labels, and reduced-motion branches are implemented, but an automated or source review does not replace that interaction check. Retain the source and license records in [ASSETS.md](ASSETS.md), including the public globe-texture attribution.

Additional observed checks: mobile destination next control advances the native horizontal rail without document overflow. Experience tabs support ArrowUp/ArrowDown/Home/End with selected state, content updates, and focus moving together.

## Final build and publication

22 October 2026: production TypeScript/build, full-project ESLint, and all 14 tests pass. The final entry HTML was checked to ensure that it does not preload the GlobeCanvas chunk. The globe remains behind an Intersection Observer and dynamic import. Vite reports that the deferred Three chunk exceeds its uncompressed 500 KB advisory threshold. No measured FPS or field Core Web Vitals claim is made.

Sites source synchronization was attempted with the existing project identity, but Git could not resolve `git.chatgpt-team.site`. No version was uploaded or deployed. The reserved canonical origin is not a verified live site. Local source, `dist/`, and the adjacent `atlas-production.zip` are the completed deliverables.
