# Baseline observations

Custom seeded exercise, no company starter found. Run `npm run baseline` in the project. [Raw terminal output](../screenshots/baseline.txt).

C1 matched O1. The cancelled lookup returned O2. Two lines of 2 × 125 and 2 × 350 yielded 950 cents. Both orders counted, only O1 contributed value. Preserve these results.

| Change to O1 | Observed | Cause and correction |
|---|---|---|
| One line with "2" / -1 / undefined | 250 / -125 / NaN | Multiplication coerces or propagates invalid numbers. Require positive safe integers. |
| sent | Accepted at 950 | Unrestricted status needs a literal set and runtime check. |
| Empty items | 0 | Reduce starts at zero. Require a nonempty array. |
| Null item / null order | Exceptions reading quantity / id | Check each object before accessing properties and return a located error. |
