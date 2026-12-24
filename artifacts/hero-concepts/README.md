# IDEON LABS Hero — Phase A and B

## Scope

This review contains an audit and three static visual studies. The concepts were rendered by temporarily changing the local browser DOM. No production Hero, scroll controller, navigation or copy was changed for this review. The studies retain the three original platforms and the existing innovation core. Motion and portal integration are proposed work.

## Current implementation

- Hero.tsx owns the editorial copy and four Framer Motion entrances, staggered over approximately 0.8 seconds. The copy uses the existing Manrope and Inter tokens. Both CTAs retain their current destinations, #contact and #services.
- HeroVisual.tsx draws a 640 × 470 SVG with isometric platforms, miniature software tools, annotation panels, a golden core and existing CSS animations. Its core is the circle at (322, 212), marked data-innovation-core.
- Home.tsx measures the core in viewport coordinates and sets the transform origin of .hero-visual-transform. The scroll controller owns that wrapper's translation, scale, opacity and portal clipping. It also coordinates the Innovation Fold, Services unfold and adaptive header themes.
- hero-transition.css owns the Hero grid, viewport sizing, pinned stage, portal ring and SVG animations. globals.css supplies the palette, type scale and header dimensions. Header.tsx owns the existing navigation and mobile menu.
- The What We Do orbit controller is available in OrbitStage.tsx. Its pointer capture, touch direction detection, inertia, keyboard controls, reduced-motion handling and offscreen suspension are useful foundations. Its section-specific blocking logic should be adapted or exposed through a small shared interface before Hero reuse. Avoid a second concurrent rotation loop.
- Git branch develop, HEAD b4bb726. The working tree contains the preceding What We Do orbit work. Those changes remain intact.

## Visual diagnosis

Desktop has a strong editorial hierarchy and a recognizable isometric composition. The sculpture reads as three separated plinths with small labels. Flat platform sides, hard shadows, overlapping annotations and a small core limit the material depth. At 1280 px the second headline line wraps into two lines. At 768 px the two-column layout leaves substantial vertical space and the artwork labels become difficult to read.

Mobile uses a vertical layout, but the pinned track can be shorter than the expanded stage. At 390 × 844 the track ends at y=777 while the Hero stage ends at y=892, an overlap of 115 px. At 360 × 800 the respective positions are y=740 and y=868, an overlap of about 128 px. The next section covers the lower artwork at initial scroll. These observations were confirmed at scrollY=0 after a fresh load in emulated Chrome.

The scroll controller computes heroDistance from viewport height and uses it as track height. A future correction would need Home.tsx and potentially hero-transition.css to coordinate the flow height with the measured stage height while preserving the portal's scroll range and release behavior. A possible approach is a separate flow spacer of max(0, stage height minus available track height). This changes downstream positions and must be checked against the portal, fold, anchors, resizing and reverse scrolling. Obtain explicit approval before changing the shared controller. Do not change approved thresholds or distances.

## Concept 01 — Living Innovation Sculpture

[Desktop study](concept-01.png)

Retain the three isometric platforms. Add restrained edge depth and concentric details around the existing core. The production direction would refine contact shadows, bevels and selective highlights, then use a gentle orbit around the core. The original content remains the default in the study. This is the recommended direction because it improves depth while maintaining the clearest connection to the approved composition.

## Concept 02 — Intelligent Layered System

[Desktop study](concept-02.png)

Emphasize the development platform through stacked technical surfaces and concentric core pathways. The production direction would make the existing signal routes respond sequentially to the layers. The technical emphasis may increase visual density, so labels need careful placement.

## Concept 03 — Sculptural Digital Monolith

[Desktop study](concept-03.png)

Add an architectural frame behind the central platform and emphasize the main silhouette. The production direction would use warm stone-like surfaces, a dark structural edge and restrained lighting. This is the most sculptural direction and needs the most care to keep the original platforms unobstructed.

## Copy alternatives

The three studies use the existing copy. [Optional copy study](concept-01-optional-copy.png) shows the proposed alternative.

| Element | Existing | Proposed |
| --- | --- | --- |
| Eyebrow | IDEAS INTO REALITY | STUDENT INNOVATION & DIGITAL DEVELOPMENT |
| Headline | Your Ideas. Our Innovation. Real Projects. | Great ideas. Real innovation. |
| Description | From choosing your project idea to building, documenting and presenting it — we help students turn concepts into working solutions. | We transform ambitious student ideas into meaningful digital solutions through technology, creativity and practical expertise. |
| CTAs | Start Your Project / Explore Our Services | Start Your Project / Explore What We Do |
| Brand signature | From Ideas to Implementation. | Same signature |

The proposed secondary label requires a destination decision. Existing links remain unchanged. Contact is currently a hash destination and no new contact endpoint is proposed.

## Baseline screenshots

[1920 × 1080](baseline-1920x1080.png) · [1440 × 900](baseline-1440x900.png) · [1280 × 720](baseline-1280x720.png) · [768 × 1024](baseline-768x1024.png) · [390 × 844](baseline-390x844.png) · [360 × 800](baseline-360x800.png) · [Core and sculpture close-up](sculpture-closeup.png)

## Proposed implementation after visual approval

1. Refine the approved composition, responsive grid and materials in Hero.tsx, HeroVisual.tsx and hero-transition.css. Keep header and all other sections unchanged.
2. Separate responsive layout, entrance, orbit and geometry transforms. Keep the original core at the orbit pivot and at z=0, with a single data-innovation-core target. Use independent SVG surfaces for the platforms and connections where feasible. Preserve the scroll wrapper's transform ownership.
3. Reuse the orbit controller with Hero-specific limits, pointer capture, keyboard reset and pause, reduced motion, and offscreen suspension. Keep vertical touch scrolling native.
4. Suspend interaction during the portal handoff and retain a stable core center. Check that the initial measurement and resize paths still agree with the visual core. Resume only after returning to the Hero.
5. Verify all eight requested viewport sizes, the portal in both directions and at 0, 15, 30, 50, 70, 90 and 100 percent progress, navigation, history, resizing, header themes and the existing folds. Record the requested visual evidence and compare performance. Any required shared controller change needs separate approval.

## Baseline performance

No Hero source changes were made, so there is no implemented after measurement. A single local headless Chrome run at 1440 × 900 sampled 3 seconds at the top of the page. Working tree median and p95 frame intervals were 16.7 ms and 16.7 ms, with 0.292 s task duration. Committed HEAD measured 16.7 ms and 16.8 ms, with 0.308 s task duration. These are illustrative single-run measurements, not device benchmarks. See [raw audit](audit.json).

The current production build is approximately 548.38 kB JavaScript (170.48 kB gzip) and 52.48 kB CSS (11.58 kB gzip). HEAD is 533.22 kB JavaScript (165.99 kB gzip) and 49.93 kB CSS (10.97 kB gzip). The difference includes preceding uncommitted What We Do work. This Hero planning pass adds no production bundle bytes.

## Limitations

The studies are static browser mockups. They do not demonstrate motion, physically rendered materials, final responsive layouts or portal regression results. Mobile screenshots use Chrome device emulation. The requested final production verification and recordings belong to the approved implementation phase.
