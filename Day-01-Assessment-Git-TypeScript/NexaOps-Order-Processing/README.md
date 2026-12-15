# NexaOps — Order Processing & TypeScript Migration

Operations reports should survive incomplete nested orders. Compare the seeded [JavaScript baseline](baseline/README.md) with a strict, in-memory CLI.

## Run here

With Node 26 and npm 11 run `npm ci --ignore-scripts`. Then run `npm run baseline` and `npm run demo`. Verify with `npm run type-check`, `npm run lint`, `npm test` and `npm run build`. Test and demo rebuild automatically. NodeNext emits ESM to dist.

## Contract and flow

- src/data supplies unknown payloads and a fictional Customer and Product catalog. src/domain defines Order headers with a readonly list of OrderItem values.
- src/validation/order.ts returns the first field error or a fresh order. Expect plain JSON records, order IDs like O1 (1–16 digits, no leading zero), real YYYY-MM-DD dates, known customer and product IDs, and 1–100 lines. Ignore extra keys. Status must be pending, confirmed, completed or cancelled.
- src/services/orders.ts consumes validated records. Quantity starts at 1. Historical unitPrice starts at 0 USD cents. Both are integers up to 9,007,199,254,740,991. No rounding. Products and sums must fit the same safe range. Intake rejects overflow. Aggregate overflow raises RangeError for the caller.
- src/index.ts filters and summarizes accepted orders. Count cancellations but exclude their value. Summary value includes pending orders and is not recognized revenue.

Nine tests passed alongside type-check, lint and build. Compare [before](../../screenshots/baseline.txt), [after](../../screenshots/demo.txt) and [verification](../../screenshots/verification.txt). The CLI uses text evidence. Future callers should preserve the validation boundary and supply authoritative pricing and uniqueness rules before accepting live transactions. No persistence, stock checks or customer activation policy.
