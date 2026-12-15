# Verification • 15 December 2026

Windows, Node 26.13.1, npm 11.20.0, Git 2.56.0.windows.3. Run from NexaOps-Order-Processing. PowerShell used npm.cmd.

| Command | Observed result |
|---|---|
| npm ci --offline --ignore-scripts --no-audit | Clean install from lock and cache, 3 packages |
| npm audit | Separate online check at install, zero known vulnerabilities |
| npm run baseline | Reproduced [seeded problems](../screenshots/baseline.txt) |
| npm run assessment | Expected diagnostics accounted for, no unexpected errors |
| npm run type-check | Source and assessment passed |
| npm run lint | Final run clean across 16 files |
| npm test | 9 passed, 0 failed, 0 skipped |
| npm run build | tsc emitted runnable JS |
| npm run demo | Two accepted, three rejected, continued processing |

[Verification stdout](../screenshots/verification.txt) includes the Node test results. Biome printed its check count separately. The example commands in the assessment README produced 250 and NaN in JS, then 250 and Missing quantity in TS.

## Manual output review by Codex

Compared [demo](../screenshots/demo.txt) with the fixtures. C1 returned O1, cancelled returned O2, completed had no match. O1 was 250 + 700 = 950 cents. O2 showed 250 but did not increase summary value. Quantity, root and status errors identified the failure before O2 succeeded. Automated checks also exercise empty collections, malformed lines, leap dates, copying and overflow.

## Findings and retest

Sandbox registry access returned EACCES. An approved registry lookup and install succeeded. Two older repositories required command-scoped safe.directory due to different OS owners. No global setting changed. LF to CRLF notices were Git checkout normalization. Initial lint reported one unused teaching function and five template suggestions. Exported the fixture and applied targeted interpolation edits. Repeated all six project commands successfully. No failing runtime tests or unexpected compiler errors occurred. CLI transcripts replace graphical captures. No UI, database or network integration exists to test.
