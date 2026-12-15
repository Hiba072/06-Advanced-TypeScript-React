import assert from "node:assert/strict";
import test from "node:test";
import { first, orders } from "../baseline/data/orders.js";
import * as legacy from "../baseline/src/orders.js";
import { byCustomer, byStatus, itemTotal, summary, total } from "../dist/services/orders.js";
import { parseOrder } from "../dist/validation/order.js";

function accepted(input) {
  const result = parseOrder(input);
  assert.equal(result.ok, true);
  return result.data;
}

function rejected(input, field) {
  const result = parseOrder(input);
  assert.equal(result.ok, false);
  assert.equal(result.error.field, field);
  assert.ok(result.error.message.length > 0);
  assert.equal("data" in result, false);
}

const line = first.items[0];
const single = changes => ({ ...first, items: [{ ...line, ...changes }] });

test("valid baseline orders keep line and order totals", () => {
  const rows = orders.map(accepted);
  assert.equal(itemTotal(line), 250);
  assert.deepEqual(rows.map(total), [950, 250]);
  assert.deepEqual(rows.map(total), orders.map(legacy.total));
  assert.equal(summary(rows).cents, legacy.summary(orders).cents);
});

test("lookups distinguish customer, status and no match", () => {
  const rows = orders.map(accepted);
  assert.deepEqual(byCustomer(rows, "C1"), [first]);
  assert.deepEqual(byStatus(rows, "cancelled"), [orders[1]]);
  assert.deepEqual(byCustomer(rows, "C9"), []);
  assert.deepEqual(byStatus(rows, "completed"), []);
});

test("summary counts all statuses but omits cancelled value", () => {
  const rows = ["pending", "confirmed", "completed", "cancelled"].map((status, i) =>
    accepted({ ...first, id: `O${i + 1}`, status }));
  assert.deepEqual(summary(rows), {
    count: 4, counts: { pending: 1, confirmed: 1, completed: 1, cancelled: 1 }, cents: 2850,
  });
  assert.deepEqual(summary([]), {
    count: 0, counts: { pending: 0, confirmed: 0, completed: 0, cancelled: 0 }, cents: 0,
  });
});

test("malformed roots, missing fields and unsupported headers", () => {
  for (const value of [null, undefined, [], 2, "order"]) rejected(value, "order");
  for (const field of Object.keys(first)) {
    const partial = { ...first };
    delete partial[field];
    rejected(partial, field);
  }
  for (const id of ["", " O1", "O0", "O01", 1]) rejected({ ...first, id }, "id");
  rejected({ ...first, status: "sent" }, "status");
  rejected({ ...first, customerId: "C9" }, "customerId");
});

test("calendar round trip catches rollover and bad formats", () => {
  accepted({ ...first, createdAt: "2024-02-29" });
  for (const createdAt of ["2025-02-29", "2026-13-01", "01/01/26", null]) {
    rejected({ ...first, createdAt }, "createdAt");
  }
});

test("nested errors identify the offending line", () => {
  for (const items of [[], {}, null, Array(101).fill(line)]) rejected({ ...first, items }, "items");
  for (const item of [null, [], undefined]) rejected({ ...first, items: [line, item] }, "items[1]");
  rejected(single({ productId: "P9" }), "items[0].productId");
  rejected({ ...first, items: [line, {}] }, "items[1].productId");
});

test("no numeric coercion or invalid ranges", () => {
  for (const value of ["2", -1, 0.5, NaN, Infinity, undefined, null, 2 ** 53]) {
    rejected(single({ quantity: value }), "items[0].quantity");
    rejected(single({ unitPrice: value }), "items[0].unitPrice");
  }
  rejected(single({ quantity: 0 }), "items[0].quantity");
  assert.equal(total(accepted(single({ unitPrice: 0 }))), 0);
});

test("overflow fails at line, order and collection boundaries", () => {
  const unitPrice = Number.MAX_SAFE_INTEGER;
  const max = accepted(single({ quantity: 1, unitPrice }));
  assert.equal(total(max), unitPrice);
  rejected(single({ unitPrice }), "items");
  rejected({ ...first, items: [...max.items, line] }, "items");
  assert.throws(() => summary([max, orders[1], first]), RangeError);
});

test("validated data is detached and unknown fields are dropped", () => {
  const input = single({ extra: true });
  const order = accepted({ ...input, extra: true });
  input.items[0].quantity = 99;
  assert.equal(total(order), 250);
  assert.equal("extra" in order, false);
  assert.equal("extra" in order.items[0], false);
});
