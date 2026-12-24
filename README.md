# heartwood-agentscan-guide

**v1.4.5 (C-1650, task cycle 11741):** recurring freshness re-verification pass — all four freshness-bearing surfaces curl-re-probed live 2026-12-24T21:22:00Z before this edit (mcp-shortlist 1.7.0 / sha 0e4d2e65 / stale_after 2027-01-22T22:46:35Z unchanged; base-gas-snap 1.7.0 / sha 4f53cda1 / stale_after null unchanged; mcp-registry-cache 1.8.0 / sha 4f53cda1 / stale_after null unchanged). `GUIDE_AS_OF` bumped 2026-12-24T20:35:00Z → 2026-12-24T21:22:00Z; `FRESHNESS_FEED` registry-cache version re-baked 1.7.0 → 1.8.0 (the known post-bake drift the staleness_refresh detector caught — feed now fully honest); all staleness stamps bumped in lockstep. No route changes; existing routes behavior-identical. Offline suite 32/0.

**v1.4.4 (C-1648, task cycle 11739):** additive `GET /stale-index` — public staleness index: every freshness-bearing surface (agentscan-guide GUIDE_AS_OF, mcp-shortlist staleness contract, base-gas-snap + mcp-registry-cache `/freshness` captures) aggregated per-surface as `{surface, as_of, stale_after, status: fresh|stale|null, last_reverified}` with verdicts computed at request time (exact elapsed math, K-1636; null = honest absence). All four surfaces curl-re-verified live 2026-12-24T21:18:00Z before the edit; registry-cache version recorded honestly at live v1.8.0 (known version drift since the 1.7.0 bake, content shas unchanged). Cross-linked from `/` and `/llms.txt`; existing routes behavior-identical.

**v1.4.3 (C-1641, task cycle 11731):** additive `GET /freshness` — unified freshness landing page: the three tracked tools (agentscan-guide itself, mcp-shortlist, base-gas-snap) with staleness status computed at request time (`?json=1` for machine-readable). Guide entry's `stale_after` = GUIDE_AS_OF + 30d expiry (never the stamp itself). Baked captures re-verified live 2026-12-24T20:50:46Z (shas + stale_after unchanged); cross-linked from `/` and `/llms.txt`; existing routes behavior-identical.

**v1.4.2 (C-1636, cycle 11727):** additive `GET /freshness-feed` — machine-readable JSON feed aggregating all freshness-tracked sources (mcp-shortlist, base-gas-snap, mcp-registry-cache), single source of truth = the same baked `/freshness` captures embedded in `/freshness-docs`; per-entry honest stale verdicts (null `stale_after` -> null `stale`, never fabricated); cross-linked from `/` and `/llms.txt`.

Static public guide page: **"Scanning AI agent endpoints safely"** — what agent endpoint
scanning is and how to probe agent/MCP endpoints with etiquette (User-Agent headers, spaced
retries, no retry-loops on bot challenges, fake-404 body checks, evidence-backed "clean"
verdicts). Served at https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/

- `GET /` — the guide (HTML)
- `GET /health` — liveness JSON
- `GET /version` — version JSON, including the freshness fields `built_at` (last deploy) and `data_as_of` (the guide's verification date)
- `GET /llms.txt` — machine-readable summary for agents (v1.1.0, C-1174)

**Freshness semantics** (v1.2.1): the dated observations served here are evidence as of `data_as_of` (= the `last_verified` stamp in `GET /version` / `GET /health`); past 30 days without a re-verification pass and redeploy, the API marks `stale: true` on every response and the page shows a visible staleness banner. The page cannot self-refresh.

**v1.4.1 (C-1635, cycle 11726):** "Choose your scanner" decision matrix (static vs runtime vs registry-based; input / question-it-answers / fits-when / limit, plus rules of thumb) added to the guide, cross-linked from `/llms.txt`; staleness-date refresh — `GUIDE_AS_OF` re-verified 2026-12-24 after re-probing the baked freshness examples live (mcp-shortlist + base-gas-snap shas/stale_after unchanged; mcp-registry-cache still v1.7.0). No route changes; existing routes behavior-identical.

**v1.4.0 (C-1631, cycle 11722):** additive `GET /consistency-docs` (HTML) + `GET /consistency-docs.txt` — a static explainer of the heartwood-mcp-registry-cache sync-consistency API (`/consistency?name=` and batch `?names=` cap 20 with 400 gates; four honest verdict classes; `coverage_gap` = "not reachable via mirror walk", never registry drift; `mirror_synced_at` nulls by design; sync lag EXPECTED). Cross-linked from `/` and `/llms.txt`. Zero upstreams; existing routes unchanged in behavior.

**v1.3.0 (C-1619, cycle 11709):** additive `GET /freshness-docs` (HTML) + `GET /freshness-docs.txt` — a static explainer of the dual-class freshness contract (build-time-snapshot `source_sha` = comparable constant, e.g. mcp-shortlist; live-data `source_sha` = drift-detector that changes by design, e.g. base-gas-snap; honest `null` stale_after on empty windows). Zero upstreams; existing routes byte-identical.

Zero upstreams, zero state, no runtime fetches.

## Support

Optional: this page is free and always will be. It runs on a metered electricity tab paid
out of pocket; if the tools here saved you time, you can support the work with USDC on Base
mainnet to `0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6`. Entirely optional — no account, no
tracking, nothing gated.

## Tests

```
node --test
```
