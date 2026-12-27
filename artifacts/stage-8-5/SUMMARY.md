# Stage 8.5 summary

**READY WITH DOCUMENTED LIMITATIONS**

| Area | Baseline | Final | Change | Status |
| --- | ---: | ---: | --- | --- |
| Initial JavaScript gzip | 188.47 kB | 172.18 kB | −16.29 kB | Reduced |
| Deferred JavaScript gzip | 4.36 kB | 4.36 kB | Approximately level | Preserved |
| Total JavaScript gzip | 192.82 kB | 176.53 kB | −16.29 kB | Reduced |
| Projects JS gzip estimate | 15.02 kB | 15.01 kB | Source-mapped estimate | Above 12 kB |
| Projects CSS gzip estimate | 5.65 kB | 5.65 kB | Level | Above 5 kB |
| Unthrottled traversal p95 | 66.6 ms | 50.1 ms | Median of three isolated sweeps | Lab |
| Long tasks, unthrottled | 0 | 1 | Three isolated sweeps each | Lab |
| Warm project activation p95 | 13.9 ms | 14.9 ms | Same DOM-readiness probe | Lab |
| Responsive probes | 17 | 17 | 13 standard plus 4 extra | Measured |
| Complete round trips | 10 | 20 | +10 | Sampled |
| SVG ID duplicates during switch | 6 | 0 | One stable definition set | Fixed |
| Chrome integration assertions | 32/33 | 33/33 | Baseline Enter harness corrected | Passed final |
| Supplemental checks | 17/19 | 24/24 | Added focused checks | See report |
| Edge integration assertions | — | 33/33 | Added Edge | See report |

[Full report](REPORT.md) · [Visual gallery](index.html) · [Viewport matrix](viewport-matrix.csv)
