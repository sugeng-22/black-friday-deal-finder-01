// The honest "is it really a deal?" signal.
//
// The verdict is computed from the deal's own numbers, never hand-written
// per deal, so it cannot flatter a listing:
//   - The headline discount is measured against the usual ("was") price.
//   - When a deal carries a `typical` price (a tracker's usual selling
//     price, recorded in the data because the list price is known to
//     flatter it), the verdict is measured against that instead, and the
//     card says so.
//   - A source-reported record low outranks the percentage bands.
//
// Bands (against the reference the verdict uses):
//   record low reported  -> "Record low"
//   45% or more          -> "Strong deal"
//   30% to 44%           -> "Good deal"
//   18% to 29%           -> "Fair saving"
//   under 18%            -> "Modest cut"
// and when the list price overstates the real saving by 10 points or
// more, the verdict is capped at "Padded list price" so the shopper sees
// the discount is not what the headline claims.

import { discountPct } from "./format.js";

export function verdictFor(deal) {
  const vsList = discountPct(deal.price, deal.was);
  const reference = deal.typical ?? deal.was;
  const vsReal = discountPct(deal.price, reference);

  if (deal.typical && vsList - vsReal >= 10) {
    return {
      key: "padded",
      label: "Padded list price",
      reason: `Headline says ${vsList}% off, but against its typical ${"$" + deal.typical} selling price the real saving is ${vsReal}%.`,
    };
  }
  if (deal.recordLow) {
    return {
      key: "record",
      label: "Record low",
      reason: `Lowest price a source has reported for it, and ${vsReal}% under the usual price.`,
    };
  }
  if (vsReal >= 45) {
    return {
      key: "strong",
      label: "Strong deal",
      reason: `${vsReal}% under the usual price — a deep cut, not a token one.`,
    };
  }
  if (vsReal >= 30) {
    return {
      key: "good",
      label: "Good deal",
      reason: `${vsReal}% under the usual price — well worth it if you want one.`,
    };
  }
  if (vsReal >= 18) {
    return {
      key: "fair",
      label: "Fair saving",
      reason: `${vsReal}% under the usual price — a real saving, not a standout.`,
    };
  }
  return {
    key: "modest",
    label: "Modest cut",
    reason: `Only ${vsReal}% under the usual price — fine if you need it now, no rush otherwise.`,
  };
}

// A single 0–100 score so the board can sort "best deal first": the real
// discount dominates, a record low adds a bonus, and a padded list price
// is penalised so inflated listings sink.
export function dealScore(deal) {
  const v = verdictFor(deal);
  const reference = deal.typical ?? deal.was;
  let score = discountPct(deal.price, reference);
  if (v.key === "record") score += 15;
  if (v.key === "padded") score -= 15;
  return score;
}
