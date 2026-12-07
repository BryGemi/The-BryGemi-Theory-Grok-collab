# The Full System Classifier (provisional name)

**Status:** working system component, adopted 2026-12-06, Bryan Houk's directive.
**Name:** "the Full System Classifier" is a working name only. Bryan names his layers — the Water Layer is his name, the Bruce Lee layer is his name — and this classifier's name is provisional until he gives it one. Nothing in this spec depends on the name.
**Directive (Bryan, 2026-12-06 17:42 CST, his words):** "we need a all around full system classifier — everything gets classified and tested to its ends to see what can be done with it."

## Scope — what "everything" means

"Everything" means **every object inside the BATL / BryGemi system** — claims, results, components, constructions, methods, routes, artifacts, decisions. It is a classifier **of the work, not of people or private life**: no person, relationship, belief held as biography, or private matter is an object of this classifier. An object enters the classifier when it enters the work — when it is stated, built, measured, proposed, decided, or filed — and it carries a classification record from that moment forward.

## Purpose

The stack already knows how to label a premise (Frame Layer), how to store an outcome (the map, not the grade), and — since 2026-12-06 — how to classify a bar-measured failure (the Failure Classification Layer). What it did not have is a single intake through which *every* object passes, so that at any moment the record can answer, for anything in the system: **what is it, what does it stand on, how far was it tested, where does it break, and what can be done with it.** That last question is the classifier's reason to exist. A classification that ends in a label is filing; a classification that ends in a **capability envelope** — what the object can do, under what conditions, at what confidence, and where its ends are — is an instrument. This spec builds the instrument.

## How it composes with the standing stack (nothing here duplicates a layer)

- **Frame Layer** supplies the premise labels (ESTABLISHED / HYPOTHESIS / UNRESOLVED) used on Axis 1.
- **Braid Layer** supplies identity: an object *is* its provenance path — origin, labels, supersessions, fixes, truth-interval. The intake record (§1) is that path's head.
- **Time Layer** supplies the stamps: every record carries its when, and every claim its truth-interval (true-from, standing or true-until). A classification is read as of its stamp; stale classifications of moving objects (balances, statuses) are re-checked before reliance.
- **The map, not the grade** supplies storage: wherever the classifier records an outcome against a bound, it stores side / difference / reason, never a bare grade.
- **Verification-pass discipline** supplies the evidence ethic: PASS / FAIL / UNVERIFIABLE against a baseline the pass does not edit; a missing record stays UNVERIFIABLE and is never upgraded by narrative. The classifier inherits this on its evidence axis.
- **The Failure Classification Layer** is this classifier's **outcome module**: outcomes measured against pre-declared bars route through it and come back Class R / A / F with their dispositions under the canonical chain (FIX / ADVANCE / FLAG — declared 2026-12-06 17:55 CST, sim finding F1; PROMOTE is the 2026-11-27 word ADVANCE subsumes). Outcomes not measured against bars remain **data points** under the 2026-12-05 MISS rule and are recorded as such — classified as objects, never dressed as verdicts.
- **The Water Layer** governs the classifier itself (§5).

## 1. Intake + identity

Every object entering the system receives a **classification record** at intake:

| Field | Content |
|---|---|
| **ID** | a stable identifier (folder, file, job ID, or record name) by which the object is retrieved |
| **Provenance path** | where it came from: who or what produced it, from what inputs, under whose directive (Braid Layer) |
| **Stamp** | date/time of intake and of last classification (Time Layer); event time, message time, and retrieval time kept distinct where they differ |
| **Type** | claim / result / component / construction / method / route / artifact / decision |
| **Handling class** | public / private / patent-sensitive / legal-record |

**Handling governs storage and sharing only — never the verdict.** A patent-sensitive construction is classified as honestly inside the record as a public one; its handling class restricts who may see the classification, not what the classification may say. A legal-record object keeps its source wording word-for-word (the standing carve-out) and is classified on that wording.

## 2. Classification axes

Every record is read on six axes:

1. **Premise label** — ESTABLISHED / HYPOTHESIS / UNRESOLVED (Frame Layer). The label travels with every downstream use; nothing is computed on a hypothesis without carrying the label through the result.
2. **Evidence state** — *measured* (an instrument or hardware returned it), *modeled* (a simulation or computation produced it), *derived* (it follows by stated steps from labeled inputs), *asserted* (stated, with the stater named), *unverifiable* (the record that would settle it is missing — and stays missing until it exists).
3. **Jurisdiction** — which layer's rules judge it: mathematics, engineering, hardware, market, legal-record, or the hypothesis/framing layer. A claim judged in the wrong jurisdiction is a category error the classifier exists to catch: vision material is never engineering evidence; a market route is never a mathematics verdict.
4. **Maturity** — idea / scoped / built / sim-verified / hardware-verified / field-used. Maturity is per-jurisdiction: a construction can be sim-verified and hardware-unverified at once, and the record says both.
5. **Dependencies** — what it stands on: the objects, numbers, instruments, and balances it would fall with. A classification that cannot name its object's dependencies is incomplete.
6. **Cost and reversibility** — what it costs to use, test, or change (money, QPU seconds, time, attention), and whether the step can be undone. Irreversible and expensive steps route to ASK BRYAN by default (§4).

## 3. Test to its ends

**Pipeline order (the change-class pre-check added 2026-12-06 17:55 CST, sim finding F3).** The classifier's pipeline runs: intake (§1) → axes (§2) → **change-class pre-check** → the gate → failure classification → capability envelope (§4). The pre-check asks, of any claim being checked against its record: **was it true when it was made, and have events overtaken it?** If it was true when made and events have overtaken it, the outcome is a **change** — disposition **UPDATE TO CURRENT** — and failure classification is never reached. A true-when-made claim is never routed to Class R for the world's having moved; the 2026-12-02 precedent (three FAIL rows that were one change) is the standing warning this step exists to prevent.

For each object, its **intended use and its bars are declared before testing** — the criteria doctrine applies to the classifier's own tests exactly as to any run. The object is then probed along **declared boundary axes**, as many as its type and jurisdiction call for:

- **center case** — the object at its declared operating point;
- **edge cases** — the declared extremes of its inputs;
- **null / ablation** — the object with its load-bearing part removed or zeroed, to show the part carries what is claimed;
- **counterexample search** — a declared effort to break it, at a declared size;
- **scale limits** — where it stops working as it grows (in size, length, precision demand, or count);
- **environment ladder** — classical → simulator → hardware, where the jurisdiction has one; each rung is a separate end with its own bars;
- **precision limits** — the grain of the machine or arithmetic it runs on (the machine-limit example of 2026-11-17 is the standing form);
- **cost / time limits** — the budget at which testing or use stops being available.

**"Ends" are declared boundaries with stop conditions — never open-ended testing.** A test plan names its axes, its bars, and where it stops before it starts. Where an end **cannot be reached** — no funds, no access, no instrument, no approval — the record says **UNREACHED** and why, in those words. The classifier never narrates past an unreached end: an unreached end is a fact about the system's reach, recorded like any other, and it caps the capability envelope (§4) at exactly that point.

## 4. The capability envelope — the output

The classifier's product, per object, is the **capability envelope**:

- **What it can do** — the uses the tests actually support;
- **Under what conditions** — the calibration, scale, jurisdiction, and inputs those uses were demonstrated in;
- **At what confidence** — the evidence state and maturity behind each use;
- **What it cannot do** — the uses the tests excluded, stated as plainly as the uses they supported;
- **Where it breaks** — its ends, with numbers: the depth, scale, precision, or budget at which it stopped holding;
- **Disposition** — exactly one of:

| Disposition | Meaning |
|---|---|
| **USE** | employ it for the uses inside its envelope |
| **REFINE (object)** | it holds; polish, extend, or tighten it inside its envelope |
| **REWORK** | a component is defective against its declared mark — remove and change it (Failure Layer Class R routes here) |
| **ADVANCE** | it exposed structure beyond the plan — integrate the advance (Failure Layer Class A routes here) |
| **PARK** | sound or unresolved, but not actionable now; carried labeled, with its ends marked |
| **ROUTE** | it belongs to another jurisdiction or another person — send it there, whole (Portability Layer) |
| **DISCARD** | demonstrated false or superseded with nothing downstream standing on it; the record of it stays — DISCARD retires the object, never its provenance |
| **ASK BRYAN** | the next step is his call: a spend, a send, an approval, an irreversible move, or a judgment the record cannot make for him |
| **UPDATE TO CURRENT** | the Time Layer's disposition, on loan (adopted 2026-12-06 17:55 CST, sim finding F3): the claim was true when it was made and events overtook it — update the record to current, stating what was true, when it stopped, and what replaced it. Never an error, never a fail; assigned at the change-class pre-check (§3), before the gate |

Outcomes measured against bars reach the disposition **through the Failure Classification Layer** (R → REWORK, A → ADVANCE, F → REFINE (instrument) with the object itself **held at its pre-run state**, then re-test — the F mapping adopted 2026-12-06 17:55 CST, sim finding F2; the term's name settled by Bryan's ruling of 2026-12-06 18:13 CST, see the Amendment below; FLAG remains the Failure Layer's word for the correction act). A **second consecutive Class F on the same object escalates to ASK BRYAN automatically** (adopted 2026-12-06 17:55 CST, sim finding F6). Outcomes not against bars remain data points and take their disposition from the envelope alone.

## 5. Governance

- **Classifications are records.** A classification can be corrected only the way any record is corrected under the Water Layer: the correction is shown with its numbers, logged with what it replaces, and adopted; the superseded classification stays in the record as provenance.
- **No upgrades by narrative.** A classification never raises a premise label, an evidence state, or a maturity on the strength of an explanation. Only a test, a measurement, or a record does that. (The legitimate path an upgrade *does* take — after the classification is mapped, with its why written — is defined in the Amendment of 2026-12-06 17:46 CST, below §5.)
- **Handling restricts sharing, never honesty.** Sensitive handling classes (private / patent-sensitive / legal-record) restrict distribution of a classification; they never soften, omit, or falsify the internal classification itself.
- **The classifier classifies itself.** This spec is an object in the system: type *method*, jurisdiction *the stack's own procedure*, premise label ESTABLISHED as procedure by Bryan's directive of 2026-12-06, evidence state *asserted/derived* (its payoff — that full classification measurably improves what the program can do with its objects — is HYPOTHESIS, testable only by use, and its ends on that axis are UNREACHED).

## Amendment — 2026-12-06 17:46 CST: the earned upgrade rule, and its automation

**Directive (Bryan, 2026-12-06 17:46 CST, his words):** "it can upgrade after a classification is mapped — we now have the information to make an educated, learned decision for a solid upgrade, and the system understands it can make that upgrade, just so it explains why" — and: "and that can be automated."

**What this amendment does and does not do.** It does **not** repeal §5's rule against upgrades by narrative — that rule stands untouched. It defines the legitimate path the narrative rule was guarding: an upgrade is forbidden when it stands on explanation alone, and **permitted once the classification is mapped**, because the map is the learned experience the decision stands on. A mapped classification is what turns an upgrade from a story into an educated decision.

### The earned upgrade rule

- An object's **label, maturity, or disposition may be upgraded only after its classification has been mapped**: provenance path recorded, all six axes read, tests-to-ends run along its declared boundary axes, capability envelope stated.
- **The upgrade must explain why, in the record.** The written why cites the mapped evidence: which tests ran, which bars cleared, which ends were reached, **which ends remain UNREACHED**, and what changed since the prior classification. An upgrade whose why cannot be written from the map does not happen — no matter how plausible it sounds.
- **The map is the system's learned experience.** Upgrades made under this rule are educated decisions because they stand on mapped outcomes — tests run, ends found, numbers kept — not on narrative, enthusiasm, or repetition. The system understands it may make such an upgrade *because* it can show the map that earns it.
- **Symmetric.** The same evidence rule governs downgrades and reclassifications: a state moves down, or sideways, only on mapped evidence with its why written, never on disappointment or fashion.

### Automation of upgrades

- **Criteria declared in advance.** For each object type, the upgrade criteria — what mapped evidence an upgrade to each state requires — are declared before they are applied, under the same discipline as bars: fixed for the case they govern, correctable only between cases with the reason logged (the criteria doctrine of 2026-12-04/05). **Standing defaults now exist** (adopted 2026-12-06 17:55 CST, sim finding F4): `~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md` declares the default criteria per object type; a run's own declared criteria, where they exist, govern that run.
- **Exceedances as evidence (adopted 2026-12-06 17:55 CST, sim finding F5).** An exceedance is mapped evidence like any other: it may satisfy an upgrade criterion that was declared in advance and names it. It upgrades nothing by itself — an exceedance with no declared criterion naming it is recorded, and the state does not move.
- **Automatic application.** When a mapped record meets its declared upgrade criteria **in full**, the classifier applies the upgrade automatically and logs it: prior state, new state, criteria met, evidence pointers (the records and numbers the why stands on), date/time stamp.
- **The stop rule.** If any required criterion is unmet — or an end the upgrade would implicitly claim is **UNREACHED** — the automation does **not** upgrade and does **not** approximate. The object holds its current state, or routes to **ASK BRYAN** where the missing piece is his call. A partial map earns no partial upgrade.
- **Auditable and reversible.** Every automated upgrade is a record like any other: correctable under the Water Layer, with its provenance — including the criteria version it was judged under — kept.
- **Boundary.** Automation governs **internal classification only**: labels, maturity, and dispositions inside the system. It never authorizes an external action. Sends, spends, hardware runs, publications, and filings remain Bryan-approved acts, exactly as before. An automated upgrade to "ready" is a classification, not a launch.

### Worked micro-example — C4's path under this rule

Example (b) below, re-read under the amendment. C4 entered as a **candidate configuration**. It was then **mapped**: provenance recorded (built 2026-12-06 under Bryan's 17:20/17:23 CST directives, against the live ibm_kingston snapshot retrieved 2026-12-06T23:29:17Z); exactness gate G1–G3 **passed** (Δq = (21/13, 0) preserved); depths and CZ counts measured against the live snapshot (total CZ 3,151 vs the unadjusted construction's 40,171); predicted survivals computed (words 0.0582466 / 0.0576911, discrepancy 0.407525, ablation 0.831392) against the declared selection bar (≥ 0.05 placements / ≥ 0.50 ablation). Every declared selection criterion met in full — so under its pre-declared criteria C4 is **automatically classifiable as SELECTED**, with the why written from the map, exactly as above. The **hardware-verification upgrade is not applied**: that end is UNREACHED (no hardware run of C4 has been made), so the automation stops there and the confirmation routes to **ASK BRYAN** — the proposal on record (four circuits, 17 qubits × 4,096 shots, estimated 5–12 QPU seconds, proposed cap 25 s against the 241 s balance) waits for his approval, because a hardware run is a spend, and spends are outside the automation's boundary.

## Amendments — 2026-12-06 17:55 CST (system sim findings F1–F6 adopted)

Bryan adopted the recommendations of the BATL system sim (`~/workspace/ai-collab/batl-system-sim-2026-12-06/SIM-REPORT.md`, run 2026-12-06 17:51 CST) at 17:55 CST. Each finding, what it changed here, and what it replaced:

- **F1 — Class A vocabulary drift (PROMOTE / ADVANCE / USE).** The canonical chain is now declared once, in both specs: **A → ADVANCE at classification; USE is the employment that follows integration; PROMOTE is the 2026-11-27 disposition word ADVANCE subsumes.** *Replaced:* the composition section's "(FIX / PROMOTE / FLAG)" and every unqualified use of the three words as if interchangeable; worked example (a) is annotated to the chain (its USE stands, now explained). The superseded terms are preserved in this note as provenance, not erased.
- **F2 — Class F had no disposition in the classifier's eight.** Adopted as the recommendation's example states it: **F → REFINE (instrument or criterion), with the object itself held at its pre-run state**, then re-test. *Replaced:* §4's prose-only handling ("correct the instrument or criterion between runs, then re-test"), which left an F-classified object in limbo while it awaited re-test. FLAG remains the Failure Layer's word for the correction act.
- **F3 — the change class was not wired into this pipeline (largest structural finding).** The **change-class pre-check** is now written into the pipeline (§3), ahead of the gate, and **UPDATE TO CURRENT** is added to the disposition table, named as the Time Layer's disposition on loan. *Replaced:* a pipeline in which a true-when-made, overtaken claim could be compared against its bar as a shortfall and misrouted to Class R.
- **F4 — no per-object-type upgrade criteria existed (largest operational finding).** The initial default criteria sets are declared in their own spec, `~/workspace/ai-collab/batl-upgrade-criteria-per-type-2026-12-06.md`, covering every object type this classifier defines, under the same between-cases correction discipline. The Amendment above now points to them. *Replaced:* an automation that could fire only where a run hand-carried its criteria.
- **F5 — exceedance-as-evidence ambiguity.** Ruled, as the recommendation's natural reading states it: an exceedance is mapped evidence and may satisfy a declared criterion that names it; it upgrades nothing by itself. Written into the Amendment above and into the Failure Layer's gate.
- **F6 — repeat Class F had no escalation.** Ruled: a second consecutive Class F on the same object escalates to ASK BRYAN automatically. Written into §4 above and into the Failure Layer's Class F section.

## Amendment — 2026-12-06 17:57 CST: deviation meaning recognition

**Pointer (one line, pipeline §3):** between the map and failure classification, a deviation's meaning record is assigned under the Deviation Meaning Layer (`~/workspace/ai-collab/batl-deviation-meaning-layer-2026-12-06.md`, adopted 2026-12-06, Bryan's directive) — classification, disposition, or upgrade-evidence use of a deviation without its meaning record is incomplete. No body text of this spec is changed by this amendment.

## Amendment — 2026-12-06 18:00 CST: integration (canonical pipeline)

**Directive (Bryan, 2026-12-06 18:00 CST):** "integrate all and sim." Record: `~/workspace/ai-collab/batl-integrated-system-2026-12-06/INTEGRATION.md`.

The canonical pipeline of the integrated system, stated identically in this spec, the Failure Classification Layer spec, the Deviation Meaning Layer spec, and the BATL skill:

**intake → axes → change-class pre-check → gate → map → meaning record → failure classification → capability envelope → disposition → earned-upgrade automation (standing per-type criteria; the meaning record cited as evidence where a deviation is used) → boundary check.**

*What this completes:* §3 above stated the pipeline as "intake (§1) → axes (§2) → change-class pre-check → the gate → failure classification → capability envelope (§4)" — the map and meaning-record steps reached §3 only through the 17:57 pointer amendment, and the disposition / upgrade-automation / boundary steps stood in §4, §5, and the Amendment as separate machinery rather than as the pipeline's tail. The canonical statement above does not change any step's rule; it writes the one order in which all of them run. §3's original pipeline sentence is preserved in this note as provenance.

## Amendment — 2026-12-06 18:13 CST: the REFINE ruling (Bryan)

**Ruling (Bryan, 2026-12-06 18:13 CST):** "REFINE (object) and REFINE (instrument) are two terms." The dictionary build (`~/workspace/ai-collab/batl-dictionary-2026-12-06/`) had flagged REFINE as its one CONTESTED entry: §4's table used it for polishing the object; the F2 mapping used it for the held state in which the instrument or criterion is refined. Under the ruling both senses stand as separate terms, and unqualified REFINE is not a term of the system. *What this changes here:* the §4 disposition table's row now reads **REFINE (object)**; the F mapping's state now reads **REFINE (instrument)** (the "instrument or criterion" phrasing in §4's routing prose and in the F2 amendment note above is superseded as a term name — the instrument entry's definition still covers instrument-or-criterion refinement). The superseded wordings are preserved in this note and in the F2 note as provenance.

## 6. Worked examples — five filled classification records

*Classified 2026-12-06, from the records named. Numbers are the records' own, at full precision.*

### (a) The integrated Yang–Baxter law

- **ID / provenance:** `~/workspace/ai-collab/batl-euclid-rerun-2026-12-06/INTEGRATION-REPORT.md`; produced by the Euclid rerun at Bryan's directives of 2026-12-06 11:44–12:20 CST.
- **Type:** claim (a law of the pivot algebra). **Handling:** public.
- **Premise:** ESTABLISHED. **Evidence:** derived (exact rational arithmetic, u = 4/5 + 3i/5; 50-digit confirmation) and measured in shadow (Aer TV 0.2527629936490925; hardware full-law TV 0.239013671875).
- **Jurisdiction:** mathematics. **Maturity:** hardware-verified as a statement about the representation (its turning sector and its deviation both measured on ibm_kingston).
- **Dependencies:** rules B1–B6; the declared board (α = atan(3/4), axes A₁ = (−7, 0), A₂ = (0, 0)); the augmented ledger.
- **Ends tested:** bare identity fails at exactly 273/125 = 2.184; rotation parts identical (cos 3α = −44/125, sin 3α = 117/125); Δq = (21/13, 0) carried by Δq = [(u²−u+1)/(u²+u+1)]·(c₂−c₁), verified on an independent axis pair at 42/13; conjugacy verified to 5.35e-51. Ends found: no placement-only fix exists at a non-special angle (deviation exactly 39d/125 for axis separation d); full Yang–Baxter holds iff θ = ±π/3 or θ = 0 (DERIVED CONDITION).
- **Envelope:** *Can* — state exactly how two pivot braid words differ and recover the offset from the ledger, for equal-angle pivots on earned parallel axes. *Cannot* — make bare Yang–Baxter true in this algebra, or recover the offset from Δθ alone. *Breaks at* — coincident axes (d = 0, outside the construction) and non-special angles, for the un-augmented identity only.
- **Outcome routing:** Class A — ADVANCEMENT (Bryan's ruling, 2026-12-06: logged as achievement, not fail). **Disposition: USE** — under the canonical chain (adopted 2026-12-06 17:55 CST, sim finding F1) the classification itself is ADVANCE, and USE is the employment that follows integration; the law is the chapter's standing law — with the ±π/3 condition carried as a derived boundary.

### (b) The C4 auto-adjust configuration

- **ID / provenance:** `~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/AUTOADJUST-REPORT.md` (+ `autoadjust_results.json`, `autoadjust_sim_results.json`); built at Bryan's directives of 2026-12-06 17:20 and 17:23 CST, against a live ibm_kingston property snapshot retrieved 2026-12-06T23:29:17Z.
- **Type:** construction (a compiler configuration: fusion = full, unit scale g = 7, register n = 8, draper_shared adder, opt3). **Handling:** public within the program's records.
- **Premise:** ESTABLISHED on exactness (passed the declared exactness gate G1–G3; Δq = (21/13, 0) in every admissible configuration); the survival figures are DERIVED, not measured. **Evidence:** derived (transpiled counts; survival proxy (1 − ē_CZ)^N_CZ · (1 − ē_RO)^Q from the measured snapshot: median CZ error 0.001914829780976804, median readout error 0.01080322265625; derived budgets 1,432 nonlocal gates at 23 qubits, 1,466 at 17) and modeled (ideal Aer: all bars PASS, Δq recovery error 2.6727647100921956e-51; noisy Aer direction agrees, magnitude does not reproduce the hardware split — stated in the report).
- **Jurisdiction:** engineering / hardware compilation. **Maturity:** sim-verified; **not** hardware-verified.
- **Dependencies:** the bridged construction it recompiles; the snapshot's calibration (a different calibration derives a different budget and could select differently); the exactness gate.
- **Ends tested:** 7 configurations searched, 2 gate-tests rejected as designed (GT1 on range, GT2 on divisibility — Failure Layer Class F instruments, corrected between runs, numbers preserved); C4 the only configuration clearing the declared bar. Numbers: total CZ 3,151 vs the unadjusted construction's 40,171 (12.7×); discrepancy 19,842 → 372 CZ (53×); predicted survivals — words 0.0582466 / 0.0576911, discrepancy 0.407525, ablation 0.831392, against bars of 0.05 / 0.50. End found: at this calibration, exact placement, per-generator gate-level composition, and hardware survival do not coexist in the searched space — C4 keeps exactness and word-level composition; per-generator composition survives only at C0/C3, which do not clear the budget.
- **Envelope:** *Can* — carry the bridge's exact placement bookkeeping inside ibm_kingston's derived depth budget, at 17 qubits. *Cannot* — promise the word circuits pass on hardware (their proxy ≈ 0.058 sits just over the floor; that end is UNREACHED — no hardware run has been made). *Breaks at* — recalibration of the backend, and any demand for per-generator composition at full size.
- **Disposition: USE** as the selected construction; its hardware confirmation routes to **ASK BRYAN** (proposal on record: four circuits, 17 qubits × 4,096 shots, estimated 5–12 QPU seconds, proposed cap 25 s against the 241 s balance).

### (c) The bridged hardware placement result

- **ID / provenance:** `~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/HARDWARE-BRIDGE-REPORT.md`; jobs dcaulv86hquc73a86pj0, dcaum2g6hquc73a86png, dcaum6saia7s73es1n50, dcaum9g6hquc73a86q00 on ibm_kingston, run 2026-12-06 under Bryan's 17:05 CST approval; 19 QPU seconds spent.
- **Type:** result. **Handling:** public.
- **Premise:** ESTABLISHED. **Evidence:** measured (hardware, 4,096 shots per circuit, bars declared in the run script before submission, none moved).
- **Jurisdiction:** hardware. **Maturity:** the result *is* the hardware rung of the ladder for the unadjusted bridged construction.
- **Dependencies:** the bridged construction (BRIDGE.md / bridge_sim.py); ibm_kingston's calibration at run time.
- **Ends tested — the split verdict, both halves at size:** H-TURN PASS (fusion agreement 0.006591796875 against a 0.05 bar); H-ABL PASS (modal site (0, 0) at 0.891845703125); H-EMG-1 and H-EMG-2 FAIL — the exact placement sites received **0 of 4,096 counts** in each deep circuit, modal sites at the noise floor 0.00048828125, at transpiled depths 9,005–18,878 with 8,334–18,058 nonlocal gates; Δq not recovered on hardware. The same jobs' shallow observables behaved near-ideally (discrepancy fusion return 0.9814453125), localizing the end: the placement values are not miscomputed — they are decohered away by depth (≈ 0.995^9462 ≈ 1e-21 survival arithmetic).
- **Envelope:** *Can* — fix the depth boundary of the unadjusted construction on this backend at this calibration, and verify the turning sector and the ablation on hardware. *Cannot* — deliver placement values or Δq from hardware in this construction, or generalize its frequencies beyond this backend and calibration (the paper's §6.5 states this limit itself).
- **Outcome routing:** Class R — REWORK (defect located in the construction's depth, not in the mathematics — simulator 8/8, Δq readback 2.67×10⁻⁵¹ — and not in the instrument). **Disposition: REWORK** — executed: the auto-adjust layer is the rework, and example (b) is its product. The result itself stands in the record unedited; §5.3 of the paper carries it at full size.

### (d) The bridge paper — "Placement Is Part of the Path"

- **ID / provenance:** `~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/PAPER.md`; 8,779 words; authored by Bryan Houk, compiled with Muse from the BryGemi archive, 2026-12-06; status line in the paper itself: draft for the author's review — nothing sent, published, posted, or submitted.
- **Type:** artifact (a document). **Handling:** private until Bryan directs a send (its content is the shareable layer; the architecture it does not describe stays under the patent rule, and the paper was written inside that boundary).
- **Premise:** the artifact makes no claim of its own — its contents carry their own labels (ESTABLISHED / MODELED / MEASURED / DERIVED CONDITION / CONSTRUCTION CHOICE / OPEN, defined in its front matter). **Evidence:** asserted as a compilation; every number in it traces to a run record in its folder (§7.4 indexes all nine hardware job IDs with usage accounting).
- **Jurisdiction:** communication / route — it is judged as a document (accuracy to its sources, label discipline, cold readability under the Portability Layer), not as mathematics. **Maturity:** built (drafted complete); not externally reviewed; not submitted anywhere.
- **Dependencies:** the run records it compiles; Bryan's redaction rule (his name and the collaboration credited; patent-sensitive and unrelated personal material kept out — observed in the draft).
- **Ends:** UNREACHED on the external axis — no outside reader, referee, or editor has tested it; its reception envelope is unknown and is not narrated. Reached on the internal axis: it carries its own failure (§5.3) at full size, which is the property its first route will test.
- **Envelope:** *Can* — be read cold as the complete statement of the integrated law, the bridge, and the three verification levels; be attached to a pitch as-is. *Cannot* — be cited as peer-reviewed, published, or externally validated; cannot carry the offer decision (Bryan ruled 2026-12-06: paper first, then decide the offer — the offer is a separate object, not yet classified because not yet made).
- **Disposition: ROUTE** — its prepared route is the pitch to Richa G on IBM case CS4593462 (draft on record, exact wording awaiting Bryan's approval), and **ASK BRYAN** on the send itself. Until then it is PARKED as a draft, by status, not by defect.

### (e) The Box

- **ID / provenance:** Bryan's framing, stated 2026-12-06 10:53–12:07 CST; recorded in `~/workspace/ai-collab/brygemi-mathematics-2026-12-06/CHAPTER.md` §Labels and in PAPER.md §6.6 (one labeled paragraph, by design). Bryan's name for it: "a quantum universe-mapping grid and precision-location telemetry guidance system for the known universe." Bryan's own scope, stated the same day: claims hold "in what the system has mapped" — exact inside the mapped region, silent beyond its frontier.
- **Type:** claim (a framing premise). **Handling:** private (program record; shared only as the labeled paragraph where Bryan directs).
- **Premise:** **HYPOTHESIS** — and the schema's test is that it comes out exactly that, with no axis quietly upgraded. **Evidence:** asserted (Bryan's premise, stater named); on the physical-correspondence axis, **unverifiable** with any instrument currently in the record.
- **Jurisdiction:** the hypothesis/framing layer. It is not mathematics evidence and not engineering evidence, and no claim in the Pivot Chapter or the paper depends on it (PAPER.md §6.6 states this in the paper's own voice).
- **Maturity:** idea. **Dependencies:** none load-bearing in either direction — the pivot mathematics stands without it; it stands as a premise awaiting its own declared test.
- **Ends:** the model-internal axis is partially explored (point numbers and path readouts built and hardware-verified for tested words, inside the mapped construction); the **physical-correspondence axis is UNREACHED** — no declared test of correspondence has been run, no instrument for one is in hand, and the record says so rather than narrating past it. A further floor is already known and recorded: quantum precision itself is bounded by the uncertainty principle, so any future correspondence test's bars must be declared under that bound (stated to Bryan 2026-12-06 12:04 CST).
- **Envelope:** *Can* — frame the program's direction (Bryan's stated aim: a foundation for deep-space navigation) and generate testable sub-claims, each of which enters this classifier on its own labels when declared. *Cannot* — support any engineering, navigation, or correspondence claim today; cannot be cited as evidence for the mathematics, or the mathematics as evidence for it. *Breaks at* — its frontier, by its author's own scope: silent beyond what the system has mapped.
- **Disposition: PARK** — carried labeled, at full size, as the program's framing premise; any declared correspondence test routes to **ASK BRYAN** before it is designed, and to this classifier for its bars before it runs.

## Labels

- The classifier's procedure is ESTABLISHED as house procedure by Bryan's directive (2026-12-06 17:42 CST), the same status as the layers it composes.
- The worked examples are ESTABLISHED record, drawn from the run reports and files named in each record, at full precision, nothing rounded and nothing upgraded.
- The payoff claim — that classifying everything measurably improves what can be done with it — is HYPOTHESIS, carried as one, testable only by use (§5).
- The name is provisional (see Status above), pending Bryan's own naming.

---

*Written 2026-12-06 in `~/workspace/ai-collab/` under Bryan Houk's directive of 2026-12-06 17:42 CST. Composes with: the Failure Classification Layer (`~/workspace/ai-collab/batl-failure-classification-layer-2026-12-06.md`), the Frame Layer, the Braid Layer, the Time Layer, the map-not-grade storage rule, and the verification-pass discipline — all in `~/workspace/custom-skills/batl-stack/SKILL.md`. Nothing sent or published anywhere.*
