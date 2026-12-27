# Stage 8.4 — Exhibition Reveal

## A. Current codebase

The clean develop checkout at 288b5ee already contained the Bay 06 homography, scroll ownership, reversible handoff and Stage 8.3 demos. The earlier stage verification totals in the brief are reported results. The work here audited and tested the checked-in behavior and refined the reconstruction timing.

## B. Stage 8.3 baseline

The build and lint passed. Verified the six project entry points and exercised Studio Booking and Field Notes. Prior Stage 8 reports were unavailable in the checkout. The pre-edit build already included the Exhibition Reveal, so the performance comparison isolates this timing refinement.

## C. Creative direction

The Bay 06 screen face supplies the original artwork and silhouette. Its stand and the rest of the engine remain in the Services composition.

## D. Choreography

The engine pauses at entry. Its surroundings recede as the display detaches around 25%. The original miniature resolves before the reconstruction brings forward the toolbar, calendar and reservation summary. At the end, a clip reveals the live aperture underneath.

## E. Source geometry

Browser rectangles of four invisible SVG probes supply the projected corners. At 1440 × 900 the settled face is approximately 145 × 78 CSS px. The table below gives probe spans across the matrix.

## F. Destination geometry

The live preview aperture supplies the destination, measured at approximately 774 × 486 CSS px at 1440 × 900. The registration test compares the transformed quad to the live aperture.

## G. Perspective and aspect ratio

The homography projects the source face to the interpolated quadrilateral. The reconstructed UI uses a separate uniformly scaled content layer. Endpoint agreement at 1440 × 900 was 0.0008 CSS px maximum across the sampled detach and dock poses. This compares computed transformed points and DOM geometry. It is not a raster measurement.

## H. Scroll coordinator

Home.tsx owns progress and eligibility. The effect uses the existing Services scroll span.

## I. Forward and reverse

The same progress function produces both directions. Captures cover 0%, 12%, 25%, 28%, 50%, 75%, 90% and 100% in both directions. See the [visual gallery](index.html).

## J. Services state

A non-default selection survived the tested reverse path. The engine lock pauses local motion and releases active drag capture in the implementation. Active drag during entry remains untested.

## K. Project selection

Field Notes remained selected on re-entry while the temporary screen retained the canonical Studio Booking view.

## L. Demonstration lifecycle

Studio Booking showed a conflict and offered the alternative slot. Field Notes retained its offline state across the round trip. Each project tab loaded one demo. Full demo reset and all control paths were outside the executed checks.

## M. Technical case notes

Expanded notes remained open after the reverse and forward cycle.

## N. Desktop and laptop

The cinematic strategy activated in each of the nine requested desktop and laptop layouts.

## O. Tablet and mobile

Natural document flow was selected in the tested touch layouts, including tablet landscape and 320 CSS pixels. No horizontal overflow was measured at the sampled positions.

## P. Reduced motion, zoom and accessibility

Reduced-motion emulation displayed Projects in natural flow. Temporary overlays were inert. Real 200% browser zoom, enlarged text and assistive-technology testing remain outstanding.

## Q. Adaptive header

Checkpoint logs include header colors. The desktop recordings show the Services-to-Projects color and navigation change.

## R. Anchor navigation and browser history

Initial Services hashes were used across the matrix. A Projects anchor during the resize run cleared the overlay and restored interaction. Dedicated back/forward history and keyboard scroll stress tests remain outstanding.

## S. Cross-browser verification

The evidence is from headless Chrome on Windows, with viewport and touch emulation. Edge, Firefox, Safari and physical devices were outside this run.

## T. Viewport matrix

The same source and destination measurement code was used before and after the timing edit. Endpoint registration was quantified at 1440 × 900. Source entries below give probe spans rather than a visibility judgment for the fallback layout. The geometry JSON includes the four raw corners and all rectangle positions.

| Viewport | Strategy | Source span px | Aperture px | Header px | Services / Projects height px | Horizontal overflow | Projects released |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1920 × 1080 | Cinematic | 194 × 104 | 955 × 535 | 64 | 1016 / 1016 | No | Yes |
| 1600 × 900 | Cinematic | 161 × 87 | 861 × 486 | 64 | 836 / 836 | No | Yes |
| 1440 × 900 | Cinematic | 145 × 78 | 774 × 486 | 64 | 836 / 836 | No | Yes |
| 1366 × 768 | Cinematic | 137 × 74 | 733 × 422 | 64 | 704 / 704 | No | Yes |
| 1366 × 700 | Cinematic | 124 × 67 | 747 × 422 | 64 | 636 / 636 | No | Yes |
| 1366 × 650 | Cinematic | 124 × 67 | 747 × 400 | 64 | 586 / 586 | No | Yes |
| 1280 × 720 | Cinematic | 129 × 69 | 698 × 422 | 64 | 656 / 656 | No | Yes |
| 1280 × 650 | Cinematic | 116 × 63 | 698 × 400 | 64 | 586 / 586 | No | Yes |
| 1024 × 768 | Cinematic | 103 × 55 | 547 × 422 | 64 | 704 / 704 | No | Yes |
| 768 × 1024 touch | Natural flow | 120 × 65 | 691 × 520 | 60 | 1063 / 1322 | No | Yes |
| 1024 × 768 touch | Natural flow | 104 × 56 | 556 × 476 | 64 | 704 / 711 | No | Yes |
| 430 × 932 touch | Natural flow | 71 × 38 | 380 × 775 | 60 | 1017 / 1602 | No | Yes |
| 390 × 844 touch | Natural flow | 64 × 34 | 340 × 775 | 60 | 1000 / 1614 | No | Yes |
| 360 × 800 touch | Natural flow | 58 × 31 | 310 × 775 | 60 | 993 / 1654 | No | Yes |
| 320 × 800 touch | Natural flow | 51 × 27 | 270 × 775 | 60 | 982 / 1691 | No | Yes |
| 844 × 390 touch | Natural flow | 120 × 65 | 760 × 520 | 60 | 1059 / 1291 | No | Yes |

## U. Runtime and bundles

Single 2.6-second sweeps at 1440 × 900. Browser emulation and host load affect results.

| Build | CPU slowdown | Median ms | p95 ms | Maximum ms | Long tasks | Layout ms | Layout-shift events |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Before | 1× | 16.7 | 16.7 | 16.8 | 0 | 3.2 | 0 |
| Before | 4× | 16.7 | 33.4 | 133.3 | 2 | 21.6 | 0 |
| Final | 1× | 16.7 | 16.8 | 16.8 | 0 | 3.1 | 0 |
| Final | 4× | 16.7 | 33.3 | 100.0 | 2 | 20.4 | 0 |

Before and final JS were 612.09 and 612.10 kB, or 190.02 and 190.03 kB gzip. Initial CSS was 71.47 kB or 15.25 kB gzip in both runs. Deferred JS was 14.97 kB or 4.35 kB gzip and deferred CSS was 8.82 kB or 2.43 kB gzip. Browser performance counters and heap snapshots are in the JSON. Paint attribution, React render counts and repeated-cycle memory retention were not profiled.

## V. Regression results

The complete-site recording traverses the earlier scroll transitions. This run did not repeat the full earlier interaction matrix.

- Pass · Studio Booking conflict
- Pass · Alternative slot selected
- Pass · Field Notes offline
- Pass · Case notes expanded
- Pass · Service selection survives reverse
- Pass · Field Notes state survives re-entry
- Pass · Open notes survive re-entry
- Pass · Project tab 1 loads its demo
- Pass · Project tab 2 loads its demo
- Pass · Project tab 3 loads its demo
- Pass · Project tab 4 loads its demo
- Pass · Project tab 5 loads its demo
- Pass · Project tab 6 loads its demo
- Pass · Resize keeps overlay inert if mounted
- Pass · Projects anchor clears transition

## W. Files

Production changes are in src/components/ui/exhibitionReveal.ts. Evidence is in artifacts/stage-8-4-final. The timing edit adds no dependencies.

## X. Repository checks

npm run lint, npm run build, npx --no-install tsc -b and git diff --check passed. Vite reported the existing main-chunk warning. The branch is develop.

## Y. Evidence and limitations

- [Gallery](index.html)
- [Complete site](complete-site.webm)
- [Forward transition](forward.webm)
- [Reverse transition](reverse.webm)
- [Interaction preservation](interaction-preservation.webm)
- [Baseline matrix, checkpoints and runtime](baseline-verification.json)
- [Final checkpoints, runtime and assertions](interaction-verification.json)

The recordings are silent Chrome captures with scripted scroll progression. Endpoint registration used browser geometry. Full stress coverage, annotated corner screenshots, physical-device testing and separate normal-speed and diagnostic timing studies remain outstanding.

## Z. Stage 8.5

Use a browser trace on normal and throttled hardware to attribute costly frames before changing bundle or animation architecture. Confirm the remaining cross-browser, zoom and input cases as part of visual and technical approval.
