export const FREE_SHIPPING_THRESHOLD = 5000;
export const SHIPPING_FEE = 149;
export const MAX_LINE_QTY = 10;

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

/** Shared by the client (cart UI) and the server (/api/orders re-computes totals). */
export function computeTotals(subtotal: number) {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}
