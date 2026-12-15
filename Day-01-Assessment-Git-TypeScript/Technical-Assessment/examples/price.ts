export interface Line {
  quantity: number;
  note?: string;
}
export type Draft = { status: "pending" | "confirmed"; items: Line[] };

export function price(quantity: number, cents: number): number {
  return quantity * cents;
}

export function describe(input: unknown): string {
  if (typeof input !== "object" || input === null || !("quantity" in input)) {
    return "Missing quantity";
  }
  const quantity = input.quantity;
  return typeof quantity === "number" && Number.isSafeInteger(quantity) && quantity > 0
    ? String(price(quantity, 125))
    : "Invalid quantity";
}
