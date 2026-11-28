# Progress — Market Intelligence & Advisory

_Last updated: 29 Nov 2026. Model comparison (3.1) is built and **waiting for the user's review** before Explainability starts._

## ⏸ Where I stopped (resume here)
- ✅ Phase 2 is verified with screenshots. The shell fixes are committed:
  - the Ctrl+K palette crash (a missing cmdk `<Command>` root);
  - the crowded top bar (Context popover below 1440px);
  - the truncated nav label.
- ✅ **3.1 Model comparison** is built and checked at 1280px and 820px, dark and light: no console errors, no horizontal overflow, and lint, typecheck and production build all pass.
  - **Verdict:** the verdict sentence, an animated CI bar, and Sharpe, Rank IC and NDCG@30 effects with their CIs.
  - **Selectors:** period, K and model, built as URL links.
  - **Charts:** cumulative return and drawdown with synced crosshairs, fold bands, the as-of rule and collision-aware end labels. The per-rebalance effect bars set `?asof=` when clicked.
  - **Metrics table:** a "News effect" column with CIs.
  - **Rank movers:** TanStack v9 with sorting, expandable rows of real driver articles, and a "Why?" link to Explainability.
  - Every chart has a table view.
- ⏭ **Next: wait for review feedback on Model comparison**, then 3.2 Explainability.
- Shared chart primitives to reuse: `components/charts/` (`ChartPanel` with its table toggle, `Legend`/`LineKey`, `TooltipCard`, `SERIES` roles, `niceTicks`).
- Gotcha: inside a horizontal scroll wrapper, make the wrapper `relative`. Otherwise `sr-only` (absolute) header text escapes the clip and causes page overflow.
- Screenshots: `npm run build && npx next start -p 3100`, then `MSYS_NO_PATHCONV=1 OUT=<dir> node scripts/screenshot.mjs /model-comparison mc --full`.

## Status at a glance

| Phase | Status |
|---|---|
| 0 · Inspect data, CLAUDE.md, git | ✅ Done |
| 1 · Design spec (`docs/design-spec.md`) | ✅ Done and approved |
| 2 · Scaffold: tokens, shell, data prep, data layer | ✅ Done and screenshot-verified |
| 3 · Pages | 🟡 3.1 Model comparison done; 3.2–3.10 still to build |
| 4 · Polish + README | ⏳ Not started |

Defaults used for the open questions in design-spec §8, since none were answered at approval:
1. Prices, the EGX30 index, membership and sectors are **illustrative** (no data-layer exports in the repo yet).
2. Amwal Al Ghad articles are tagged with an alias dictionary built from Al Mal's real association queries, stored as `match: "alias"` and shown as unverified.
3. Sessions skip Fri/Sat only (no EGX holiday calendar).
4. Monthly rebalances: 36 in total, the first 12 for training and 24 test rebalances in 4 folds; default K = 20.

## What exists

### Data preparation (REAL data) — `scripts/prepare_data.py` (`npm run prepare-data`)
- 19,859 raw records → **17,926 unique articles**:
  - 2 dropped (no date)
  - 1,877 Al Mal re-scrapes merged by URL, with their tickers unioned
  - 54 exact duplicates removed by body hash
- Session mapping goes through `Africa/Cairo` with daylight saving (Egypt observed DST in 2023–24), cutoff 14:30, Sun–Thu sessions. Spot-checked by hand.
- Company links:
  - 3,136 articles have at least one company link.
  - 802 Amwal articles received 809 alias-derived links. The stoplist drops "فوري" and "شركة مدينة".
  - 104 companies in total.
- Outputs in `data/processed/`:
  - `articles-index.json` (4.66 MB) and `articles/YYYY-MM.json` (excerpts and URLs). Both contain article text, so they are **git-ignored**; regenerate them from the raw file.
  - `companies.json`, `index-reviews.json` (6 real index-review snapshots), `coverage-monthly.json` and `prep-report.json`. These are committed.

### Typed data layer — `lib/data/`
- `schemas.ts`: Zod contract for every response. Every response is wrapped as `{ data, provenance: real | illustrative | mixed }`.
- `source.ts`: the `DataSource` interface.
- `index.ts`: the only module pages import. Each function uses `"use cache"` + `cacheLife("hours")`, and `DATA_SOURCE=mock|http` selects the adapter.
- `adapters/http.ts`: FastAPI adapter. It proposes `/v1/...` endpoints and validates every response with Zod.
- `adapters/mock/`: news store, NLP record generator, simulated market, linear model (exact SHAP), backtest with paired block-bootstrap CIs, explainability and ablation, NLP-quality metrics.
- Smoke test: `npm run smoke` runs the whole layer in about 0.6 s. Current illustrative results:
  - LambdaMART test period: news edge **+8.5 pp/yr, 95% CI −5.4 to +18.3** (the CI crosses zero). Rank IC goes from 0.032 to 0.053.
  - ListNet: +1.6 pp.
  - PASS rate: 59%.
  - Typically about 25 of ~95 universe members have PASS news in a 20-session window.

### UI scaffold
- Next.js 16.4.6 (App Router, Cache Components and Partial Prefetching on), Tailwind v4, shadcn/ui (Radix), lucide v1, next-themes (dark by default).
- `app/globals.css`: Finaira tokens, chart roles validated with the dataviz palette checker, type scale, `.num`, `.ar`, `.brand-glow`, `.hatch`.
- Shell (`app/(app)/layout.tsx`, `components/shell/*`):
  - Grouped sidebar that collapses, and a mobile drawer.
  - Workspace switcher, Ctrl/⌘K command palette (companies and pages).
  - URL context controls (as-of date, period, model, K).
  - Theme toggle and user menu.
  - Footer with the Finaira logo, which switches with the theme (the only place it appears).
- Primitives (`components/data/*`): `PageHeader`, `Panel`, `ProvenanceTag`, `Delta` (sign plus arrow), `EmptyState`, `ErrorState`, skeletons.
- `lib/format.ts` (%, pp, bps, EGP, real minus sign, "—" for null) and `lib/context.ts` (URL context).
- Every route has a placeholder page. `/` returned 200 on the dev server (port 3100).

## Open notes
- npm printed an "install-scripts" warning during install. Check `npm install-scripts ls` if any native dependency misbehaves.

## Next steps
1. ~~Finish Phase 2 verification.~~ Done 29 Nov 2026.
2. **Phase 3: build pages in order.** For each page: build, screenshot, review against the spec and web-design-guidelines, fix, commit.
   1. Model comparison: verdict sentence and CI bar, equity and drawdown charts, metrics table with the Δ row and CIs, per-rebalance excess bars, rank movers table.
   2. Explainability.
   3. Overview.
   4. Rankings (TanStack Table **v9**, whose API changed; check the docs before use) and CSV export.
   5. Company detail (lightweight-charts v5).
   6. News (server-side filters through the URL, RTL).
   7. NLP quality.
   8. Data & universe.
   9. Methodology.
   10. Product shell: sign-in, watchlists, alerts, settings.
3. **Phase 4:** loading, empty and error states; responsiveness; accessibility; a performance pass; README (setup, `prepare-data`, and how to plug in FastAPI through `DATA_SOURCE=http` + `API_BASE_URL`).

## How to run
```bash
npm install
npm run prepare-data      # needs data/raw/EGX_News_100MB_Sample.json
npm run dev               # http://localhost:3000
npm run smoke             # data-layer sanity check
npm run typecheck
```
