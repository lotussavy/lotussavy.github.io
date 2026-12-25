# OPT-012 / Branch-and-Cut review record

December 25, 2026 — candidate implementation.

- Eleven-section lesson, seven assessments, embedded and standalone explorer, exact downloadable standard-library Python.
- Five new Node tests pass, including 5,304 settings with both objective senses, child orders and six cut policies. Independent lattice and integer references verify 10,084 events, 732 violated cuts (208 node-local), integer point preservation, cut scope, node branching, bound monotonicity, incumbent and exact terminal status. The no-cut trace equals the OPT-011 engine.
- Three Python tests pass; independent column-endpoint implementation matches all 5,304 browser-model traces field for field. SciPy HiGHS cross-checks 1,698 distinct node/cut LPs and 442 MILPs; source identical to inline code.
- Candidate accessibility metadata remains false until complete browser/site-wide verification. Dedicated screen-reader compatibility testing AT-001 remains outstanding. Synthetic teaching model only; no runtime guarantee or external peer review.

## Candidate iteration

Initial candidate 1cf1e4c2a808cb5d66c6811b456b77552476d4a4 passed independent model/Python, generated catalog, asset and site-wide link checks. OPT-012 interaction checks reached the rendered-math assertion; Kramdown had converted two prime/subscript formulas into emphasis, leaving unrendered TeX. Inspected the actual generated HTML artifact, replaced the post-cut symbol with Q_N consistently, clarified the infeasible re-solve transition, and extended the interactive suite with populated-tree axe checks at 1280/375/320px on both routes. No mathematical engine or plot code change was needed.

Corrected candidate 9dd755c1c54e25058069d656fb4d536b907b2e08: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993898) and [site-wide verification](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993954). The accessibility review flags are enabled only after both corrected candidate gates succeed. AT-001 remains outstanding.
