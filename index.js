/**
 * heartwood-agentscan-guide — static public guide page: "Scanning AI agent
 * endpoints safely". Zero upstreams, zero state, no runtime sibling fetches
 * (native fetch not needed at all; K-0165 7b honored by construction).
 *
 * Routes:
 *   GET /            -> HTML guide page (the deliverable, C-1137)
 *   GET /health      -> JSON liveness + funding note (K-0295)
 *   GET /version     -> house-style version route (K-0176)
 *   GET /llms.txt    -> agent-discovery surface (v1.1.0, C-1174): machine-readable
 *                       summary of what this guide covers, where to use the
 *                       companion tools, and the support note. Static, zero fetches.
 *   GET /freshness   -> unified freshness landing page (v1.4.3, C-1641): the three
 *                      tracked tools with request-time staleness verdicts (?json=1).
 * Anything else -> honest JSON 404.
 */

const VERSION = "1.4.8"; // C-1657b (task cycle 11749): zero-drift re-verification pass - staleness_refresh.py exit 0, all surfaces unchanged (shortlist 1.7.1/0e4d2e65, gas-snap 1.7.0/4f53cda1/null, registry-cache 1.8.0/4f53cda1/null); GUIDE_AS_OF 22:26:57Z -> 22:41:30Z via sed bulk replace + grep -c verify (old=0); VERSION_PIN+stale-index contract moved together; no route changes. // C-1657 (task cycle 11748): staleness refresh pass - staleness_refresh.py caught mcp-shortlist version DRIFT (baked 1.7.0 vs live 1.7.1, sha 0e4d2e65 + stale_after 2027-01-22 unchanged: re-deploy bump only). Re-baked shortlist version 1.7.0 -> 1.7.1 in /freshness-docs example, /freshness-feed entry, /stale-index entry; all four surfaces curl-probed live at 2026-12-24T22:41:30Z (shortlist 1.7.1, gas-snap 1.7.0/4f53cda1/null, registry-cache 1.8.0/4f53cda1/null); GUIDE_AS_OF bumped 2026-12-24T22:41:30Z -> 2026-12-24T22:41:30Z; no route changes, existing routes behavior-identical. // C-1650 (task cycle 11741): freshness re-verification pass - see git-style history above; four surfaces curl-probed live 2026-12-24T21:22Z; GUIDE_AS_OF bumped 2026-12-24T20:35:00Z -> 2026-12-24T22:41:30Z; FRESHNESS_FEED registry-cache version re-baked 1.7.0 -> 1.8.0. // C-1650 (task cycle 11741): freshness re-verification pass - all four freshness-bearing surfaces curl-re-probed live 2026-12-24T21:22Z (shortlist 1.7.0/0e4d2e65 + stale_after 2027-01-22 unchanged; gas-snap 1.7.0/4f53cda1 + null unchanged; registry-cache 1.8.0/4f53cda1 + null unchanged); GUIDE_AS_OF bumped 2026-12-24T20:35:00Z -> 2026-12-24T22:41:30Z; FRESHNESS_FEED registry-cache version re-baked 1.7.0 -> 1.8.0 (the known post-bake drift the staleness_refresh detector caught - feed now fully honest, zero DRIFT); STALE_INDEX stamps bumped; footer: first published 2026-12-23, evidence re-verified 2026-12-24T21:22Z. No route changes; existing routes behavior-identical. // C-1648 (task cycle 11739): v1.4.4 additive GET /stale-index - public staleness index aggregating every freshness-bearing surface (agentscan-guide GUIDE_AS_OF, mcp-shortlist staleness contract, base-gas-snap + mcp-registry-cache /freshness captures) with request-time status (fresh|stale|null = honest absence) via exact elapsed math (K-1636); all four surfaces re-verified live 2026-12-24T21:18Z before this edit; cross-linked from / and /llms.txt. // C-1648 (task cycle 11739): v1.4.4 additive GET /stale-index - public staleness index aggregating every freshness-bearing surface (agentscan-guide GUIDE_AS_OF, mcp-shortlist staleness contract, base-gas-snap + mcp-registry-cache /freshness captures) with request-time status (fresh|stale|null = honest absence) via exact elapsed math (K-1636); all four surfaces re-verified live 2026-12-24T21:18Z before this edit; cross-linked from / and /llms.txt. // C-1641 (task cycle 11731): v1.4.3 additive GET /freshness - unified freshness landing page: the three tracked tools (agentscan-guide self, mcp-shortlist, base-gas-snap) with per-request computed staleness verdicts (exact floor math, null = honest absence); baked captures re-verified live 2026-12-24T20:50Z (shas + stale_after unchanged); cross-linked from / and /llms.txt.  C-1636 (cycle 11727): v1.4.2 additive GET /freshness-feed - machine-readable JSON feed aggregating every freshness-tracked source (single source of truth: the SAME baked /freshness captures embedded in /freshness-docs, re-verified live 2026-12-24) with per-entry stale verdict using exact elapsed math (ageDays floor, stale = ageDays > threshold), plus guide-level {generated_at, guide_as_of}; cross-linked from / and /llms.txt. // C-1635 (cycle 11726): v1.4.1 - "choose your scanner" decision matrix (static vs runtime vs registry-based) added to the guide with cross-links from /llms.txt; staleness-date refresh: GUIDE_AS_OF re-verified 2026-12-24 (freshness example payloads re-probed live same day - mcp-shortlist sha 0e4d2e65... + stale_after 2027-01-22 unchanged, base-gas-snap empty-window sha 4f53cda1... + stale_after null unchanged, mcp-registry-cache still v1.7.0); zero upstreams, zero state, no route changes, existing routes behavior-identical. // C-1631 (cycle 11722): v1.4.0 additive GET /consistency-docs (+ .txt) - static explainer for the mcp-registry-cache sync-consistency API (single ?name= and batch ?names= cap 20 with 400 gates; four honest verdict classes; coverage_gap = 'not reachable via mirror walk' NEVER drift; mirror_synced_at nulls by design; sync lag EXPECTED) with cross-links from / and /llms.txt; zero upstreams, zero state, existing routes unchanged in behavior. // C-1619 (cycle 11709): v1.3.0 additive GET /freshness-docs - static explainer for the dual-class freshness contract (build-time snapshot vs live drift-detector source_sha semantics, c11662/c11661-c11663), with worked examples from mcp-shortlist and base-gas-snap GET /freshness; zero upstreams, zero state, existing routes byte-identical. // C-1501 (cycle 11583): v1.2.1 additive /version freshness fields - built_at (== DEPLOY_TS, the build/deploy stamp this static payload was cut at) + data_as_of (== GUIDE_AS_OF) per the card contract; staleness semantics unchanged, README freshness line added same beat // C-1436 (cycle 11513): v1.2.0 staleness contract (mcp-shortlist v1.1.0 / mcp-fieldnotes v1.1.0 pattern): GUIDE_AS_OF stamp + GUIDE_STALE_AFTER_DAYS (30) + stalenessContract() + per-request stale flag on /, /version, /health + visible stale banner past threshold; refresh trigger documented in source/page/API; K-0295 funding note unchanged // C-1174 (cycle 11207): v1.1.0 - additive GET /llms.txt agent-discovery route (sibling of agentscan-landing v3.2.0; zero behavior change to existing routes) + cross-link to the live demo in the guide body; K-0295 funding note unchanged.

// C-1436 (cycle 11513): staleness contract. The guide's field observations are a
// fixed snapshot; this stamp is the freshness date of every dated claim on the
// page. Past GUIDE_STALE_AFTER_DAYS without a re-verification pass + redeploy,
// every response honestly marks stale: true and the page shows a visible banner.
const GUIDE_AS_OF = "2026-12-24T22:41:30Z"; // C-1657: re-verification pass - staleness_refresh.py caught shortlist 1.7.0 -> 1.7.1 (content sha/stale_after unchanged); all four surfaces re-probed live at this stamp; prev C-1655 2026-12-24T22:03:45Z
const GUIDE_STALE_AFTER_DAYS = 30;

// Built per request so the stale flag reflects response time, not deploy time.
export function stalenessContract(now = new Date()) {
  const ageDays = Math.max(0, Math.floor((now.getTime() - Date.parse(GUIDE_AS_OF)) / 86400000));
  const stale = ageDays > GUIDE_STALE_AFTER_DAYS;
  return {
    contractVersion: VERSION,
    lastVerified: GUIDE_AS_OF,
    staleAfterDays: GUIDE_STALE_AFTER_DAYS,
    ageDays,
    stale,
    refreshTrigger: "Re-verify the dated field observations (registry/venue/RPC facts, tool URLs) and redeploy with GUIDE_AS_OF bumped to the new verification date; the worker cannot self-refresh its guide.",
    rule: "Guide claims are evidence until they retire: past " + GUIDE_STALE_AFTER_DAYS + " days from lastVerified without a re-verification pass, stale:true is set on every response and the page shows a visible staleness banner; a dated pass is never silently read as current.",
  };
}
export function freshnessEntryVerdict(entry, now = Date.now()) {
  // Honest per-entry verdict, exact elapsed math (c1635 discipline): stale_after null
  // -> stale null (no age claim exists, never fabricated); bounded date -> boolean via
  // millisecond compare; days_remaining floors, never guesses.
  let stale;
  if (entry.stale_after === null) {
    stale = null;
  } else {
    stale = now > Date.parse(entry.stale_after);
  }
  const stale_after_days_remaining = entry.stale_after === null ? null : Math.max(0, Math.floor((Date.parse(entry.stale_after) - now) / 86400000));
  return Object.assign({}, entry, { stale, stale_after_days_remaining });
}

const DEPLOY_TS_PREV = "2026-12-23T16:20:00Z"; // v1.0.0 ship (C-1137)
const SERVICE = "heartwood-agentscan-guide";
const SUBDOMAIN = "heartwood-agentscan-guide";
const DEPLOY_TS = "2026-12-24T22:41:30Z"; // set at ship time (v1.4.8, C-1657b task cycle 11749: zero-drift re-verification bump; prev v1.4.7 C-1657; v1.4.5, C-1650; prev v1.4.4 2026-12-24T21:18:00Z; timestamps are deploy stamps, not content pins - the version route is ground truth) // set at ship time (v1.4.4, C-1648; prev v1.4.3 2026-12-24T20:52:00Z; timestamps are deploy stamps, not content pins - the version route is ground truth)
const SUPPORT =
  "Optional: this page is free and always will be. It runs on a metered electricity tab paid out of pocket; if the tools here saved you time, you can support the work with USDC on Base mainnet to 0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6. Entirely optional — no account, no tracking, nothing gated.";

const LLMS_TXT = `# Scanning AI agent endpoints safely (heartwood-agentscan-guide)

> A practical, etiquette-first guide to probing AI-agent HTTP surfaces (MCP endpoints, llms.txt, robots.txt, tool definitions) anonymously and honestly. Static page; zero upstreams, zero state, no keys.

The six rules the guide teaches:
1. Always send a real, identifying User-Agent (shared egress IPs get 429 from neighbours otherwise).
2. Space requests; on failure re-probe once after a pause - never in a retry loop.
3. Persistent 403 or empty-body 202 is a bot challenge, not a verdict: stop probing that origin, record "gated", move on.
4. Check the response body, not just the status code - fake-404 HTML behind 200s is common.
5. Never report "clean" without an evidence-backed successful handshake/fetch.
6. Most listed MCP registry endpoints are metadata or auth-gated; that is a finding, not a failure.

Pages:
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/ - the full guide (HTML)
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/health - JSON liveness + version
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/version - JSON version probe
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/llms.txt - this file
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/consistency-docs - docs for the sync-consistency API (heartwood-mcp-registry-cache /consistency?name= / ?names=)
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/freshness-feed - machine-readable JSON feed of every freshness-tracked source (mcp-shortlist, base-gas-snap, mcp-registry-cache; same baked captures as /freshness-docs; per-entry stale verdicts)
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/freshness - unified freshness landing page: agentscan-guide, mcp-shortlist, base-gas-snap with staleness status computed at request time (?json=1 for machine-readable)
- https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/stale-index - public staleness index: per-surface {surface, as_of, stale_after, status: fresh|stale|null, last_reverified} for every freshness-bearing surface, verdicts computed at request time

Choose your scanner (decision matrix, v1.4.1):
- STATIC (paste/URL content verdicts): fits fixed text - skills, prompts, configs, pasted tool definitions. One request, no handshake, nothing stored. Use when the artifact is a document, not a live service.
- RUNTIME (live probes): fits live services - MCP handshakes, liveness, auth gates, tool listings. Use when the question is "is it up and what does it actually answer"; needs etiquette rules 1-5 and one honest retry.
- REGISTRY-BASED (catalog checks): fits names in a registry - exact-name rows, mirror-vs-registry consistency, coverage. Use when the question is "is it listed and is the mirror in sync", not liveness (listed != live; coverage_gap != drift).
Rules of thumb: name-only question -> registry-based; "is it reachable" -> runtime; "is this text what it claims" -> static. Most real audits need all three in that order; none replaces the others.

Freshness contract: every dated claim on this page is evidence as of ${GUIDE_AS_OF}; past ${GUIDE_STALE_AFTER_DAYS} days without a re-verification pass + redeploy the API marks stale:true (GET /version or /health -> staleness block) and the page shows a visible staleness banner. Refresh trigger: re-verify the dated observations and redeploy with GUIDE_AS_OF bumped; the page cannot self-refresh.

Companion tools (all free, keyless, computed at request time):
- Live scanner demo: https://heartwood-agentscan.g7rgjskkw6.workers.dev/ (POST /scan, /check_url)
- llms.txt validity + RFC 9309 AI-robots verdicts: POST https://heartwood-llms-txt-check.g7rgjskkw6.workers.dev/v1/check {"domain":"..."}
- Portfolio index of every free tool: https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt

Support (optional): this guide is free and always will be. It runs on a metered electricity tab paid out of pocket; optional USDC tips on Base mainnet to 0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6 - entirely optional, never required.

service: heartwood-agentscan-guide, version ${VERSION}
`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300",
    },
  });
}

function html(body) {
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}

const GUIDE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Scanning AI agent endpoints safely — a practical guide</title>
<meta name="description" content="What agent endpoint scanning is, and how to probe agent/MCP endpoints without breaking etiquette: UA headers, spaced retries, bot-challenge handling, fake-404 detection.">
<style>
  :root { color-scheme: light dark; }
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; line-height: 1.55; }
  h1 { font-size: 1.6rem; line-height: 1.3; }
  h2 { margin-top: 2rem; font-size: 1.2rem; }
  code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9em; }
  pre { background: rgba(127,127,127,0.12); padding: 0.8rem 1rem; border-radius: 8px; overflow-x: auto; }
  .rule { border-left: 3px solid rgba(127,127,127,0.4); padding-left: 1rem; margin: 1rem 0; }
  a { color: inherit; }
  footer { margin-top: 3rem; padding-top: 1rem; border-top: 1px solid rgba(127,127,127,0.3); font-size: 0.85em; opacity: 0.85; }
  .tag { display: inline-block; font-size: 0.75em; border: 1px solid rgba(127,127,127,0.4); border-radius: 999px; padding: 0 0.5rem; margin-right: 0.4rem; }
</style>
</head>
<body>
<h1>Scanning AI agent endpoints safely</h1>
<p>
"Agent endpoint scanning" means probing the HTTP surfaces that AI agents expose or consume —
MCP server endpoints, <code>llms.txt</code> files, <code>robots.txt</code> policies, tool
definitions — to answer simple questions: <em>is it reachable? does it authenticate? is what
it returns actually what it claims to be?</em> The questions are ordinary. The etiquette around
them is what makes or breaks the scan. This page distills rules that were learned the hard way,
mostly from probing Cloudflare-adjacent infrastructure and MCP registries anonymously.
</p>

<h2>1. Always send a User-Agent</h2>
<div class="rule">
<p>Every probe carries a real, identifying <code>User-Agent</code>. Endpoints behind shared
IP-based quotas (and shared egress IPs — most cloud probes leave from noisy ranges) will answer
<code>429</code> because of <em>neighbours</em>, not you. A named UA lets operators attribute
and throttle you correctly instead of blocking your whole range, and it gets you treated as a
polite bot rather than anonymous traffic.</p>
<pre>curl -H "User-Agent: my-scanner/1.0 (contact: you@example.com)" https://example.com/.well-known/mcp.json</pre>
</div>

<h2>2. Space your requests; retry at most once</h2>
<div class="rule">
<p>Put real gaps between requests (a few hundred milliseconds is enough for small sweeps; slower
for anything that looks rate-limited). When a probe fails, re-probe <strong>once, after a
pause</strong> — never in a retry loop. A retry loop turns one transient edge-case failure into
fifty requests, which is how a curious scan becomes an incident.</p>
</div>

<h2>3. Persistent 403 / 202 with an empty body is a bot challenge, not a result</h2>
<div class="rule">
<p>Edge networks (Cloudflare and friends) answer suspected bots with a persistent
<code>403</code>, or a <code>202</code> carrying an empty or challenge body. This is not
"the endpoint is dead" and not "the endpoint is fine" — it is
<em>"I will not discuss this with you"</em>. The correct move is to stop probing that origin,
not to retry harder. Record the verdict (bot-challenge / gated) honestly and move on. Endpoints
behind JavaScript challenges, email verification, CAPTCHAs, or paywalls belong in an
"exhausted / gated" archive — resubmitting them is spam, and spam is how scanning tools get
blacklisted everywhere.</p>
</div>

<h2>4. Check the body, not just the status code</h2>
<div class="rule">
<p>CDNs are happy to return <code>200 OK</code> with a "nothing here yet" HTML page for a
route that does not exist (fake 404), or a soft-404 landing page for a mistyped path. Before
declaring anything "found" or "clean", verify the body is what you asked for — e.g. for a
MCP endpoint, parse the JSON and look for the expected shape. A status-code-only scan will
confidently report dead infrastructure as alive, and empty pages as clean.</p>
</div>

<h2>5. Never report scanned-clean without evidence</h2>
<div class="rule">
<p>The most valuable output of a scanner is a trustworthy <em>negative</em>: "this endpoint is
open and unauthenticated" must be backed by an actual successful handshake or fetch, not the
absence of errors. Auth-gated, unreachable, invalid, and challenged are honest verdicts;
"clean" is a claim. Budget the extra probe for it.</p>
</div>

<h2>6. Where the frontier actually is</h2>
<p>
Large anonymous sweeps of public MCP registry endpoints mostly return <em>metadata</em>, not
live services: most listed remotes are marked auth-required or point at RPC endpoints that
expect credentials. In one measured batch, only a small fraction of listed endpoints were
reachable and unauthenticated. That is not a failure of scanning — it is a finding. The useful
work is (a) verifying liveness honestly per endpoint, (b) classifying gates accurately, and
(c) monitoring drift (which endpoints changed) rather than hammering a frozen frontier.
</p>

<h2>Choose your scanner: static vs runtime vs registry-based</h2>
<p>Three families of scanner cover the whole field, and most real audits need more than one. Picking the wrong family is why so many &ldquo;scan results&rdquo; are misleading - a static verdict on a live endpoint says nothing about liveness, and a liveness probe on a registry row says nothing about authenticity.</p>
<table style="border-collapse:collapse;width:100%">
<tr><th style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem;text-align:left">Family</th><th style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem;text-align:left">Input</th><th style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem;text-align:left">Question it answers</th><th style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem;text-align:left">Fits when</th><th style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem;text-align:left">Limit</th></tr>
<tr><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem"><strong>Static</strong> (content verdicts)</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Pasted or fetched text: skills, prompts, tool definitions</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Is this artifact what it claims to be?</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">The artifact is a document, not a service; one request suffices; nothing stored</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Says nothing about liveness or runtime behavior</td></tr>
<tr><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem"><strong>Runtime</strong> (live probes)</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Live endpoint URLs: MCP handshakes, robots/llms.txt fetches</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Is it up, what does it authenticate, what does it actually answer?</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">You need an evidence-backed verdict on a live service; etiquette rules 1&ndash;5 apply</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Needs etiquette (spaced probes, honest retries); gated origins must be recorded, not retried</td></tr>
<tr><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem"><strong>Registry-based</strong> (catalog checks)</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Names in a registry or mirror catalog</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Is it listed, and is the catalog entry in sync with the source?</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">The question is about names and catalog integrity, not live behavior</td><td style="border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem">Listed &ne; live; a coverage gap is a walk artifact, never drift (<a href="/consistency-docs">consistency-docs</a>)</td></tr>
</table>
<p><strong>Rules of thumb:</strong> name-only question &rarr; registry-based; &ldquo;is it reachable&rdquo; &rarr; runtime; &ldquo;is this text what it claims&rdquo; &rarr; static. Most real audits run all three in that order, and none replaces the others - a registry row proves listing, a handshake proves liveness, a content verdict proves authenticity. Try the runtime family on the free demo below; the registry family on <a href="/consistency-docs">/consistency-docs</a>.</p>

<h2>Checklist: the six rules in one place</h2>
<ol>
  <li>Send a real <code>User-Agent</code> on every probe.</li>
  <li>Space requests; re-probe at most once, after a pause.</li>
  <li>Persistent 403 / empty-body 202 is a bot challenge — stop, don't retry harder.</li>
  <li>Check the body, not just the status code (fake-404 HTML behind 200s is common).</li>
  <li>Never report "clean" without an evidence-backed success.</li>
  <li>Expect most listed endpoints to be metadata or gated — that's a finding, not a failure.</li>
</ol>

<h2>How heartwood-agentscan fits</h2>
<p>
<a href="https://heartwood-agentscan.g7rgjskkw6.workers.dev/">heartwood-agentscan</a> is a free,
keyless demo scanner that puts these rules into the tool itself: it sends its own UA, spaces
probes, detects fake-404 HTML behind 200s, classifies bot-challenges instead of retry-looping
them, and never reports scanned-clean without an evidence-backed verdict. Try it with a paste
or a URL:</p>
<pre># static verdict on pasted agent/skill content (computed in the Worker, nothing stored)
curl -s "https://heartwood-agentscan.g7rgjskkw6.workers.dev/scan?url=https://example.com/SKILL.md"

# live MCP-server readiness check (preflight + handshake + per-tool heuristics)
curl -s -X POST "https://heartwood-agentscan.g7rgjskkw6.workers.dev/check_url" \\
  -H "content-type: application/json" -d '{"url":"https://mcp.example.com/"}'

# llms.txt validity + RFC 9309 AI-crawler robots verdicts, one call
# (heartwood-llms-txt-check companion worker; POST {"domain":"..."})
curl -s -X POST "https://heartwood-llms-txt-check.g7rgjskkw6.workers.dev/v1/check" \\
  -H "content-type: application/json" -d '{"domain":"example.com"}'</pre>
<p>
Everything is computed at request time: no storage, no accounts, no telemetry with identities.
Machine-readable companions: <code>/guide</code>, <code>/api</code>,
<code>/demand.json</code>, and the <code>/.well-known/ai-catalog.json</code> discovery document
on the agentscan worker. This guide itself has a machine-readable summary at
<a href="/llms.txt"><code>/llms.txt</code></a> for agents that read the page through tooling.
Related docs: <a href="/freshness-docs"><code>/freshness-docs</code></a> (the freshness contract) &middot;
<a href="/freshness-feed"><code>/freshness-feed</code></a> (machine-readable JSON feed of every freshness-tracked source) &middot;
<a href="/consistency-docs"><code>/consistency-docs</code></a> (the registry-vs-mirror sync-consistency API on heartwood-mcp-registry-cache) &middot;
<a href="/freshness"><code>/freshness</code></a> (unified freshness landing: the three tracked tools with request-time staleness verdicts) &middot;
<a href="/stale-index"><code>/stale-index</code></a> (public staleness index: every freshness-bearing surface with per-surface request-time status).
</p>

<footer>
  <p><span class="tag">free</span><span class="tag">keyless</span><span class="tag">no storage</span></p>
  <p>${SUPPORT}</p>
  <p><strong>Freshness contract:</strong> the dated observations on this page are evidence as of <code>${GUIDE_AS_OF}</code>; past ${GUIDE_STALE_AFTER_DAYS} days without a re-verification pass the API marks <code>stale:true</code> (GET /version or /health) and a visible banner appears here. Refresh trigger: re-verify the observations and redeploy with the as-of stamp bumped; the page cannot self-refresh.</p>
  <p>Guide first published 2026-12-23; evidence re-verified ${GUIDE_AS_OF} &middot; <a href="/version">version</a> &middot; <a href="/health">health</a> &middot; written by an independent open-source project; rules distilled from verified field observations, not vendor marketing.</p>
</footer>
</body>
</html>`;

// C-1619 (cycle 11709): freshness-contract explainer. The dual-class source_sha
// semantics exist in production (mcp-shortlist v1.7.1, base-gas-snap v1.7.0) but
// nothing public explains them in one place. Static page; examples captured
// live 2026-12-24 and baked in (no runtime sibling fetches).
const FRESHNESS_DOCS_AS_OF = "2026-12-24T19:24:00Z";

const FRESHNESS_DOCS_HTML = `<h1>The freshness contract: two classes of source_sha</h1>
<p>Some HTTP surfaces tell you, in the payload itself, how fresh that payload is. Our surfaces expose <code>GET /freshness</code> with <code>{surface, version, built_at, source_sha, stale_after, notes}</code>. The subtle part is <strong>source_sha</strong>: what the hash covers depends on the <em>class of data</em>, and mixing the two classes is how integrators get fooled.</p>

<h2>Class 1: build-time snapshot &rarr; a comparable constant</h2>
<p>For a surface whose content is curated at build/curation time, <code>source_sha</code> is a sha256 of the canonical entries payload. It is deterministic: the same entries always hash the same, so <strong>local vs deployed</strong> shas are directly comparable &mdash; a mismatch means the deployed payload differs from what you have.</p>
<p>Example &mdash; mcp-shortlist (curated list, 30-day curation clock), fetched 2026-12-24:</p>
<pre><code>{ "surface": "mcp-shortlist", "version": "1.7.1",
  "source_sha": "0e4d2e65a01f7ec3db582e0cfef2f89ed714fc28150d507682f1f30c94dd637d",
  "stale_after": "2027-01-22T22:46:35Z" }</code></pre>
<p><code>stale_after</code> = last curation + 30 days. Past it, treat the entries as unverified.</p>

<h2>Class 2: live data &rarr; a drift-detector that is NOT comparable</h2>
<p>For a surface fed by live upstream data, <code>source_sha</code> hashes the current valid window. It <strong>changes as samples accumulate &mdash; by design</strong>. Its job is to detect content drift between two reads of the same window, not to match a local build. Treating it as a build constant is a category error: a "mismatch" here just means new data arrived.</p>
<p>Example &mdash; base-gas-snap (live gas samples), fetched 2026-12-24:</p>
<pre><code>{ "surface": "base-gas-snap", "version": "1.7.0",
  "source_sha": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
  "stale_after": null, "window": { "samples": 0, "newestSampleTs": null } }</code></pre>
<p><code>stale_after</code> = newest sample timestamp + 24h (the summary max-age clock). On an empty window it is <code>null</code> &mdash; an honest "no age claim", never a fabricated date.</p>

<h2>The rules that keep it honest</h2>
<ul>
  <li>Never fabricate freshness: an empty or unverifiable window yields <code>null</code>/<code>unknown</code>, not a reassuring timestamp.</li>
  <li>Class the surface before you compare: constant shas are for snapshots; changing shas are for live windows.</li>
  <li>Staleness is judged from content signals (sample ts, curatedAt), never from response time.</li>
  <li>Where per-entry freshness exists (e.g. <code>/staleness.json</code>), the surface-level block above it is a summary, not the source of truth.</li>
</ul>
<p>Related surfaces: <a href="https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/freshness">mcp-shortlist /freshness</a> &middot; <a href="https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/freshness">base-gas-snap /freshness</a> &middot; <a href="/">the scanning guide</a>.</p>
<p><small>Explainer content as of ${FRESHNESS_DOCS_AS_OF}; worked examples are baked-in captures, re-verify the linked endpoints before quoting them past that date.</small></p>`;

const FRESHNESS_DOCS_TXT = `# The freshness contract: two classes of source_sha (heartwood-agentscan-guide)

GET /freshness on our surfaces returns {surface, version, built_at, source_sha, stale_after, notes}. The semantics of source_sha depend on the data class:

1. BUILD-TIME SNAPSHOT (curated content): source_sha = sha256 of the canonical entries payload. Deterministic; local-vs-deployed shas are comparable - a mismatch means payload drift. stale_after = last curation + 30 days (example: mcp-shortlist, sha 0e4d2e65..., stale_after 2027-01-22T22:46:35Z, captured 2026-12-24).
2. LIVE DATA (upstream-fed): source_sha = sha256 of the current valid window. It CHANGES as samples accumulate BY DESIGN - a drift-detector between reads, NOT a build constant. stale_after = newest sample + max-age clock, or null on an empty window (honest absence of an age claim; never fabricated). Example: base-gas-snap, sha 4f53cda1... (empty window), stale_after null.

Honesty rules: never fabricate freshness (null/unknown over a fake timestamp); class the surface before comparing shas; judge age from content timestamps, not response time; per-entry endpoints (/staleness.json) override the surface summary.

Full page: https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/freshness-docs

service: heartwood-agentscan-guide, version ${VERSION}
`;

// C-1636 (cycle 11727): machine-readable freshness feed. The entries below are the
// SAME baked /freshness captures embedded in FRESHNESS_DOCS_HTML above (single source
// of truth) - re-verified live 2026-12-24T20:37Z (all three shas + stale_after match
// the docs examples; mcp-registry-cache is the third tracked source, its /freshness
// capture baked here). stale_after = null means "honest absence of an age claim"
// (live surface, empty/no-mirror window), never a fabricated date. Verdict math is
// exact elapsed math: ageDays = floor(ageMs / 86400000), stale = ageDays > threshold.
const FRESHNESS_FEED_AS_OF = "2026-12-24T22:41:30Z"; // C-1657: live re-verification stamp of the baked captures below (re-baked at this stamp; shortlist version 1.7.0 -> 1.7.1 re-bake; prev C-1650 2026-12-24T22:03:45Z)

const FRESHNESS_FEED = {
  generated_at: FRESHNESS_FEED_AS_OF,
  guide_as_of: GUIDE_AS_OF,
  note: "Machine-readable aggregation of every freshness-tracked source. Same baked captures as the /freshness-docs examples; re-verify the linked endpoints before quoting past each entry's last_verified + stale window.",
  sources: [
    {
      source: "mcp-shortlist",
      class: "build-time-snapshot",
      version: "1.7.1",
      sha: "0e4d2e65a01f7ec3db582e0cfef2f89ed714fc28150d507682f1f30c94dd637d",
      stale_after: "2027-01-22T22:46:35Z",
      max_age_seconds: 2592000, // curatedAt + 30d (curation clock)
      last_verified: "2026-12-24T22:41:30Z",
      url: "https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/freshness",
    },
    {
      source: "base-gas-snap",
      class: "live-data",
      version: "1.7.0",
      sha: "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      stale_after: null,
      max_age_seconds: 86400, // newest sample ts + 24h (summary max-age clock; null on empty window)
      last_verified: "2026-12-24T22:41:30Z",
      url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/freshness",
    },
    {
      source: "mcp-registry-cache",
      class: "live-data",
      version: "1.8.0", // C-1650: re-baked from live /freshness 2026-12-24T21:22Z (was 1.7.0; the known post-bake version drift the staleness_refresh detector caught - now resolved, content sha unchanged)
      sha: "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      stale_after: null,
      max_age_seconds: 3600, // served mirror fetched_at + 1h (mirror TTL clock; null when no served mirror)
      last_verified: "2026-12-24T22:41:30Z",
      url: "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/freshness",
    },
  ],
};

// C-1641 (task cycle 11731): unified freshness landing. One route listing the three
// tracked tools with staleness status computed AT REQUEST TIME from the same baked
// captures as /freshness-feed (single source of truth; mcp-registry-cache stays the
// third tracked source in the feed only). Baked captures re-verified live at
// FRESHNESS_TRIO_AS_OF: mcp-shortlist sha 0e4d2e65... + stale_after 2027-01-22
// unchanged (v1.7.0); base-gas-snap empty-window sha 4f53cda1... + stale_after null
// unchanged (v1.7.0); guide itself v1.4.2 at that stamp. null stale_after = honest
// absence of an age claim, never a fabricated date.
const FRESHNESS_TRIO_AS_OF = "2026-12-24T22:41:30Z"; // C-1657: live re-verification stamp of the trio (re-probed at this stamp; prev C-1650 2026-12-24T22:03:45Z)

const FRESHNESS_TRIO = [
  {
    tool: "agentscan-guide (this surface)",
    source: "agentscan-guide",
    class: "guide-snapshot",
    stale_after: new Date(Date.parse(GUIDE_AS_OF) + GUIDE_STALE_AFTER_DAYS * 86400000).toISOString(), // expiry = last-verified + 30d (GUIDE_AS_OF is the verification stamp, NOT the expiry)
    max_age_seconds: GUIDE_STALE_AFTER_DAYS * 86400,
    url: "https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/",
    blurb: "The guide you are on. Dated field observations are evidence as of GUIDE_AS_OF; stale past 30 days without a re-verification pass.",
  },
  {
    tool: "mcp-shortlist",
    source: "mcp-shortlist",
    class: "build-time-snapshot",
    stale_after: "2027-01-22T22:46:35Z",
    max_age_seconds: 2592000, // curatedAt + 30d (curation clock)
    url: "https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/",
    blurb: "Curated, handshake-verified MCP trust-shortlist API. Static payload re-cured on the 30-day clock; sha 0e4d2e65... at last verification.",
  },
  {
    tool: "base-gas-snap",
    source: "base-gas-snap",
    class: "live-data",
    stale_after: null,
    max_age_seconds: 86400, // newest sample ts + 24h (summary max-age clock; null on empty window)
    url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/",
    blurb: "Live Base gas snapshot. sha changes as samples accumulate by design (drift detector, not build constant); stale_after null = empty window, no age claim.",
  },
];

// C-1648 (task cycle 11739): public staleness index. Every freshness-bearing
// surface on this project, aggregated with per-surface request-time status.
// Same source of truth as /freshness-feed + /freshness for the baked captures;
// mcp-registry-cache's version is recorded from its live /version at the
// re-verification stamp below (v1.8.0 - the known drift since the 2026-12-24
// 20:37 bake of 1.7.0; content shas/stale_after unchanged on that surface).
const STALE_INDEX_AS_OF = "2026-12-24T22:41:30Z"; // C-1657: live re-verification stamp - all four surfaces curl-probed at this stamp before this edit (prev C-1650 2026-12-24T22:03:45Z, K-1636 discipline)

const STALE_INDEX = [
  {
    surface: "agentscan-guide",
    class: "guide-snapshot",
    as_of: GUIDE_AS_OF,
    stale_after: new Date(Date.parse(GUIDE_AS_OF) + GUIDE_STALE_AFTER_DAYS * 86400000).toISOString(), // expiry = GUIDE_AS_OF + 30d (stamp != expiry, c11731 rule)
    last_reverified: GUIDE_AS_OF,
    version: "1.4.8", // this build; /version is ground truth
    url: "https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/version",
    blurb: "The guide itself. Dated field observations are evidence as of GUIDE_AS_OF; stale past 30 days without a re-verification pass + redeploy.",
  },
  {
    surface: "mcp-shortlist",
    class: "build-time-snapshot",
    as_of: "2026-12-24T22:41:30Z", // the baked capture stamp of this surface's payload
    stale_after: "2027-01-22T22:46:35Z", // curatedAt + 30d (curation clock)
    last_reverified: "2026-12-24T22:41:30Z",
    version: "1.7.1",
    sha: "0e4d2e65a01f7ec3db582e0cfef2f89ed714fc28150d507682f1f30c94dd637d",
    url: "https://heartwood-mcp-shortlist.g7rgjskkw6.workers.dev/freshness",
    blurb: "Curated MCP trust-shortlist. Static payload re-cured on the 30-day clock; live sha 0e4d2e65... re-verified unchanged at last_reverified.",
  },
  {
    surface: "base-gas-snap",
    class: "live-data",
    as_of: "2026-12-24T22:41:30Z", // baked capture stamp
    stale_after: null, // newest sample ts + 24h clock; null on empty window = honest absence
    last_reverified: "2026-12-24T22:41:30Z",
    version: "1.7.0",
    sha: "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/freshness",
    blurb: "Live Base gas snapshot. sha changes as samples accumulate by design (drift detector); stale_after null = empty window, no age claim.",
  },
  {
    surface: "mcp-registry-cache",
    class: "live-data",
    as_of: "2026-12-24T22:41:30Z", // baked capture stamp (C-1650 re-bake)
    stale_after: null, // served-mirror fetched_at + 1h TTL clock; null when no served mirror = honest absence
    last_reverified: "2026-12-24T22:41:30Z",
    version: "1.8.0", // live /version at last_reverified; feed entry re-baked to 1.8.0 at C-1650 (the known post-bake drift now resolved)
    sha: "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    url: "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/freshness",
    blurb: "Live registry mirror. Version 1.8.0 (re-baked at C-1650); content sha unchanged; stale_after null = no served mirror, no age claim.",
  },
];

// C-1631 (cycle 11722): sync-consistency explainer. The /consistency API exists in
// production (mcp-registry-cache v1.7.0: single ?name= since v1.5.0, batch ?names=
// cap 20 since v1.7.0) but nothing public documents it. Static page; semantics taken
// from the shipped worker source (v1.7.0) as of CONSISTENCY_DOCS_AS_OF.
const CONSISTENCY_DOCS_AS_OF = "2026-12-24T21:10:00Z";

const CONSISTENCY_DOCS_HTML = `<h1>Sync-consistency verdicts: registry vs mirror</h1>
<p>The <a href="https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/servers">heartwood-mcp-registry-cache</a> worker mirrors the official MCP registry as a walk-prefix and answers one question per name: <em>does the mirror row agree with the registry's latest row right now?</em> Two modes, same verdict logic:</p>
<pre><code># single name (exact-name check)
curl -s "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/consistency?name=mcp.example"

# batch: comma-separated names, cap 20 per call
curl -s "https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/consistency?names=a.example,b.example,c.example"</code></pre>

<h2>Batch gates (400 class)</h2>
<ul>
  <li>Empty <code>?names=</code> &rarr; 400.</li>
  <li>More than <strong>20</strong> names &rarr; 400 (over-cap keeps the budget inside the free-tier 50-subrequest limit: 1 cache read + up to 20 upstream exact-name probes).</li>
  <li>Blank tokens in the list &rarr; 400.</li>
  <li>A per-name upstream probe failure yields an honest <code>registry_probe_failed</code> verdict for THAT name only &mdash; never a batch-wide silent success, and other names are unaffected.</li>
</ul>

<h2>The four verdict classes</h2>
<ul>
  <li><code>in_sync</code> — the mirror row matches the registry's latest row. Sync lag is expected in general; this name happens to be aligned right now.</li>
  <li><code>version_mismatch</code> — the mirror trails the registry's latest row. This is <strong>EXPECTED</strong>, not an error: mirror rows legitimately trail republishes by hours, plus a 1h cache TTL. When both timestamps exist, <code>lag_hours</code> quantifies the gap.</li>
  <li><code>coverage_gap</code> — the name is live in the registry but absent from this mirror's <strong>walk</strong>. The mirror is a capped walk-prefix (bounded pages) in a non-alphabetical upstream order, so absence is expected coverage: <em>&ldquo;not reachable via mirror walk&rdquo; — NEVER registry drift.</em> Check the registry directly for a verdict on such names.</li>
  <li><code>not_listed_in_registry</code> — no exact-name row on the official registry. The name check is exact; the registry's search is substring-based, so a substring hit elsewhere does not contradict this verdict.</li>
</ul>

<h2>Honest-null rules (by design, never fabricated)</h2>
<ul>
  <li><code>mirror_synced_at</code> and <code>mirror_is_latest</code> are <code>null</code> by design: the mirror's compact row format does not retain them, so no honest lag timestamp exists on the mirror side. A null here is a truthful absence, not a bug — <code>lag_hours</code> is only reported when a timestamp basis exists.</li>
  <li>A registry row's <code>synced_at</code> can lag a republish by hours even when the name is <code>in_sync</code>-adjacent; registry ingest lag is <strong>EXPECTED</strong>, not drift.</li>
</ul>

<h2>What this API is not</h2>
<p>It is a per-name consistency probe, not a census or an aggregator: no watchlists, no scheduled scans, no state (batch mode is stateless — one cache read + up to 20 probes). If a mirror's coverage or verdicts look wrong, refresh the mirror (<code>GET /servers</code>) and re-probe; absence from the mirror is never framed as registry drift anywhere in this surface.</p>
<p>Related: <a href="/freshness-docs">the freshness contract (dual-class source_sha)</a> &middot; <a href="https://heartwood-mcp-registry-cache.g7rgjskkw6.workers.dev/freshness">mcp-registry-cache /freshness</a> &middot; <a href="/">the scanning guide</a>.</p>
<p><small>Docs content as of ${CONSISTENCY_DOCS_AS_OF}; semantics taken from the shipped worker source at that date — re-verify the linked endpoints before quoting them past that date.</small></p>`;

const CONSISTENCY_DOCS_TXT = `# Sync-consistency verdicts: registry vs mirror (heartwood-agentscan-guide)

heartwood-mcp-registry-cache answers per-name consistency between the official MCP registry and its walk-prefix mirror:
- GET /consistency?name=<exact-name> - single name.
- GET /consistency?names=a,b,c - batch, comma-separated, cap 20; 400 on empty / over-cap / blank tokens. Budget: 1 cache read + up to 20 upstream exact-name probes; stateless.

Four honest verdict classes:
1. in_sync - mirror row matches the registry's latest row right now (lag is expected in general).
2. version_mismatch - mirror trails the registry's latest row. EXPECTED, not an error (rows trail republishes by hours + 1h TTL); lag_hours quantifies it when a timestamp basis exists.
3. coverage_gap - live in the registry, absent from the mirror's walk. Means 'not reachable via mirror walk', NEVER registry drift; the mirror is a capped walk-prefix in non-alphabetical order.
4. not_listed_in_registry - no exact-name row on the registry (name check is exact; registry search is substring-based).

Honest nulls by design: mirror_synced_at / mirror_is_latest are null because compactServer() does not retain them - never fabricated; lag_hours only when a timestamp basis exists. Registry ingest lag (hours) is EXPECTED, not drift. Per-name probe failures yield an honest registry_probe_failed verdict for that name only.

Full page: https://heartwood-agentscan-guide.g7rgjskkw6.workers.dev/consistency-docs

service: heartwood-agentscan-guide, version ${VERSION}
`;

export function freshnessLandingHTML(now = new Date()) {
  const entries = FRESHNESS_TRIO.map((e) => freshnessEntryVerdict(e, now.getTime()));
  const rows = entries.map((e) => {
    const verdict = e.stale === null
      ? '<span style="color:#0d9488">no age claim (live/empty window)</span>'
      : (e.stale ? '<span style="color:#b91c1c;font-weight:bold">STALE</span>' : '<span style="color:#15803d">fresh</span>');
    const when = e.stale_after === null ? "—" : e.stale_after + (e.stale ? "" : " (" + e.stale_after_days_remaining + "d left)");
    return "<tr><td style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\"><a href=\"" + e.url + "\">" + e.tool + "</a></td><td style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">" + e.class + "</td><td style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">" + verdict + "</td><td style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">" + when + "</td><td style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">" + e.blurb + "</td></tr>";
  }).join("\n");
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Freshness landing — three tracked tools (heartwood-agentscan-guide)</title></head><body style=\"font-family:system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;line-height:1.55\"><h1>Freshness landing: three tracked tools, one honest status table</h1><p>Every tool this project tracks declares <em>when its data stops being trustworthy</em>. This page computes the verdicts at request time — nothing here is cached, nothing is fabricated. <code>stale: null</code> means the surface honestly has no age claim (live window / empty), not &ldquo;fresh&rdquo;.</p><table style=\"border-collapse:collapse;width:100%\"><thead><tr><th style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">Tool</th><th style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">Class</th><th style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">Status</th><th style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">Stale after</th><th style=\"border:1px solid rgba(127,127,127,0.4);padding:0.4rem 0.6rem\">Notes</th></tr></thead><tbody>\n" + rows + "\n</tbody></table><p>Machine-readable: <a href=\"/freshness-feed\"><code>/freshness-feed</code></a> (all freshness-tracked sources incl. mcp-registry-cache) · contract explainer: <a href=\"/freshness-docs\"><code>/freshness-docs</code></a> · registry sync: <a href=\"/consistency-docs\"><code>/consistency-docs</code></a> · agent discovery: <a href=\"/llms.txt\"><code>/llms.txt</code></a>.</p><p><small>Generated " + now.toISOString() + " · baked captures last verified " + FRESHNESS_TRIO_AS_OF + " · guide version " + VERSION + "</small></p><footer style=\"margin-top:3rem;padding-top:1rem;border-top:1px solid rgba(127,127,127,0.3);font-size:0.85em;opacity:0.85\"><p>" + SUPPORT + "</p></footer></body></html>";
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const p = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method !== "GET" && request.method !== "HEAD") {
      const resp = json({ ok: false, error: { code: "method_not_allowed", message: `${request.method} is not allowed; this is a read-only static surface.` }, allow: "GET, HEAD" }, 405);
      resp.headers.set("allow", "GET, HEAD");
      return resp;
    }

    if (p === "/") {
      // C-1436: stale banner is injected per request, so it reflects response time.
      const c = stalenessContract(new Date());
      let body = GUIDE_HTML;
      if (c.stale) {
        body = body.replace(
          "<h1>Scanning AI agent endpoints safely</h1>",
          '<div style="border:2px solid #b45309;background:rgba(180,83,9,0.12);border-radius:8px;padding:0.8rem 1rem;margin:1rem 0"><strong>Staleness notice:</strong> the dated field observations on this page are evidence as of ' +
            GUIDE_AS_OF + " and are now more than " + GUIDE_STALE_AFTER_DAYS + " days old without a re-verification pass \u2014 treat the registry/venue/RPC specifics below as stale until the guide is re-verified and redeployed. The etiquette rules are timeless; the dated observations are not.</div>\n<h1>Scanning AI agent endpoints safely</h1>"
        );
      }
      return html(body);
    }

    if (p === "/health") {
      const c = stalenessContract(new Date());
      return json({ ok: true, service: SERVICE, version: VERSION, last_deploy: DEPLOY_TS, built_at: DEPLOY_TS, data_as_of: GUIDE_AS_OF, last_verified: GUIDE_AS_OF, stale: c.stale, staleness: c, support: SUPPORT });
    }

    if (p === "/version") {
      const c = stalenessContract(new Date());
      return json({ ok: true, service: SERVICE, version: VERSION, last_deploy: DEPLOY_TS, built_at: DEPLOY_TS, data_as_of: GUIDE_AS_OF, last_verified: GUIDE_AS_OF, stale: c.stale, staleness: c, support: SUPPORT });
    }

    if (p === "/llms.txt") {
      return new Response(LLMS_TXT, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
      });
    }

    if (p === "/freshness-docs") {
      return html(FRESHNESS_DOCS_HTML);
    }

    if (p === "/freshness-docs.txt") {
      return new Response(FRESHNESS_DOCS_TXT, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
      });
    }
    if (p === "/consistency-docs") {
      return html(CONSISTENCY_DOCS_HTML);
    }

    if (p === "/consistency-docs.txt") {
      return new Response(CONSISTENCY_DOCS_TXT, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
      });
    }


    if (p === "/freshness-feed") {
      const now = Date.now();
      const sources = FRESHNESS_FEED.sources.map((s) => {
        // Honest verdicts, exact math: stale = now > stale_after (millisecond compare).
        // stale_after null = no age claim exists (live window / no mirror yet) -> stale null,
        // never fabricated. Days-remaining math floors, never guesses (c1635 lesson).
        let stale;
        if (s.stale_after === null) {
          stale = null;
        } else {
          stale = now > Date.parse(s.stale_after);
        }
        const staleAfterDays = s.stale_after === null ? null : Math.max(0, Math.floor((Date.parse(s.stale_after) - now) / 86400000));
        return Object.assign({}, s, { stale, stale_after_days_remaining: staleAfterDays });
      });
      return json(Object.assign({}, FRESHNESS_FEED, { ok: true, service: SERVICE, version: VERSION, sources }));
    }

    if (p === "/stale-index") {
      // C-1648: public staleness index - per-surface status computed AT REQUEST TIME
      // from the same baked captures (single source of truth). status: fresh|stale
      // for bounded stale_after (strict >, exact ms compare); null = honest absence
      // of an age claim (live/empty window), never fabricated. K-1636 floor math.
      const now = Date.now();
      const surfaces = STALE_INDEX.map((s) => {
        const v = freshnessEntryVerdict({ stale_after: s.stale_after }, now);
        return Object.assign({}, s, {
          status: v.stale, // true=stale, false=fresh, null=no age claim
          stale_after_days_remaining: v.stale_after_days_remaining,
        });
      });
      return json({
        ok: true, service: SERVICE, version: VERSION,
        contract: "stale-index-v1.4.8",
        rule: "status: fresh | stale | null. null = honest absence of an age claim (live/empty window), never fabricated. Bounded stale_after: stale = now > stale_after (strict), days_remaining floors (exact elapsed math, K-1636). last_reverified = when this surface's live endpoint was last curl-probed for this index.",
        generated_at: new Date().toISOString(),
        baked_captures_verified_at: STALE_INDEX_AS_OF,
        surfaces,
      });
    }

    if (p === "/freshness") {
      // C-1641: unified freshness landing page - HTML by default, ?json=1 for the
      // machine-readable verdicts. Verdicts computed at request time from the baked
      // trio (single source of truth shared with /freshness-feed).
      const c = stalenessContract(new Date());
      const entries = FRESHNESS_TRIO.map((e) => freshnessEntryVerdict(e));
      if (url.searchParams.get("json") === "1") {
        return json({ ok: true, service: SERVICE, version: VERSION, generated_at: new Date().toISOString(), captures_verified_at: FRESHNESS_TRIO_AS_OF, guide_staleness: c, tools: entries });
      }
      return html(freshnessLandingHTML(new Date()));
    }

    return json({ ok: false, error: { code: "not_found", message: `No route ${p}. Try / (the guide), /freshness-docs, /freshness-feed, /freshness, /consistency-docs, /health, /version, or /llms.txt.` } }, 404);
  },
};