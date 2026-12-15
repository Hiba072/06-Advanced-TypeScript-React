import { customers } from "./data/catalog.js";
import { payloads } from "./data/payloads.js";
import type { Order } from "./domain/order.js";
import { byCustomer, byStatus, summary, total } from "./services/orders.js";
import { parseOrder } from "./validation/order.js";

console.log("NexaOps | Business Operations Management System");
console.log("Order intake | USD cents");
for (const customer of customers) console.log(customer.id, customer.name);

const orders: Order[] = [];
for (const payload of payloads) {
  const result = parseOrder(payload);
  switch (result.ok) {
    case true: {
      const order = result.data;
      orders.push(order);
      console.log("Accepted", order.id, order.customerId, order.status, total(order));
      break;
    }
    case false:
      console.log("Rejected", result.error.field, "-", result.error.message);
      break;
    default:
      result satisfies never;
  }
}

const ids = (rows: Order[]) => rows.map(row => row.id).join(", ") || "(none)";
console.log("\nCustomer C1", ids(byCustomer(orders, "C1")));
console.log("Cancelled", ids(byStatus(orders, "cancelled")));
console.log("Completed", ids(byStatus(orders, "completed")));
try {
  console.log("Summary | excluding cancelled value", summary(orders));
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  console.log("Summary unavailable", error.message);
}
