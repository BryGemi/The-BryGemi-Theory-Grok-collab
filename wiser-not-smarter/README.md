# Wiser, Not Smarter — BATL Wisdom Gauge

> **We don't have to build smarter AI. We're wiser.**
> An agent that remembers everything and believes anything is not smart — it is unauditable.
> This entry makes every recalled claim carry its source, its certainty label, and its
> contradictions into the open, and gates the conclusion: **CONCLUDE / VERIFY / ABSTAIN**.
> "Why did the agent do that?" — answered from the record, in under two minutes.

**ContextCon: Remember Everything** (YugabyteDB/Meko × HackerEarth) · **Theme 7 — Best Auditability, "Show Your Work"**
By **Bryan Houk (@BryGemi)**, solo · Built Dec 26, 2026 · Submitted Dec 26, 2026, 11:28 p.m. CST · Editable until Jan 17, 2027

## ▶ See it first (60 seconds)
| | Link |
|---|---|
| 🎬 Demo video (<5 min) | https://youtu.be/aPOmZx4WehU |
| 🖥️ Live demo (static; local fallback labeled in UI, no key in browser) | https://raw.githack.com/BryGemi/The-BryGemi-Theory-Grok-collab/893fd4c923a40d3c950a24e4d73067a25609f218/wiser-not-smarter/demo/index.html |
| 💻 Source | https://github.com/BryGemi/The-BryGemi-Theory-Grok-collab/tree/main/wiser-not-smarter |
| 📊 Gauges | [GAUGES.md](GAUGES.md) · [JUDGING-MAP.md](JUDGING-MAP.md) · [PRESENTATION.md](PRESENTATION.md) |

Try the demo: enter a claim **with** a source → `ESTABLISHED → CONCLUDE`. Enter one **without** → `ABSTAIN`.
Enter two sources that disagree on a deadline → `VERIFY`, both sources and both agents shown. That is the whole idea, working.

## The definition, engaged
- **Wiser, defined:** knows where a memory came from, how certain it is, what contradicted it, and when to stop and verify.
- **Engaged:** every recalled fact enters with source + label + conflict check before the agent acts. **No source, no conclusion.**
- **Labels:** `ESTABLISHED / DERIVED / HYPOTHESIS / UNRESOLVED` · **Gate:** `CONCLUDE / VERIFY / ABSTAIN` (with a human-readable reason, always).
- **Corrections supersede, never delete** — a miss is a gauge reading, not a failed instrument.
- **Working memory:** before acting, the agent checks its own background, experience, email route, repositories, Drive, and every reachable authorized store (source registry + conflict rules in [WORKING-MEMORY.md](WORKING-MEMORY.md)); private material refuses in public mode — refusal on the record, not cover-up.

## Live Meko proof (ESTABLISHED, Dec 26, 2026 — not a mock)
Meko is the mandatory context layer, and it is wired and verified, not described:
- Datapack `wiser-not-smarter` (`083f227d-a6ca-4149-ab0c-5b472e50d1cd`) created live.
- `memory_add` wrote a labeled claim → `24471c4d-fbfd-4f5b-a0b3-c636a74a5d0c`; `memory_search` **and** `context_search` both recalled it (score 0.311; **token_savings 9800 reported by Meko**).
- `conversation_create` → `1d40e7c60eedec9ba90506a8d1e6b439`; `conversation_add_message` decision trace accepted → `3956b9fe44015a2cc9522b87c351e155`.
- Working-memory CONCLUDE trace written live → message `c0a60af209f1c15a2d1055bf595128ae`.
- Key held server-side/connector only, never in repo or browser. Public static demo honestly labels its local fallback; the server (`scripts/server.py` + env key) shows `MEKO_LIVE`.

## Results — smarter vs wiser, both measured, misses on the record
Synthetic policy simulation, thresholds declared before the run, same memory under two policies.
Label: `SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO` — we label our own claims the way the gate labels the agent's.

| Measure (n=20 claims) | Smarter (answer everything) | Wiser (this entry) |
|---|---:|---:|
| Answered / concluded | 20 | 12 |
| Correct | 13 | 11 |
| **False conclusions** | **7** | **1** |
| Correct verify/abstain | 0 | 7 |
| Conflicts caught | 0 | 2 |
| Provenance coverage | 0.00 | 0.85 |
| Label accuracy | — (no labels) | 1.00 |
| Correction retained on record | no | yes |

Gauge matrix (n=40): **54 gauges defined · 46 runnable · 8 UNRESOLVED with reach paths** ([GAUGES.md](GAUGES.md)).
Accuracy 0.675 → 1.0, false-conclusion rate 0.325 → 0, provenance 0 → 1.0, Brier 0.2603 → 0.0019 —
at an honest cost: 95.7 vs 59.3 tokens per correct conclusion. Wisdom is not free; we publish the price.
Tests: wisdom 18/18 · self-gauge 7/7 · working memory 11/11.

Drink-only: method, proof, and labeled results are public. Formula/core/private architecture is not in this repo.

---
## Run (local fallback, no account needed)
```sh
python3 scripts/server.py 8765   # http://127.0.0.1:8765
node tests/test_wisdom.js        # 18/18
python3 scripts/gauge.py         # outputs/gauge-results.json
```
Static-only also works: open `demo/index.html` (fallback labeled in UI).

## Connect live Meko (mandatory context layer)
1. Bryan signs up at https://cloud.mekodata.ai, creates a datapack.
2. Settings > API Keys > Generate (shown once; keep server-side, never in chat/repo).
3. `cp .env.example .env`, fill `MEKO_API_KEY`, `MEKO_DATAPACK_ID`; export them; restart server.
4. Verify: `/api/status` shows `MEKO_LIVE`; adapter calls `context_search`, `memory_add/search`, `conversation_create/add_message` (decision traces) at https://mcp.mekodata.ai/mcp with Bearer + User-Agent, `datapack_id` per call.
LIVE VERIFIED 2026-12-26: datapack wiser-not-smarter 083f227d-a6ca-4149-ab0c-5b472e50d1cd; conversation_create -> 1d40e7c60eedec9ba90506a8d1e6b439; memory_add labeled record -> 24471c4d-fbfd-4f5b-a0b3-c636a74a5d0c; memory_search and context_search both recalled it (score 0.311, token_savings 9800 reported by Meko); conversation_add_message trace accepted, message 3956b9fe44015a2cc9522b87c351e155. Via Muse custom.meko connector (surrogate, key never in files). Public deploy still uses env MEKO_API_KEY + MEKO_DATAPACK_ID server-side.

## Live measured Meko run (Dec 26, 2026)
6/6 memories added, 10/10 searches ok, 8/8 recall hits, mean latency 3.33s,
Meko token savings 8,400-8,600/context_search. Label LIVE_MEKO_DETERMINISTIC_GATE_NOT_LIVE_LLM.
See LIVE-RESULTS.md + outputs/live-measured.json. Triad checker run: TRIAD.md
(independent rule checker, true second model gap labeled). Judging map: JUDGING-MAP.md.

## Gauge result (Dec 26, 2026, synthetic policy simulation, n=20)
Smarter: answered 20, correct 13, false conclusions 7, provenance 0.
Wiser: concluded 12, correct 11, false conclusions 1, verify/abstain correctly 7, conflicts caught 2, provenance coverage 0.85, label accuracy 1.0, correction retained.
Label: SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO. Live Meko measured run added Dec 26 (LIVE-RESULTS.md); synthetic stays labeled synthetic.

Drink-only: method, proof, labeled results public. Formula/core/private architecture not included.

## Public links (verified Dec 26, 2026, 11:03 p.m. CST)
- Repo: https://github.com/BryGemi/The-BryGemi-Theory-Grok-collab/tree/main/wiser-not-smarter
- Live demo (static, local fallback labeled, no key in browser): https://raw.githack.com/BryGemi/The-BryGemi-Theory-Grok-collab/893fd4c923a40d3c950a24e4d73067a25609f218/wiser-not-smarter/demo/index.html
- License: MIT for this repository's code/docs only; BATL core/formula excluded.

## Gauge matrix + self-gauge loop (Dec 26, 2026, 11:04-11:07 p.m. CST)
Bryan: as many gauges as definitions; anything mapped/reachable, define/map/gauge;
system should learn/research/build its own gauge. **54 gauges defined, 46 runnable,
8 UNRESOLVED with reach paths** — GAUGES.md + outputs/gauge-matrix.json,
`python3 scripts/gauge_matrix.py` (synthetic n=40, thresholds pre-declared).
Smarter accuracy .675/false .325/provenance 0; wiser 1.0/0/1.0, Brier .0019 vs .2603,
honest token cost 95.7 vs 59.3 per correct. Triad AI-checking-AI gauges G45-G54.
Self-learning already present (Growth Layer, Self-Critique, Learned Experience,
bounded Auto-Adjust, Meko learnings loop); `scripts/self_gauge.py` is only the wire:
propose -> research source -> draft spec -> known-case + null validation -> HYPOTHESIS
until pass -> Bryan lock for canonical, never self-certifying. Tests 7/7 + 7/7.
Concepts scope-fenced in CONCEPTS.md (Water/Braid/Agape/Triad named drink-level;
Miss-as-Gauge in entry, canonical §46 lock pending; second-AI checker Dec 26, same-family limitation labeled in TRIAD-SECOND-AI-2026-12-26.md).

## Working memory — most robust version (Dec 26, 2026, 11:07-11:08 p.m. CST)
Episodic/semantic/procedural/corrections stores; before acting it checks
its own background, experience, email, repositories, Drive and every
reachable authorized store (SOURCE_REGISTRY, check order + conflict rules
in WORKING-MEMORY.md), labels source/freshness/conflict, gates
CONCLUDE/VERIFY/ABSTAIN, traces to Meko. Public synthetic only; private
backstage. Tests 11/11 (`python3 tests/test_working_memory.py`), gauge
gate accuracy 1.0 synthetic, live Meko trace message
c0a60af209f1c15a2d1055bf595128ae.
