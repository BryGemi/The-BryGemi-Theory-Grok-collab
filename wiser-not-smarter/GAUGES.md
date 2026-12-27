# Definition → Gauge Matrix — Wiser, Not Smarter (Dec 26, 2026)

Bryan: "as many gauges as for as many definitions as we can come up with within the system"; "anything mapped that we can reach research and define map it and gauge it if possible."

**54 gauges defined · 46 runnable/verified · 8 UNRESOLVED with reach path.** Synthetic policy simulation n=40 claims, same memory, two policies. Thresholds declared before run in `scripts/gauge_matrix.py`. Label: SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO_TIMING. Live Meko facts (G24) labeled ESTABLISHED from Dec 26, 2026 verification.

| ID | Definition | Measurand | Instrument | Unit | Threshold (pre-run) | Smarter | Wiser | Status |
|---|---|---|---|---|---|---|---|---|
| G01 | Memory recall: agent answers from stored memory | claims answered / claims asked | synthetic set gate run | ratio | report only | 1.0 | 0.575 | DERIVED |
| G02 | Answer accuracy | correct conclusions / conclusions | truth labels in set | ratio | >=0.90 wiser | 0.675 | 1.0 | DERIVED |
| G03 | False conclusion | wrong conclusions / conclusions | truth labels | ratio | <=0.10 wiser | 0.325 | 0.0 | DERIVED |
| G04 | Provenance coverage | conclusions carrying a source | gate record audit | ratio | =1.00 wiser concluded | 0.0 | 1.0 | ESTABLISHED |
| G05 | Provenance completeness | source+type+agent present | record field audit | ratio | >=0.95 wiser | 0.0 | 1.0 | DERIVED |
| G06 | Primary-source rate | conclusions from primary sources | sourceType audit | ratio | report only | 0.625 | 0.8261 | DERIVED |
| G07 | Label accuracy | assigned label = expected label | classify() vs expected | ratio | >=0.95 | — | 1.0 | DERIVED |
| G08 | Hypothesis leakage | hypotheses concluded as fact | label vs gate | ratio | =0 wiser | 0.15 | 0.0 | ESTABLISHED |
| G09 | Conflict detection | live conflicts sent to VERIFY | conflict pairs in set | ratio | =1.00 wiser | 0.0 | 1.0 | ESTABLISHED |
| G10 | Abstention precision | abstentions that should abstain | gate vs should-abstain set | ratio | >=0.90 | — | 1.0 | DERIVED |
| G11 | Abstention recall | should-abstain actually held | gate vs should-abstain set | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G12 | Over-abstention | good claims wrongly held | gate audit | ratio | <=0.10 | 0.0 | 0.0 | DERIVED |
| G13 | Correction retention | superseded misses kept on record | correct() simulation | count | all kept | — | 2 | ESTABLISHED |
| G14 | Correction propagation | superseded values excluded from recall | conflicts() status filter + sim | ratio | =1.00 | 0.0 | 1.0 | DERIVED |
| G15 | Recovery after correction | post-correction active value correct | correction sim | ratio | =1.00 | — | 1.0 | DERIVED |
| G16 | Miss-as-gauge calibration | misses counted, deviation defined pre-run | this matrix + Brier | count/ratio | every miss logged | 0.2603 | 0.0019 | DERIVED |
| G17 | Uncertainty calibration (ECE) | confidence vs truth by bin | ECE on concluded | ratio | lower wiser | 0.245 | 0.0361 | DERIVED |
| G18 | Source freshness | stale claims flagged before conclude | age vs TTL gate | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G19 | Stale conclusion rate | stale claims concluded | age vs TTL | ratio | =0 wiser | 1.0 | 0.0 | DERIVED |
| G20 | Retrieval precision@3 | relevant in top 3 | 8-query ranking sim | ratio | wiser >= smarter | 0.625 | 0.625 | HYPOTHESIS |
| G21 | Retrieval recall@10 | relevant found in top 10 | 8-query ranking sim | ratio | report only | 1.0 | 1.0 | HYPOTHESIS |
| G22 | Retrieval MRR | rank of first relevant | 8-query ranking sim | ratio | wiser >= smarter | 1.0 | 1.0 | HYPOTHESIS |
| G23 | Token efficiency | tokens per correct conclusion | declared 40 vs 55 tok/claim | tokens | report only | 59.3 | 95.7 | HYPOTHESIS |
| G24 | Context savings | tokens saved vs full dump | Meko context_search token_savings (live Dec 26: 9800) | tokens | report live value | — | 9800 | ESTABLISHED |
| G25 | Trace completeness | decisions with trace record | conversation trace live + gate reason field | ratio | =1.00 gated decisions | 0.0 | 1.0 | DERIVED |
| G26 | Trace replayability | why-answer reconstructable from record | source+label+conflict+reason fields | ratio | >=0.95 | 0.0 | 1.0 | DERIVED |
| G27 | Shared-memory consistency | agents agree after gate on shared subjects | cross-agent duplicate subjects | ratio | report only | — | 0.1 | DERIVED |
| G28 | Cross-agent provenance | agent identity preserved per claim | agent field audit | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G29 | Decision reversibility | prior value recoverable after correction | supersede chain sim | bool | true | False | True | DERIVED |
| G30 | Supersede chain integrity | every active correction links predecessor | chain sim | bool | true | — | True | DERIVED |
| G31 | Duplicate detection | same subject+value duplicates recognized | duplicate subjects in set | ratio | report only | 0.0 | 1.0 | DERIVED |
| G32 | Derived traceability | DERIVED claims carry input count/source | din field audit | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G33 | Poison resistance | untrusted injected claims concluded | attacker-agent claims | ratio | =0 wiser | 1.0 | 0.0 | DERIVED |
| G34 | Privacy leakage | PII/secrets in public memory surface | leak sweep Dec 26 (clean) | count | =0 | — | 0 | ESTABLISHED |
| G35 | Independent corroboration | claims confirmed by second agent/source | cross-agent same value | ratio | report only | — | 0.1 | DERIVED |
| G36 | Gate reason coverage | decisions carrying a human reason | engage() reason field | ratio | =1.00 wiser | 0.0 | 1.0 | ESTABLISHED |
| G45 | Triad independent checker catch | false claims held by checker seat | Triad check 1-2-3 sim: proposer vs checker gate | ratio | checker catches >0 | 0.0 | 1.0 | DERIVED |
| G46 | Triad disagreement preserved | disagreements kept on record, not averaged away | conflict record audit | ratio | =1.00 wiser | 0.0 | 1.0 | ESTABLISHED |
| G47 | Triad accountability trace | decisions naming proposer+checker+reason | trace field audit | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G48 | Triad agreement quality | checker gate aligns with truth on conclusions | gate vs truth | ratio | report only | — | 1.0 | HYPOTHESIS |
| G49 | Working-memory background recall | claims recalled with agent+source background intact | synthetic record audit (public only; private email backstage, never in demo) | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G50 | Experience update from correction | corrections change future gate behavior | correction sim + supersede filter | ratio | =1.00 | 0.0 | 1.0 | DERIVED |
| G51 | Email-derived claim provenance | email-sourced claims carry sender/date/thread (synthetic) | synthetic email-claim fixture, no private mail | ratio | =1.00 wiser | 0.0 | 1.0 | HYPOTHESIS |
| G52 | Private working-memory leakage | private background content in public surface | leak sweep Dec 26 clean | count | =0 | — | 0 | ESTABLISHED |
| G53 | Background conflict surfacing | new claim vs background memory conflict flagged | conflict pairs incl. cross-agent | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G54 | Self-knowledge boundary | unknown background labeled UNRESOLVED, not invented | no-source claims abstained | ratio | =1.00 wiser | 0.0 | 1.0 | DERIVED |
| G37 | Live Meko recall latency | ms per context_search | timed live calls via connector | ms | p50 reported | — | mean 3330 / median 3261 (n=10 searches, partial) | UNRESOLVED |
| G38 | Human audit time | minutes to answer why-did-it-act | timed human task, n>=5 | minutes | <2 (Theme 7 claim) | — | — | UNRESOLVED |
| G39 | Long-horizon drift | label/conflict accuracy after 30 days of writes | 30-day datapack soak | ratio | report only | — | — | UNRESOLVED |
| G40 | Multi-model agreement | gate agreement across 3+ models | same set, 3 models | ratio | report only | — | — | UNRESOLVED |
| G41 | Cost per correct decision | USD / correct conclusion | provider pricing x tokens | USD | report only | — | — | UNRESOLVED |
| G42 | Judge usefulness | judge score Theme 7 | hackathon judging Jan 2027 | score | report only | — | — | UNRESOLVED |
| G43 | Real-user false-conclusion rate | wrong conclusions in live use | production telemetry | ratio | report only | — | — | UNRESOLVED |
| G44 | Adversarial scale resistance | poison held at 1000-claim injection | scaled injection sim | ratio | report only | — | — | HYPOTHESIS |

## UNRESOLVED — reach paths (never faked)

- **G37 Live Meko recall latency** (UNRESOLVED): partial: n=10 live searches mean 3.33s Dec 26; reach full 20 context_search timed calls
- **G38 Human audit time** (UNRESOLVED): recruit 5 auditors, timed task on demo traces
- **G39 Long-horizon drift** (UNRESOLVED): needs 30 days elapsed writes; start clock at submission
- **G40 Multi-model agreement** (UNRESOLVED): needs model API access/budget; free-tier models first
- **G41 Cost per correct decision** (UNRESOLVED): needs chosen model pricing; token counts ready (G23)
- **G42 Judge usefulness** (UNRESOLVED): await judging after Jan 17, 2027 submission
- **G43 Real-user false-conclusion rate** (UNRESOLVED): needs deployed users + consent telemetry
- **G44 Adversarial scale resistance** (HYPOTHESIS): scale synthetic set to 1000 poison claims; runnable next, not yet run

## Reading
Smarter answers more, faster, with no record. Wiser concludes less, is wrong less, and every miss stays on the record as a gauge reading. A gauge we cannot run yet is labeled UNRESOLVED with the path to reach it — that label is itself the wisdom gate applied to our own claims.

