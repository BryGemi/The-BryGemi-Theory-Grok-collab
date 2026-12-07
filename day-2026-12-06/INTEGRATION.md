# The Integrated BATL System — integration record

**Date:** 2026-12-06. **Directive:** Bryan Houk, 2026-12-06 18:00 CST — "integrate all and sim."
**Nature:** wiring, not new doctrine. Every rule in the integrated pipeline was adopted by Bryan earlier on 2026-12-06 (or stands from earlier dates, as noted); this record states the one order in which they run, verifies that the order reads identically everywhere it appears, and logs each discrepancy found and how it was wired. Replaced wording is preserved in the amendment notes at each landing site — nothing was silently rewritten.

## The canonical pipeline

**intake → axes → change-class pre-check → gate → map → meaning record → failure classification → capability envelope → disposition → earned-upgrade automation → boundary check**

- **Intake** — every object entering the system receives its classification record: ID, provenance path (Braid Layer), stamp (Time Layer), type, handling class.
- **Axes** — premise label, evidence state, jurisdiction, maturity, dependencies, cost/reversibility.
- **Change-class pre-check** — was it true when it was made, and have events overtaken it? If so: UPDATE TO CURRENT; failure classification is never reached.
- **Gate** — only outcomes measured against a pre-declared bar proceed; everything else is a data point.
- **Map** — an admitted outcome is stored as side / difference / reason (the map, not the grade).
- **Meaning record** — the Deviation Meaning Layer assigns the deviation its meaning for that run, from the run's context; missing context → UNRESOLVED, downstream flagged, no upgrade citation.
- **Failure classification** — R / A / F by the layer's own tests, citing the meaning record in the evidence.
- **Capability envelope** — what the object can do, under what conditions, at what confidence; what it cannot do; where it breaks, with numbers.
- **Disposition** — USE / REFINE (object) / REFINE (instrument) / REWORK / ADVANCE / PARK / ROUTE / DISCARD / ASK BRYAN / UPDATE TO CURRENT (on loan from the Time Layer). (The two REFINE terms split by Bryan's ruling, 2026-12-06 18:13 CST — see the amendment note in the findings register below.)
- **Earned-upgrade automation** — standing per-type criteria (`~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md`); a deviation offered as evidence must be cited by its meaning, not its bare sign; full criteria met → automatic upgrade with the why written; anything unmet or UNREACHED → hold, or ASK BRYAN.
- **Boundary check** — automation governs internal classification only; sends, spends, hardware runs, publications, and filings remain Bryan-approved acts.
- The **Water Layer** correction path stands behind every step: any ruling above can be corrected on evidence, prior state kept as provenance.

## Layer roster

| Layer / component | Its job in one line | Spec |
|---|---|---|
| Frame Layer | Labels every premise ESTABLISHED / HYPOTHESIS / UNRESOLVED before anything computes on it | `~/workspace/custom-skills/batl-stack/SKILL.md` |
| Braid Layer | Identity by provenance path; coherence held in relationships, not points | skill (Braid Layer section); `~/workspace/ai-collab/batl-braid-layer-2026-12-04/LAYER.md` |
| Time Layer (+ change class) | Truth is time-indexed; true-when-made claims overtaken by events are changes, not errors | skill (Time Layer section) |
| Map, not the grade | Stores side / difference / reason; never a bare grade | skill (map section, 2026-12-02) |
| MISS refinement | A miss exists only against a pre-declared trajectory; everything else is a data point | skill (2026-12-05 refinement) |
| Deviation Meaning Layer *(provisional name)* | Assigns each deviation its meaning for its run, before anything downstream acts on it | `~/workspace/ai-collab/batl-deviation-meaning-layer-2026-12-06.md` |
| Failure Classification Layer *(provisional name)* | Sorts bar-measured failures into R (rework) / A (advancement) / F (false fail), each with its disposition | `~/workspace/ai-collab/batl-failure-classification-layer-2026-12-06.md` |
| Full System Classifier *(provisional name)* | The single intake for every object; tests each to its ends; issues the capability envelope and disposition | `~/workspace/ai-collab/batl-full-system-classifier-2026-12-06.md` |
| Earned-upgrade automation | Upgrades a mapped classification automatically when declared criteria are met in full, with the why written; never authorizes an external act | classifier spec, Amendment of 2026-12-06 17:46 CST |
| Extension Ladder | Engages when a map's ceiling is below its bar and its space is exhausted: climbs new construction vocabularies (gate → score → place on the map), escorts the first that reaches the bar, or escalates the exhausted ladder to ASK BRYAN | `~/workspace/ai-collab/batl-extension-ladder-2026-12-06/EXTENSION-LADDER.md` |
| Per-type upgrade criteria | The standing default criteria the automation fires on, per object type | `~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md` |
| Water Layer | Demonstrated corrections beat standing rulings; shown with numbers, logged with what they replace | skill (Water Layer section, 2026-11-17) |
| Verification-pass discipline | Read-only checks; PASS / FAIL / UNVERIFIABLE; a missing record is never upgraded by narrative | skill (verification passes section) |
| BryGemi Mathematics — the Pivot Chapter | The mathematics the system currently carries: pivot algebra B1–B6, the gyro ledger, the integrated Yang–Baxter law | `~/workspace/ai-collab/brygemi-mathematics-2026-12-06/CHAPTER.md` |

## Cross-reference check (2026-12-06 18:00 CST)

Every place the pipeline, a class, a disposition, or a meaning term appears was read and compared. Results:

| # | Location | What was there | Verdict / wiring |
|---|---|---|---|
| X1 | Classifier spec §3 | Pipeline stated as "intake → axes → change-class pre-check → the gate → failure classification → capability envelope"; map and meaning steps present only via the 17:57 pointer amendment; disposition/upgrade/boundary steps unstated as pipeline | **Discrepancy — wired.** Integration amendment (2026-12-06 18:00 CST) added to the classifier spec stating the canonical pipeline in full; §3's original sentence preserved in the amendment note as provenance. No step's rule changed. |
| X2 | Failure Classification spec (flow + evidence rule) | Classification described as running directly off the map; evidence rule named side / difference / reason only; the meaning step appeared nowhere in this layer's own flow | **Discrepancy — wired.** Integration amendment (2026-12-06 18:00 CST) added: flow reads gate → map → meaning record → classification, and the evidence rule is extended to cite what the departure *meant*. No class test or disposition changed. |
| X3 | Deviation Meaning spec (position statement) | Order stated as "run → map → meaning record → failure classification → disposition / upgrade-evidence use" | **Consistent — verified, no text changed.** It is the run-side segment of the canonical pipeline; an integration-verification note was added to its composition section recording the embedding. |
| X4 | BATL skill, Full System Classifier section | Pipeline bullet stated the flow without the map step; meaning inserted by a separate sentence ("between the map and failure classification") referring to a step the bullet itself did not list | **Discrepancy — wired.** A Canonical pipeline bullet (2026-12-06) added to the skill's classifier section, stating the full order identically to the specs. The earlier bullets stand as provenance. |
| X5 | Class/disposition vocabulary, all texts | A → ADVANCE (USE after integration; PROMOTE subsumed); F → REFINE (instrument) held at pre-run state, FLAG the correction act; R → REWORK; UPDATE TO CURRENT on loan | **Consistent** — the F1/F2/F3 adoptions of 17:55 CST already unified these; verified identical in substance in both specs and the skill. The classifier spec's "REFINE (instrument or criterion)" vs the skill's "REFINE (instrument)" was recorded at integration time as wording width, not substance — **superseded by Bryan's ruling of 2026-12-06 18:13 CST**: REFINE (object) and REFINE (instrument) are two terms, the term name is REFINE (instrument), and the dictionary's CONTESTED entry is resolved. |
| X6 | Meaning terms, all texts | The nine meanings (MARGIN / OVERSHOOT / SATURATION / NOISE-CONSISTENT / IN-TRANSIT / TRUE SHORTFALL / ENVIRONMENT-BOUND / STRUCTURE SIGNAL / CRITERION SIGNAL) | **Consistent** — defined once, in the Deviation Meaning spec; the skill's section carries the same nine with the same tests; no other text redefines them. |
| X7 | Upgrade-evidence rule for deviations | F5 (exceedance may satisfy a criterion that names it) in the Failure spec gate + classifier Amendment; the meaning layer's gloss (a criterion names a *meaning*, not a bare sign) in the Deviation Meaning spec only | **Consistent, completed by wiring** — the canonical pipeline states the combined rule ("meaning record cited as evidence where a deviation is used"), and the integrated sim (case 14) tests exactly the combined form. No text conflicted. |
| X8 | Classifier spec §3 heading vs its contents | §3 is titled "Test to its ends" and also carries the pipeline statement | **Noted, not a conflict** — the pipeline lives inside the testing section because testing is where it executes. Recorded here so a future reader is not confused; no amendment. |

**No genuine conflict requiring invention was found.** Every discrepancy was an omission of a step in one text's statement of the flow — wiring, resolved by dated amendment notes at X1, X2, X4 (and the verification note at X3). Nothing was held as a finding on conflict grounds.

## Verification history (added 2026-12-06 18:09 CST — Bryan's directive: "integrate sim report")

The three system sims of 2026-12-06, in order. The source reports stand unedited; this section folds their substance into the integrated system's standing record.

| # | Run | What was tested | Bars declared | Verdict | What it changed |
|---|---|---|---|---|---|
| 1 | First system sim — `~/workspace/ai-collab/batl-system-sim-2026-12-06/SIM-REPORT.md` (plan: `SIM-PLAN.md`) | The composed decision procedure of the Failure Classification Layer, the Full System Classifier, and the earned-upgrade automation, as an executable model over 12 seeded cases drawn from the standing record | B1–B5, declared before the run and not moved | **PASS** — 12 of 12 routing checks; 5 of 5 bars; 1 automated upgrade, its why written; 0 external actions authorized | Nothing was amended during the run. It produced findings **F1–F6**, recorded UNRESOLVED with recommendations: vocabulary drift, missing dispositions/wiring, missing per-type upgrade criteria, undefined exceedance effect, and no repeat-F escalation |
| 2 | Post-adoption re-run — `~/workspace/ai-collab/batl-system-sim-2026-12-06/SIM-REPORT-ADDENDUM-2026-12-06.md` | The same suite after Bryan adopted the F1–F6 recommendations (2026-12-06 17:55 CST), with the model amended only where an adopted fix changes routing and case 13 added for the repeat-F escalation | The original B1–B5, not moved | **PASS** — 13 of 13 routing checks; all 5 bars pass | F1–F6 moved from UNRESOLVED to **ADOPTED / RESOLVED**: Class A vocabulary unified; Class F given its classifier disposition; the change class wired into the pipeline; per-type upgrade criteria created; exceedance ruled as evidence; second consecutive Class F escalates to ASK BRYAN. The original `SIM-REPORT.md` stands unedited as the pre-fix record |
| 3 | Integrated system sim — `~/workspace/ai-collab/batl-integrated-system-2026-12-06/INTEGRATED-SIM-REPORT.md` (plan: `SIM-PLAN-2.md`) | The integrated pipeline as wired by this record: the 13 post-fix cases as regression plus 7 new Deviation Meaning Layer cases (thin margin, machine grain, structure signal, in-transit, overshoot, unresolved meaning, criterion signal) | B1–B7, declared before the run and not moved | **PASS** — 22 of 22 checks; 7 of 7 bars; every failure classification cited a meaning record; 0 external actions; 0 mid-run bar moves | Phase 1 wiring findings X1 / X2 / X4 (incomplete pipeline statements in single texts) were resolved by the dated integration amendments logged in the cross-reference check above — no genuine conflict was found and no doctrine was invented. Phase 2 produced two findings, **G1 and G2**, recorded OPEN / UNRESOLVED in the register below |

## Findings register (standing, as of 2026-12-06 18:09 CST)

| ID | Finding | Status | Basis / next step |
|---|---|---|---|
| F1 | Class A carried three dispositions across the texts (PROMOTE / ADVANCE / USE) | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified | Canonical chain declared: A → ADVANCE at classification; USE is the employment after integration; PROMOTE is subsumed. Source: `SIM-REPORT.md` F1; adoption: `SIM-REPORT-ADDENDUM-2026-12-06.md` |
| F2 | Class F had no disposition in the classifier's disposition set | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified | F → REFINE (instrument), the object held at its pre-run state; FLAG remains the Failure Layer's word for the correction act. (Term name settled by Bryan's REFINE ruling, 2026-12-06 18:13 CST: REFINE (object) and REFINE (instrument) are two terms; the "instrument or criterion" phrasing originally recorded here is superseded as a term name, its substance carried in the REFINE (instrument) definition.) |
| F3 | The change class was not wired into the classifier's pipeline | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified | Change-class pre-check stands ahead of the gate; UPDATE TO CURRENT is in the disposition table as the Time Layer's disposition on loan |
| F4 | No per-object-type upgrade criteria existed for the automation to fire on | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified | Standing default criteria per object type created at `~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md`, under the between-runs correction discipline |
| F5 | An exceedance's downstream effect (evidence toward an upgrade?) was undefined | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified | An exceedance is mapped evidence; it may satisfy a declared criterion that names it, and upgrades nothing by itself. The integrated sim's case 14 further tested the meaning-named form of the rule |
| F6 | A repeated Class F on the same object had no escalation rule | **RESOLVED** — adopted 2026-12-06 17:55 CST; re-run verified (case 13) | A second consecutive Class F on the same object escalates to ASK BRYAN automatically |
| G1 | Two of the nine deviation meanings — **SATURATION** and **ENVIRONMENT-BOUND** — have no executable branch and no seeded test case; the suite proves seven of nine meanings | **OPEN / UNRESOLVED** — not actioned in this integration | Recommendation (from `INTEGRATED-SIM-REPORT.md`): a future sim adds a saturation case (a reading at an instrument ceiling) and an environment-bound-primary case, with the model's branches written from the Deviation Meaning spec's tests — a between-runs addition. **Next step:** add the two seeded cases and their model branches in a future directed sim |
| G2 | The per-type upgrade-criteria spec's format declares no **"names a meaning"** field for deviation-evidence criteria, so a criterion written in that format cannot state whether it names a meaning or the bare sign | **OPEN / UNRESOLVED** — not actioned in this integration | Recommendation (from `INTEGRATED-SIM-REPORT.md`): a dated amendment to `~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md` adding the field to deviation-evidence criteria. **Next step:** that format amendment, as a separate directed act. (Pending pointer only — no spec is edited by this integration record.) |

## Self-classification (updated 2026-12-06 18:09 CST, from the integrated sim's version)

- **Object:** the integrated BATL pipeline stated in this record. **Type:** method. **Jurisdiction:** the stack's own procedure.
- **Premise:** ESTABLISHED as procedure by Bryan's directives of 2026-12-06. **Evidence:** derived (the texts, wired and cross-checked in the cross-reference check above) and modeled across all three verification runs — first sim 12/12 checks and 5/5 bars; post-adoption re-run 13/13 checks and 5/5 bars; integrated sim 22/22 checks and 7/7 bars.
- **Maturity:** **sim-verified** — exercised on seeded suites with expectations and bars declared before each run, routing as declared in all three runs.
- **Capability envelope:** *Can* — route any bar-measured outcome from intake to disposition under one stated order; assign deviations their meanings before classification; fire or refuse earned upgrades on declared criteria with the why written; refuse external actions at its boundary. *Cannot* — executably assign the SATURATION or ENVIRONMENT-BOUND meanings yet (G1); apply the meaning-naming rule through the criteria spec's own format yet (G2); claim any field performance.
- **UNREACHED ends, stated exactly:** (1) **field use UNREACHED** — the integrated pipeline has not yet governed a live work item end-to-end; (2) **two of the nine meanings untested** — SATURATION and ENVIRONMENT-BOUND (G1); (3) the **payoff is HYPOTHESIS** — that the integrated system measurably improves the program's decisions is testable only by use, and its ends on that axis are UNREACHED.
- **Disposition: USE** — as house procedure, with G1 and G2 carried open in the register above.

## Amendment — 2026-12-06 20:00 CST: the Extension Ladder at the map step

**Directive (Bryan, 2026-12-06 20:00 CST):** "code an extension ladder when it sees this" — the state being the dispersion map's return that same evening: a searched construction space exhausted with its ceiling below the bar (36/36 cells; ceiling 0.006942176295397702 against the 0.05 bar). Spec: `~/workspace/ai-collab/batl-extension-ladder-2026-12-06/EXTENSION-LADDER.md`; first run: `LADDER-RUN-REPORT.md` in the same folder.

*What this completes:* the canonical pipeline's **map** step gains a conditional branch, stated once here and in the ladder spec: **map → [ceiling below bar AND space exhausted → EXTENSION LADDER] → meaning record**. The ladder engages only on its exact trigger (bar present; map complete over its declared space; ceiling below the bar at its upper uncertainty bound; space declared exhausted). Each rung is a new construction vocabulary — never a re-tune of the exhausted knobs (such candidates are rejected at definition and logged) — gated against the exact update on its declared domain, scored on the map's own recalibrated estimator with the widened out-of-space band U_ladder = U², and placed on the map. The first rung reaching the bar within its band is escorted to Bryan (a recommendation, never a submission); an exhausted ladder escalates to ASK BRYAN with the sized remainder. No step's existing rule changes; the ladder authorizes no external act, in line with the boundary check that closes the pipeline.

*First climb (record):* four rungs, all gates PASS — AS (affine-shear) 0.010708919972270019; HC (split-register hierarchical) 0.003898406969998357; BE (biased-encoding, modulus 128) 0.0197783353805687; AB (AS×BE) 0.034001829118690735, the extended map's new ceiling (×4.898), its upper band 0.04974457699121202 short of the bar by a factor of 1.005135 — no escort under the declared rule; ladder exhausted, escalated with the remainder sized. The dispersion map's record carries the extension as its `extension_ladder` section; its 36 original cells are untouched.

## Labels

- The integration is ESTABLISHED as house procedure by Bryan's directive of 2026-12-06 18:00 CST; it introduces no doctrine of its own.
- The component layers keep their own labels (procedures ESTABLISHED by directive; payoff claims HYPOTHESIS, testable only by use).
- The provisional names remain provisional — Bryan names his layers.

---

*Written 2026-12-06 in `~/workspace/ai-collab/batl-integrated-system-2026-12-06/` under Bryan Houk's directive of 2026-12-06 18:00 CST. Companion: SIM-PLAN-2.md and INTEGRATED-SIM-REPORT.md in this folder. Nothing sent or published anywhere.*
