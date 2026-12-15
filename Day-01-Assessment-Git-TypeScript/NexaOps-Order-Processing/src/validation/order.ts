import { customers, products } from "../data/catalog.js";
import { type Order, type OrderItem, type OrderStatus, type Result, statuses } from "../domain/order.js";
import { total } from "../services/orders.js";

function invalid(field: string, message: string): Result<never> {
  return { ok: false, error: { field, message } };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
}

function statusValue(value: unknown): value is OrderStatus {
  return statuses.some(status => status === value);
}

function calendarDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function parseItem(value: unknown, index: number): Result<OrderItem> {
  const path = `items[${index}]`;
  if (!record(value)) return invalid(path, "Expected an item object");
  const { productId, quantity, unitPrice } = value;
  if (typeof productId !== "string" || !products.some(product => product.id === productId)) {
    return invalid(path + ".productId", "Expected a known product");
  }
  if (typeof quantity !== "number" || !Number.isSafeInteger(quantity) || quantity <= 0) {
    return invalid(path + ".quantity", "Expected a positive safe integer");
  }
  if (typeof unitPrice !== "number" || !Number.isSafeInteger(unitPrice) || unitPrice < 0) {
    return invalid(path + ".unitPrice", "Expected non-negative safe integer cents");
  }
  return { ok: true, data: { productId, quantity, unitPrice } };
}

export function parseOrder(input: unknown): Result<Order> {
  if (!record(input)) return invalid("order", "Expected an order object");
  const { id, customerId, status, createdAt, items } = input;
  if (typeof id !== "string" || !/^O[1-9]\d{0,15}$/.test(id)) {
    return invalid("id", "Expected O followed by 1-16 digits without leading zeros");
  }
  if (typeof customerId !== "string" || !customers.some(customer => customer.id === customerId)) {
    return invalid("customerId", "Expected a known customer");
  }
  if (!statusValue(status)) return invalid("status", "Expected " + statuses.join(", "));
  if (!calendarDate(createdAt)) return invalid("createdAt", "Expected a real YYYY-MM-DD date");
  if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
    return invalid("items", "Expected 1-100 items");
  }
  const lines: OrderItem[] = [];
  for (let index = 0; index < items.length; index++) {
    const line = parseItem(items[index], index);
    if (!line.ok) return line;
    lines.push(line.data);
  }
  const order = { id, customerId, status, createdAt, items: lines };
  try {
    total(order);
  } catch (error) {
    if (error instanceof RangeError) return invalid("items", error.message);
    throw error;
  }
  return { ok: true, data: order };
}
