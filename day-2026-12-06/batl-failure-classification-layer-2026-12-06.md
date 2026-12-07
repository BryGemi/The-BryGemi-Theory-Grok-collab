# The Failure Classification Layer (provisional name)

**Status:** working layer, adopted 2026-12-06, Bryan Houk's directive.
**Name:** "the Failure Classification Layer" is a working name only. Bryan names his layers — the Water Layer is his name, the Bruce Lee layer is his name — and this layer's name is provisional until he gives it one. Nothing in this spec depends on the name.
**Directive (Bryan, 2026-12-06 17:40 CST, his words, garbled tail reconstructed):** "we need a layer that understands the difference between a true fail that would require rework — something removed and changed — and the understanding of the failure and what we learn, if it is an advancement or leading to one, or if it's a false [fail] that is an impasse."

## Purpose

A verdict word — FAIL, MISS — is one bit. It cannot tell the difference between a defective construction that must be torn out and rebuilt, a result that just advanced the understanding past where the plan stood, and a run that never actually tested its subject because the instrument, the criterion, or the path was blocked. Those three outcomes demand three different actions, and treating them as one thing destroys information in both directions: reworking what was never broken, or mourning as a defect what was in fact a discovery. This layer classifies every bar-measured outcome before any disposition is taken, so the action follows the classification and not the mood of the verdict word.

## The gate: pre-declared bars only

This layer classifies **only outcomes measured against a pre-declared bar** — a criterion, trajectory, or threshold declared before the run it governs, under the criteria doctrine of 2026-12-04/05. Everything else never reaches the layer:

- A reading with no pre-declared bar against it is a **data point** under the MISS refinement of 2026-12-05 — neither hit nor miss, only a fact about a measurement. The layer does not classify data points, and no data point may be promoted into a "failure" by narration after the fact.
- An outcome that **meets or exceeds** its bar is a pass or an exceedance. Exceeding the mark is recorded as exceeding — above the mark — and is never a fail of any class (Bryan's wording doctrine, 2026-12-06 17:37 CST). An exceedance is nonetheless **mapped evidence like any other** (adopted 2026-12-06 17:55 CST, sim finding F5): it may satisfy an upgrade criterion **that was declared in advance and names it** — and it upgrades nothing by itself, without such a criterion.

## The three classes

### Class R — REWORK (true fail)

- **Test:** the subject itself departs from the declared trajectory, and the departure is located in the construction or the model — the thing built is defective against its own declared mark, and no correction to the instrument, the criterion, or the reading changes that.
- **Disposition:** remove and change the defective component, then re-run. The numbers of the failed run stand in the record at full size; the rework replaces the component, never the record.
- **Relation to the standing dispositions (2026-11-27):** Class R is the home of FIX.

### Class A — ADVANCEMENT

- **Test:** the departure from the declared expectation exposes structure the plan did not contain — the subject is not defective; the expectation, the imported law, or the map was the incomplete thing, and the result itself advances the understanding or leads directly to an advance.
- **Disposition:** log as achievement/discovery with the numbers at full size, including the full comparison against the bar it departed from; integrate what was learned into the framework. Nothing is reworked, because nothing in the subject is broken.
- **Relation to the standing dispositions (2026-11-27):** Class A routes to **ADVANCE** (canonical chain, adopted 2026-12-06 17:55 CST, sim finding F1); **USE** is the employment that follows integration; **PROMOTE** is the 2026-11-27 disposition word that ADVANCE subsumes, and **DEMOTE** falls on the imported expectation, never on the subject. The chain is declared here and in the classifier spec so the three words never compete again. *(The "home of PROMOTE" phrasing this bullet previously carried was corrected 2026-12-06 18:13 CST — see the consistency-correction amendment at the end of this spec.)*

### Class F — FALSE FAIL / IMPASSE

- **Test:** the apparent fail is an artifact of the instrument, the criterion, or a blocked path — the subject was never truly tested, or the bar was mis-set, misread, or read against the wrong quantity. The run measured the apparatus, not the subject.
- **Disposition:** the run's numbers stand as record, unaltered — a Class F ruling never edits a result. The instrument or criterion is corrected **between runs**, with the reason logged, per the criteria doctrine; the corrected setup governs the next run, and the subject is then tested for real. In the Full System Classifier, an F-classified object is carried at **REFINE (instrument)** with the object itself **held at its pre-run state** — its test was void, so its state does not move (adopted 2026-12-06 17:55 CST, sim finding F2).
- **Escalation (adopted 2026-12-06 17:55 CST, sim finding F6):** a **second consecutive Class F on the same object escalates to ASK BRYAN automatically**. One F is a correction; two in a row on the same object means the loop is not converging on its own, and the system does not keep correcting and re-testing indefinitely without his call.
- **Relation to the standing dispositions (2026-11-27):** Class F is the home of FLAG. The impasse line of 2026-12-04/05 lives here: an immovable criterion would leave the system stuck at an impasse, and a stuck system is not coherent — Class F is how the record names the stuck point without falsifying the run that found it.

## Standing examples (with their numbers)

### Class R — the bridged hardware placement sector, full size (2026-12-06)

The bridged braid×pivot circuits ran on ibm_kingston (jobs dcaulv86hquc73a86pj0, dcaum2g6hquc73a86png, dcaum6saia7s73es1n50, dcaum9g6hquc73a86q00). The turning sector passed its declared bar (fusion agreement 0.006591796875 against a bar of 0.05) and the ablation passed (0.891845703125), but the placement sector's exact sites received **0 of 4,096 counts** in each deep circuit, at transpiled depths of 9,005 to 18,878 with 8,334 to 18,058 nonlocal gates. The defect is in the construction — its depth exceeds what the hardware holds — not in the mathematics (simulator 8/8, Δq readback error 2.67×10⁻⁵¹) and not in the instrument (shallow observables in the same jobs behaved near-ideally). **Classification: R.** Disposition taken: the auto-adjust compiler layer is the rework — same mathematics, shallower construction.

### Class A — Yang–Baxter in the pivot algebra (2026-12-06)

Bare Yang–Baxter does not hold in the pivot algebra: the two braid words have identical rotation parts but turn about different fixed centers (q_L = (−56/13, 0), q_R = (−35/13, 0)), and the classical deviation is **2.184, exactly 273/125**, with the placement offset Δq = (21/13, 0) recovered exactly from the state (error 2.67×10⁻⁵¹ in the bridged sims). Against the imported identity this "fails" — but the pivot algebra is not defective; the imported law was blind to placement, and the departure exposed the integrated law that replaces it: Yang–Baxter holds in the turning; the ledger carries the exact placement offset. **Classification: A.** Bryan's ruling of 2026-12-06 stands as the layer's precedent: "it should not be logged as fail but achievement."

### Class F — T-INT-1's misread bar (2026-12-06)

In the braid×BryGemi integration sims, check T-INT-1 was declared failed on one sub-check: the bar read the **joint** probability 0.3819660112501023 (the fusion |0⟩ weight) where the claim under test was the placement **marginal**, which diagnostic reruns verified at 0.9999999999999928 / 0.9999999999999922. The subject — placement readback — was never what the bar measured. **Classification: F.** Disposition taken: the bar was not moved during the run; the correction was logged as a between-runs criteria note, and the run's numbers stand unaltered.

### Class F — the auto-adjust scoring run 1 (2026-12-06)

The auto-adjust compiler's first scoring execution produced a spurious clean negative: it scored the readout factor at Q = 156 — the physical device width — instead of the circuits' measured-qubit count. Every configuration appeared to fail a bar that had been computed against the wrong quantity. **Classification: F.** Disposition taken: the first run's results are preserved as `autoadjust_results_run1_measuredQ_defect.json`; the instrument was corrected between runs with the defect logged; the declared bar and formula were not changed.

## Evidence rule

Every classification must state its evidence in the record: **what departed, where, by how much, and which class's test it meets.** A classification without its evidence is an opinion, not a layer ruling. The map doctrine (2026-12-02) supplies the storage form: side, difference, reason — the classification is the reason, carried forward with the number.

## How this layer composes with the standing doctrine

- **The MISS rule (2026-12-05)** is upstream of this layer: it decides what counts as a miss at all (only a departure from a pre-declared trajectory). This layer decides what kind of miss it is. Data points never enter.
- **The criteria doctrine (2026-12-04/05)** is untouched: bars are declared before runs, never moved during a run to rescue a result, and correctable only between runs with the reason logged. Class F is the doctrine's correction path given a name; it does not loosen it.
- **The dispositions (2026-11-27)** — PROMOTE / DEMOTE / FIX / FLAG — remain the action vocabulary. The classes sort outcomes into the dispositions under the **canonical chain (adopted 2026-12-06 17:55 CST, sim finding F1)**: R → FIX, A → ADVANCE (PROMOTE is the 2026-11-27 word ADVANCE subsumes; DEMOTE falls on the superseded expectation; USE is the employment that follows integration), F → FLAG (carried in the Full System Classifier as REFINE (instrument), the object held at its pre-run state).
- **The Water Layer (2026-11-17)** governs the layer itself: a classification is part of the record and can be corrected the same way any record is corrected — shown with its numbers, logged with what it replaces, adopted. A demonstrated reclassification beats a standing classification, and the earlier ruling stays in the record as provenance.
- **The wording rule (Bryan, 2026-12-06 17:37 CST):** "failure" names a **local** departure plus the change it requires — never a verdict on the whole project. A Class R failure is a failure of a component, at a size, with a fix; the project is not the component. Exceeding the mark is recorded as exceeding. Most people read a failure as a stop sign for the whole work and scrap the project; this layer exists so the record never gives them the excuse — every failure arrives with its class, its evidence, and its disposition already attached.

## Amendments — 2026-12-06 17:55 CST (system sim findings adopted)

Bryan adopted the recommendations of the BATL system sim (`~/workspace/ai-collab/batl-system-sim-2026-12-06/SIM-REPORT.md`, run 2026-12-06 17:51 CST) at 17:55 CST. The findings touching this layer, and what each changed:

- **F1 (vocabulary drift):** the canonical chain is declared in the Class A section and in the composition section above — A → ADVANCE at classification; USE is the employment that follows integration; PROMOTE (2026-11-27) is the word ADVANCE subsumes. *Replaced:* the unqualified "home of PROMOTE" mapping, which let three disposition words compete for one class.
- **F2 (Class F had no classifier disposition):** an F-classified object is carried in the classifier at REFINE (instrument), held at its pre-run state. *Added* to the Class F disposition above; FLAG remains this layer's word for the correction act itself.
- **F5 (exceedance ambiguity):** an exceedance is mapped evidence and may satisfy a declared upgrade criterion that names it; it upgrades nothing by itself. *Added* to the gate section above.
- **F6 (repeat Class F):** a second consecutive Class F on the same object escalates to ASK BRYAN automatically. *Added* to the Class F section above.

Findings F3 and F4 amend the Full System Classifier and its companion criteria spec, not this layer; they are recorded there.

## Amendment — 2026-12-06 18:00 CST: integration (the meaning step in this layer's flow)

**Directive (Bryan, 2026-12-06 18:00 CST):** "integrate all and sim." Record: `~/workspace/ai-collab/batl-integrated-system-2026-12-06/INTEGRATION.md`.

Under the canonical integrated pipeline (intake → axes → change-class pre-check → gate → **map → meaning record → failure classification** → capability envelope → disposition → earned-upgrade automation → boundary check), this layer's flow reads: an outcome admitted by the gate is stored as a map (side / difference / reason); a **meaning record** is assigned under the Deviation Meaning Layer (`~/workspace/ai-collab/batl-deviation-meaning-layer-2026-12-06.md`); only then does this layer classify. Accordingly, this layer's **evidence rule is extended**: every classification states what departed, where, by how much, which class's test it meets — **and what the departure meant**, citing the meaning record. *What this replaces:* this spec previously described classification as running directly off the map (the evidence rule named side / difference / reason only, and the meaning step appeared nowhere in this layer's own flow, though the Deviation Meaning Layer's spec already required the citation). No class test, disposition, or standing example is changed by this amendment.

## Amendment — 2026-12-06 18:13 CST: the REFINE ruling, and a consistency correction

**The REFINE ruling (Bryan, 2026-12-06 18:13 CST):** "REFINE (object) and REFINE (instrument) are two terms." This layer's Class F usage already reads REFINE (instrument) throughout (the held state; FLAG remains the correction act) and is unchanged in substance; the classifier spec's §4 table now reads REFINE (object) for its distinct sense. Unqualified REFINE is not a term of the system. The dictionary's CONTESTED entry is resolved into the two canonical entries (`~/workspace/ai-collab/batl-dictionary-2026-12-06/DICTIONARY.md`).

**Consistency correction (separate line item — from the dictionary check, not part of the ruling):** the Class A section's relation bullet read "Class A is the home of PROMOTE," contradicting the F1 amendment above, which records that the unqualified "home of PROMOTE" mapping was *replaced*. The bullet is corrected to the canonical chain (Class A → ADVANCE; USE follows integration; PROMOTE subsumed), and DEMOTE's placement (on the imported expectation, never the subject) is carried in the corrected bullet. The replaced phrasing is preserved in this note as provenance.

## Labels

- The taxonomy and its gate are an adopted house rule (2026-12-06), ESTABLISHED as procedure by Bryan's directive.
- The standing examples are ESTABLISHED record (run reports of 2026-12-06, full precision, in their folders).
- The payoff claim — that classifying failures measurably improves the program's decisions over unclassified verdicts — is HYPOTHESIS, carried as one, testable only by use.
- The name is provisional (see Status above), pending Bryan's own naming.
