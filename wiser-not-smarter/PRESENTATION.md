# Presentation — Wiser, Not Smarter (10 slides, Dec 26, 2026; improved Dec 26, 2026, 11:36 p.m. CST)

Submitted deck: `outputs/wiser-not-smarter-presentation-2026-12-26.pdf` (10 pages).
Video: https://youtu.be/aPOmZx4WehU (<5 min) · Live demo: https://raw.githack.com/BryGemi/The-BryGemi-Theory-Grok-collab/867a3dc25d1a1f5fd1f5ed837a563f0ddb6730da/wiser-not-smarter/demo/index.html
Repo: https://github.com/BryGemi/The-BryGemi-Theory-Grok-collab/tree/main/wiser-not-smarter
Rule for every slide: one claim, one piece of evidence, one label. State fallback vs live honestly; never upgrade a synthetic number to a live one.

## Slide 1 — Title (0:00)
**Wiser, Not Smarter — BATL Wisdom Gauge.** Bryan Houk (@BryGemi), solo. Theme 7: Show Your Work.
On screen: "We don't have to build smarter AI. We're wiser."
Speaker note: one sentence of who/why — three years of cross-model AI evaluation practice; this is the audit layer that practice demanded.

## Slide 2 — Problem (0:20)
Agents remember everything and believe anything. Recall without provenance = confident error, unauditable.
Evidence: smarter policy, synthetic n=20 — answered 20, **7 false conclusions**, provenance 0.
Note: label it synthetic out loud. The honesty is the product.

## Slide 3 — Definition (0:50)
Wiser = source + certainty label + contradiction + stop-and-verify. Engaged: **no source, no conclusion.**
Labels ESTABLISHED / DERIVED / HYPOTHESIS / UNRESOLVED. Gate CONCLUDE / VERIFY / ABSTAIN, reason always attached.

## Slide 4 — How it works (1:15)
Claim → label → conflict check → gate. Corrections supersede, never delete; a miss is a gauge reading.
Working memory checks background / experience / email route / repos / Drive / every reachable authorized store before acting; private refuses in public mode (on the record, not cover-up).

## Slide 5 — Meko, live (1:45) [30% criterion — spend the time here]
One datapack (`wiser-not-smarter`), shared by every agent: `context_search` buckets, `memory_add/search` labeled claims, `conversation_create/add_message` decision traces.
Live proof Dec 26, 2026: labeled memory written and recalled by both searches (score 0.311, token_savings 9800 reported by Meko); decision traces accepted (`3956b9fe…`, working-memory trace `c0a60af2…`). Full IDs in README.
Note: say plainly the public static demo labels its local fallback; live path is server-side with env key (`MEKO_LIVE`).

## Slide 6 — Demo: the deadline conflict (2:30)
Two sources disagree (11:59 p.m. PT vs 11:30 a.m. CT — a real conflict from this very hackathon's pages).
Gate says VERIFY, shows both sources, both agents named. "Why did the agent do that?" answered in seconds, not archaeology.

## Slide 7 — Gauge both (3:15)
Table (synthetic, labeled): smarter 20 answered / 7 false / provenance 0 → wiser 12 concluded / 1 false / 7 correct verify-abstain / provenance 0.85 / label accuracy 1.0.
Honest cost: 95.7 vs 59.3 tokens per correct conclusion (n=40 matrix). Wisdom has a price; we publish it.

## Slide 8 — Gauge everything reachable (3:50)
54 gauges defined, 46 runnable, 8 UNRESOLVED with reach paths (GAUGES.md) — including human audit time and live latency, labeled UNRESOLVED, never faked.
Self-gauge loop wired into existing self-learning: propose → research → draft → known-case + null validation → HYPOTHESIS until pass → Bryan lock. Never self-certifying.

## Slide 9 — Why it matters / who it's for (4:15)
Any team whose agents act on shared memory: support, fraud, finance, coding — the other seven themes all need this layer under them.
Impact claim, labeled: false conclusions are the expensive failure; correct abstention is a feature, and it is measurable.

## Slide 10 — Close (4:40)
"Smarter is a race. Wiser is a record. Verify before you conclude."
Links on screen: video, live demo, repo. Ask: try the demo — break it with an unsourced claim and watch it refuse.

## Delivery notes
- Total ≤ 4:55. If finalist live demo happens: rehearse Slide 6 live in the demo, Slide 5 with the Meko trace IDs open in a tab.
- Do not claim: live multi-AI triad (synthetic only), human audit-time <2 min as measured (G38 UNRESOLVED — it is the design target), production users (none yet).
- Drink-only throughout: method/proof/labeled results; no formula/core/private architecture.
