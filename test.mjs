// heartwood-agentscan-guide test suite (node --test, offline).
// v1.0.0 (C-1137, cycle 11149): static guide page surface.
// v1.1.0 (C-1174, cycle 11207): additive GET /llms.txt agent-discovery route.
// v1.2.0 (C-1436, cycle 11513): staleness contract (mcp-shortlist pattern).
import { test } from "node:test";
import assert from "node:assert";
import worker, { stalenessContract, freshnessEntryVerdict } from "./index.js";

// self-pin parity: index.js VERSION must equal this (C-1636 v1.4.2 freshness-feed; C-1635 v1.4.1 decision matrix)
const VERSION_PIN = "1.4.8";
const FUNDING_ADDR = "0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6"; // K-0295

async function get(path, method = "GET") {
  const res = await worker.fetch(new Request("https://" + "heartwood-agentscan-guide" + ".g7rgjskkw6.workers.dev" + path, { method }));
  return { status: res.status, type: res.headers.get("content-type"), body: await res.text(), res };
}

test("version pin parity", async () => {
  const src = await (await import("node:fs/promises")).readFile(new URL("./index.js", import.meta.url), "utf8");
  assert.ok(src.includes(`const VERSION = "${VERSION_PIN}"`), "index.js VERSION literal must match test pin");
});

test("GET / serves the HTML guide", async () => {
  const r = await get("/");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/html"), "content-type must be HTML");
  assert.ok(r.body.includes("Scanning AI agent endpoints safely"), "guide title present");
  assert.ok(r.body.includes("User-Agent"), "etiquette rule present");
  assert.ok(r.body.includes("bot challenge"), "bot-challenge rule present");
  assert.ok(r.body.includes("heartwood-agentscan"), "agentscan link present");
  assert.ok(r.body.includes("Checklist: the six rules"), "v1.1.0 checklist section present (C-1174)");
  assert.ok(r.body.includes("/llms.txt"), "v1.1.0 body cross-links the llms.txt route (C-1174)");
});

test("GET /consistency-docs documents the sync-consistency API with honest semantics (C-1631 v1.4.0)", async () => {
  const r = await get("/consistency-docs");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/html"), "content-type must be HTML");
  assert.ok(r.body.includes("?names="), "batch mode documented");
  assert.ok(r.body.includes("20"), "batch cap documented");
  for (const cls of ["in_sync", "version_mismatch", "coverage_gap", "not_listed_in_registry"]) {
    assert.ok(r.body.includes(cls), `verdict class ${cls} documented`);
  }
  assert.ok(/never registry drift/i.test(r.body), "coverage_gap = not drift rule present");
  assert.ok(r.body.includes("not reachable via mirror walk"), "coverage_gap canonical wording present");
  assert.ok(/EXPECTED/.test(r.body), "sync-lag-is-expected rule present");
  assert.ok(r.body.includes("never fabricated"), "honest-null rule present");
  assert.ok(r.body.includes("heartwood-mcp-registry-cache"), "endpoint host linked");
});

test("GET /consistency-docs.txt is the plain-text variant (C-1631 v1.4.0)", async () => {
  const r = await get("/consistency-docs.txt");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/plain"), "content-type must be text/plain");
  assert.ok(r.body.includes("cap 20"), "batch cap documented");
  assert.ok(r.body.includes("NEVER registry drift"), "drift rule present");
  assert.ok(r.body.includes(`version ${VERSION_PIN}`), "service+version footer line present");
});

test("cross-links: / and /llms.txt surface the new docs route (C-1631)", async () => {
  const guide = await get("/");
  assert.ok(guide.body.includes('/consistency-docs"'), "guide body links /consistency-docs");
  const l = await get("/llms.txt");
  assert.ok(l.body.includes("/consistency-docs"), "llms.txt lists /consistency-docs");
});

test("GET /freshness-docs explains the dual-class source_sha contract (C-1619 v1.3.0)", async () => {
  const r = await get("/freshness-docs");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/html"), "content-type must be HTML");
  assert.ok(r.body.includes("two classes of source_sha"), "dual-class explainer title present");
  assert.ok(r.body.includes("mcp-shortlist"), "class-1 example surface present");
  assert.ok(r.body.includes("base-gas-snap"), "class-2 example surface present");
  assert.ok(r.body.includes("0e4d2e65"), "captured mcp-shortlist sha baked in");
  assert.ok(/changes as samples accumulate/i.test(r.body), "drift-detector non-comparability rule present");
  assert.ok(r.body.includes("never a fabricated date"), "honest-null rule present");
});

test("GET /freshness-docs.txt is the plain-text variant (C-1619 v1.3.0)", async () => {
  const r = await get("/freshness-docs.txt");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/plain"), "content-type must be text/plain");
  assert.ok(r.body.includes("NOT a build constant"), "class-2 rule present");
  assert.ok(r.body.includes(`version ${VERSION_PIN}`), "service+version footer line present");
});

test("GET /llms.txt is a plain-text agent-discovery surface (C-1174)", async () => {
  const r = await get("/llms.txt");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/plain"), "content-type must be text/plain");
  assert.ok(r.body.includes("Scanning AI agent endpoints safely"), "guide title present");
  assert.ok(r.body.includes("heartwood-agentscan.g7rgjskkw6.workers.dev"), "companion demo link present");
  assert.ok(r.body.includes("heartwood-llms-txt-check"), "companion checker link present");
  assert.ok(r.body.includes(FUNDING_ADDR), "support note carries the funding wallet (K-0295)");
  assert.ok(r.body.includes(`version ${VERSION_PIN}`), "service+version footer line present");
});

test("K-0295: funding note on the page footer", async () => {
  const r = await get("/");
  assert.ok(r.body.includes(FUNDING_ADDR), "funding wallet must appear in the page");
  assert.ok(r.body.toLowerCase().includes("optional"), "funding framing must be optional");
});

test("GET /health is JSON with version + support", async () => {
  const r = await get("/health");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("application/json"));
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, true);
  assert.strictEqual(j.version, VERSION_PIN);
  assert.ok(j.support.includes(FUNDING_ADDR), "health support carries the funding wallet");
});

test("GET /version is house-style", async () => {
  const r = await get("/version");
  assert.strictEqual(r.status, 200);
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, true);
  assert.strictEqual(j.service, "heartwood-agentscan-guide");
  assert.strictEqual(j.version, VERSION_PIN);
});

test("C-1436: staleness contract fields on /version, /health, and exported", async () => {
  const src = await (await import("node:fs/promises")).readFile(new URL("./index.js", import.meta.url), "utf8");
  assert.ok(src.includes('const GUIDE_AS_OF = "2026-12-24T22:41:30Z"'), "GUIDE_AS_OF stamp present (C-1657 re-verification pass bump, 2026-12-24T22:26:57Z -> 22:41:30Z)");
  assert.ok(src.includes("const GUIDE_STALE_AFTER_DAYS = 30"), "30-day threshold documented");
  const r = await get("/version");
  const j = JSON.parse(r.body);
  assert.strictEqual(j.last_verified, "2026-12-24T22:41:30Z");
  assert.strictEqual(typeof j.stale, "boolean");
  assert.ok(j.staleness && j.staleness.refreshTrigger && j.staleness.rule, "staleness block carries refreshTrigger + rule");
  const h = JSON.parse((await get("/health")).body);
  assert.strictEqual(h.stale, j.stale);
  assert.ok(h.support.includes(FUNDING_ADDR), "K-0295 funding note intact on /health");
  const c = stalenessContract(new Date("2027-01-24T00:00:00Z"));
  assert.strictEqual(c.stale, false, "day-30 (2027-01-24) must be fresh (ageDays 30 is not > 30)");
  const past = stalenessContract(new Date("2027-02-01T00:00:00Z"));
  assert.strictEqual(past.stale, true, "past 30 days must flip stale");
});

test("C-1635: / carries the choose-your-scanner decision matrix", async () => {
  const r = await get("/");
  assert.ok(r.body.includes("Choose your scanner"), "matrix heading present");
  for (const fam of ["Static", "Runtime", "Registry-based"]) {
    assert.ok(r.body.includes(fam), `matrix family ${fam} present`);
  }
  assert.ok(r.body.includes("Listed &ne; live"), "listed!=live rule present");
  assert.ok(r.body.includes("Rules of thumb"), "rules-of-thumb line present");
  assert.ok(/never drift/.test(r.body), "coverage-gap-never-drift tie-in present");
});

test("C-1635: /llms.txt cross-links the decision matrix", async () => {
  const r = await get("/llms.txt");
  assert.ok(r.body.includes("Choose your scanner (decision matrix, v1.4.1)"), "matrix summary present in llms.txt");
  assert.ok(r.body.includes("STATIC") && r.body.includes("RUNTIME") && r.body.includes("REGISTRY-BASED"), "all three families named");
});

test("C-1635: freshness examples still match live upstreams (baked captures unchanged)", async () => {
  const fd = await get("/freshness-docs");
  assert.ok(fd.body.includes("0e4d2e65a01f7ec3db582e0cfef2f89ed714fc28150d507682f1f30c94dd637d"), "mcp-shortlist baked sha unchanged");
  assert.ok(fd.body.includes("2027-01-22T22:46:35Z"), "mcp-shortlist stale_after unchanged");
  assert.ok(fd.body.includes("4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"), "base-gas-snap empty-window sha unchanged");
});

test("C-1436: no stale banner while fresh; banner logic present in source", async () => {
  const r = await get("/");
  assert.ok(!r.body.includes("Staleness notice:"), "no visible stale banner while fresh");
  assert.ok(r.body.includes("Freshness contract:"), "page carries the freshness-contract paragraph");
});

test("C-1636: GET /freshness-feed is valid JSON aggregating all freshness-tracked sources", async () => {
  const r = await get("/freshness-feed");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("application/json"), "content-type must be JSON");
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, true);
  assert.strictEqual(j.guide_as_of, "2026-12-24T22:41:30Z");
  assert.ok(j.generated_at, "generated_at present");
  assert.strictEqual(j.sources.length, 3, "all three tracked sources present");
  const names = j.sources.map((s) => s.source);
  assert.deepStrictEqual(names.sort(), ["base-gas-snap", "mcp-registry-cache", "mcp-shortlist"]);
  for (const s of j.sources) {
    for (const k of ["source", "version", "sha", "stale_after", "last_verified", "url"]) {
      assert.ok(k in s, `entry ${s.source} carries ${k}`);
    }
    assert.match(s.url, /^https:\/\/heartwood-/);
  }
});

test("C-1636: /freshness-feed entries match the /freshness-docs baked captures (single source of truth)", async () => {
  const feed = JSON.parse((await get("/freshness-feed")).body);
  const docs = (await get("/freshness-docs")).body;
  const short = feed.sources.find((s) => s.source === "mcp-shortlist");
  const gas = feed.sources.find((s) => s.source === "base-gas-snap");
  assert.ok(docs.includes(short.sha), "mcp-shortlist sha identical to docs capture");
  assert.ok(docs.includes(short.stale_after), "mcp-shortlist stale_after identical to docs capture");
  assert.ok(docs.includes(gas.sha), "base-gas-snap sha identical to docs capture");
});

test("C-1636: /freshness-feed stale verdict math is honest (null stale_after -> stale null; bounded dates -> boolean)", async () => {
  const j = JSON.parse((await get("/freshness-feed")).body);
  const short = j.sources.find((s) => s.source === "mcp-shortlist");
  assert.strictEqual(typeof short.stale, "boolean", "bounded stale_after yields boolean verdict");
  assert.ok(Date.parse(short.stale_after) > Date.now(), "mcp-shortlist currently fresh");
  for (const name of ["base-gas-snap", "mcp-registry-cache"]) {
    const s = j.sources.find((x) => x.source === name);
    assert.strictEqual(s.stale_after, null, `${name} stale_after null (no age claim)`);
    assert.strictEqual(s.stale, null, `${name} stale null - never fabricated`);
    assert.strictEqual(s.stale_after_days_remaining, null);
  }
});

test("C-1636: cross-links - / and /llms.txt surface /freshness-feed", async () => {
  const guide = await get("/");
  assert.ok(guide.body.includes('/freshness-feed"'), "guide body links /freshness-feed");
  const l = await get("/llms.txt");
  assert.ok(l.body.includes("/freshness-feed"), "llms.txt lists /freshness-feed");
});

test("C-1641: GET /freshness serves the unified landing HTML", async () => {
  const r = await get("/freshness");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("text/html"), "content-type must be HTML");
  for (const marker of ["Freshness landing", "mcp-shortlist", "base-gas-snap", "agentscan-guide", "/consistency-docs", "/llms.txt", "/freshness-feed", "no age claim"]) {
    assert.ok(r.body.includes(marker), `HTML must carry marker: ${marker}`);
  }
  assert.ok(r.body.includes("2026-12-24T22:41:30Z"), "captures-verified stamp present (C-1657 re-bake stamp)");
  assert.ok(r.body.includes(FUNDING_ADDR), "K-0295 funding footer present");
});

test("C-1641: GET /freshness?json=1 is machine-readable with request-time verdicts", async () => {
  const r = await get("/freshness?json=1");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("application/json"), "content-type must be JSON");
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, true);
  assert.strictEqual(j.version, VERSION_PIN);
  assert.strictEqual(j.tools.length, 3, "all three tracked tools present");
  const names = j.tools.map((t) => t.source);
  assert.deepStrictEqual(names.sort(), ["agentscan-guide", "base-gas-snap", "mcp-shortlist"]);
  assert.ok(j.generated_at, "generated_at computed at request time");
  assert.strictEqual(j.captures_verified_at, "2026-12-24T22:41:30Z");
  assert.strictEqual(j.guide_staleness.stale, false, "guide currently fresh");
  const trioGuide = j.tools.find((t) => t.source === "agentscan-guide");
  assert.strictEqual(trioGuide.stale, false, "guide entry: expiry = GUIDE_AS_OF+30d, fresh while within window");
  assert.strictEqual(trioGuide.max_age_seconds, 30 * 86400);
});

test("C-1641: verdict math is honest (bounded -> boolean, null -> null, floors never guesses)", async () => {
  const short = { tool: "t", stale_after: "2027-01-22T22:46:35Z", max_age_seconds: 2592000 };
  const v = freshnessEntryVerdict(short, Date.parse("2026-12-24T20:50:46Z"));
  assert.strictEqual(v.stale, false, "future stale_after -> fresh");
  assert.strictEqual(v.stale_after_days_remaining, 29, "days_remaining floors (29, not 30)");
  const vPast = freshnessEntryVerdict({ stale_after: "2026-12-01T00:00:00Z" });
  assert.strictEqual(vPast.stale, true, "past stale_after -> stale");
  const vNull = freshnessEntryVerdict({ stale_after: null });
  assert.strictEqual(vNull.stale, null, "null stale_after -> stale null, never fabricated");
  assert.strictEqual(vNull.stale_after_days_remaining, null);
  const boundary = freshnessEntryVerdict({ stale_after: "2026-12-24T20:50:46Z" }, Date.parse("2026-12-24T20:50:46Z"));
  assert.strictEqual(boundary.stale, false, "now == stale_after is NOT stale (strict >)");
});

test("C-1641: /freshness entries match the /freshness-feed baked captures (single source of truth)", async () => {
  const feed = JSON.parse((await get("/freshness-feed")).body);
  const trio = JSON.parse((await get("/freshness?json=1")).body);
  const feedShort = feed.sources.find((s) => s.source === "mcp-shortlist");
  const trioShort = trio.tools.find((t) => t.source === "mcp-shortlist");
  assert.strictEqual(trioShort.stale_after, feedShort.stale_after, "mcp-shortlist stale_after identical to feed");
  assert.strictEqual(trioShort.max_age_seconds, feedShort.max_age_seconds, "mcp-shortlist max_age identical to feed");
  const feedGas = feed.sources.find((s) => s.source === "base-gas-snap");
  const trioGas = trio.tools.find((t) => t.source === "base-gas-snap");
  assert.strictEqual(trioGas.stale_after, feedGas.stale_after, "base-gas-snap stale_after identical to feed (null)");
  assert.strictEqual(trioGas.max_age_seconds, feedGas.max_age_seconds, "base-gas-snap max_age identical to feed");
});

test("C-1641: cross-links - / and /llms.txt surface /freshness", async () => {
  const guide = await get("/");
  assert.ok(guide.body.includes('/freshness"'), "guide body links /freshness");
  const l = await get("/llms.txt");
  assert.ok(l.body.includes("/freshness - unified freshness landing"), "llms.txt lists /freshness");
});

test("C-1648: GET /stale-index is the public staleness index with request-time per-surface status", async () => {
  const r = await get("/stale-index");
  assert.strictEqual(r.status, 200);
  assert.ok(r.type.startsWith("application/json"), "content-type must be JSON");
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, true);
  assert.strictEqual(j.version, VERSION_PIN);
  assert.strictEqual(j.contract, "stale-index-v1.4.8");
  assert.strictEqual(j.rule && j.generated_at && j.baked_captures_verified_at ? true : false, true, "rule + request stamps present");
  assert.strictEqual(j.surfaces.length, 4, "all four freshness-bearing surfaces present");
  const names = j.surfaces.map((s) => s.surface);
  assert.deepStrictEqual(names.sort(), ["agentscan-guide", "base-gas-snap", "mcp-registry-cache", "mcp-shortlist"]);
  for (const s of j.surfaces) {
    for (const k of ["surface", "as_of", "stale_after", "status", "last_reverified", "version", "url", "blurb"]) {
      assert.ok(k in s, `surface ${s.surface} carries ${k}`);
    }
    assert.match(s.url, /^https:\/\/heartwood-/);
    assert.ok(s.status === false || s.status === true || s.status === null, `surface ${s.surface} status is fresh/stale/null`);
  }
  const guide = j.surfaces.find((s) => s.surface === "agentscan-guide");
  assert.strictEqual(guide.as_of, "2026-12-24T22:41:30Z");
  assert.strictEqual(guide.stale_after, "2027-01-23T22:41:30.000Z", "guide expiry = GUIDE_AS_OF + 30d exact elapsed (stamp != expiry; K-1636: exact math, not a calendar-day guess)");
  assert.strictEqual(guide.status, false, "guide currently fresh");
  const short = j.surfaces.find((s) => s.surface === "mcp-shortlist");
  assert.strictEqual(short.stale_after, "2027-01-22T22:46:35Z");
  assert.strictEqual(short.status, false, "mcp-shortlist currently fresh");
  for (const name of ["base-gas-snap", "mcp-registry-cache"]) {
    const s = j.surfaces.find((x) => x.surface === name);
    assert.strictEqual(s.stale_after, null, `${name} stale_after null (no age claim)`);
    assert.strictEqual(s.status, null, `${name} status null - honest absence, never fabricated`);
    assert.strictEqual(s.stale_after_days_remaining, null);
  }
});

test("C-1648: registry-cache version reflects live v1.8.0 (known post-bake drift recorded honestly)", async () => {
  const j = JSON.parse((await get("/stale-index")).body);
  const rc = j.surfaces.find((s) => s.surface === "mcp-registry-cache");
  assert.strictEqual(rc.version, "1.8.0", "version recorded from live /version at last_reverified (1.8.0, not the 1.7.0 bake)" );
  assert.strictEqual(rc.last_reverified, "2026-12-24T22:41:30Z");
  assert.ok(j.baked_captures_verified_at, "bake stamp carried for capture provenance");
});

test("C-1648: /stale-index shares the exact freshness math (freshnessEntryVerdict, single source of truth)", async () => {
  const j = JSON.parse((await get("/stale-index")).body);
  const feed = JSON.parse((await get("/freshness-feed")).body);
  const short = j.surfaces.find((s) => s.surface === "mcp-shortlist");
  const feedShort = feed.sources.find((s) => s.source === "mcp-shortlist");
  assert.strictEqual(short.stale_after, feedShort.stale_after, "mcp-shortlist stale_after identical to feed capture");
  assert.strictEqual(short.sha, feedShort.sha, "mcp-shortlist sha identical to feed capture");
  const gas = j.surfaces.find((s) => s.surface === "base-gas-snap");
  const feedGas = feed.sources.find((s) => s.source === "base-gas-snap");
  assert.strictEqual(gas.stale_after, feedGas.stale_after, "base-gas-snap stale_after identical to feed capture (null)");
  // boundary discipline (K-1636 exact-elapsed, not calendar-day guesses): stale flips strictly after stale_after
  const boundary = freshnessEntryVerdict({ stale_after: "2027-01-22T22:46:35Z" }, Date.parse("2027-01-22T22:46:35Z"));
  assert.strictEqual(boundary.stale, false, "now == stale_after is NOT stale (strict >)");
  const oneMs = freshnessEntryVerdict({ stale_after: "2027-01-22T22:46:35Z" }, Date.parse("2027-01-22T22:46:36Z"));
  assert.strictEqual(oneMs.stale, true, "one second past stale_after flips stale");
});

test("C-1648: cross-links - / and /llms.txt surface /stale-index", async () => {
  const guide = await get("/");
  assert.ok(guide.body.includes('/stale-index"'), "guide body links /stale-index");
  const l = await get("/llms.txt");
  assert.ok(l.body.includes("/stale-index - public staleness index"), "llms.txt lists /stale-index");
});

test("unknown route -> honest JSON 404", async () => {
  const r = await get("/nope");
  assert.strictEqual(r.status, 404);
  assert.ok(r.type.startsWith("application/json"));
  const j = JSON.parse(r.body);
  assert.strictEqual(j.ok, false);
  assert.strictEqual(j.error.code, "not_found");
});

test("non-GET -> honest 405 + Allow", async () => {
  const r = await get("/", "POST");
  assert.strictEqual(r.status, 405);
  assert.strictEqual(r.res.headers.get("allow"), "GET, HEAD");
  const j = JSON.parse(r.body);
  assert.strictEqual(j.error.code, "method_not_allowed");
});

test("no node: built-in module imports in served code (K-0165 7b)", async () => {
  const src = await (await import("node:fs/promises")).readFile(new URL("./index.js", import.meta.url), "utf8");
  assert.ok(!/import[^;]*from\s+"node:|require\(\s*"node:/.test(src), "worker code must not import node: modules (K-0165 7b: 10021 No such module)");
});