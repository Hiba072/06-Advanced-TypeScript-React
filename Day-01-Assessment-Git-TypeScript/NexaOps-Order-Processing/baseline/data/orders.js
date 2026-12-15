export const customers = [{ id: "C1", name: "Mira" }, { id: "C2", name: "Sam" }];
export const products = [{ id: "P1", unitPrice: 125 }, { id: "P2", unitPrice: 350 }];
export const first = {
  id: "O1", customerId: customers[0].id, status: "pending", createdAt: "2026-10-01",
  items: products.map(({ id, unitPrice }) => ({ productId: id, quantity: 2, unitPrice })),
};
export const orders = [
  first,
  { ...first, id: "O2", customerId: customers[1].id, status: "cancelled", items: [first.items[0]] },
];
