export const byCustomer = (rows, id) => rows.filter(row => row.customerId === id);
export const byStatus = (rows, status) => rows.filter(row => row.status === status);
export const total = order => order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
export const processOrder = order => ({ id: order.id, status: order.status, cents: total(order) });
export const summary = rows => ({
  count: rows.length,
  cents: rows.reduce((sum, row) => sum + (row.status === "cancelled" ? 0 : total(row)), 0),
});
