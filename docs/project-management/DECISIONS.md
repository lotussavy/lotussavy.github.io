# Architecture & Project Decision Register

## ADR-042 — LP Relaxations and Bounds

Accepted December 25, 2026. Use one fixed feasible-region family with objective sense control, scaled-six exact LP vertices, exhaustive integer reference and independent Python interval scan/HiGHS oracle. Explicitly separate selected candidate gap, integrality gap and integer-tightened certificate. Preserve all earlier checks and AT-001; promotion requires verified candidate gates.


## ADR-037 — complete and publish OPT-005 with an independent domain comparison

**Accepted December 9, 2026 (America/Chicago).** The owner requested “Complete OPT-005 and push it and make it live.” Complete the full lesson, reusable standalone Domain Explorer, independent rational Python example and publication checks in this session. This supersedes the earlier design-only allocation. Keep the same original quadratic score and allowance when comparing continuous, integer and binary feasible sets; state the changed scheduling meaning, preserve ties, and verify the real optimum analytically rather than by sampling. This is a one-variable nonlinear teaching activity, not LAB-C or an LP solver. Extend existing navigation, search/index assertions and browser/accessibility coverage without removing earlier checks. Preserve ADR-029/AT-001. OPT-006 follows only after the OPT-005 release is verified.

A decision is **Proposed**, **Accepted**, **Superseded**, or **Rejected**. Include rationale, alternatives, and evidence. Revising an accepted decision requires a new entry or explicit supersession.

| ID | Decision | State | Rationale / trigger |
|---|---|---|---|
| ADR-000 | Treat GitHub version-controlled files as continuity source of truth | Accepted 2026-11-11 | Chat context can expire; reconstruct work from verifiable artifacts |
| ADR-001 | Use existing academic site as public home | Accepted 2026-11-11 (source-level) | Existing shared Jekyll shell supports new permalink; deployment test pending |
| ADR-002 | Prefer static-first Jekyll + vanilla JavaScript for MVP | Accepted 2026-11-11 (provisional until build QA) | Existing site includes client-side interactions; no framework migration needed for first four lessons |
| ADR-003 | Six-level beginner-to-researcher curriculum | Baseline | Defined in blueprint; revisit after reader testing |
| ADR-004 | Single article pattern and lab contract | Baseline | Consistency, instructional quality, testability |
| ADR-005 | MVP: OPT-001–004 and LAB-A/B | Baseline | Keep first release focused |
| ADR-006 | Advanced eVTOL/PCMTSP after foundational track | Baseline | Avoid blocking MVP on research complexity |
| ADR-007 | Store non-sensitive project docs in repository, excluded from Jekyll published site | Accepted 2026-11-11 | Easy versioning while avoiding public-site navigation; **GitHub contents remain public** |

| ADR-008 | Add visible main/footer links to /optimization/ after committing page source | Supersedes earlier hold, 2026-11-11 | User requested discoverability; site currently contains the landing page source. Deployment remains to be verified. |
| ADR-009 | Use landing page with preview-only lab and no links to unpublished lessons | Accepted 2026-11-11 | Avoid misleading users into thinking LAB-A or OPT-001 are already released |

| ADR-010 | Use `optimization-lesson` nested Jekyll layout with shared header/footer includes | Accepted 2026-11-11 (source-level) | Single maintainable lesson structure, inherits site shell and page SEO without framework migration |
| ADR-011 | Front matter is the lesson metadata contract; draft previews are noindex and off sitemap | Accepted 2026-11-11 | Stable IDs, prerequisites, review flags and editorial controls without server/database |
| ADR-012 | Scoped `ol-` CSS compiled by Jekyll and conditional load on lesson pages | Accepted 2026-11-11 (pending build verification) | Avoid global stylesheet changes and keep lesson assets isolated |

| ADR-013 | Implement LAB-A as dependency-free deterministic JavaScript, exposed to CommonJS and browsers | Accepted 2026-11-11 | Avoid solver/server dependency; keep mathematics separate from UI and usable with current Jekyll stack |
| ADR-014 | Report exact optimality only for fixed integer domain 0–12 with full enumeration plus analytical bound | Accepted 2026-11-11 | Guarantees are proven for toy model, not actual fleet operation |
| ADR-015 | Store independent fixtures and Node tests under excluded `scripts/optimization/` | Accepted 2026-11-11 | Reproducible tests without exposing test assets as production pages |

| ADR-016 | Implement LAB-A as a reusable Jekyll include plus scoped SCSS and DOM controller | Accepted 2026-11-11 (source-level) | Fits existing stack and keeps educational computation isolated |
| ADR-017 | Keep LAB-A preview noindexed until browser/lesson review | Accepted 2026-11-11 | Prevent premature claims and avoid linking unfinished OPT-001 publicly |
| ADR-018 | Drive numerical labels and chart through BL-004 model API only | Accepted 2026-11-11 | Single audited source of objective, candidate list and optimum |

| ADR-019 | Adopt one major milestone per working day and track daily gates | Accepted 2026-11-11 | Protect learning quality and avoid rushing the full curriculum; incomplete gates roll forward |
| ADR-020 | Use GitHub Actions Node+Jekyll checks as repeatable release evidence | Accepted 2026-11-11 (execution unverified) | Host reproducible build/test checks in repository; a workflow commit alone is not a pass |

| ADR-021 | Use prediction-first pedagogy and align five OPT-001 objectives to LAB-A interactions and knowledge checks | Accepted 2026-11-11 (design) | Demonstrate decision/objective/feasibility distinction before mathematical formalization; no lesson published |
| ADR-022 | Split OPT-001 work into instructional design, draft implementation and separate release review | Accepted 2026-11-11 | Enforce one milestone per session and avoid conflating lesson plan with published page |

| ADR-023 | Keep OPT-001 on a stable but nonindexed draft route until separate BL-006C release review | Accepted 2026-11-11 | Complete article can be tested while preserving user preference for daily milestones and preventing premature public release |
| ADR-024 | Use an existing LAB-A include and versioned Python reproduction; never duplicate browser mathematical logic | Accepted 2026-11-11 | Retain a single audited JavaScript source of interactive results; Python aids independent comprehension |
| ADR-025 | Emit robots metadata from Jekyll front matter and load MathJax only for lesson pages | Accepted 2026-11-11 (render validation pending) | Ensure development previews request no indexing and equations have a dedicated presentation path |

| ADR-026 | Block OPT-001 publication until current rendered Chromium/MathJax checks and manual accessibility review pass | Accepted 2026-11-11 | Accurate source alone does not establish accessible live math or release readiness |
| ADR-027 | Load LAB-A stylesheet in the shared lesson head based on declared labs | Accepted 2026-11-11 | Semantic HTML and one consistent reusable component; source change verified, deployed render pending |

## Decision template
- **ID / date / proposer:**
- **Context and evidence:**
- **Decision and status:**
- **Alternatives and trade-offs:**
- **Consequences / testing:**
- **Revisit trigger:**

## 2026-11-13 — release scope and verification decisions

### ADR-028 — owner-authorized completion through OPT-001

**Accepted.** The owner's instruction to complete all work before OPT-002 and update the live website supersedes the earlier illustrative dates and separate-session allocation. Complete and publish OPT-001 and LAB-A, then stop. The owner has authorized publication; no additional editorial permission prompt is required.

### ADR-029 — precise accessibility evidence and compatibility follow-up

**Accepted; revises ADR-026's test-method requirement.** Retain the blocking production build, mathematical, rendered-equation, browser, keyboard, mobile-reflow and measured-contrast checks. Use manual browser accessibility-tree and assistive-MathML inspection plus automated WCAG-tagged axe audits as the supported accessibility review for this release. A dedicated screen-reader session could not be completed after an attempted native setup; record this explicitly as AT-001, a compatibility follow-up, and do not claim independent human screen-reader approval, universal assistive-technology compatibility, or full WCAG conformance. `accessibility_reviewed` means the documented review was performed, not that every device combination was certified.

### ADR-030 — canonical profit lab and stable existing links

**Accepted.** Publish LAB-A at `/optimization/labs/profit/` and preserve `/optimization/labs/profit-preview/` through the GitHub Pages-supported redirect plugin already present in the dependency lock. Link the homepage to the released lesson and canonical lab. Keep the authoring template nonindexed.

### ADR-032 — complete OPT-002 with a reusable one-variable model builder

**Accepted November 13, 2026.** The owner explicitly requested completing OPT-002 in this session. Author, implement, review and publish the whole lesson; this supersedes the earlier design-only session allocation. Reuse LAB-A financial computations; add separate exact model/constraint logic, a standalone builder route and an independent Python reproduction. Keep this introductory one-variable activity distinct from the later LAB-B two-dimensional feasibility explorer. Validate all 15,639 supported parameter/objective settings against independent certificates. Preserve ADR-029's accessibility evidence boundary. Do not start OPT-003.

## ADR-033 — Complete OPT-003 with the planned LAB-B

**Date:** 2026-11-13. **Status:** Accepted for this owner-authorized lesson release.

Implement the Feasibility and Trade-offs lesson and reusable two-dimensional LAB-B together. Two resource inequalities and an optional minimum share a continuous bounded domain. Switches exclude rules, while domain bounds always apply. No objective or optimizer is invented. Preserve feasible lines and singletons rather than inferring emptiness from zero area. Half-hour controls sample a continuous set. Independently check the clipping engine against boundary intersections for all 109,368 supported settings; verify the exact Python implementation separately. Release only after candidate checks and record live evidence. OPT-004 and LP objective exploration remain later work. ADR-029/AT-001 remains unchanged.

**ADR-033 completion:** OPT-003/LAB-B released on `ba76696b3caa7279957acadc974ea54005550a68` after successful candidate/main checks, deployment and direct production review. See OPT_003_REVIEW.md.

## ADR-034 — Complete OPT-004 with explicit evidence for optimality

**Date:** 2026-11-17. **Status:** Accepted for the owner-authorized next-step release.

Use an original two-peak continuous score with a variable feasible upper limit. Separate a deliberately chosen comparison record from a global certificate; exclude infeasible candidates from ranking, preserve tied optima, and invalidate the certificate when the model changes. Prove the global answer with bounds on each quadratic; independently verify with piecewise arithmetic, derivative signs and exact Python. The comparator is an OPT-004 activity, not LAB-C or a general nonlinear solver. Complete candidate checks before promotion and record live evidence. BL-009 glossary/search follows the four lessons; the full MVP remains subject to BL-010. ADR-029/AT-001 remains unchanged.

**ADR-034 validation environment:** Pin both validation workflows to Ubuntu 24.04 while Playwright 1.56.1 remains pinned. An observed move of `ubuntu-latest` to 26.04 broke Chromium setup; record and validate deliberate runner upgrades rather than relying on that moving label.

**ADR-034 completion:** OPT-004/comparator released on `1a6a36102a71f65fbba7549b8fd6ba119e682fab` after passing final candidate/main checks, deployment and public verification. Both workflows use pinned Ubuntu 24.04; all tests and thresholds remain enabled. BL-009 is next.

## ADR-035 — One foundation glossary and a published-content local index

**Date:** 2026-11-17. **Status:** Accepted for the owner-authorized BL-009 release.

Render 30 concise terms from one JSON data source, with stable `/optimization/concepts/#slug` anchors, examples, aliases, related terms and published-lesson links. Use these anchors for the proposed per-concept destinations; expand individual concept pages only when longer material warrants them. Generate the search catalog from that glossary and published lesson-layout pages, excluding drafts and previews. Match names, aliases, definitions, examples, summaries and key concepts locally, with deterministic all-word ranking and type filters. Put shareable query state in the URL fragment; native skip/top links preserve it. Keep definitions and browse links usable without JavaScript, and provide explicit load failure/retry. Shared reference navigation and concept chips expose the features throughout the released learning path.

This completes BL-009 after release gates pass. A separate full MVP review (BL-010) assesses package completeness, start/relationship/editorial requirements, end-to-end learning tasks and release evidence. Creating its checklist does not mark the review passed. ADR-029/AT-001 remains unchanged.

**ADR-035 completion:** BL-009 released on `e557de698779f0c8afa219ec1a1bc1d5f2ae5b8d` after candidate/main checks, deployment and public verification. M3 is complete in the recorded scope. BL-010 is next; its checklist is prepared and has not been executed.

### ADR-036 — complete the foundation MVP and record the review boundary

**Accepted November 17, 2026.** The owner requested “Complete the review and lets wrap this up.” Complete BL-010, repair package gaps and publish after passing candidate gates. Add a dedicated beginner start guide and editorial/corrections page. An explicit linked relationship explanation, 90 related-term links and lesson prerequisites satisfy basic P0 concept relationships; a separate graph route is not required. Preserve the published mathematical models, existing hosting and planned expansion labels.

Record assisted editorial inspection, independent mathematical implementations, browser/keyboard/reflow audits and exact CI/deployment evidence separately. This release uses assisted editorial review under the owner's publication authorization; it does not claim that a separate human editorial/peer review or novice learner study was performed (clarifies the original §10.1 human-review aspiration). Retain ADR-029/AT-001 openly. Close BL-010/M4 only after the complete checked package is live; do not begin OPT-005 or advanced labs in this wrap-up.

**ADR-036 completion — December 9, 2026:** The owner requested completing the previous task before beginning the next lesson. Published website source `59e96934b7638097e32eeab6d9e020b869206226` has successful candidate/main validation and Pages deployment; current production navigation, all four activity examples, search/glossary/correction links, downloads and metadata were verified. Closeout candidate `ccb06d3d50e4a11dbd4829aae82eb098e26fa992` passes both workflows and stabilizes the existing download assertion. MVP_REVIEW_REPORT.md records the final GO verdict, exact evidence and review limits. BL-010/M4 are complete. AT-001 remains unexecuted. The next owner-directed milestone is OPT-005 instructional design; no lesson expansion was performed here.

**ADR-037 completion — December 9, 2026:** Source `e27bb088ee13366ed59031c313a3b0aa566f5c16` passed [candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769861) and [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769817) checks before promotion; main validation, Pages and direct production review also succeeded. OPT-005 includes the complete lesson, reusable/standalone Domain Explorer, independent exact-rational Python, five assessments and discovery integration. OPT_005_REVIEW.md records exact gates, repairs, performance baseline and review limits. OPT-005 is complete; M5 continues with OPT-006 instructional design when requested. Dedicated screen-reader compatibility remains AT-001.

## ADR-038 — Complete OPT-006 with LAB-C and publish after verified gates

**Accepted December 9, 2026.** The owner explicitly requested “Complete Opt-006 and make it live.” This authorizes full design, implementation, verification, main promotion and public deployment, superseding the preceding design-only handoff. Reuse verified LAB-B bounded geometry and add a linear objective with complete optimal-face reporting. Use exact independent boundary enumeration and a trusted HiGHS solver cross-check. Include the full lesson, standalone/reusable LAB-C, Python, glossary/navigation/search and release evidence. Retain all old tests, the accepted foundation/OPT-005 evidence and ADR-029/AT-001 boundaries. Do not begin OPT-007 during this task. Mark Done only after passing candidate/main gates, Pages and direct live verification.

**ADR-038 completion — December 9, 2026:** Source `298e64ceb92ed22f47cb79c97f50a20445ff8d16` passed [candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465913) and [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465887) checks before promotion. Main checks, Pages and direct public verification succeeded. OPT_006_REVIEW.md records 60 Node checks, 16 Python regressions, nine browser suites, 51 accessibility/reflow audits, 618 HiGHS comparisons and complete production delivery evidence. OPT-006 and BL-011/LAB-C are Done; M5 continues with OPT-007 design when requested. AT-001 remains unexecuted.

## ADR-039 — Complete OPT-007 and publish the verified comparison

**Accepted December 9, 2026.** The owner requested “Complete OPT- 007 and make it live.” This supersedes the prior design-only handoff and authorizes design, implementation, verification, main promotion and publication. Compare LP, x-integer/y-continuous MILP and all-integer domains on one original bounded linear model. Preserve full ties/intervals, distinguish relaxation bounds from solver gaps and independently verify exact values and infeasibility. Include the full lesson, reusable/standalone activity, Python, discovery and continuity records. Retain earlier gates and ADR-029/AT-001 boundaries; do not begin OPT-008. Close only after candidate/main/Pages/public checks pass.

**ADR-039 completion — December 9, 2026:** Source 8c7657f70a4e1d9bb9901a27baed84631c8b3e01 passed final candidate/main checks, Pages and direct public verification. OPT-007 is Done; OPT_007_REVIEW.md records exact evidence, numerical solver settings, complete domain semantics and review limits. M5 continues with OPT-008 design when requested; AT-001 remains unexecuted.

## ADR-040 — Complete OPT-008 and close the verified modeling expansion

**Accepted December 9, 2026.** The owner requested “Work on OPT -008 and make it live.” This authorizes full design, implementation, verification, main promotion and publication beyond the prior design-only handoff. Use an original bounded kit model to distinguish implementation verification, declared-policy auditing, dimensional consistency, sensitivity and real-world validation. Reject unit errors before solving; preserve contradictions, negative optima and all ties; report currently implied rules separately from explicit coverage. Include complete lesson, reusable/standalone audit, independent Python, discovery and continuity records. Retain all earlier gates and ADR-029/AT-001 limits. Close OPT-008/M5 only after successful candidate/main/Pages/public checks; do not begin OPT-009 in this task.

**ADR-040 completion — December 9, 2026:** Source a693042230b24ce0ad634e659299f5164d6460c6 passed final candidate/main gates, Pages and direct production verification. OPT-008 and M5 are Done within the documented review scope. OPT_008_REVIEW.md records all checks, the complete modeling package and explicit limits. M6/OPT-009 design is next when requested; AT-001 remains unexecuted and no algorithm lesson was started.

## ADR-041 — Complete OPT-009 and start the verified algorithms expansion

**Accepted December 10, 2026.** The owner requested “Complete OPT-009 now and make it live.” This authorizes full design, implementation, verification, main promotion and publication beyond the prior design-only handoff. Use exact candidate counts and an original binary project search to distinguish candidate spaces, feasibility, evaluated records, incumbents and full-coverage certificates. Preserve all ties, honest no-incumbent/incomplete/infeasible states, independent oracles and explicit complexity assumptions. Include the complete lesson, reusable/standalone Enumeration Explorer, Python, assessments, glossary/navigation/search and continuity records. Retain every earlier gate and ADR-029/AT-001 limits. M5 remains accepted; M6 begins and is not complete. Do not start OPT-010. Close only after successful candidate/main/Pages/public checks.

**ADR-041 completion — December 10, 2026:** Source 333a19d6efa23dfb37e123dd0deb69cf36b587ce passed final candidate/main gates, Pages and direct production verification. OPT-009 is Done within the documented review scope. OPT_009_REVIEW.md records counts, prefixes, complete ties, certificates, complexity assumptions and review limits. M5 remains accepted; M6 is in progress. OPT-010 design is next when requested; that lesson was not started. AT-001 remains unexecuted.

## ADR-043 — Complete OPT-011 and publish LAB-D

**Accepted December 25, 2026.** The owner requested “Complete this branch and bound chapter and let me know once it is completed.” Complete the original teaching family, exact node LP solver and validated tree, Python, assessments, standalone LAB-D, discovery and continuity records. Preserve all earlier gates and AT-001. Close only after successful candidate/main/Pages/public verification. Do not begin OPT-012.

**ADR-043 completion — December 25, 2026:** Source 06e26506bad9654e811bfd29c072bb0183b4aa94 passed candidate/main, Pages and direct public verification. OPT-011 and LAB-D are Done within the review scope. OPT_011_REVIEW.md records all evidence and explicit limits. M6 remains in progress; OPT-012 design is next when requested.

## ADR-044 — Complete OPT-012 and publish the verified Branch-and-Cut Explorer

**Accepted December 25, 2026.** The owner requested “Complete the next lab which is OPT 012 Branch and Cut after completing it. Let me know.” Complete the original teaching family, global and node-local cut proofs, exact LP reoptimization and tree, before/after plot, independent Python, assessments, standalone activity, discovery and continuity records. Preserve all earlier gates and AT-001. Close only after successful candidate/main/Pages/public verification. Do not begin OPT-013.

**ADR-044 completion — December 25, 2026:** Source a0bfea115c0ed227ec10b75601cb38205003a9ba passed candidate/main, Pages and direct public verification. OPT-012 is Done within the review scope. OPT_012_REVIEW.md records all evidence and explicit limits. M6 remains in progress; OPT-013 design is next when requested.

## ADR-045 — Complete OPT-013 and publish the verified Heuristic vs Exact Explorer

**Accepted December 25, 2026.** The owner requested “Let's work on our next task which is heuristic versus exact methods.” Complete the original six-project teaching family, greedy and strictly improving one-add/swap heuristics, exact subset prefixes and warm starts, LP bounds and certificates, independent Python, assessments, reusable/standalone activity, discovery and continuity records. Preserve all earlier gates and AT-001. Close only after successful candidate/main/Pages/public verification. Do not begin OPT-014.

**ADR-045 completion — December 25, 2026:** Source 89eb1986987b57f54d35450584284f47ad263f11 passed candidate/main, Pages and direct public verification. OPT-013 is Done within the review scope. OPT_013_REVIEW.md records all evidence and explicit limits. M6 remains in progress; OPT-014 design is next when requested.

## ADR-046 — Complete OPT-014, verified solver log explorer and M6

**Accepted December 25, 2026.** The owner requested “Let's complete this final chapter of level three.” Complete the original deterministic log replay, feasible/global-bound interpretation, absolute and relative gaps, solver status and stopping examples, independent Python, reusable/standalone activity, knowledge checks, discovery and continuity records. Clearly distinguish teaching logs from actual commercial solver output and mathematical gap conventions from vendor attributes. Preserve all earlier gates and AT-001. Close only after successful candidate/main/Pages/public verification. Do not begin OPT-015.

**ADR-046 completion — December 25, 2026:** Source de2650355687f137db7598e77ed27a4b455e7908 passed candidate/main, Pages and direct public verification. OPT-014 and M6 are Done within the review scope. OPT_014_REVIEW.md records all evidence and explicit limits. M7/OPT-015 design is next when requested.
