// Small formatting helpers shared by the board: money, percentages and
// check-time labels. Pure functions, no state.

export function money(amount) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

// Whole-percent discount of a sale price against a reference price,
// rounded the way a shopper would read it. Always computed from the two
// prices, never stored, so the number on a card cannot disagree with them.
export function discountPct(price, reference) {
  if (!reference || reference <= price) return 0;
  return Math.round((1 - price / reference) * 100);
}

export function savedAmount(price, reference) {
  return Math.max(0, reference - price);
}

// "2026-11-27T14:10:00Z" -> "Nov 27, 2026, 14:10 UTC"
export function checkedLabel(iso) {
  const d = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}, ${hh}:${mm} UTC`;
}
