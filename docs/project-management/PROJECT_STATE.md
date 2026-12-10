# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Current checkpoint:** OPT-006/LAB-C is implemented and in candidate review under the owner's explicit complete-and-publish instruction. OPT-005 and the four-lesson foundation MVP remain accepted. No OPT-007 work is authorized in this session.

**Candidate branch:** opt006-linear-programs-geometry-2026-12-09, based on main b5335da532b086007b82693433960034e5b74b94. Pending candidate/main/deployment/public verification; see OPT_006_REVIEW.md. Production still carries the accepted OPT-005 release until promotion.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–010 / foundation MVP | Done | Earlier release reports; old gates retained |
| OPT-005 / variables, domains and Python | Done | OPT_005_REVIEW.md |
| OPT-006 / lesson, LAB-C and Python | In Review | Design/implementation complete; local math checks pass; release gates pending |
| BL-011 / LAB-C LP region explorer | In Review | Reusable/standalone UI and solver cross-check implemented |
| M5 / modeling expansion | In Progress | OPT-005 complete, OPT-006 in review; OPT-007–008 remain planned |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Current evidence

- Local56 Node tests pass; LP tests cover40,656 independent geometry/objective comparisons plus49 default coefficient pairs. All earlier mathematical/search assertions retained.
- Standard-library exact Python example executes; four new tests pass including618 independent HiGHS LP comparisons under SciPy1.17.0 and displayed/downloaded-source identity.
- Candidate includes six lessons/activities,34 terms and a46-entry generated catalog, with seventeen public routes. Catalog/metadata, browser/a11y, strict build/links, main and live checks are still pending.
- Model: maximize3x+2y over x+y≤8,2x+y≤10,0≤x,y≤10; unique(2,6)/18. Objective2x+y has an entire optimal edge; zero objective makes every feasible point optimal. Empty/line/singleton cases preserve their semantics.

## Next exact action

Finish candidate verification, fix observed defects, then publish the tested source and verify production before closing OPT-006/LAB-C. Next planned curriculum lesson after this release is **OPT-007: Integer and Mixed-Integer Models**; do not start it in this task.
