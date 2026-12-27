# Live measured results — Dec 26, 2026 (raise-win-chances run)

Label: **LIVE_MEKO_DETERMINISTIC_GATE_NOT_LIVE_LLM**. Real Meko calls,
deterministic gate tasks. Synthetic gauges remain separately labeled.

- Conversation: `bd858a52fce31e0f17028e162a53fa1e`
- Datapack: `wiser-not-smarter` (`083f227d-a6ca-4149-ab0c-5b472e50d1cd`)
- Memories added: **6/6** (ESTABLISHED / DERIVED / HYPOTHESIS / UNRESOLVED /
  superseded / correction)
- Search tasks: **10/10 ok** (5 context_search + 5 memory_search)
- Recall: **8/8** checked markers recalled with label/source metadata
- Latency: mean **3.33s**, median 3.26s, max 4.06s per search call
- Token savings reported by Meko: **8,400–8,600** per context_search
- Decision trace: conversation_add_message accepted
- Gate tasks included CONCLUDE (established/corrected), VERIFY
  (derived/hypothesis/superseded), ABSTAIN (unresolved/missing/private)

Reproduce: `python3 scripts/live_measured_2026-12-26.py`
Raw: `outputs/live-measured.json`
