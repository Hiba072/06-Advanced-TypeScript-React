import type { Customer, Product } from "../domain/order.js";

export const customers: readonly Customer[] = [
  { id: "C1", name: "Mira", email: "mira@example.invalid", active: true },
  { id: "C2", name: "Sam", email: "sam@example.invalid", active: true },
];

export const products: readonly Product[] = [
  { id: "P1", name: "Pen", unitPrice: 125, availableStock: 60 },
  { id: "P2", name: "Notebook", unitPrice: 350, availableStock: 20 },
];
