# Progress — Market Intelligence & Advisory

_Last updated: 28 Nov 2026 (paused again for a reboot, still at the Phase 2 visual-verification step)._

## ⏸ Where I stopped (resume here)
- ✅ `npm run lint` is clean. ✅ `npm run build` passes: 15 routes, all prerendered static.
- ✅ Chromium for Node Playwright is installed (`npx playwright install chromium`, at `%LOCALAPPDATA%\ms-playwright`).
- ✅ Screenshot helper is in `scripts/screenshot.mjs`. It captures 1280px and 820px (tablet) widths, dark and light, logs console errors and horizontal overflow, and optionally opens the Ctrl+K palette.
  - Run: `npm run build && npx next start -p 3100`, then in Git Bash:
    `MSYS_NO_PATHCONV=1 OUT=<dir> node scripts/screenshot.mjs / shell --palette` (add `--full` for full-page captures).
  - `MSYS_NO_PATHCONV=1` is required in Git Bash, which otherwise rewrites `/` into a Windows path.
- ❌ **No shell screenshots taken yet.** The first capture was interrupted by the reboot. Next: run the command above, review the sidebar, top bar, footer logo switch and palette, then fix.
- Then Phase 3.1, Model comparison. Nothing is written yet; the page is still the `ComingSoon` placeholder. The dataviz skill has been read, and its rules apply:
  - legend + direct end labels;
  - 2px lines, bars ≤ 24px with 4px rounded ends;
  - solid hairline grid, no dual axes;
  - a table view per chart.

  Data comes from `getBacktest(period, model, k)` and `getRankMovers(asOf, model, k)` in `lib/data/index.ts`. Recharts is 3.11.2.

## Status at a glance

| Phase | Status |
|---|---|
| 0 · Inspect data, CLAUDE.md, git | ✅ Done |
| 1 · Design spec (`docs/design-spec.md`) | ✅ Done and approved |
| 2 · Scaffold: tokens, shell, data prep, data layer | 🟡 Built and type-checks; **not yet screenshot-verified** |
| 3 · Pages | ⏳ Not started (placeholder pages in place) |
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

## Not yet done or verified
- **No screenshots taken yet.** Python Playwright isn't installed; installing it was paused. Either approve `pip install playwright` plus `python -m playwright install chromium`, or use the Node `@playwright/test` that is already in devDependencies (`npx playwright install chromium`).
- Not run yet: `npm run lint` and a production `npm run build`.
- npm printed an "install-scripts" warning during install. Check `npm install-scripts ls` if any native dependency misbehaves.
- `design-spec.md` mentions `[data-theme="light"]`. The implementation uses the `.dark` class (shadcn and next-themes convention). Update the spec text.

## Next steps
1. **Finish Phase 2 verification.** Screenshot the shell at 1280px and tablet width, in dark and light themes. Check the sidebar, top bar, footer logo switch and command palette, then fix issues.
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
