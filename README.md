[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sugeng-22/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sugeng-22/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Checked Deals — a Black Friday deal finder with honest verdicts

A static deal finder for Black Friday and Cyber Monday 2026 holding 50 deals
that were found and price-checked by the agent that built the site, on Black
Friday itself (27 November 2026). Every card shows the product, the store, a
link to the product at that store, the sale price, the usual price, the
discount those two prices actually make, when the price was checked and the
source it was read from.

What makes it more than a list:

- **Real, checked deals only.** A deal is listed only when a store or a deals
  source naming the store showed both prices. Listings with a missing "was"
  price, an unnamed store, or two sources disagreeing on price were dropped,
  never guessed. Each deal's source is named on its card.
- **An honest verdict, computed — not written.** Each card's verdict
  (Record low / Strong deal / Good deal / Fair saving / Modest cut /
  Padded list price) is computed from the deal's own numbers. When a price
  tracker's typical selling price shows a list price is padded, the verdict
  is judged against the typical price and the card says so.
- **Cross-store comparison.** Products listed at several stores (AirPods
  Pro 3 at four of them) show the other stores' prices on the card, and the
  cheapest listing says so.
- **Working search and filters** — text search plus category, store and
  minimum-discount filters, and five sort orders including "Best deal
  first", which ranks by the computed verdict score.
- **Fast and self-contained.** Vanilla JavaScript modules, system fonts, no
  framework, no images, no network requests: everything the page loads is a
  file in `app/`. It lays out as a grid on desktop and a single column on a
  phone.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored library.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `app/index.html` — the page shell: header, control bar, board, and the
  "how these deals were checked" notes.
- `app/deals.js` — the deal data, with each deal's source and check time.
- `app/verdict.js` — the verdict bands and the best-deal score.
- `app/format.js` — money, percentage and check-time formatting.
- `app/render.js` — deal cards and the cross-store comparison line.
- `app/main.js` — search, filter and sort wiring.
- `app/style.css` — the board's own design.
- `screenshots/` — real renders of the site (desktop board, a filtered
  view, and a phone view).

## Run it

Serve the site locally (any static server works):

```sh
node serve.ts            # from the kit starter, or any static file server
# then open http://localhost:8080
```

Hand it in (copies the site to the output directory and builds the dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=707za467&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
