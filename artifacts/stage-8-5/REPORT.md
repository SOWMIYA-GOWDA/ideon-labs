# IDEON LABS Stage 8.5

**READY WITH DOCUMENTED LIMITATIONS**

## A. Repository and working tree

Branch develop at 288b5ee. HEAD matched local origin/develop at the start and end (0 ahead, 0 behind, no fetch). The existing uncommitted Stage 8.4 timing and viewport eligibility changes and both earlier evidence directories were preserved. No dependency, lockfile, commit or deployment changes were made.

## B. Verified baseline

Built the working tree including the Stage 8.4 fixes, served the production output on loopback and captured the five sections, six domain scenes, six service scenes, six project interfaces, case notes and mobile drawer. The Stage 8.3 historic totals were treated as context. The separate baseline controls run confirmed that Enter already activated a focused project when sent with the browser's Enter text event. A failed initial key probe was a harness issue.

## C. Design preservation

Kept the original sections, typefaces, material definitions, media eligibility and animation values. The Framer Motion change uses the existing animation-only feature bundle for the exact same Hero and drawer motion properties. The intentional behavior changes concern anchor settling and accessibility when a drawer is resized.

## D. Baseline visual and performance measurements

[Baseline captures and browser data](baseline/measurements.json) · [Final browser data](final/measurements.json). The standard lab run used Windows headless Chrome with GPU disabled, 1440 × 900 at device scale 1, local production assets and the existing webfonts. Two unthrottled sweeps and one 4× CPU sweep per build used a controlled 2.8-second traversal. Native wheel events drove the full walkthroughs. Trace results belong to the build immediately before the focused final drawer and history changes. Those changes received targeted runtime checks and the asset table uses the actual latest build.

## E. Circular Portal stability

Captured from Hero through What We Do and reverse. Chrome saw the correct portal owner during the full sweeps. Targeted checks exercised resize and switching on reduced motion inside the portal. Direct What We Do links now resolve to the settled position on the first coordinator update.

## F. Innovation Fold stability

Captured in both directions. The geometry and material definitions were kept. The history and reduced-motion checks below record the tested coverage. Transition-range ownership was sampled throughout repeated traversals.

## G. Architectural Unfold stability

Captured both directions. Services starts beneath the sticky header with its existing active service and Engine position. Direct links settle without playing unrelated transitions. Service selection was exercised for all six modules.

## H. Exhibition Reveal stability

The original rendered-corner probes and homography remain authoritative. At 1440 × 900, the sampled computed-quad error was 0.0051 CSS px near detachment and 0.0008 CSS px at docking. These values compare browser-rendered probe centers and DOMMatrix-projected corners. They are not pixel-mask error measurements. Nine standard desktop layouts exercised the cinematic path and the sampled touch layouts used natural flow. Field Notes and open case notes survived a wheel-driven handoff.

## I. Scroll coordinator and lifecycle

Home remains the sole coordinator. Explicit anchors jump to the same settled coordinates used by wheel transitions. History changes reapply that coordinate on the next coordinator frame after browser restoration. The full Chrome suite performed 20 round trips after the primary optimization, versus 10 baseline. 20/20 final endpoints sampled cleanly. The sampled sweeps reported 0 overlapping transition-owner observations.

## J. JavaScript optimization

Rolldown attributed the largest raw modules to React DOM, React Router, Service Architecture and motion projection. Motion projection and drag features came from the full Motion export, while the app only uses entrance and exit variants there. The installed animation-only bundle recovers 16.29 kB gzip (8.6%) of initial JS at Node's default gzip level. Deferred demonstrations stay separately loaded.

## K. CSS and SVG

Tailwind scans application source, which prevents evidence files from generating utility classes. The six domain scenes now share one stable SVG library. During a scene change, baseline DOM probes detected six duplicate IDs and the final probes detected zero. Reduced-motion captures of the same six selected domains matched pixel-for-pixel. The focus and shadow artwork uses the same definitions.

## L. React and animation work

The stable header palettes are resolved once. The coordinator writes only CSS values that change. An injected React DevTools commit observer recorded 10 baseline and 10 final commits for a sampled navigation plus reverse sweep. That count includes section activation, and it does not describe render duration.

## M. Projects budget

Projects-specific generated JS spans were selected from source maps, compressed independently per chunk and summed. The estimate moved from 15.02 to 15.01 kB gzip against the 12 kB target. The separate minified Projects, study and reveal CSS totals 5.65 kB gzip against the 5 kB target. Shared runtime and the contribution of Projects code to compression dictionaries are excluded. The budget is still exceeded. The six demos and their case notes are retained. Owner approval is needed to accept the estimated 15.01 / 5.65 kB allocation.

| Asset | Raw bytes | Gzip bytes | Brotli bytes |
| --- | ---: | ---: | ---: |
| Initial JS | 612,094 → 559,182 | 188,468 → 172,175 | 159,957 → 146,209 |
| Deferred JS | 14,977 → 14,977 | 4,357 → 4,356 | 3,752 → 3,756 |
| Total JS | 627,071 → 574,159 | 192,825 → 176,531 | 163,709 → 149,965 |
| Initial CSS | 71,499 → 71,528 | 15,212 → 15,222 | 13,339 → 13,336 |
| Deferred CSS | 8,828 → 8,828 | 2,429 → 2,429 | 2,132 → 2,132 |
| Total CSS | 80,327 → 80,356 | 17,641 → 17,651 | 15,471 → 15,468 |

Measurements use Node zlib defaults for both builds. Vite's gzip report shows 190.03 kB to 173.66 kB for the main JavaScript chunk. The existing Vite chunk warning remains.

## N. Responsive verification

All 13 requested viewport sizes and four additional configurations were measured. Maximum Services or Projects anchor error was 0.84 CSS px. The largest coordinate change among paired source face, aperture and project-index boxes was 0.0000 CSS px. Moving camera poses were sampled separately. The raw matrix contains section bounds, header colors, temporary ownership and interactive handoff state.

| Viewport | Input | Reveal | Bay 06 | Aperture | Header px | Anchor error px, Services / Projects | Horizontal overflow |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 1920 × 1080 | desktop | Cinematic | 194 × 104 | 955 × 535 | 64 | 0.00 / 0.00 | No |
| 1600 × 900 | desktop | Cinematic | 161 × 87 | 861 × 486 | 64 | 0.00 / 0.00 | No |
| 1440 × 900 | desktop | Cinematic | 145 × 78 | 774 × 486 | 64 | 0.00 / 0.00 | No |
| 1366 × 768 | desktop | Cinematic | 137 × 74 | 733 × 422 | 64 | 0.00 / 0.00 | No |
| 1366 × 700 | desktop | Cinematic | 124 × 67 | 747 × 422 | 64 | 0.00 / 0.00 | No |
| 1366 × 650 | desktop | Cinematic | 124 × 67 | 747 × 400 | 64 | 0.00 / 0.00 | No |
| 1280 × 720 | desktop | Cinematic | 129 × 69 | 698 × 422 | 64 | 0.00 / 0.00 | No |
| 1280 × 650 | desktop | Cinematic | 116 × 63 | 698 × 400 | 64 | 0.34 / 0.34 | No |
| 1024 × 768 | desktop | Cinematic | 103 × 55 | 547 × 422 | 64 | 0.00 / 0.00 | No |
| 768 × 1024 | touch | Natural flow | 120 × 65 | 691 × 520 | 60 | 0.72 / 0.08 | No |
| 430 × 932 | touch | Natural flow | 71 × 38 | 380 × 775 | 60 | 0.84 / 0.02 | No |
| 390 × 844 | touch | Natural flow | 64 × 34 | 340 × 775 | 60 | 0.44 / 0.36 | No |
| 360 × 800 | touch | Natural flow | 58 × 31 | 310 × 775 | 60 | 0.22 / 0.27 | No |
| 320 × 800 | touch | Natural flow | 51 × 27 | 270 × 775 | 60 | 0.42 / 0.30 | No |
| 844 × 390 | touch | Natural flow | 120 × 65 | 760 × 520 | 60 | 0.00 / 0.09 | No |
| 1024 × 768 | touch | Natural flow | 104 × 56 | 556 × 476 | 64 | 0.00 / 0.00 | No |
| 1440 × 720 | desktop | Cinematic | 140 × 75 | 790 × 422 | 64 | 0.00 / 0.50 | No |

[Viewport matrix CSV](viewport-matrix.csv)

## O. Zoom, text and landscape

Tested 320 CSS pixel reflow, phone and tablet landscape emulation, short desktop height and a 125% root font-size increase on tablet. Actual 200% browser zoom and larger browser default font settings were unavailable. Root text and viewport tests are separate from browser zoom.

## P. Browsers and devices

Chrome Chrome/159.0.8154.113 ran the full matrix. Edge 159.0.0.0 surfaced the desktop cinematic path at 1440 × 900 and 1440 × 720 and natural flow at 390 × 844. Edge's larger integration pass completed 33/33 checks, and a focused Edge run confirmed reduced-motion cleanup in an active Exhibition Reveal. Firefox, Safari, WebKit, screen readers and physical devices were unavailable. The final drawer breakpoint correction was verified separately in Chrome.

## Q. Accessibility

Sampled one page H1, no unlabeled buttons or anchors in the probe, all six project tabs, arrow-key roving focus, End and Enter activation, Escape in mobile navigation and focus after resizing the drawer. The minimum sampled desktop header foreground contrast was 5.41:1. At 390 px, the 25 measured enabled project buttons had a minimum height of 44 px and none measured below 24 px on either axis. This is targeted coverage, without a full WCAG or screen-reader audit.

## R. Hero, What We Do and About

Hero copy and sculpture remain in place. The full interaction capture exercises pointer drag on Hero and a selected domain. All six domain selections completed the baseline and final checks. About's settled screenshots matched in the paired capture. The reduced-motion static scene screenshots match across all six domains.

## S. Services

[Focused native Service Engine drag evidence](final-engine-drag/measurements.json) passed from initial Services, with an alternate service selected, and after navigating away and back.

All six service selections returned their correct pressed state in Chrome and Edge. The paired settled Services capture matched. The final interaction and wheel evidence covers the tested Engine drag and Bay 06 handoff conditions.

## T. Demonstrations and notes

The full browser suite exercised conflict and alternative booking, PDF-study citation, Field Notes offline queue and recovery, forecast data-point inspection, duplicate retry handling, practice response, and each reset. It also verified keyboard project activation and preserving Field Notes' offline state and open case notes across navigation. These simulations continue to use sample data.

## U. Header, anchor and history results

The drawer previously remained scroll-locked after crossing to desktop. In the focused Chrome repro, the new breakpoint cleanup cleared body overflow, removed the dialog and put focus on the logo. Direct What We Do and About anchors now settle immediately. Back and forward behavior was sampled independently.

- Pass · #what-we-do header alignment
- Pass · #about header alignment
- Pass · #services header alignment
- Pass · #projects header alignment
- Pass · portal releases when reduced motion changes
- Pass · portal resize recovers to Projects
- Pass · fold releases when reduced motion changes
- Pass · fold resize recovers to Projects
- Pass · unfold releases when reduced motion changes
- Pass · unfold resize recovers to Projects
- Pass · exhibition releases when reduced motion changes
- Pass · exhibition resize recovers to Projects
- Pass · Hero pointer capture
- Pass · Domain orbit accepts pointer drag
- Pass · Service Engine accepts pointer drag
- Pass · Booking conflict after wheel handoff
- Pass · Selected project, offline state and notes survive return
- Pass · Project keyboard End moves roving focus only
- Pass · Native Enter activates focused project tab
- Pass · Actual About link settles at header
- Pass · Back returns to Projects
- Pass · Forward returns to About
- Pass · Reload restores About anchor
- Pass · 125% root text on tablet leaves no horizontal overflow

## V. Reliability and performance

Baseline / final post-GC document counts were 2 → 2 and 2 → 2. JS listeners remained flat within each run. Final DOM nodes went from 3860 to 4032 after exercising transition surfaces. Some lazily built artwork is retained for reuse. These counts do not establish the absence of leaks. Total page-console warning or error records across the measured runs were 0. None in the latest supplemental assertions.

| Run | CPU slowdown | Samples | Median ms | p95 ms | Max ms | Long tasks | Layout ms | Style ms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline | 1× | 120 | 16.7 | 66.7 | 83.4 | 1 | 80.9 | 785.9 |
| Baseline | 1× | 106 | 16.7 | 66.7 | 100.0 | 0 | 68.2 | 856.3 |
| Baseline | 4× | 35 | 50.1 | 200.0 | 283.3 | 18 | 92.6 | 1692.2 |
| Final | 1× | 91 | 16.7 | 100.0 | 166.7 | 0 | 102.9 | 894.4 |
| Final | 1× | 102 | 16.7 | 83.3 | 183.4 | 2 | 61.3 | 902.4 |
| Final | 4× | 28 | 50.0 | 300.0 | 383.4 | 10 | 65.6 | 1780.3 |

Trace event sums in the first matched traversal for baseline → final were Paint 271.0 → 353.8 ms and Layout 79.6 → 101.4 ms. These are trace event sums, not additive wall-clock costs. The cold-cache lab LCP sample was 776 → 568 ms and CLS 0.00050 → 0.00050. Both approved webfonts loaded in the probes. No field INP was measured.

The same DOM-readiness probe measured cold demo activation at 315.1 → 317.4 ms and warm p95 at 13.9 → 14.9 ms over 10 switches per build. A single cold sample contains network, Suspense and scheduling effects. Warm p95 and throttled maximum can fluctuate under host load.

### Isolated rerun on the latest production build

The integration-suite sweeps above showed higher final p95 while other verification work was running. They are recorded as observed and are unsuitable for a causal comparison. The isolated rerun rebuilt the pre-Stage 8.5 source with the working-tree Stage 8.4 changes. Its JS rounded to the same Vite sizes as the initial baseline. A dedicated browser ran baseline followed by final with no competing browser capture. A warm-up traversal preceded three unthrottled 2.8-second sweeps and one 4× sweep per build. These are small lab samples, especially at 4×.

| CPU | Baseline p95 | Final p95 | Baseline long tasks | Final long tasks | Baseline max | Final max |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1×, median of three | 66.6 ms | 50.1 ms | 0 total | 1 total | 100.0 ms | 133.4 ms |
| 4×, single sweep | 250.0 ms | 216.7 ms | 21 | 16 | 299.9 ms | 283.3 ms |

First-run trace sums for Paint were 259.4 → 299.8 ms, Layout 70.2 → 88.4 ms, and UpdateLayoutTree 747.1 → 836.4 ms.

[Baseline isolated measurements](baseline-isolated-performance/measurements.json) · [Final isolated measurements](final-isolated-performance/measurements.json) · [Baseline trace](baseline-isolated-performance/trace.json.gz) · [Final trace](final-isolated-performance/trace.json.gz)

## W. Visual evidence

[Review gallery](index.html) · [Baseline walkthrough](recordings/baseline-forward.webm) · [Final forward](recordings/forward.webm) · [Reverse](recordings/reverse.webm) · [Interaction checks](recordings/interactions.webm). Pairing used the same viewport and device scale. Settled About, Services, Projects and the static domain set matched in the comparable pixel captures. Dynamic artwork and some interaction captures naturally differed in animation phase.

## X. Changed files and commands

- src/App.tsx
- src/components/layout/MobileMenu.tsx
- src/components/ui/InnovationEcosystem.tsx
- src/components/ui/exhibitionReveal.ts
- src/components/ui/innovation-scenes/AssignmentScene.tsx
- src/components/ui/innovation-scenes/DepthScene.tsx
- src/components/ui/innovation-scenes/Studio.tsx
- src/pages/Home.tsx
- src/sections/Hero.tsx
- src/styles/globals.css
- src/styles/headerThemes.ts
- src/styles/visualization-orbit.css

The evidence is organized under artifacts/stage-8-5. npm run lint, npx --no-install tsc -b, npm run build and git diff --check passed. package.json defines no repository test script. Browser regression evidence comes from the temporary local CDP harness. Suggested commits are the Stage 8.4 changes already in the tree, Stage 8.5 stabilization, and the scoped animation bundle and SVG changes. Generated evidence stays out of production commits.

## Y. Limitations and remaining acceptance

Owner review is needed for the remaining Projects allocation. Actual 200% zoom, native screen-reader operation, physical touch and trackpad momentum, Safari and Firefox, 20 full cycles under each input mode, and a long-session heap analysis remain unverified. On physical devices, check address-bar resize and orientation during the handoffs, close the mobile drawer with Escape or tap, drag the Engine on touch and desktop, and verify six demos after navigation. A direct visual review remains appropriate on each supported browser.

## Z. Stage 9 readiness

READY WITH DOCUMENTED LIMITATIONS. Keep Stage 9 pending visual and technical approval, including the measured budget exception.
