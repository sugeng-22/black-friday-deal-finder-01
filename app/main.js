// Board wiring: search, filters and sorting over the checked deals.
//
// State lives in one object read from the control bar; every change
// re-runs applyFilters and re-renders. Filtering is plain array work over
// the in-page data module — the page makes no network requests at all.

import { DEALS } from "./deals.js";
import { discountPct } from "./format.js";
import { dealScore } from "./verdict.js";
import { renderBoard } from "./render.js";

const state = {
  query: "",
  category: "all",
  store: "all",
  minDiscount: 0,
  sort: "score",
};

const board = document.getElementById("board");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");

function fillSelect(select, values, allLabel) {
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.append(all);
  for (const value of values) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = value;
    select.append(opt);
  }
}

function matches(deal) {
  if (state.category !== "all" && deal.category !== state.category) return false;
  if (state.store !== "all" && deal.store !== state.store) return false;
  if (discountPct(deal.price, deal.was) < state.minDiscount) return false;
  if (state.query) {
    const haystack = `${deal.title} ${deal.store} ${deal.category}`.toLowerCase();
    if (!haystack.includes(state.query)) return false;
  }
  return true;
}

const SORTERS = {
  score: (a, b) => dealScore(b) - dealScore(a),
  discount: (a, b) => discountPct(b.price, b.was) - discountPct(a.price, a.was),
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  savings: (a, b) => (b.was - b.price) - (a.was - a.price),
};

function applyFilters() {
  const visible = DEALS.filter(matches).sort(SORTERS[state.sort]);
  count.textContent = `${visible.length} of ${DEALS.length} checked deals`;
  renderBoard(board, visible, DEALS);
}

fillSelect(categorySelect,
  [...new Set(DEALS.map((d) => d.category))].sort(), "All categories");
fillSelect(storeSelect,
  [...new Set(DEALS.map((d) => d.store))].sort(), "All stores");

// A filtered view can be linked: ?q=airpods&category=Audio&store=Amazon
// &min=40&sort=discount sets the controls before the first render.
function applyQueryParams() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) {
    searchInput.value = params.get("q");
    state.query = searchInput.value.trim().toLowerCase();
  }
  if (params.get("category")) {
    categorySelect.value = params.get("category");
    state.category = categorySelect.value;
  }
  if (params.get("store")) {
    storeSelect.value = params.get("store");
    state.store = storeSelect.value;
  }
  if (params.get("min")) {
    discountSelect.value = params.get("min");
    state.minDiscount = Number(discountSelect.value) || 0;
  }
  if (params.get("sort") && SORTERS[params.get("sort")]) {
    sortSelect.value = params.get("sort");
    state.sort = sortSelect.value;
  }
}
applyQueryParams();

searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim().toLowerCase();
  applyFilters();
});
categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  applyFilters();
});
storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  applyFilters();
});
discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  applyFilters();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  applyFilters();
});

applyFilters();
