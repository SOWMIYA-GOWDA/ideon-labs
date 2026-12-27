# Stage 8 checkpoint

Stage 8.5 was approved with documented limitations. This checkpoint covers the existing experience from Hero through Projects, including the four cinematic transitions, six technology visualizations, six service modules, and six project simulations with reset controls and technical case notes.

## Accepted Projects bundle budget

| Projects contribution | Original gzip target | Accepted estimate | Difference |
| --- | ---: | ---: | ---: |
| JavaScript | 12.0 kB | 15.0 kB | +3.0 kB |
| CSS | 5.0 kB | 5.65 kB | +0.65 kB |

The accepted trade-off preserves the interactive demonstrations, technical case notes, and cinematic Exhibition Reveal. JavaScript attribution estimates compressed project-specific source-map spans per chunk. CSS attribution compresses the minified Projects, study, and reveal styles together. Shared runtime and compression effects mean these estimates differ from the full route payload.

## Verification

- Checkpoint commands include npm run lint, npx --no-install tsc -b, npm run build, and git diff --check.
- Stage 8.5 browser verification used Chrome and Edge in headless Windows sessions. It covered the 13 standard viewport sizes, four additional layouts, and 20 complete Hero-to-Projects round trips in Chrome. Focused checks covered wheel and pointer input, selection and demo state, keyboard navigation, reduced motion, and the drawer resize fix.
- Existing mobile and reduced-motion fallbacks remain part of the approved experience.

## Outstanding verification

- Physical desktop mouse and trackpad, Android, iPhone, and tablet testing. Check touch scrolling and drag, orientation changes, address-bar resizing, demo controls, and case-note state after navigation.
- Actual 200% browser zoom. Check reflow, keyboard focus, navigation, readable panels, and safe transition fallback. Emulated viewport and text-size checks are separate.
- Firefox and Safari. Check SVG corner registration, sticky and pinned transitions, keyboard focus, reduced motion, and browser history in both directions.

Recordings and diagnostic captures were retained locally for review.
