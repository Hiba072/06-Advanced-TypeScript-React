export interface Customer {
  id: string;
  name: string;
  email: string;
  active: boolean;
}

export interface Product {
  id: string;
  name: string;
  unitPrice: number;
  availableStock: number;
}

export const statuses = ["pending", "confirmed", "completed", "cancelled"] as const;
export type OrderStatus = (typeof statuses)[number];

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  createdAt: string;
  items: readonly OrderItem[];
}

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: { field: string; message: string } };
