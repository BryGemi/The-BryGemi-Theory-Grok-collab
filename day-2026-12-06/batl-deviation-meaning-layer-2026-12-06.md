# The Deviation Meaning Layer (provisional name)

**Status:** working layer, adopted 2026-12-06, Bryan Houk's directive.
**Name:** "the Deviation Meaning Layer" is a working name only. Bryan names his layers — the Water Layer is his name, the Bruce Lee layer is his name — and this layer's name is provisional until he gives it one. Nothing in this spec depends on the name.
**Directive (Bryan, 2026-12-06 17:57 CST, his words):** "we need a layer to recognize what exceedance or deficiency means for what is being ran" — followed at 17:58 CST by his gloss: "the more you know." The meaning of a deviation is knowable only from how much the system knows about the specific run that produced it.

## Purpose

The map doctrine (2026-12-02) stores every outcome as side / difference / reason — the signed deviation is kept at full precision and the grade is thrown away. But a stored deviation is not yet an understood one. The same signed number can be headroom or hazard, signal or grain, a defect or a discovery, depending on the run that produced it: what was being measured, what form the target took, which direction was good, what tolerance scales were in play, whether the reading was taken mid-trajectory or at the endpoint, and what the deviation is attributable to. A system that reads the number without the run will misread both directions — it will relax over an exceedance that is actually overshoot, and it will tear out a construction over a deficiency that is actually the machine's grain. This layer exists to assign each deviation its **meaning for that specific run** before anything downstream acts on it. Bryan's gloss is the layer's epistemics in three words: the more the system knows about the run, the more the deviation can honestly be said to mean — and where the knowledge runs out, the meaning is UNRESOLVED, in those words, not narrated over.

## Position in the pipeline

A run produces a **map** (side / difference / reason). **Before** failure classification, **before** any disposition, and **before** any use of the deviation as upgrade evidence, this layer assigns the deviation a meaning for that run. The order is fixed:

**run → map → meaning record → failure classification → disposition / upgrade-evidence use.**

Classification without a meaning record is **incomplete**. The Failure Classification Layer and the upgrade automation must cite the meaning record when they use the deviation. This layer sits **before** the F5 rule (adopted 2026-12-06 17:55 CST: an exceedance is mapped evidence and may satisfy a declared criterion that names it, and upgrades nothing by itself): F5 governs what an exceedance may be *used* for; this layer establishes what the deviation *is*, which is what lets a criterion name it intelligently instead of by its sign alone.

This layer does not classify and does not dispose. It assigns meaning; the Failure Classification Layer still applies its own tests (R / A / F), and the classifier still issues the disposition. A meaning is evidence with a name, not a verdict.

## Required run context — no context, no meaning

A meaning may be assigned only from the run's context. The required fields:

| Field | Content |
|---|---|
| **Quantity and units** | what was measured, in what units, at what precision |
| **Target form** | the declared target's shape: minimum bar / maximum bar / exact target / tolerance band / trajectory still in progress |
| **Direction of goodness** | higher-better, lower-better, exact, or in-band |
| **Tolerance scales in play** | every scale the deviation must be sized against: the declared tolerance, the noise floor / shot noise, the machine grain, the safety margin — whichever apply, each with its number |
| **Stage** | in-transit reading (the system still traveling toward its target) vs endpoint reading |
| **Source attribution state** | subject / instrument / criterion / environment / unknown — and how far that attribution is established |

**If any required field is missing, the meaning is UNRESOLVED.** Downstream classification may proceed, but it proceeds **flagged** as resting on an unresolved meaning, and no upgrade may cite the deviation as evidence until the meaning is resolved. The size of a deviation never substitutes for a missing field: a large number with no context means nothing yet, and a small one with full context can mean a great deal.

## Core rule: meaning is run-relative

**The layer reads the run, not just the number.** The same signed deviation on two different runs can carry different meanings — headroom on one, overshoot on another, grain on a third — and both readings are correct, because the meaning lives in the pairing of the number with its run context, not in the number. **The size of a deviation alone never sets its meaning.** The largest deviation of 2026-12-06 (273/125, against the Yang–Baxter identity) carried the advancement meaning; a deviation of 5.55×10⁻¹⁷ the same program carries no departure at all. Any rule of the form "bigger means worse" or "over the bar means good" is exactly what this layer replaces.

## The meaning categories

Exactly **one primary meaning** is assigned per deviation, with its evidence. (Attribution of cause is recorded in the context fields alongside it; the primary meaning is the reading the downstream layers act on.)

- **MARGIN** — an exceedance whose meaning is *headroom*: the result cleared its bar in the good direction, and the distance past the bar is sized against the tolerance scales in play. A margin is reported **sized, never as comfort**: an exceedance barely wider than the noise or proxy uncertainty in its own measurement is a *thin* margin, and the record says so.
- **OVERSHOOT** — an exceedance in a direction where more is worse: the same sign that would be margin under a higher-better target is risk, instability, or cost under the actual one. Overshoot is read off the direction-of-goodness field; without that field, no exceedance may be called good.
- **SATURATION** — the reading sits at an instrument or ceiling limit, so the deviation measures the instrument, not the subject. A saturated reading's difference from target is a fact about the apparatus's range and carries no information about the subject beyond "at or past the limit."
- **NOISE-CONSISTENT** — the deviation lies inside the noise / grain scales in play: there is no departure to explain. The standing precedent is the machine-limit example (2026-11-17): a one-binary-step discrepancy is the machine's grain showing itself, not an error, and is recognised from the example instead of hunted.
- **IN-TRANSIT** — a deficiency whose meaning is *the system is still traveling toward its target*: the reading was taken mid-trajectory, so it measures state at a moment, not arrival. This is the run-side form of the 2026-12-05 MISS refinement — a speedometer does not flag every mph gained while accelerating to the desired mph. An in-transit deficiency is a data point about position, never a shortfall.
- **TRUE SHORTFALL** — a deficiency beyond tolerance, at an endpoint, attributable to the subject: the subject was tested, at its declared mark, and fell short by a sized amount. This is the meaning that feeds Class R candidacy — the Failure Layer still applies its own test (defect located in the construction or model) before ruling R.
- **ENVIRONMENT-BOUND** — a deficiency attributable to the environment's limits, sized against them: the subject's demand exceeded a budget the environment actually holds (a depth budget derived from a live calibration, a time window, a funds limit). The sizing is part of the meaning — demand vs budget, both numbers — because an environment-bound deficiency is a statement about fit between subject and environment, not about either one alone.
- **STRUCTURE SIGNAL** — the deviation's *pattern* — its exact size, its sign, its scaling with a parameter — itself carries new structure the plan did not contain. The deviation is not merely a miss distance; it is a measurement of something. This meaning feeds Class A candidacy: the Failure Layer still applies its own test (structure the plan did not contain; the subject not defective) before ruling A.
- **CRITERION SIGNAL** — the deviation pattern indicates the bar or the target's *form* was mis-set: the wrong quantity, the wrong direction, a point bar where a band belonged. This meaning feeds the between-runs criteria correction under the criteria doctrine (2026-12-04/05) — a criterion is corrected in the record, with its reason, **between runs, never moved mid-run** to rescue the run that produced the signal.

## The meaning record (output)

The layer's product is a **meaning record attached to the map**, traveling with the number wherever the number goes:

| Field | Content |
|---|---|
| **Meaning** | exactly one primary meaning, from the categories above |
| **Context relied on** | the required run-context fields as filled for this run — the fields that were present, and any that were absent |
| **Evidence** | the sizing: the deviation against each tolerance scale in play, the attribution basis, the pattern (for STRUCTURE / CRITERION signals) stated at full precision |
| **Label** | ESTABLISHED / HYPOTHESIS / UNRESOLVED (Frame Layer), carried by the meaning itself: a meaning assigned from complete context on stated evidence is ESTABLISHED as a reading; a meaning resting on partial attribution is labeled as what it is; missing context yields UNRESOLVED |

The Failure Classification Layer cites the meaning record in its evidence (what departed, where, by how much, which class's test it meets — and now, what the departure *meant*). The upgrade automation cites it when a deviation is offered as evidence: under F5 an exceedance may satisfy a declared criterion that names it, and a criterion names a **meaning** (a sized margin, a structure signal), not a bare sign.

## How this layer composes with the standing doctrine

- **The map, not the grade (2026-12-02)** is upstream: it stores the deviation. This layer reads the stored map against its run and attaches the meaning. The map is the record of record; the meaning record is part of that record, never a replacement for the numbers in it.
- **The MISS refinement (2026-12-05)** is upstream in the other direction: it decides what may be called a miss at all (only a departure from a pre-declared trajectory). IN-TRANSIT is that rule's meaning-side form: the refinement keeps mid-trajectory readings out of the verdict vocabulary; this layer states positively what such a reading *is*.
- **The machine-limit example (2026-11-17)** is NOISE-CONSISTENT's standing precedent, and its per-computation rule carries over: the grain is re-derived per computation, never inherited blind — so the tolerance scales in a meaning record are this run's scales, read from this run's machines and instruments.
- **The Failure Classification Layer** consumes meaning records; it is not replaced by them. TRUE SHORTFALL feeds R's test, STRUCTURE SIGNAL feeds A's, CRITERION SIGNAL and SATURATION feed F's territory and the criteria-correction path — but each class is still ruled by its own test on its own evidence. A meaning never auto-classifies.
- **The F5 exceedance rule (2026-12-06 17:55 CST)** applies *after* this layer: an exceedance is mapped evidence that may satisfy a declared criterion naming it. After this layer, "naming it" means naming its meaning — a criterion written against MARGIN does not fire on an OVERSHOOT, and a bare exceedance with meaning UNRESOLVED satisfies nothing.
- **The Full System Classifier** takes a one-line pipeline amendment (dated 2026-12-06, in its spec and in the skill): meaning recognition sits between the map and failure classification in its pipeline.
- **Integration verification (2026-12-06 18:00 CST, Bryan's integrate-all directive; record: `~/workspace/ai-collab/batl-integrated-system-2026-12-06/INTEGRATION.md`):** this spec's order statement (run → map → meaning record → failure classification → disposition / upgrade-evidence use) is the run-side segment of the canonical integrated pipeline (intake → axes → change-class pre-check → gate → map → meaning record → failure classification → capability envelope → disposition → earned-upgrade automation → boundary check). The steps upstream of the map and downstream of the disposition belong to the classifier and are not restated here; the segment this spec governs reads identically in both. No text of this spec is changed by the integration.
- **The Water Layer (2026-11-17)** governs the layer itself: a meaning assignment is part of the record and can be corrected the same way — shown with its numbers, logged with what it replaces, adopted — when fuller run context arrives. A corrected meaning keeps its provenance; downstream classifications that cited the earlier meaning are re-read against the correction, and the record shows that they were.

## Worked examples (numbers from the record only)

### (1) C4's word circuits — exceedance read as thin margin

The auto-adjust selection (2026-12-06) predicted the C4 configuration's word-circuit placement survivals at **0.0582466 / 0.0576911** against the declared selection bar of **0.05** (minimum bar, higher-better). Both readings exceed the bar — by 0.0082466 and 0.0076911 — but the survivals are themselves *derived* figures, computed from a live ibm_kingston snapshot through a proxy whose own fidelity is bounded (the noisy-Aer check agreed in direction and did not reproduce magnitude). Sized against the scales in play, the exceedance is narrower than the confidence the proxy can honestly carry. **Meaning assigned: MARGIN — thin.** Not comfort, and not a pass to relax: the AUTOADJUST report's own advance prediction says the same thing in other words ("the word circuits at ≈ 0.058 are the run's real test"). An exceedance, read without this layer, invites exactly the relaxation the sizing forbids.

### (2) The bridged hardware placement sector — true shortfall, environment-bound cause

The bridged circuits on ibm_kingston (2026-12-06) returned **0 of 4,096 counts** at the exact placement sites in each deep circuit — an endpoint reading, against pre-declared bars, the deficiency total. The construction's placement demand ran at transpiled depths of **9,005–18,878** (8,334–18,058 nonlocal gates) against the environment's live-derived budget of **1,432 nonlocal gates at 23 qubits** (from the same day's snapshot: median CZ error 0.001914829780976804, median readout error 0.01080322265625) — demand over budget by roughly an order of magnitude, while shallow observables in the same jobs behaved near-ideally (discrepancy fusion return 0.9814453125). **Meaning assigned: TRUE SHORTFALL** of the construction — it is the meaning that fed the Class R ruling — **with ENVIRONMENT-BOUND recorded as its sized cause**: the shortfall is the construction's, and its size is the environment's depth budget stated against the construction's depth demand. Both halves are in the meaning, because the rework (the auto-adjust layer) follows from reading them together: same mathematics, a construction that fits the budget.

### (3) The β machine-grain pair — no departure exists

The standing machine-limit example (2026-11-17): β at φ = 12.73° printed **−0.46744770821555616**, computed **−0.4674477082155561** — a gap of exactly **2^-54 = 5.551115123125783e-17**, one binary storage step. The target form is exact; the deviation is real as a number; and sized against the tolerance scale in play — the grain of the machine that stored it — the deviation is *at* the smallest step the machine can represent. **Meaning assigned: NOISE-CONSISTENT.** No departure exists; there is nothing to classify, nothing to fix, and nothing to hunt. The meaning is what stops the hunt before it starts.

### (4) The Yang–Baxter deviation — the largest deviation carried the advancement

Against the imported Yang–Baxter identity (exact target), the pivot algebra's two braid words deviate by **2.184, exactly 273/125** — the largest deviation recorded on 2026-12-06, orders of magnitude beyond any tolerance in play, with the rotation parts identical (cos 3α = −44/125, sin 3α = 117/125) and the entire discrepancy located in placement: Δq = (21/13, 0), recovered exactly (bridged-sim readback error 2.67×10⁻⁵¹), and the deviation itself an exact rational function of the generators (Δq = [(u²−u+1)/(u²+u+1)]·(c₂−c₁), ratio exactly 3/13 at the board angle). The deviation's *pattern* — exact, fully located, lawfully scaled — is the measurement: it is the integrated law, seen from the identity's side. **Meaning assigned: STRUCTURE SIGNAL** — the meaning that fed the Class A ruling (Bryan, 2026-12-06: logged as achievement, not fail). Read by size alone, this was the day's worst "failure"; read by this layer, it was the day's largest advance. That inversion is the layer's reason to exist, in one example.

### (5) A mid-trajectory reading — in-transit, stated generically

A system is traveling toward a declared target along a declared trajectory; a reading is taken while it is still traveling, and the reading sits below the target. The target form is *trajectory still in progress*; the stage field is *in-transit*. The deficiency is real as a number and empty as a verdict: it states where the system is, not where it will arrive. **Meaning assigned: IN-TRANSIT.** The reading is stored as a data point about position (the 2026-12-05 speedometer rule: a speedometer does not flag every mph gained while accelerating to the desired mph), the trajectory continues, and only an endpoint reading — or a departure from the trajectory itself — can carry a shortfall meaning.

## Labels

- The layer's procedure is ESTABLISHED as house procedure by Bryan's directive (2026-12-06 17:57 CST), the same status as the layers it composes with.
- The worked examples are ESTABLISHED record, drawn from the run reports and standing examples named in each, at full precision.
- The payoff claim — that assigning deviations their meanings measurably improves downstream classification and upgrade decisions over reading deviations by sign and size — is HYPOTHESIS, carried as one, testable only by use.
- The name is provisional (see Status above), pending Bryan's own naming.

---

*Written 2026-12-06 in `~/workspace/ai-collab/` under Bryan Houk's directive of 2026-12-06 17:57 CST. Composes with: the map-not-grade storage rule (2026-12-02), the MISS refinement (2026-12-05), the machine-limit example (2026-11-17), the Failure Classification Layer (`~/workspace/ai-collab/batl-failure-classification-layer-2026-12-06.md`), the Full System Classifier (`~/workspace/ai-collab/batl-full-system-classifier-2026-12-06.md`), and the criteria doctrine (2026-12-04/05) — all in `~/workspace/custom-skills/batl-stack/SKILL.md`. Nothing sent or published anywhere.*
