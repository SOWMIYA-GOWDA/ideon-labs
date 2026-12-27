# Exhibition Reveal wheel-scroll verification

The checked-out develop branch included the Exhibition Reveal. In an isolated Chrome session running the production build, 1440 × 900 used the cinematic path. At 1440 × 720 the old eligibility gate disabled it despite sufficient monitor and software aperture space. Services measured 662.5 CSS px with 656 CSS px available beneath the header. At 1024 × 700 the old gate also rejected a usable destination because the Projects composition exceeded the viewport by 19.3 CSS px. The viewport and motion settings of the separate recording mentioned in the request were unavailable, so these reproductions establish when this behavior can occur.

The fix checks Bay 06's projected corners, the registered software aperture and the final project navigation bounds. Minor overflow outside those areas can stay in normal flow. The shared coordinator still derives progress from scroll, starting when Services settles and ending at the Projects anchor. At 1440 × 720 the endpoints remained 2942 and 3605 CSS px. The layout and scroll positions were identical before and after.

## Native wheel results

| Desktop viewport | Before | After |
| --- | --- | --- |
| 1440 × 900 | Cinematic | Cinematic |
| 1440 × 720 | Natural flow | Cinematic |
| 1366 × 650 | Cinematic | Cinematic |
| 1366 × 590 | Natural flow | Natural flow |
| 1280 × 600 | Natural flow | Natural flow |
| 1024 × 700 | Natural flow | Cinematic |

The two shortest desktop layouts still fall back because the destination controls cannot all fit. The 390 × 844 touch layout and desktop reduced-motion runs also kept natural flow.

The continuous recording used browser wheel events in a desktop Chrome viewport. It did not drive scroll position or transition progress through page JavaScript. At 1440 × 720 the sampled monitor face expands from approximately 147 to 790 CSS px and contracts on reverse. The capture includes a Studio Booking conflict, selection and modification of Field Notes, opening technical notes, the reverse trip and re-entry. The selected service, Field Notes offline state and open technical notes all survived. At each sampled endpoint, pinning and temporary overlays cleared and Projects was interactive. No horizontal overflow or uncaught browser errors were recorded.

- [Continuous desktop wheel recording](desktop-wheel-forward-reverse.webm)
- [Before measurements](before.json)
- [After measurements and interaction checks](after.json)

Lint, TypeScript, production build and git diff --check passed. Browser testing used native wheel input events delivered through Chrome DevTools in headless Chrome. A physical mouse, other browsers and a complete website regression suite were outside this run.
