# ATLAS implementation plan

## Direction
An open-air travel editorial: a dramatic alpine opening, warm ivory breathing room, a dark geographic chapter, a lateral photographic gallery, and an emotional ocean closing. The six destinations are an initial curated collection, not a claim of operational agency history.

Tokens: midnight #101820, ivory #F5F1E8, forest #243C35, sand #D9C5A3, sunset #E8784D, gold #C6A772. Cormorant Garamond for expressive display typography; Manrope for functional navigation and readable body copy. Wide margins, full-bleed photography, deliberately varied scale.

The signature is a photographic mountain landscape behind enormous two-line type, with a quiet compass motif and a destination postcard at the edge. Supporting sections stay restrained so this opening and the interactive globe carry the identity.

## Build sequence
1. React 19 / TypeScript / Vite / Tailwind v4 foundation; local optimized photography and licensed fonts.
2. Accessible navigation, introductory reveal, hero camera-like parallax, and exploration transitions.
3. Lazy R3F globe with selectable geographic markers and a static fallback.
4. Desktop scroll-driven destination gallery; mobile native horizontal swiping; accessible destination dialogs.
5. Four-act scroll journey, editorial experience selector, values, sample testimonial carousel, and final CTA.
6. Inquiry dialog with typed submission adapter, inline validation, local draft confirmation, and no false delivery claims.
7. Responsive, reduced-motion, keyboard, WebGL fallback, TypeScript, lint, unit, and browser validation.
8. Package exact source and publish the owner-private Site.

## Motion
Use one GSAP/Lenis clock; scope GSAP contexts and revert them on unmount. Use scrubbing only for changing scenes and desktop lateral travel. Small controls respond immediately. No artificial loading timer. Reduced motion removes pinning, camera interpolation, parallax, and introductory blocking.

## Assets and quality
Host all imagery and textures locally. Load the hero eagerly and other photographs lazily. Lazy-load the 3D bundle on proximity; cap DPR and pause outside the viewport. Avoid decorative particle systems and unnecessary postprocessing. See ASSETS.md for third-party licenses.
