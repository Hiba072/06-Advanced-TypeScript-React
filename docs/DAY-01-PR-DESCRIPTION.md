# Day 01 — NexaOps Assessment and Strict TypeScript Migration

## Why
Local issue [Day 01](DAY-01-ISSUE.md). Unchecked order lines can corrupt totals or interrupt a report. The assessment demonstrates how to preserve valid behavior while rejecting malformed input.

## What changed
Added paired compile exercises, a seeded JS baseline, strict nested models, catalog checks, field errors, guarded totals, customer and status filters, summaries, regression tests and review notes.

## How tested
Ran npm ci --offline --ignore-scripts --no-audit, npm audit, npm run baseline, npm run type-check, npm run lint, npm test, npm run build and npm run demo. All nine tests passed including overflow, invalid dates and cancellation. Corrected one lint warning and five style suggestions. Reviewed the demo manually as an agent. Two orders counted, 950 cents included, three bad payloads rejected. See [terminal evidence](../screenshots/) and [test report](DAY-01-TEST-REPORT.md).

## Data / API / migration impact
Local intake now returns Result<Order> with integer cents and validated date strings. Callers must check ok. No public API, database or schema migration.

## Risks and rollback
Static IDs and historical prices need business confirmation. No deduplication or stock reservation. Withdraw the branch or revert the merged change via reviewed PR. No persisted state.

## AI assistance
Codex generated code, tests and documentation, ran checks and inspected changes. Student explanation and full human diff review pending. Request engineer review before merge.
