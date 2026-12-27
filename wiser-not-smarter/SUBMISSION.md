# Submission packet (field-ready, NOT submitted) — Dec 26, 2026
Internal deadline: Sun Jan 17, 2027, 11:30 a.m. CST (stricter of conflicting displays; verify portal).

- Theme: 07 Best Auditability — Show Your Work
- Title: Wiser, Not Smarter — BATL Wisdom Gauge
- Team: Bryan Houk (solo, 1–4 allowed)
- Short description: An auditability layer on Meko shared memory: every recalled claim carries source, certainty label (ESTABLISHED/DERIVED/HYPOTHESIS/UNRESOLVED), conflict check, and a verify-before-conclude gate (CONCLUDE/VERIFY/ABSTAIN). Corrections supersede and misses stay on record, so "why did the agent do that?" is answerable in under two minutes. We gauge smarter (recall/accuracy/speed) against wiser (provenance, conflicts caught, false conclusions, correct abstention) and publish both, labeled.
- Meko use: datapack as shared context; context_search across memory/knowledge/conversations; memory_add/search for labeled claims; conversation_create/add_message as decision traces; multi-agent provenance. [LIVE VERIFIED 2026-12-26: datapack wiser-not-smarter 083f227d-a6ca-4149-ab0c-5b472e50d1cd; conversation_create -> 1d40e7c60eedec9ba90506a8d1e6b439; memory_add labeled record -> 24471c4d-fbfd-4f5b-a0b3-c636a74a5d0c; memory_search and context_search both recalled it (score 0.311, token_savings 9800 reported by Meko); conversation_add_message trace accepted, message 3956b9fe44015a2cc9522b87c351e155. Via Muse custom.meko connector (surrogate, key never in files). Public deploy still uses env MEKO_API_KEY + MEKO_DATAPACK_ID server-side.]
- Video URL (<5 min): PENDING Bryan record/approve/upload
- Presentation upload: PRESENTATION.md → export PDF/PPTX before submit
- Live demo link: https://raw.githack.com/BryGemi/The-BryGemi-Theory-Grok-collab/867a3dc25d1a1f5fd1f5ed837a563f0ddb6730da/wiser-not-smarter/demo/index.html (verified public Dec 26, 2026, 11:03 p.m. CST; static local fallback labeled, Meko live-verified server-side)
- GitHub repo: https://github.com/BryGemi/The-BryGemi-Theory-Grok-collab/tree/main/wiser-not-smarter (commit 03e0f77c1773f897ab9912fc06604c46173b15be; dedicated repo creation blocked by GitHub App 403, published in existing public repo subfolder)
- Setup instructions: README.md
- Results: gauge synthetic n=20 + gauge matrix 54 defined/46 runnable/8 UNRESOLVED (n=40) labeled in GAUGES.md/README/outputs; self-gauge loop validated, Bryan-lock gated; replace synthetic with live measured run pre-submit where reachable.
Blockers needing Bryan tap: video record/upload, exact-text submit approval. Registered Dec 26, 2026; GitHub+demo published Dec 26, 2026.
- Working memory upgrade Dec 26, 2026: source registry across workspace/memory, Gmail, Drive/Docs/Sheets, GitHub/Bitbucket, Meko, portals/deploys, social gated; tests 11/11, synthetic gauge 1.0, live Meko trace c0a60af209f1c15a2d1055bf595128ae. WORKING-MEMORY.md.
