# Wiser, Not Smarter — BATL Wisdom Gauge
ContextCon: Remember Everything (YugabyteDB/Meko × HackerEarth), Theme 7 Show Your Work.
By Bryan Houk (@BryGemi). Built Dec 26, 2026.

> We don't have to build smarter AI. We're wiser.

**Wiser, defined:** knows where a memory came from, how certain it is, what contradicted it, and when to stop and verify.
**Engaged:** every recalled fact enters with source + label + conflict check before the agent acts. No source, no conclusion.
**Gauged:** smarter (recall/accuracy/speed) vs wiser (provenance, label accuracy, conflicts caught, false conclusions, correct abstention, correction retained) — both measured, misses on the record.

Labels: `ESTABLISHED / DERIVED / HYPOTHESIS / UNRESOLVED`. Gate: `CONCLUDE / VERIFY / ABSTAIN`.
Corrections supersede, never delete — a miss is a gauge reading, not a failed instrument.

## Run (local fallback, no account needed)
```sh
python3 scripts/server.py 8765   # http://127.0.0.1:8765
node tests/test_wisdom.js        # 7/7
python3 scripts/gauge.py         # outputs/gauge-results.json
```
Static-only also works: open `demo/index.html` (fallback labeled in UI).

## Connect live Meko (mandatory context layer)
1. Bryan signs up at https://cloud.mekodata.ai, creates a datapack.
2. Settings > API Keys > Generate (shown once; keep server-side, never in chat/repo).
3. `cp .env.example .env`, fill `MEKO_API_KEY`, `MEKO_DATAPACK_ID`; export them; restart server.
4. Verify: `/api/status` shows `MEKO_LIVE`; adapter calls `context_search`, `memory_add/search`, `conversation_create/add_message` (decision traces) at https://mcp.mekodata.ai/mcp with Bearer + User-Agent, `datapack_id` per call.
LIVE VERIFIED 2026-12-26: datapack wiser-not-smarter 083f227d-a6ca-4149-ab0c-5b472e50d1cd; conversation_create -> 1d40e7c60eedec9ba90506a8d1e6b439; memory_add labeled record -> 24471c4d-fbfd-4f5b-a0b3-c636a74a5d0c; memory_search and context_search both recalled it (score 0.311, token_savings 9800 reported by Meko); conversation_add_message trace accepted, message 3956b9fe44015a2cc9522b87c351e155. Via Muse custom.meko connector (surrogate, key never in files). Public deploy still uses env MEKO_API_KEY + MEKO_DATAPACK_ID server-side.

## Gauge result (Dec 26, 2026, synthetic policy simulation, n=20)
Smarter: answered 20, correct 13, false conclusions 7, provenance 0.
Wiser: concluded 12, correct 11, false conclusions 1, verify/abstain correctly 7, conflicts caught 2, provenance coverage 0.85, label accuracy 1.0, correction retained.
Label: SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO. Re-run against live Meko + a real model before submission and replace with measured numbers.

Drink-only: method, proof, labeled results public. Formula/core/private architecture not included.

## Public links (verified Dec 26, 2026, 11:03 p.m. CST)
- Repo: https://github.com/BryGemi/The-BryGemi-Theory-Grok-collab/tree/main/wiser-not-smarter
- Live demo (static, local fallback labeled, no key in browser): https://raw.githack.com/BryGemi/The-BryGemi-Theory-Grok-collab/867a3dc25d1a1f5fd1f5ed837a563f0ddb6730da/wiser-not-smarter/demo/index.html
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
Miss-as-Gauge in entry, canonical §46 lock pending; no live triad claimed).

## Working memory — most robust version (Dec 26, 2026, 11:07-11:08 p.m. CST)
Episodic/semantic/procedural/corrections stores; before acting it checks
its own background, experience, email, repositories, Drive and every
reachable authorized store (SOURCE_REGISTRY, check order + conflict rules
in WORKING-MEMORY.md), labels source/freshness/conflict, gates
CONCLUDE/VERIFY/ABSTAIN, traces to Meko. Public synthetic only; private
backstage. Tests 11/11 (`python3 tests/test_working_memory.py`), gauge
gate accuracy 1.0 synthetic, live Meko trace message
c0a60af209f1c15a2d1055bf595128ae.
