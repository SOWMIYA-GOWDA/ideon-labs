# Stage 5.6 review

The six domains share OrbitStage. Five scenes use separate SVG depth planes and Mobile retains its prototype planes. Neural links use spatial segments between authored node positions. Switching preserves shared orientation.

## Desktop recordings

- [AI](ai-desktop.webm)
- [Web](web-desktop.webm)
- [Mobile](mobile-desktop.webm)
- [Data](data-desktop.webm)
- [Software](software-desktop.webm)
- [Academic](academic-desktop.webm)

## Mobile and switching

- [390 px touch interaction](mobile-interaction.webm)
- [360 px touch interaction](mobile-360-touch.webm)
- [Rapid switching](rapid-switching.webm)

## Screenshots

| Domain | Neutral | Left | Right |
| --- | --- | --- | --- |
| AI | [AI](ai-neutral.png) | [Left](ai-left.png) | [Right](ai-right.png) |
| Web | [Web](web-neutral.png) | [Left](web-left.png) | [Right](web-right.png) |
| Mobile | [Mobile](mobile-neutral.png) | [Left](mobile-left.png) | [Right](mobile-right.png) |
| Data | [Data](data-neutral.png) | [Left](data-left.png) | [Right](data-right.png) |
| Software | [Software](software-neutral.png) | [Left](software-left.png) | [Right](software-right.png) |
| Academic | [Academic](academic-neutral.png) | [Left](academic-left.png) | [Right](academic-right.png) |

## Verification

Lint, build and git diff --check passed. Chrome emulation exercised six scene selections at 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768, 768×1024, 390×844 and 360×800. Keyboard rotation and reduced-motion mode were sampled. The [raw data](verification.json) records plane counts and frame dimensions. The domain name field was omitted by the test harness, so it does not independently prove domain identity. Touch was emulated. Full visibility of artwork at every mobile scroll position was not established.

The production baseline before Stage 5.6 was 545.17 kB JS / 51.63 kB CSS, with gzip sizes of 169.66 / 11.41 kB. The current build is 548.38 / 52.51 kB, with gzip sizes of 170.48 / 11.58 kB.

A single 3-second headless Chrome sample compared the working tree with committed HEAD before the orbit work. The working tree measured 16.7 ms median and 33.4 ms p95 frame intervals, versus 16.7 ms and 16.7 ms for HEAD. This differs from the uncommitted Mobile prototype baseline and is not a physical-device benchmark.

## Limitations

The artwork uses layered SVG and CSS perspective. Neural connections can appear different at steep angles. The software signal remains on its own SVG plane, so its connection to neighboring surfaces can shift under rotation. Full forward and reverse transition regression and anchor testing remain outstanding. No commit or push was made.
