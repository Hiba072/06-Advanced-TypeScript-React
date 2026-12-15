import { describe, price, type Draft } from "../examples/price.js";

// @ts-expect-error A numeric string would coerce in JS.
price("2", 125);
price(2, 125);

// @ts-expect-error No implicit any under strict.
export function unsafe(value) { return value.quantity; }
describe({ quantity: 2 });

declare const raw: unknown;
// @ts-expect-error External data needs narrowing.
raw.quantity;
describe(raw);

declare const draft: Draft;
// @ts-expect-error First item or optional note may be missing.
draft.items[0].note.trim();
draft.items[0]?.note?.trim();

// @ts-expect-error Unsupported literal.
draft.status = "sent";
draft.status = "confirmed";

// @ts-expect-error Nested quantity is required.
draft.items.push({});
draft.items.push({ quantity: 1 });
