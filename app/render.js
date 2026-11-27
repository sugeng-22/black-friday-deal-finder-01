// Rendering: builds deal cards and the cross-store comparison line.
// Pure DOM construction from the deal data — no fetching, no templates
// loaded from anywhere else.

import { money, discountPct, savedAmount, checkedLabel } from "./format.js";
import { verdictFor } from "./verdict.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Other listings of the same product, cheapest first, so a shopper can
// see at a glance whether this store is the one to buy from.
export function alternativesFor(deal, allDeals) {
  return allDeals
    .filter((d) => d.product === deal.product && d.id !== deal.id)
    .sort((a, b) => a.price - b.price);
}

export function dealCard(deal, allDeals) {
  const pct = discountPct(deal.price, deal.was);
  const verdict = verdictFor(deal);
  const card = el("article", "card");

  const top = el("div", "card-top");
  top.append(el("span", "store", deal.store));
  top.append(el("span", "pct", `-${pct}%`));
  card.append(top);

  card.append(el("h3", "title", deal.title));
  card.append(el("p", "category", deal.category));

  const prices = el("div", "prices");
  prices.append(el("span", "price", money(deal.price)));
  prices.append(el("span", "was", money(deal.was)));
  prices.append(el("span", "save", `Save ${money(savedAmount(deal.price, deal.was))}`));
  card.append(prices);

  const verdictBox = el("div", `verdict verdict-${verdict.key}`);
  verdictBox.append(el("span", "verdict-label", verdict.label));
  verdictBox.append(el("span", "verdict-reason", verdict.reason));
  card.append(verdictBox);

  if (deal.note) card.append(el("p", "note", deal.note));

  const alts = alternativesFor(deal, allDeals);
  if (alts.length) {
    const line = el("p", "also");
    const cheapest = alts[0].price < deal.price ? alts[0] : deal;
    const parts = alts.map((a) => `${a.store} ${money(a.price)}`).join(" · ");
    line.textContent = cheapest === deal
      ? `Cheapest here. Also at: ${parts}`
      : `Also at: ${parts}`;
    card.append(line);
  }

  const meta = el("p", "meta",
    `Checked ${checkedLabel(deal.checked)} · Source: ${deal.source}`);
  card.append(meta);

  const link = el("a", "buy", `View at ${deal.store} →`);
  link.href = deal.url;
  link.target = "_blank";
  link.rel = "noopener";
  card.append(link);

  return card;
}

export function renderBoard(container, deals, allDeals) {
  container.replaceChildren();
  if (!deals.length) {
    container.append(el("p", "empty",
      "No deals match those filters. Loosen the search or the minimum discount."));
    return;
  }
  const grid = el("div", "grid");
  for (const deal of deals) grid.append(dealCard(deal, allDeals));
  container.append(grid);
}
