import type { Order, OrderItem, OrderStatus } from "../domain/order.js";

export function byCustomer(rows: readonly Order[], id: string): Order[] {
  return rows.filter(row => row.customerId === id);
}

export function byStatus(rows: readonly Order[], status: OrderStatus): Order[] {
  return rows.filter(row => row.status === status);
}

function safeCents(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError("Total exceeds safe cent range");
  }
  return value;
}

export function itemTotal(item: OrderItem): number {
  return safeCents(item.quantity * item.unitPrice);
}

export function total(order: Order): number {
  return order.items.reduce((sum, item) => safeCents(sum + itemTotal(item)), 0);
}

export function summary(rows: readonly Order[]) {
  const counts: Record<OrderStatus, number> = {
    pending: 0, confirmed: 0, completed: 0, cancelled: 0,
  };
  let cents = 0;
  for (const row of rows) {
    counts[row.status]++;
    if (row.status !== "cancelled") cents = safeCents(cents + total(row));
  }
  return { count: rows.length, counts, cents };
}
