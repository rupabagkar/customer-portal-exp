# Gate Decisions

This document explains every validation gate decision and any policy overrides applied.

## ✔ V1: Design Structural (empty screens = hard block)

- **Result:** Passed
- **Blocking:** No
- **Duration:** 9ms
- **Policy version:** applied

### Checks

- ✔ design.ir.json is valid JSON
- ⚠ design.ir.json schema: 2 non-critical warning(s) — $.components[0].type: Value "ui" not in enum [atom, molecule, organism, template, page]; $.components[1].type: Value "ui" not in enum [atom, molecule, organism, template, page]
- ✔ IR has design tokens field
- ✔ IR has "meta" field
- ✔ IR has "screens" field
- ✔ IR has "components" field
- ✔ IR has "navigation" field
- ✔ IR has "apiContracts" field
- ✔ Design IR has 2 screen(s)
- ✔ No dangling component references
- ✔ All screens have route paths
- ✔ All tokens are well-formed
- ✔ No critical a11y issues

## ✔ V2-UI: UI Boundary

- **Result:** Passed
- **Blocking:** No
- **Duration:** 30ms
- **Policy version:** applied

### Checks

- ✔ Manifest is valid JSON
- ✔ All manifest files exist on disk
- ✔ UI architecture plan was produced
- ✔ UI build plan was produced
- ✔ TypeScript types file generated
- ✔ No forbidden security patterns in generated code
- ✔ UI builder confidence above minimum threshold — Confidence: 80.0%

## ✔ V2-API: API Boundary

- **Result:** Passed
- **Blocking:** No
- **Duration:** 10ms
- **Policy version:** applied

### Checks

- ✔ API manifest is valid JSON
- ✔ API covers all Design IR contracts
- ✔ Auth annotations present

## ✔ V3: Security (BLOCKING on critical findings)

- **Result:** Passed
- **Blocking:** Yes
- **Duration:** 6ms
- **Policy version:** applied

### Checks

- ✔ Security report is valid JSON
- ✔ No critical security findings
- ✔ SecurityAuditor agent completed successfully

## ✔ V5-Repair: Quality: Screen Repair

- **Result:** Passed
- **Blocking:** No
- **Duration:** 13ms
- **Policy version:** applied

### Checks

- ✔ Report is valid JSON
- ✔ All repair phases completed
- ✔ No empty page files

## ⚠ V5-Visual: Quality: Visual Fidelity

- **Result:** Failed
- **Blocking:** No
- **Duration:** 8ms
- **Policy version:** applied

### Checks

- ✔ Report is valid JSON
- ✔ All screens pass visual fidelity — 0/0 screens pass
- ✔ No severely broken screens
- ✖ Average fidelity score ≥ 70% — Average: 0.0% (threshold: 70%)

## ✔ V7: Quality: Navigation Graph

- **Result:** Passed
- **Blocking:** No
- **Duration:** 44ms
- **Policy version:** applied

### Checks

- ✔ Navigation graph report is valid JSON
- ✔ All IR routes present in generated routes file
- ✔ All IR screens have a route defined
- ✔ Dead-end screen check
- ✔ No dangling navigation edges
- ✔ All screens are reachable
- ✔ All code routes documented in IR
- ✔ Navigation graph overall result — 0 failure(s), 0 warning(s), 0 info

## ✔ V8: Compile Check (tsc) — set maxCompileErrors in validation-policy.json to enforce

- **Result:** Passed
- **Blocking:** No
- **Duration:** 5712ms
- **Policy version:** applied

### Checks

- ✔ tsconfig.json exists — Found
- ✔ TypeScript compilation — No compile errors
- ✔ Import resolution — All imports resolve

## ✔ V6: Confidence Audit

- **Result:** Passed
- **Blocking:** No
- **Duration:** 6ms
- **Policy version:** applied

### Checks

- ✔ Confidence audit report is valid JSON
- ✔ App compiles and renders without crashing — All 31 file(s): imports resolve | tsc: no errors
- ✔ All screens show meaningful content — All 2 page(s) have content
- ✔ Navigation works between screens — No href="#" links, 1 Link component(s) used, Layout shell: yes
- ✔ Ready for design review/demo — Compile: PASS | Screens: PASS | Navigation: PASS
- ⚠ Confidence audit overall result — 7/8 items passed, 1 partial, 0 failed
- ✔ Human-readable confidence report produced — design/reports/confidence-audit.md

