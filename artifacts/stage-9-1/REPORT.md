# Stage 9.1 implementation review

**A · Checkout.** Local develop at da65a112b54d6a6f5e928e0fe40d56f2366b88fd matched the local origin/develop tracking reference. The initial tree was clean. Recent commits were da65a11, 583a6fb and df15f36.

**B · Concept.** The room-booking problem is drawn on an ivory drafting sheet. A student can follow the same conflict from a question through a demonstration.

**C · Content.** All five supplied headings, descriptions, examples and outcomes are retained verbatim. Short diagram labels and the illustrative-study caption are additions. The section-level CTA is deferred until Contact exists.

**D · Desktop.** The introduction pairs the headline with supporting copy. One wrapping control group sits above the drawing and its adjacent explanation. At 1440 × 900 the entire default section fits beneath the 64 px header.

**E · Mobile.** The introduction, phase controls, sheet and explanation stack in reading order. The mobile default is Discover. The longer explanation is available through ordinary scrolling.

**F · Drawing sheet.** A CSS drafting grid sits behind registration marks and a 300 × 140 SVG coordinate space. A single lower horizontal datum is available for later geometry study.

**G · Selection.** Five native toggle buttons in a labeled group permit direct selection. Tab or Shift+Tab moves focus and Space or Enter activates. One pressed state is exposed. The illustration and explanation update together.

**H · Discover.** Two independent requests converge on one room. The slot question remains unresolved. Each subsequent static state describes its own rule, path or result.

**I · Stability.** The text panels share one grid cell and reserve the tallest natural content height. Inactive panels are hidden visually and from accessibility APIs. Across 75 combinations the sheet rectangle, section height and scroll position were identical across selections within each viewport.

**J · Brand.** Existing Manrope and Inter typography and warm palette are preserved. The headline and inactive/active controls use dark inks on ivory. Calculated opaque contrast ratios against ivory are approximately 16.8:1 for deep brown, 8.3:1 for dark terracotta and 5.4:1 for terracotta. The dark focus outline is distinct from the selected underline. The existing header uses light text on terracotta and espresso on ochre for CTA hover. No additional section CTA state exists.

**K · Header.** Home selects the existing howItWorks palette and emits the existing active-section event in standard and reduced motion. The drawer opened, locked body scroll, released it after crossing the desktop breakpoint, and subsequently navigated to the new section. A narrowly scoped CTA wrapping adjustment keeps the drawer toggle reachable at 320 px with enlarged text.

**L · Navigation.** Desktop and drawer links, direct hash, refresh, Back and Forward were exercised. The standard matrix settled within 0.47 CSS px of the header. Reduced-motion history restoration in the supplemental capture settled within 2 px.

**M · Boundary.** Projects and the journey remain consecutive in normal flow. The boundary capture uses browser wheel input in both directions. The old exhibition still owns Services-to-Projects.

**N · Source measurements.** The source is the existing signature element’s bottom edge. With notes closed its gap to the datum was constant across all six selections at each sampled width. The six expanded-note heights varied with project content. Raw coordinates in results.json are document CSS pixels; these are element-edge measurements, not font glyph baselines.

**O · Destination measurements.** At 1440 × 900 the closed-note gap was 661 px in an 836 px usable viewport. At 1366 × 650 it was 618 in 586. At 390 × 844 it was 659 in 784. Open-note ranges were 1596–1647, 1572–1623 and 2376–2487 px respectively. At actual 200% Chrome zoom the gap was 646 in 390. Increasing default font size to 20 px on the phone raised the gap to 898 in 784. Touch emulation at the original size retained the 659 px gap.

**P · Stage 9.4 recommendation.** First test whether the complete source line and destination mark fit simultaneously below the sticky header: source height plus gap must fit within usable viewport height. Then verify both actual rectangles are visible before animating. At 1440 × 900 about 161 px remains after accounting for the source height; short desktop, expanded notes and zoom lack enough room. Treat touch and reduced motion as natural-flow candidates even where endpoints fit. Measure again after fonts settle, resize or a notes toggle. No eligibility threshold is enabled in production.

**Q · Responsive coverage.** All 13 specified viewport sizes × five phases, plus 320 × 800 and 844 × 390 × five phases, were exercised in Chrome. 1024 × 768 covers tablet landscape. Browser zoom used Chrome’s actual default-zoom setting of 2, confirmed by inner width 720 and DPR 2 at a 1440 px window. The final 320 px rerun covered five phases at each of 16 and 20 px root text size and found zero horizontal document overflow in all ten checks. narrow.json supersedes the original narrow overflow measurements.

**R · Accessibility.** The diagram is decorative to assistive technology and its meaning is provided in the adjacent text. The section has a named heading, pressed controls and visible focus. The sampled document contained zero duplicate IDs. Keyboard and touch selection and reduced motion were exercised. A screen-reader session remains outstanding.

**S · Payload.** Production gzip measurements in decimal kB, rounded by Vite:

| Asset | Baseline | Stage 9.1 | Delta |
|---|---:|---:|---:|
| Initial JS | 173.66 | 175.01 | +1.35 |
| Deferred JS | 4.35 | 4.35 | 0.00 |
| Total JS | 178.01 | 179.36 | +1.35 |
| Initial CSS | 15.27 | 15.83 | +0.56 |
| Deferred CSS | 2.43 | 2.43 | 0.00 |
| Combined incremental JS and CSS | | | **+1.91** |

This is an observed whole-build difference including the header adjustment. Proposed full Stage 9 allowance for approval: 8 kB incremental JS plus CSS gzip combined over this pre-9.1 baseline, leaving approximately 6.09 kB. The accepted Projects allocation stays at 15.0 kB JS and 5.65 kB CSS gzip.

**T · Regression.** At 1920 × 1080 all five upstream section rectangles and the settled Services scroll position (4471 px) exactly matched the archived Stage 8 measurement. At the midpoint Services and Projects were inert during the Exhibition Reveal and both cleared on exit. Six technology-domain selections and six service selections responded. The wheel walkthrough covers Hero, Portal, What We Do, Fold, About, Unfold, Services, Exhibition and Projects. This is a smoke test of the upstream choreography. Individual drag gestures and per-frame Bay 06 geometry were not independently benchmarked.

**U · Project state.** Each demo changed, retained the changed state across navigation, and reset back to its initial rendered content. Tests for SourceDesk and Relay Ops were repeated after correcting the initial harness sampling of deferred content and an already-selected step. supplement.json contains those superseding results. The Bike Demand Lab selection and expanded notes persisted on return.

**V · Runtime.** The production capture logged zero console warnings/errors or runtime exceptions in the primary run. The existing Vite chunk-size warning persists. No automated test script is defined. The Vite build and a separate TypeScript check passed.

**W · Evidence.** index.html contains production screenshots and three animated WebP captures. Recordings use ordered browser screenshot samples driven by keyboard and wheel input, with review playback timing. They are suitable for checking states and direction, not frame-rate measurement. results.json, inputs.json, supplement.json and narrow.json retain measured values.

**X · Files and commands.** Home.tsx integrates the section and its anchor. HowItWorks.tsx contains selection and editorial layout, journey.ts owns content, BlueprintSheet.tsx owns static geometry, journey.css owns scoped styles, and globals.css adds the narrow header fix. Commands passed: npm run lint, npx --no-install tsc -b, npm run build, git diff --check. Git reported its usual LF-to-CRLF notice on Home.tsx.

**Y · Limits.** Browser checks used local headless Chrome with emulated sizes and touch. Physical devices, Firefox, Safari, assistive technology, a cold-font-load shift trace and a full upstream interaction replay remain outstanding. Font measurements were taken with document fonts ready; loaded Inter and Manrope faces were confirmed. No performance timing claim is made from the recordings.

**Z · Readiness.** The production foundation is available for owner review. Stage 9.2 remains pending approval.
