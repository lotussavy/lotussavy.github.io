# OPT-012 / Branch-and-Cut review record

December 25, 2026 — candidate implementation.

- Eleven-section lesson, seven assessments, embedded and standalone explorer, exact downloadable standard-library Python.
- Five new Node tests pass, including 5,304 settings with both objective senses, child orders and six cut policies. Independent lattice and integer references verify 10,084 events, 732 violated cuts (208 node-local), integer point preservation, cut scope, node branching, bound monotonicity, incumbent and exact terminal status. The no-cut trace equals the OPT-011 engine.
- Three Python tests pass; independent column-endpoint implementation matches all 5,304 browser-model traces field for field. SciPy HiGHS cross-checks 1,698 distinct node/cut LPs and 442 MILPs; source identical to inline code.
- Candidate accessibility metadata remains false until complete browser/site-wide verification. Dedicated screen-reader compatibility testing AT-001 remains outstanding. Synthetic teaching model only; no runtime guarantee or external peer review.

## Candidate iteration

Initial candidate 1cf1e4c2a808cb5d66c6811b456b77552476d4a4 passed independent model/Python, generated catalog, asset and site-wide link checks. OPT-012 interaction checks reached the rendered-math assertion; Kramdown had converted two prime/subscript formulas into emphasis, leaving unrendered TeX. Inspected the actual generated HTML artifact, replaced the post-cut symbol with Q_N consistently, clarified the infeasible re-solve transition, and extended the interactive suite with populated-tree axe checks at 1280/375/320px on both routes. No mathematical engine or plot code change was needed.

Corrected candidate 9dd755c1c54e25058069d656fb4d536b907b2e08: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993898) and [site-wide verification](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993954). The accessibility review flags are enabled only after both corrected candidate gates succeed. AT-001 remains outstanding.

## Final production release

Teaching source a0bfea115c0ed227ec10b75601cb38205003a9ba; tested candidate 9dd755c1c54e25058069d656fb4d536b907b2e08.

- 97 Node checks (93 model/data/search and 4 generated catalog), twelve teaching examples, 37 Python regression tests. The new exact cut/search engine was checked over 5,304 configurations and 10,084 events, including 732 violated cuts (208 local), integer point preservation and exact terminal results. Independent Python reproduces all traces; 1,698 HiGHS LPs and 442 MILPs independently cross-check the results.
- 15 browser behavior suites and 87 axe-tagged accessibility/reflow audits for 29 routes at 1280/375/320px. Strict site check: 130 HTML pages and 5,923 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993898), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993954), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622500), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622443), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792620585).
- Direct production inspection: Chapter and standalone route canonical and indexable; chapter 75 MathJax containers, no math errors or horizontal overflow. Root global cut 35/3 to 11, 3 to 3 integer points, terminal 11 (1 node, 2 LP solves); local cut 15/2 to 8, certified cost 9 (5 nodes, 7 LP solves, 2 cuts); LP-only case certified integer infeasible; standalone zero scenario certified optimum 0. Lab home links and OPT-012 search results (87-entry catalog) verified. No site-script console errors observed; unrelated browser extension logged errors.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 82, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-012 done; M5 remains accepted, LAB-D remains accepted and M6 continues. Next OPT-013 Heuristics vs Exact Methods instructional design, not started. Earlier entries remain historical evidence.
