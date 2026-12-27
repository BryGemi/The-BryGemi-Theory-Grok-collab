# Judging Map — Wiser, Not Smarter (Dec 26, 2026, 11:36 p.m. CST)

Criteria (official ContextCon page, read Dec 26, 2026): Use of Meko 30% · Impact & usefulness 25% ·
Technical execution 20% · Innovation 15% · Presentation 10%. Theme 7: Best Auditability — "why did the
agent do that?" answerable in 2 minutes; trace end to end, readable, several agents, replay/resume.
Labels: ESTABLISHED = verified live/on record · DERIVED = synthetic/measured in sim · UNRESOLVED = gap, with reach path.
Entry submitted Dec 26, 2026, 11:28 p.m. CST, editable until Jan 17, 2027 (internal stricter deadline 11:30 a.m. CST).

## 1. Use of Meko — 30%
Official sub-criteria: all parts of context (conversations, memory, learning, knowledge, artifacts, decision tracing);
Postgres inside the context; sharing context/collaboration to improve it.

| Evidence | Where | Label |
|---|---|---|
| Live datapack `wiser-not-smarter` (083f227d-a6ca-4149-ab0c-5b472e50d1cd) | README live-proof block | ESTABLISHED |
| `memory_add` labeled claim → recalled by `memory_search` + `context_search` (score 0.311, token_savings 9800) | README, outputs/meko-*.json | ESTABLISHED |
| Decision traces: `conversation_create`/`add_message` (3956b9fe…), working-memory trace (c0a60af2…) | README, WORKING-MEMORY.md | ESTABLISHED |
| Adapter + server, key server-side only, `MEKO_LIVE` status, labeled local fallback | scripts/meko_adapter.py, server.py, ARCHITECTURE.md | ESTABLISHED |
| Multi-agent sharing: research/optimist/you claims, agent identity preserved (G28=1.0), conflicts surface | demo, GAUGES.md | DERIVED (simulated agents, one live datapack) |
| Self-learning loop: learnings written back, self-gauge proposals gated by Bryan lock | scripts/self_gauge.py, GAUGES.md | DERIVED |

Gaps / reach paths (biggest score risk in the entry):
- **Knowledge + artifacts buckets not exercised live** — only memory/conversations/context_search proven. Reach: add one knowledge doc + one artifact (gauge report) to the datapack, recall via context_search, record IDs. Cheap, high value.
- **No Postgres-in-context use** — official sub-criterion, currently zero. Reach: if Meko exposes SQL/Postgres surface in datapack, run one structured query (e.g., claims by label) and show it; if not reachable, state so honestly in README rather than implying it.
- **Shared-memory improvement story is simulated** — no second live agent/session improving from the first's trace. Reach: two sequential live sessions, agent B reads agent A's trace and changes its gate decision; record both message IDs. This also feeds Best Use of Shared Memory ($1,000).
- Public demo is static fallback-labeled; judges clicking it don't see MEKO_LIVE. Reach: free Python host deploy with env key, or a 30-second screen capture of live calls in the video (see VIDEO-IMPROVEMENT.md).

## 2. Impact & usefulness — 25%
| Evidence | Where | Label |
|---|---|---|
| Real problem: confident false conclusions from shared memory (7/20 smarter vs 1/20 wiser) | README results table | DERIVED (synthetic) |
| Correct abstention/verify as measurable feature (7/7) | gauge-results.json | DERIVED |
| Audit answer from record: source+label+conflict+reason on every decision (G25/G26=1.0) | GAUGES.md | DERIVED |
| Cross-theme usefulness: audit layer under support/fraud/finance/coding agents | PRESENTATION slide 9 | HYPOTHESIS |
| Token cost honesty: 95.7 vs 59.3/correct; Meko token_savings 9800 live | GAUGES G23/G24 | DERIVED / ESTABLISHED |

Gaps: no real users, no production telemetry (G43 UNRESOLVED), human audit time unmeasured (G38 UNRESOLVED — the Theme 7 "<2 minutes" is a design target, not a measurement; say so). Reach: 5-person timed audit task on demo traces before Jan 17; one named pilot user quote if reachable. Do not invent users.

## 3. Technical execution — 20%
| Evidence | Where | Label |
|---|---|---|
| Working demo (static + server), gate logic, working-memory module | demo/, scripts/ | ESTABLISHED |
| Tests: wisdom 7/7, self-gauge 7/7, working memory 11/11 | tests/ | ESTABLISHED |
| 54-gauge matrix, thresholds pre-declared, outputs committed | GAUGES.md, outputs/gauge-matrix.json | DERIVED |
| Security: key env/connector only, private refuses in public mode (tested), leak sweep clean (G34/G52=0) | WORKING-MEMORY.md | ESTABLISHED |
| Architecture doc, setup instructions, MIT license (code/docs; core excluded) | ARCHITECTURE.md, README | ESTABLISHED |

Gaps: repo is a subfolder of an existing public repo (dedicated repo blocked by GitHub App 403 — recorded in SUBMISSION.md); no deployed MEKO_LIVE server URL; synthetic-only evaluation (no live LLM in the loop). Reach: deploy server free-tier; add one live-model run through the gate with labeled results; keep subfolder (moving risks breaking submitted links — verify before any move).

## 4. Innovation — 15%
| Evidence | Where | Label |
|---|---|---|
| Wisdom as measurable property, gauged against smartness on same memory | GAUGES.md | DERIVED |
| Miss-as-gauge: corrections supersede, misses kept as readings (Brier 0.2603→0.0019) | README, GAUGES G16 | DERIVED |
| 54 definition→gauge pairs, 8 UNRESOLVED with reach paths — gate applied to own claims | GAUGES.md | ESTABLISHED (the labeling itself) |
| Self-gauge wire: system proposes/researches/validates own gauges, human lock, never self-certifying | scripts/self_gauge.py | DERIVED |
| Triad proposer/checker/record gauges G45–G48 | GAUGES.md | DERIVED (synthetic; no live triad claimed) |

Gaps: novelty is method-level, drink-only by design (core not disclosed) — judges score what they can see; make the visible method carry it (README hero + video). Risk: reads as "prompting discipline" unless the gauge matrix + live traces stay front and center.

## 5. Presentation — 10%
| Evidence | Where | Label |
|---|---|---|
| Video <5 min public (269.73s), deck PDF 10 pages, README hero with links/table | SUBMISSION.md | ESTABLISHED |
| One-claim-one-evidence slide discipline, synthetic labeled out loud | PRESENTATION.md | ESTABLISHED |

Gaps: TTS narration, not Bryan's voice; slides text-dense; no live-Meko screen capture in video; demo link is raw.githack (works, looks makeshift). Reach: VIDEO-IMPROVEMENT.md plan + optional Bryan voice intro (VOICE-INTRO-SCRIPT.md); prettier free static host only if link swap is verified in portal before deadline.

## Priority order before Jan 17, 2027 (score per hour)
1. Knowledge + artifact buckets live + two-session shared-memory trace (Meko 30% + shared-memory award).
2. Video v2: live Meko capture + Bryan voice intro (Presentation 10% + Meko proof visibility).
3. Timed human audit task n=5 → G38 measured (Impact + Theme 7 core claim).
4. Deployed MEKO_LIVE demo URL (Tech 20% + Presentation).
5. Postgres-in-context probe; honest note if unreachable (Meko 30%).
