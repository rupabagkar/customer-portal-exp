# Pipeline Summary

**Generated:** 2026-05-18T04:50:22.477Z

## Result: ✔ SUCCESS

## Agents

| Agent | Status | Duration |
|-------|--------|----------|
| ProjectArchitect | ✔ Passed | 1.3s |
| UIUXAnalyser | ✔ Passed | 1.6s |
| ChangeImpact | ⏭ Skipped | — |
| UIBuilder | ✔ Passed | 162.2s |
| APIAgent | ✔ Passed | 0.7s |
| SecurityAuditor | ✔ Passed | 1.0s |
| TestingAgent | ⏭ Skipped | — |
| QualityAgent | ✔ Passed | 8.4s |
| NavigationPatcher | ✔ Passed | 0.7s |
| ConfidenceAuditor | ✔ Passed | 8.4s |

## Validation Gates

| Gate | Label | Blocking | Result |
|------|-------|----------|--------|
| V1 | Design Structural (empty screens = hard block) | No | ✔ Passed |
| V2-UI | UI Boundary | No | ✔ Passed |
| V2-API | API Boundary | No | ✔ Passed |
| V3 | Security (BLOCKING on critical findings) | Yes | ✔ Passed |
| V5-Repair | Quality: Screen Repair | No | ✔ Passed |
| V5-Visual | Quality: Visual Fidelity | No | ⚠ Warning |
| V7 | Quality: Navigation Graph | No | ✔ Passed |
| V8 | Compile Check (tsc) — set maxCompileErrors in validation-policy.json to enforce | No | ✔ Passed |
| V6 | Confidence Audit | No | ✔ Passed |

## Non-Blocking Warnings

### V5-Visual: Quality: Visual Fidelity

- ✖ Average fidelity score ≥ 70% — Average: 0.0% (threshold: 70%)

