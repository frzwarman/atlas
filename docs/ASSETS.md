# ATLAS asset provenance

Verified and downloaded on 20 October 2026. All production imagery, fonts, and the globe texture are served from this project's `public` directory. The application does not depend on live image or font URLs.

## Photography

The photographs below were individually verified on their original Unsplash pages as available under the [Unsplash License](https://unsplash.com/license). That license permits downloading, modifying, and using the images in commercial and noncommercial projects. Attribution is appreciated but not mandatory. Do not sell unmodified image copies or compile these images into a competing image service. The license does not separately grant rights to identifiable people, trademarks, or copyrighted works visible within photographs; these selections focus on landscapes and architecture rather than identifiable people or brand marks.

Files use the pattern `/images/{name}-{width}.webp`. Each image has 640- and 1280-pixel versions; the mountain hero additionally has a 1920-pixel version. Sources were resized and, for some compositions, cropped and encoded as WebP. Source pixels are not AI generated.

| Local name | Subject and photographer | Original source | Image CDN identifier |
| --- | --- | --- | --- |
| `hero-mountains` | Sunrise on the Seceda ridge, Dolomites, Italy — Justin Luebke | [Original photograph](https://unsplash.com/photos/sunrise-behind-the-mountain-nMdaUdsswl4) | `photo-1502464229295-67f6289dddfc` |
| `japan` | Chureito Pagoda and Mount Fuji, Japan — Manuel Cosentino | [Original photograph](https://unsplash.com/photos/chureito-pagoda-and-mount-fuji-n--CMLApjfI) | `photo-1528164344705-47542687000d` |
| `switzerland` | Jungfrau peak, Swiss Alps — allPhoto Bangkok | [Original photograph](https://unsplash.com/photos/a-snowy-mountain-landscape-ZmSgK89kzFI) | `photo-1662950997384-1e3ed14e1217` |
| `iceland` | Skógafoss, Iceland — Piotr Krajewski | [Original photograph](https://unsplash.com/photos/the-sun-is-setting-over-a-waterfall-in-the-mountains-1UEpUreEMkw) | `photo-1671273257845-a6032cdbec6d` |
| `indonesia` | Kelingking Beach, Nusa Penida, Indonesia — Paolo Nicolello | [Original photograph](https://unsplash.com/photos/aerial-photo-of-green-dense-island-in-teal-calm-body-of-water-at-daytime-wFAyfupS6SE) | `photo-1532253240322-146d5987f692` |
| `morocco`, `desert` | Sahara dunes in Morocco — Ash Hayes | [Original photograph](https://unsplash.com/photos/brown-sand-dunes-under-blue-sky-during-daytime-X9qB9UUgssQ) | `photo-1592782480535-847fa6dbff97` |
| `italy` | Positano, Amalfi Coast, Italy — Ahmet Yüksek | [Original photograph](https://unsplash.com/photos/coastal-town-nestled-into-steep-mountains-with-ocean-in-foreground-dis_sHK2oQM) | `photo-1781147049036-385ae99b9aaa` |
| `ocean` | Palm shadows along the coast of Vilufushi, Maldives — Mohamed Alaau | [Original photograph](https://unsplash.com/photos/an-aerial-view-of-a-tropical-island-with-palm-trees-dFyi9Mxd4g4) | `photo-1678543736046-45ac8ad142f7` |
| `forest` | Arashiyama bamboo grove, Kyoto, Japan — Eleonora Albasi | [Original photograph](https://unsplash.com/photos/bamboo-trees-scenery-fSAyrw46Tx4) | `photo-1540999758994-161f2ee6e1c8` |
| `departure` | Aircraft wing above clouds through a cabin window — Fujiphilm | [Original photograph](https://unsplash.com/photos/airplane-wing-seen-through-a-window-above-clouds-urxZWrZiTrw) | `photo-1757865579141-4cde5cf8ea0c` |
| `experience` | Fushimi Inari Taisha torii gates, Kyoto, Japan — Jeremy Goldberg | [Original photograph](https://unsplash.com/photos/10000-gates-AiC8MRukmBg) | `photo-1527974189302-bce3f5d264c4` |
| `sunset` | Ocean sunset in San Diego, United States — Braden Jarvis | [Original photograph](https://unsplash.com/photos/sunset-on-ocean-ih5Kq0XowwY) | `photo-1516326955207-c992510b289f` |

The `desert` filenames deliberately reuse the Morocco photograph for narrative continuity. The ocean and sunset photographs illustrate mood and should not be labeled as a different geographical destination.

## Earth texture

- File: `/textures/earth-day.jpg`
- Resolution: 2048 × 1024, equirectangular projection.
- Creator: Solar System Scope / INOVE.
- [Source and license declaration](https://www.solarsystemscope.com/textures/).
- [Original 2K download](https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg).
- License: [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).
- Modification: re-encoded as JPEG at quality 0.85; geographic content and dimensions preserved.
- Source provenance: Solar System Scope describes its Earth textures as assembled from geographic data and NASA Blue Marble imagery. This is the Solar System Scope derivative, not a claim that all NASA-branded material is unrestricted.
- Required public attribution: **Earth texture: Solar System Scope / INOVE, CC BY 4.0. Re-encoded for ATLAS.** Link the creator/source and license. This credit must remain available with any redistribution.

The globe's atmosphere, lighting, orbit paths, and markers are authored in the project. No externally hosted GLB/GLTF model is required for this asset set.

## Fonts

Fonts are downloaded from the Google Fonts distribution and served locally as WOFF2. Both families use the SIL Open Font License 1.1. The complete original license and copyright notices are included beside the fonts and must be retained in distributions.

| File | Family / style / weight range | License |
| --- | --- | --- |
| `/fonts/cormorant-garamond-latin.woff2` | Cormorant Garamond, normal, variable 300–700 | `/fonts/CormorantGaramond-OFL.txt` |
| `/fonts/cormorant-garamond-italic-latin.woff2` | Cormorant Garamond, italic, variable 300–700 | `/fonts/CormorantGaramond-OFL.txt` |
| `/fonts/manrope-latin.woff2` | Manrope, normal, variable 200–800 | `/fonts/Manrope-OFL.txt` |

Primary repositories and license files:

- [Cormorant Garamond in Google Fonts](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond), [OFL](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/OFL.txt).
- [Manrope in Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope), [OFL](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt).
- [Original Cormorant project](https://github.com/CatharsisFonts/Cormorant).
- [Original Manrope project](https://github.com/googlefonts/manrope).

The Latin subsets cover the English interface and its European accents. If the product adds additional writing systems, add appropriate licensed subsets instead of relying on unsupported glyphs.

## Creative research

These references informed principles, not copied layouts, code, graphics, or brand assets.

- [TravelShift — Immersive Garden case study](https://immersive-g.com/projects/travelshift/): the studio describes an immersive destination hero and progressive itinerary discovery. ATLAS applies the broader principle that interaction should reveal useful travel information. Its globe selection and destination dialog remain explicit, keyboard-operable actions.
- [When to Travel — Awwwards Site of the Day](https://www.awwwards.com/sites/when-to-travel): the documented horizontal navigation and timeline demonstrate how spatial movement can support discovery. ATLAS uses a desktop destination sequence with a straightforward mobile reading order.
- [Waldhaus-Sils — Awwwards Honorable Mention](https://www.awwwards.com/sites/waldhaus-sils): its luxury hospitality presentation and focus on photography, interaction, and a restrained green palette support the decision to pair expansive landscape imagery with quiet editorial intervals.

ATLAS's original direction combines an ivory travel journal, forest-green expedition identity, widely spaced sans-serif navigation, large Cormorant headlines, geographic coordinates, and a restrained orange compass accent. Scene transitions follow changes in terrain and narrative; decorative motion should never hide essential information.

## Resilient image fallback

The inline landscape SVG in `src/components/ui/Photo.tsx` is original project artwork. It appears only if both photographic candidates fail, and is labeled as an illustration rather than a destination photograph. It introduces no third-party asset or attribution requirement.
