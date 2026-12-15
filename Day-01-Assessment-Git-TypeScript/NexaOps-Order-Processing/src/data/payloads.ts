const pen = { productId: "P1", quantity: 2, unitPrice: 125 };
const sample = {
  id: "O1", customerId: "C1", createdAt: "2026-10-01", status: "pending",
  items: [pen, { productId: "P2", quantity: 2, unitPrice: 350 }],
};

export const payloads: readonly unknown[] = [
  sample,
  { ...sample, items: [{ ...pen, quantity: "2" }] },
  null,
  { ...sample, status: "sent" },
  { ...sample, id: "O2", customerId: "C2", status: "cancelled", items: [pen] },
];
