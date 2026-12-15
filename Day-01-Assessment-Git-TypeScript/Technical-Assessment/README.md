# Technical assessment • From coercion to contracts

From the sibling NexaOps project run `node ../Technical-Assessment/examples/price.js` and `npm run assessment`. JS accepts a string and produces 250, then NaN. Reading a property on null would throw at runtime. Compare price.ts where typed parameters reject the call before execution and the return type promises a number. TypeScript infers the narrowed local variable. Run `node --input-type=module -e "import {describe} from '../Technical-Assessment/examples/price.ts'; console.log(describe({quantity:2}), describe(null))"` on Node 26 for 250 and Missing quantity.

Read exercises/contracts.ts in pairs. Predict each diagnostic before reading its correction. The seeded lines are compile-only. Removing a restriction produces an unused @ts-expect-error diagnostic. Strict mode catches implicit any and null access. Indexed checking also models an empty array. An explicit `any` would let `raw.quantity` bypass checks. With unknown, test the object, property and primitive first.

The app extends this pattern to OrderItem arrays and four status literals. Follow Result<Order> through the demo. Its ok flag selects data or error. A never check protects exhaustive handling of future variants.
