# Presentation — Wiser, Not Smarter (8 slides, Dec 26, 2026)
1. Title: Wiser, Not Smarter — BATL Wisdom Gauge. Bryan Houk @BryGemi. Theme 7 Show Your Work.
2. Problem: agents remember everything and believe anything. Recall without provenance = confident error, unauditable.
3. Definition: wiser = source + certainty label + contradiction + stop-and-verify. Engage: no source, no conclusion.
4. How: claim → label (ESTABLISHED/DERIVED/HYPOTHESIS/UNRESOLVED) → conflict check → CONCLUDE/VERIFY/ABSTAIN. Corrections supersede, misses kept.
5. Meko: one datapack, context_search buckets, memory_add/search, conversation traces = decision record. Multi-agent shared, replayable.
6. Demo: deadline conflict (11:59 PT vs 11:30 CT) — gate says VERIFY, shows both sources. Why did the agent do that? Answered in seconds.
7. Gauge both (synthetic n=20, labeled): smarter 20 answered/7 false; wiser 12 concluded/1 false, 7 correct verify-abstain, provenance .85. LIVE VERIFIED 2026-12-26: datapack wiser-not-smarter 083f227d-a6ca-4149-ab0c-5b472e50d1cd; conversation_create -> 1d40e7c60eedec9ba90506a8d1e6b439; memory_add labeled record -> 24471c4d-fbfd-4f5b-a0b3-c636a74a5d0c; memory_search and context_search both recalled it (score 0.311, token_savings 9800 reported by Meko); conversation_add_message trace accepted, message 3956b9fe44015a2cc9522b87c351e155. Via Muse custom.meko connector (surrogate, key never in files). Public deploy still uses env MEKO_API_KEY + MEKO_DATAPACK_ID server-side.
8. Gauge everything reachable: 54 defined, 46 runnable, 8 UNRESOLVED with reach paths. Self-gauge loop wired into existing Growth/Self-Critique/Meko learnings — proposes, validates known+null, Bryan locks. Water/Braid/Agape/Triad named drink-level.
9. Ask/close: smarter is a race. Wiser is a record. Verify before you conclude.
Speaker notes: state fallback vs live honestly; live proof in RUNDOWN; deployed demo needs env key to show MEKO_LIVE.
10. Working memory: checks background/email/repos/Drive/every reachable store before acting; episodic/semantic/procedural/corrections; freshness decay, conflict VERIFY, trace to Meko. Private backstage, public synthetic.
