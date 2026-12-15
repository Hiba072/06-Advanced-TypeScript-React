import { first, orders } from "../data/orders.js";
import { byCustomer, byStatus, processOrder, summary } from "./orders.js";

console.log("C1", byCustomer(orders, "C1").map(row => row.id));
console.log("cancelled", byStatus(orders, "cancelled").map(row => row.id));
console.log("summary", summary(orders));
const withQuantity = quantity => ({ ...first, items: [{ ...first.items[0], quantity }] });
for (const [label, input] of Object.entries({
  valid: first, string: withQuantity("2"), negative: withQuantity(-1),
  missing: withQuantity(undefined), unsupported: { ...first, status: "sent" },
  empty: { ...first, items: [] }, nested: { ...first, items: [null] }, null: null,
})) {
  try {
    console.log(label, processOrder(input));
  } catch (error) {
    console.log(label, error.message);
  }
}
