# Migration review

| Baseline behavior | Strict implementation | Verification |
|---|---|---|
| Direct access throws on null | record narrows unknown before destructuring. parseItem returns the indexed path. | Root and nested tests |
| Text quantities coerce, missing values become NaN, negatives subtract | typeof and Number.isSafeInteger precede range checks. Zero prices remain valid. | Numeric matrix |
| Any status passes | OrderStatus derives from the runtime tuple. statusValue narrows incoming values. | Literal fixture and invalid header test |
| Empty lines produce zero | Require 1–100 lines and rebuild known fields only. | Array and mutation tests |
| Unchecked references and dates | Catalog lookup and UTC calendar round trip | Unknown IDs and leap-year tests |
| Arithmetic can lose precision | Check line, order and aggregate totals. Convert order overflow to a Result failure. | MAX_SAFE_INTEGER boundary test |
| Valid filters and totals | Keep cents and cancellation policy. Add per-status counts. | Baseline parity and mixed summary tests |

The former processOrder returned a summary even for malformed records. Its replacement parseOrder returns Result<Order>. Callers must narrow on ok before using data. The compiler checks that contract, while runtime checks enforce the actual input rules. No existing deployed consumer or schema changes.
