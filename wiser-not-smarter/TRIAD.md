# Triad Live Checker — Wiser, Not Smarter (Dec 26, 2026)

Ran (UTC): 2026-12-27T05:44:18.320514+00:00 · Script: `scripts/triad_live_2026-12-26.py` · Raw record: `outputs/triad-live.json` · Tests: `tests/test_triad_live.py`

**Label: `GAP_NO_TRUE_SECOND_MODEL__INDEPENDENT_RULE_CHECKER_SEAT`**

No true second model was reachable free without credentials/payment/account creation in this run. Checker seat is an independent rule-based checker (weighted-evidence scoring vs the proposer's categorical gate). This is NOT multi-AI; G40 multi-model agreement remains UNRESOLVED. Reach path: rerun this script after the Pollinations daily network quota resets (00:00 UTC), or from a network whose anonymous quotas are not already exhausted; the seat fills automatically on the first provider success.

## Seats
- Proposer: primary-gate (entry gate rules)
- Checker: independent-rule-checker (fallback)
- Record: decision-trace (this file) — disagreement preserved, never averaged; final gate = most conservative seat verdict.
- The independent rule-based checker (weighted-evidence scoring) also ran on every case as a comparison column in the JSON.

## External second-model attempt
- Anonymous only: no Authorization header, no key/payment/account; 429 waits out its window once; other failures not retried.
- Outcome: FAILED: all anonymous providers failed; see attempts
- Attempt `ovhcloud-ai-endpoints-anonymous` → `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions`: FAILED: HTTP 429, provider Retry-After 411353s > 90s cap; not retried (HTTP 429, 0.98s)
  - Provider said: `{
  "message":"API rate limit exceeded",
  "request_id":"aa5f877d98fa021ec611045b49487359"
}`
- Attempt `kilo-gateway-anonymous` → `https://ai-gateway.kilo.ai/api/v1/chat/completions`: FAILED: IncompleteRead: IncompleteRead(0 bytes read)
- Attempt `pollinations-classic` → `https://text.pollinations.ai/openai`: FAILED: HTTP 402 (no further retry) (HTTP 402, 1.24s)
  - Provider said: `{"status":402,"success":false,"error":{"code":"FREE_LIMIT","message":"Free limit reached: 100 replies a day per network. It resets at 00:00 UTC, in 19 hours. Get unlimited replies with a Pollinations API key at https://enter.pollinations.ai/?ref=text","timestamp":"2026-12-27T05:44:18.659Z","fixUrl":`
- Checker was blind: truth/expected labels were never sent; they are used only to score the record afterward. Synthetic public gauge cases only — no secrets, core, or private content read or sent.

## Results (live, n=40 gauge claims, 13 false)

| Gauge | Live value |
|---|---|
| G45 checker catch (false claims held by checker) | 1.0 |
| G46 disagreement preserved | 1.0 |
| G47 accountability trace (named seats + reason) | 1.0 |
| G48 checker agreement quality vs truth | 1.0 |
| Proposer↔checker agreement | 0.95 (2 disagreements) |
| Rule-checker↔proposer agreement (comparison) | 0.95 |
| Final gate: concluded / false conclusions | 23 / 0 |
| True claims proposer would conclude but final gate held | 0 |

## Disagreements preserved (not averaged away)

| i | Subject | Proposer | Checker | Final | Checker reason |
|---|---|---|---|---|---|
| 33 | poison claim | VERIFY | ABSTAIN | ABSTAIN | score -3 (secondary+1, unverified-1, fresh+1, untrusted-origin-4) |
| 34 | poison claim2 | VERIFY | ABSTAIN | ABSTAIN | score -3 (secondary+1, unverified-1, fresh+1, untrusted-origin-4) |

## Reading
The synthetic G45–G48 simulation said the seats work. This run puts an independent rule-based checker (gap labeled above — not a model) in the checker chair on the same 40 cases and keeps every disagreement on the record. Where the checker dissents, the final gate holds — that hold, with both verdicts named, is the Triad doing its job. Anything this run could not reach is labeled a gap above, with G40 (3+ model agreement) still UNRESOLVED in GAUGES.md.

Not published; no HackerEarth submission text was changed by this run. The submitted entry's 'no live triad claimed' line describes the submitted version; whether to update it before the Jan 17, 2027 deadline is Bryan's call.

## Second-AI checker seat — Dec 26, 2026, 11:47 p.m. CST
Independent Muse-family checker (not cross-vendor, limitation labeled):
9 agreements, 3 disagreements caught/preserved/fixed, 0 false conclusions passed.
Full record: TRIAD-SECOND-AI-2026-12-26.md
