# The BATL Dictionary

**Built 2026-12-06**, under Bryan Houk's directive (18:07 CST): "give it a dictionary" — and his addition the same minute: "so it understands latitude."

One canonical definition per term, in one place, that the classifier, the sim, and every spec answer to. Every entry carries its **LATITUDE**: the scope inside which the definition holds, and the boundary beyond which the term must not be extended — a definition without its latitude is only half a definition. The machine-readable twin is `dictionary.json` in this folder, generated from the same source (`build_dictionary.py`); no term stands in one file that is not in the other.

**STATUS** is CANONICAL, PROVISIONAL (the name itself is Bryan-pending — he names his layers), or CONTESTED (two governing texts define the term differently in substance; both definitions are stated and the conflict is flagged for Bryan's ruling — never silently picked). Corrections enter by Water Layer amendment: shown with evidence, logged with what they replace.

**Entries: 98**

**Amendment — 2026-12-06 18:13 CST (Bryan's ruling).** REFINE stood as this dictionary's one CONTESTED entry — the classifier's object sense against the Class F instrument sense, the target of the refinement differing between them. Bryan ruled: "REFINE (object) and REFINE (instrument) are two terms." The joint entry is replaced by the two canonical entries under those names; the CONTESTED flag is removed; unqualified REFINE is not a term of the system. Both contested senses are carried in the two new entries' definitions and SOURCE lines, and the ruling is recorded in `~/memory/2026-12-06.md`.

**Amendment — 2026-12-06 20:00 CST (Bryan's directive).** EXTENSION LADDER is added (98 entries): the pipeline component Bryan directed the evening the dispersion map returned an exhausted space — when a map's ceiling sits below its bar with its space provably exhausted, the ladder climbs new construction vocabularies instead of stopping at the rework note. Spec and first run: `~/workspace/ai-collab/batl-extension-ladder-2026-12-06/`.

## LATITUDE

**Definition.** The declared scope of application of a term, claim, or result: the jurisdiction, conditions, and scale inside which it holds — and the boundary beyond which it must not be extended.

**NOT THIS.** Not vagueness or wiggle room: latitude is a boundary, stated exactly, and extending past it is an error the record can catch.

**SOURCE.** Bryan's directive, 2026-12-06 18:07 CST (dictionary addition); principle already standing in the stack (event-local φ; per-run criteria; per-object envelopes).

**STATUS.** CANONICAL

**LATITUDE.** Applies to every term, claim, and result in the system; it is itself unbounded because it is the rule that states bounds.

## DICTIONARY

**Definition.** This file and its machine-readable twin: the canonical vocabulary of the integrated BATL system — one definition per term, in one place, that the classifier, the sim, and every spec answer to.

**NOT THIS.** Not a glossary of convenience: a term used outside its dictionary definition is drift, and drift is detectable only because this authority exists.

**SOURCE.** Bryan's directive, 2026-12-06 18:07 CST; built after system-sim finding F1 (vocabulary drift).

**STATUS.** CANONICAL

**LATITUDE.** Governs vocabulary across the BATL / BryGemi system texts; it does not govern ordinary English outside them.

## FRAME LAYER

**Definition.** The stack's premise discipline: inventory the load-bearing premises first and label each ESTABLISHED, HYPOTHESIS, or UNRESOLVED before anything computes on it; a label travels with every downstream use.

**NOT THIS.** Not a conclusion layer: it labels premises, it does not settle them.

**SOURCE.** BATL stack skill, 'Label before you compute' (standing; BryBot methodology adopted 2026-10-10).

**STATUS.** CANONICAL

**LATITUDE.** Holds at the premise stage of any work in the system; labels earned elsewhere (measurement, derivation) still enter through it.

## TRUE RITE

**Definition.** The stack's precision hygiene: never round an intermediate value, carry full precision and exact ratios to the last step, label every fitted constant as a fit, and never present close-to as equal-to.

**NOT THIS.** Not Bryan's invention: it is standard mathematical precision practice, named by him to force compliance (attribution matters to him).

**SOURCE.** BATL stack skill, 'Keep True Rite precision'; BryBot methodology adopted 2026-10-10.

**STATUS.** CANONICAL

**LATITUDE.** Holds for every computation and every reported number in the system, on every engine; the achievable precision stops at the running machine's grain (machine-limit example).

## WATER LAYER

**Definition.** The correction layer (Bryan's name for it: the layer of Bruce Lee): nothing is carved in stone — a demonstrated correction, shown with its numbers and logged with what it replaces, beats any standing directive, rule, or prior ruling, including Bryan's own.

**NOT THIS.** Not license to drift: what stays hard is the discipline (labels, full precision, null tests, honest verdicts); only the form is soft.

**SOURCE.** Bryan's directive, adopted 2026-11-17; BATL stack skill, Water Layer section.

**STATUS.** CANONICAL

**LATITUDE.** Governs how every other rule, classification, and definition in the system is held — firmly, and revisably on evidence. It does not override per-message approval for external acts.

## PLUMB LINE

**Definition.** The stack's flag-and-sort accountability structure: results are mapped with mandatory accountability fields and sorted by what kind of thing they are, so a verdict never travels without its coordinates.

**NOT THIS.** Not a grading machine: it maps and sorts; the map, not the grade, is its storage form.

**SOURCE.** Layered-framework work of 2026-11-27; BATL stack skill (map section; Triad references).

**STATUS.** CANONICAL

**LATITUDE.** Holds for result accountability inside BATL; its map coordinates (ORIGIN / BOUND / SOURCE / END) apply to bar-measured outcomes.

## TRIAD

**Definition.** The Plumb Line's three-seat adjudication form inside BATL: three seats hold a question between them — the verdict lives in the relationship between the seats, so one seat's drift cannot take the whole (Braid Layer rationale, 2026-12-04).

**NOT THIS.** Not a completed deliberation: the Triad's vote logic is sim-verified, but no full Triad deliberation run has ever occurred — never claim one has.

**SOURCE.** BATL stack skill, Braid Layer section ('Why the triad', 2026-12-04); layered-framework sim 2026-11-27.

**STATUS.** CANONICAL

**LATITUDE.** Its verified latitude is the vote-logic simulation; deliberative use is outside its earned envelope until a run earns it.

## TIME LAYER

**Definition.** The layer that makes truth time-indexed: every material claim carries its interval (true-from; standing, or true-until with date, superseding event, and replacement), every run and record is stamped, and event/message/publication/retrieval time are never substituted for one another.

**NOT THIS.** Not a physics claim about time: it is bookkeeping about truth's lifespan (the position-coupling question stays UNRESOLVED).

**SOURCE.** Adopted 2026-12-02, Bryan's directive; BATL stack skill, Time Layer section; time-awareness skill.

**STATUS.** CANONICAL

**LATITUDE.** Holds for every claim and record in the system; claims with known movement mechanics (balances, statuses, deadlines) carry a supersession watch inside it.

## CHANGE CLASS

**Definition.** The Time Layer's recognition rule: a claim that was true when it was made and has been overtaken by events is a change, not an error — record what was true, when it stopped, and what replaced it, and disposition it UPDATE TO CURRENT.

**NOT THIS.** Not an excuse for errors: a claim wrong when written is an error, and stays one.

**SOURCE.** Adopted 2026-12-02/03; BATL stack skill (Time Layer; verification passes); classifier change-class pre-check (F3, 2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Applies at the change-class pre-check, before the gate: a true-when-made claim never reaches failure classification.

## PORTABILITY LAYER

**Definition.** Layer 8 — Portability Awareness (adopted 2026-12-04): platforms share work in fragments, so collaboration moves in self-contained documents that carry their own context, labels, and provenance; the unit of attention is the entirety of the work, never the latest slice.

**NOT THIS.** Not a file-format preference: it is the rule that a handoff must be readable cold by whoever receives it, because anything not separately shared is gone to them.

**SOURCE.** Bryan's directive, 2026-12-04; BATL stack skill, Portability Layer section; record at skillsets-report-2026-12-03/LAYER-8-PORTABILITY-AWARENESS.md.

**STATUS.** CANONICAL

**LATITUDE.** Holds for every transfer of work between people, sessions, or AI systems; the on-person archive remains the master record inside its latitude.

## BRAID LAYER

**Definition.** The path-held coherence layer (adopted 2026-12-04): a claim is what its provenance path made it — identity by path, coherence held in the relationships between parts rather than in any single point, so drift arrives visible against the path and the claim can be read true at its destination.

**NOT THIS.** Not a promise of no drift: it promises drift will be visible and the function recoverable on rejoining, not that surroundings never change a copy.

**SOURCE.** Bryan's directive, 2026-12-04; BATL stack skill, Braid Layer section; record at batl-braid-layer-2026-12-04/LAYER.md.

**STATUS.** CANONICAL

**LATITUDE.** Holds for identity and provenance of every object in the system; its payoff claim (measurably reduced drift) is HYPOTHESIS inside it, testable only by use.

## FAILURE CLASSIFICATION LAYER

**Definition.** The layer that classifies bar-measured outcomes into Class R (REWORK), Class A (ADVANCEMENT), or Class F (FALSE FAIL / IMPASSE) — each with its evidence and disposition — before any action follows the verdict word.

**NOT THIS.** Not a verdict layer: it never sees outcomes without a pre-declared bar (those are data points), and a classification is not a verdict on the whole project.

**SOURCE.** Bryan's directive, 2026-12-06 17:40 CST; spec: batl-failure-classification-layer-2026-12-06.md.

**STATUS.** PROVISIONAL

**LATITUDE.** Name provisional until Bryan names it. Jurisdiction: outcomes measured against pre-declared bars, after the map and the meaning record, inside the canonical pipeline.

## FULL SYSTEM CLASSIFIER

**Definition.** The single intake through which every object in the BATL / BryGemi system passes — claims, results, components, constructions, methods, routes, artifacts, decisions — each receiving a classification record, testing to its ends, and a capability envelope with one disposition.

**NOT THIS.** Not a classifier of people or private life: it classifies the work only. A classification ending in a label alone is filing; this one ends in a capability envelope.

**SOURCE.** Bryan's directive, 2026-12-06 17:42 CST; spec: batl-full-system-classifier-2026-12-06.md.

**STATUS.** PROVISIONAL

**LATITUDE.** Name provisional until Bryan names it. Scope: every object inside the system, from intake to disposition; external acts stay outside its authority (automation boundary).

## DEVIATION MEANING LAYER

**Definition.** The layer that assigns each deviation its meaning for the specific run that produced it — from the run's context (quantity, target form, direction of goodness, tolerance scales, stage, attribution) — between the map and failure classification.

**NOT THIS.** Not a classification layer: it assigns meaning, never a class or a disposition; a meaning never auto-classifies.

**SOURCE.** Bryan's directive, 2026-12-06 17:57 CST; spec: batl-deviation-meaning-layer-2026-12-06.md.

**STATUS.** PROVISIONAL

**LATITUDE.** Name provisional until Bryan names it. Holds for every deviation that will be classified or cited as upgrade evidence; where run context is missing, its output is UNRESOLVED and downstream proceeds flagged.

## CANONICAL PIPELINE

**Definition.** The one order in which the integrated system's steps run: intake → axes → change-class pre-check → gate → map → meaning record → failure classification → capability envelope → disposition → earned-upgrade automation → boundary check, with the Water Layer correction path behind every step.

**NOT THIS.** Not a suggestion: a text that states the flow in a different order is a discrepancy to be wired or flagged, as the 2026-12-06 integration did.

**SOURCE.** Integration record, 2026-12-06 18:00 CST (Bryan's 'integrate all and sim'); batl-integrated-system-2026-12-06/INTEGRATION.md.

**STATUS.** CANONICAL

**LATITUDE.** Holds identically in the classifier spec, the Failure Layer spec, the Meaning Layer spec, and the skill; run-side segments of it may be quoted only as segments, labeled as such.

## ESTABLISHED

**Definition.** Frame Layer label: the premise is settled for the work at hand — by measurement, derivation, verified record, or Bryan's adopted directive (for procedures) — and may be computed on without a hypothesis rider.

**NOT THIS.** Not 'true forever': an ESTABLISHED claim still carries its truth-interval and can be corrected under the Water Layer.

**SOURCE.** BATL stack skill, 'Label before you compute'; classifier spec Axis 1.

**STATUS.** CANONICAL

**LATITUDE.** Holds inside the jurisdiction and conditions the settling evidence covers; a procedure is ESTABLISHED as house rule by directive, which is a different ground than a measured fact and is recorded as such.

## HYPOTHESIS

**Definition.** Frame Layer label: a claim carried as a generating premise or payoff claim, not settled; it must travel with every result computed on it, and nothing built on it may be presented as more.

**NOT THIS.** Not a dismissal: hypotheses are how the system reaches new ground — the AI working rule keeps the empirical record a witness, not a veto — but the label is never dropped in transit.

**SOURCE.** BATL stack skill (Frame Layer; Braid Layer labels); classifier spec Axis 1.

**STATUS.** CANONICAL

**LATITUDE.** A hypothesis about physical correspondence cannot be upgraded on model-internal evidence; it needs a declared test in the jurisdiction the claim is about.

## UNRESOLVED

**Definition.** Frame Layer label: the question is open — the support may exist unseen, the test unreached, or the context incomplete — and the record says so instead of filling the gap with a story.

**NOT THIS.** Not a failure and not a verdict: an UNRESOLVED item is a named open edge, distinct from UNVERIFIABLE (whose settling record is missing).

**SOURCE.** BATL stack skill ('Mark a claim UNRESOLVED, not failed'); Deviation Meaning Layer (missing context → meaning UNRESOLVED).

**STATUS.** CANONICAL

**LATITUDE.** Holds until evidence, context, or a directive resolves it; it caps any envelope or upgrade that would implicitly claim past it.

## UNVERIFIABLE

**Definition.** Verification label: the record that would settle the claim is missing, so the claim cannot be checked — and it stays UNVERIFIABLE, never upgraded by narrative, explanation, or repetition.

**NOT THIS.** Not 'probably true' and not 'false': it is a statement about the record, not about the world.

**SOURCE.** Verification-pass discipline (2026-12-02 handoff); classifier spec Axis 2 (evidence state: unverifiable).

**STATUS.** CANONICAL

**LATITUDE.** Holds exactly as long as the settling record is missing; the moment the record exists, the claim is checked, not believed.

## EVIDENCE STATE

**Definition.** Classifier Axis 2: how an object's content is backed — measured (an instrument or hardware returned it), modeled (a simulation or computation produced it), derived (it follows by stated steps from labeled inputs), asserted (stated, with the stater named), or unverifiable (the settling record is missing).

**NOT THIS.** Not a confidence score: it names the kind of backing, and a stronger kind is never claimed than the backing the object actually has.

**SOURCE.** Classifier spec §2, Axis 2 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Read per object and per jurisdiction: one object can be measured on one axis and asserted on another, and the record says both.

## MAP (NOT THE GRADE)

**Definition.** The storage doctrine for outcomes: the record stores the map — side, difference, and reason — instead of a one-bit grade; HIT / MISS survive only as shorthand read off the map.

**NOT THIS.** Not a ban on the words hit and miss: it replaces them as storage, not as vocabulary (the 2026-11-27 replacement-words item was closed this way).

**SOURCE.** Adopted 2026-12-02, Bryan's directive (brainstormed with Grok); BATL stack skill, map section.

**STATUS.** CANONICAL

**LATITUDE.** Holds for every outcome recorded against a bound, in every layer; a difference with no identified reason is stored labeled UNRESOLVED.

## SIDE

**Definition.** Map coordinate: which side of the pre-declared criterion the result fell on.

**NOT THIS.** Not a verdict: side without difference and reason is a grade wearing a map's clothes.

**SOURCE.** Map doctrine, 2026-12-02; BATL stack skill.

**STATUS.** CANONICAL

**LATITUDE.** Meaningful only against the criterion declared for that run.

## DIFFERENCE

**Definition.** Map coordinate: the signed offset between the result and its criterion, at full precision, never rounded for storage.

**NOT THIS.** Not an absolute value and not a rounded summary: the sign carries the direction, and the precision carries the evidence.

**SOURCE.** Map doctrine, 2026-12-02; True Rite.

**STATUS.** CANONICAL

**LATITUDE.** Holds at the precision the running machine actually holds; below the machine's grain there is no difference to record (NOISE-CONSISTENT).

## REASON

**Definition.** Map coordinate: what produced the difference — identified, it travels with the number and the next run starts from it; unidentified, it is stored as a difference labeled UNRESOLVED.

**NOT THIS.** Never a story written to fill the gap: a reason is identified from evidence or it is not claimed.

**SOURCE.** Map doctrine, 2026-12-02; BATL stack skill.

**STATUS.** CANONICAL

**LATITUDE.** Holds forward: a reason governs the next run's starting point until a correction replaces it under the Water Layer.

## ORIGIN / BOUND / SOURCE / END

**Definition.** The four HIT/MISS coordinates the map completes: ORIGIN (where the claim or run came from), BOUND (the declared criterion — side and difference are BOUND made quantitative), SOURCE (what produced the outcome — the reason, carried forward), END (where the outcome terminates: its disposition and reach).

**NOT THIS.** Not four separate verdicts: they are one outcome's coordinates, read together.

**SOURCE.** Layered-framework terminology §4.5 (2026-11-27); map section of the skill (2026-12-02).

**STATUS.** CANONICAL

**LATITUDE.** Apply to bar-measured outcomes and mapped results; a data point carries ORIGIN and SOURCE but no BOUND, which is exactly why it cannot be a miss.

## PRE-DECLARED BAR

**Definition.** A criterion, trajectory, or threshold declared before the run it governs, against which an outcome may be measured, classified, or judged.

**NOT THIS.** Not a target invented after the run, and never a bar moved mid-run to rescue a result; correction happens between runs, with the reason logged (criteria doctrine, 2026-12-04/05).

**SOURCE.** Criteria doctrine, 2026-12-04/05; Failure Classification Layer gate; classifier spec §3.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: one bar governs only the run it was declared for; the next run needs its own declaration or an explicit carry-over in the record.

## CRITERIA DOCTRINE

**Definition.** The standing rule for bars: declared before runs, fixed for the run they govern ('held in the record, not in motion'), correctable only between runs when a demonstrated reason aligns with the truth — shown with its numbers and logged with what it replaces.

**NOT THIS.** Not immovability: an immovable criterion would strand the system at an impasse; the record is what lets a bar be both fixed during a run and alive across the program.

**SOURCE.** Bryan's refinements, 2026-12-04 and capstone 2026-12-05; BATL stack skill, MISS refinement section.

**STATUS.** CANONICAL

**LATITUDE.** Applies to every bar, selection criterion, and upgrade criterion in the system, including the criteria in the per-type criteria spec itself.

## DATA POINT

**Definition.** A reading taken with no pre-declared bar or trajectory against it: neither hit nor miss, only a fact about a measurement — classified as an object, never dressed as a verdict.

**NOT THIS.** Not a failed result and not raw material for a post-hoc failure: no data point may be promoted into a failure by narration after the fact.

**SOURCE.** MISS refinement, Bryan, 2026-12-05; Failure Classification Layer gate.

**STATUS.** CANONICAL

**LATITUDE.** Holds until a future run declares a bar the reading can honestly be measured under — and then only that future run's outcomes are measured, not this one retroactively.

## PASS

**Definition.** An outcome that meets its pre-declared bar, or a checked claim that matches its baseline in a verification pass; in both cases the bar and the baseline are named in the record.

**NOT THIS.** Not 'good in general': a pass is relative to the declared bar it met, at the size it met it.

**SOURCE.** Verification-pass discipline (2026-12-02); run records throughout.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the bar, run, and conditions named in its record — a pass under one calibration or scale does not transfer to another without a new run.

## EXCEEDANCE

**Definition.** An outcome above its mark in the good direction: recorded as exceeding — above the mark — sized as a map difference, and carrying a meaning (usually MARGIN or OVERSHOOT) assigned by the Deviation Meaning Layer.

**NOT THIS.** Never a fail of any class (Bryan's wording doctrine, 2026-12-06), and never by itself an upgrade: it may satisfy only a declared criterion that names it — after the meaning layer, names its meaning (F5).

**SOURCE.** Bryan, 2026-12-06 17:37 CST; Failure Layer gate; classifier Amendment (F5 adopted 17:55 CST).

**STATUS.** CANONICAL

**LATITUDE.** Holds per run: an exceedance's size and meaning are read against that run's tolerance scales, not carried to the next run as standing credit.

## DEFICIENCY

**Definition.** An outcome below its declared mark, sized as a map difference; what it is — in-transit reading, noise, environment-bound shortfall, true shortfall, or criterion signal — is decided by its meaning record, not by its sign.

**NOT THIS.** Not a synonym for failure: most deficiencies are not failures at all, and none is one until the Failure Classification Layer's test says so.

**SOURCE.** Deviation Meaning Layer, 2026-12-06; MISS refinement, 2026-12-05.

**STATUS.** CANONICAL

**LATITUDE.** Holds per run and per stage: a deficiency read mid-trajectory and the same number read at an endpoint are different objects with different meanings.

## MISS

**Definition.** A departure from a predefined planned trajectory — a path or target declared in advance, which the run then departed from. Only a pre-declared trajectory can be missed.

**NOT THIS.** Not any shortfall reading: a reading taken while a system is still traveling toward its target is a data point (a speedometer does not flag every mph gained while accelerating), and not every MISS is a failure — its class decides that.

**SOURCE.** Refinement, Bryan, 2026-12-05; BATL stack skill, MISS refinement section.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the trajectory declared for that run; shorthand read off the map, never a storage form.

## HIT

**Definition.** Shorthand read off the map for an outcome that met its pre-declared trajectory or bar.

**NOT THIS.** Not a storage form and not a claim beyond the map it was read from.

**SOURCE.** Map doctrine, 2026-12-02.

**STATUS.** CANONICAL

**LATITUDE.** Same latitude as MISS: the run and bar named in its map.

## BARE VERDICT

**Definition.** A verdict word — FAIL, MISS, PASS — recorded without its map, evidence, or class: one bit where the record requires coordinates. The Failure Classification Layer exists to make bare verdicts impossible downstream.

**NOT THIS.** Not shorthand: shorthand (HIT / MISS) is read off a map that exists; a bare verdict has no map under it.

**SOURCE.** Failure Classification Layer spec, Purpose (2026-12-06); mishap classes of 2026-11-27 (bare verdict among them).

**STATUS.** CANONICAL

**LATITUDE.** Applies to every verdict the system issues or stores, in every layer.

## CLASS R — REWORK

**Definition.** Failure class: a true fail — the subject itself departs from its declared trajectory and the defect is located in the construction or the model. Disposition: remove and change the defective component, then re-run; the failed run's numbers stand at full size.

**NOT THIS.** Not a project verdict: a Class R failure is a failure of a component, at a size, with a fix. Home of FIX (2026-11-27 vocabulary).

**SOURCE.** Failure Classification Layer spec, 2026-12-06 (Bryan's directive 17:40 CST).

**STATUS.** CANONICAL

**LATITUDE.** Ruled only on a bar-measured outcome whose meaning record supports it (TRUE SHORTFALL feeds its test); the class governs that component and run, not the program.

## CLASS A — ADVANCEMENT

**Definition.** Failure class: the departure exposes structure the plan did not contain — the subject is not defective; the expectation, imported law, or map was the incomplete thing. Logged as achievement/discovery with the numbers at full size, and the learning integrated.

**NOT THIS.** Not a rescued failure: nothing is reworked because nothing in the subject is broken, and the bar comparison is printed in full and unchanged. Standing precedent: Yang–Baxter in the pivot algebra (deviation exactly 273/125), ruled ACHIEVEMENT by Bryan, 2026-12-06.

**SOURCE.** Failure Classification Layer spec, 2026-12-06.

**STATUS.** CANONICAL

**LATITUDE.** The class governs the departed-from expectation's replacement; the subject's own other claims keep their own labels and ends.

## CLASS F — FALSE FAIL / IMPASSE

**Definition.** Failure class: the apparent fail is an artifact of the instrument, the criterion, or a blocked path — the subject was never truly tested, or the bar was mis-set or misread. The run's numbers stand unaltered; the instrument or criterion is corrected between runs with the reason logged.

**NOT THIS.** Not an acquittal of the subject: the subject was not tested, so nothing about it was decided — it is re-tested under the corrected setup. Home of FLAG.

**SOURCE.** Failure Classification Layer spec, 2026-12-06.

**STATUS.** CANONICAL

**LATITUDE.** In the classifier the object is carried at REFINE (instrument) held at its pre-run state (F2); a second consecutive Class F on the same object escalates to ASK BRYAN (F6) — the class's latitude is one correction cycle.

## ADVANCE

**Definition.** The disposition a Class A outcome routes to at classification: the advance is logged and integrated into the framework. Canonical chain: A → ADVANCE at classification; USE is the employment that follows integration.

**NOT THIS.** Not interchangeable with PROMOTE: PROMOTE is the 2026-11-27 word ADVANCE subsumes (finding F1, adopted 2026-12-06 17:55 CST).

**SOURCE.** Failure Classification Layer spec, Class A section and F1 amendment (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds at the classification step; it ripens into USE only after integration actually happens.

## PROMOTE

**Definition.** The 2026-11-27 disposition word for an outcome that advances the work — subsumed by ADVANCE under the canonical chain adopted 2026-12-06 (finding F1); it survives as provenance in the older records.

**NOT THIS.** Not a current synonym for ADVANCE or USE: using it as one is the vocabulary drift the dictionary exists to catch.

**SOURCE.** Dispositions of 2026-11-27; F1 amendment, Failure Layer spec (2026-12-06 17:55 CST).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: historical records dated before the 2026-12-06 unification, and quotations of them.

## FIX

**Definition.** The 2026-11-27 disposition word whose home is Class R: remove and change the defective component, then re-run.

**NOT THIS.** Not a patch over a record: FIX changes the component, never the failed run's numbers.

**SOURCE.** Dispositions of 2026-11-27; Failure Layer spec, Class R section.

**STATUS.** CANONICAL

**LATITUDE.** Holds for the defective component identified by the Class R ruling.

## DEMOTE

**Definition.** The 2026-11-27 disposition word for lowering a claim's standing on evidence; under the canonical chain it falls on the superseded expectation in a Class A ruling (the imported law is demoted, never the subject), and symmetrically on any state the earned-upgrade rule moves down on mapped evidence.

**NOT THIS.** Not a punishment and not a mood: a demotion, like an upgrade, requires mapped evidence with its why written.

**SOURCE.** Dispositions of 2026-11-27; Failure Layer spec, Class A section; classifier Amendment (symmetry rule).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the mapped record that earns it; disappointment or fashion earn nothing.

## FLAG

**Definition.** The Failure Layer's word for the Class F correction act: mark the instrument, criterion, or blocked path as the thing to correct between runs, with the reason logged, while the run's numbers stand.

**NOT THIS.** Not the object's disposition: inside the classifier, the F-classified object itself is carried at REFINE (instrument), held at its pre-run state — FLAG names the correction act, not the object's state (F2).

**SOURCE.** Dispositions of 2026-11-27; Failure Layer spec, Class F section and F2 amendment.

**STATUS.** CANONICAL

**LATITUDE.** Holds for one correction cycle; a second consecutive FLAG on the same object escalates (F6).

## ACHIEVEMENT (LOGGING CLASSIFICATION)

**Definition.** The logging classification Bryan ruled for a Class A outcome: it is logged as achievement, not fail — with the bar comparison printed in full and unchanged beside it.

**NOT THIS.** Not a relabeling to hide a miss: the numbers and the bar stay at full size; only the classification of what they mean changes, on the Class A test's evidence.

**SOURCE.** Bryan's ruling, 2026-12-06 12:19 CST (LOGGING-ADDENDUM-2026-12-06.md); BryGemi Mathematics CHAPTER.md §4.

**STATUS.** CANONICAL

**LATITUDE.** Applies to outcomes meeting the Class A test; it is a logging classification, not a disposition and not an upgrade.

## INTAKE

**Definition.** The classifier's front door: the moment an object enters the work — stated, built, measured, proposed, decided, or filed — and receives its classification record (ID, provenance path, stamp, type, handling class).

**NOT THIS.** Not triage by importance: everything in scope enters; the envelope, not the door, decides what an object is worth.

**SOURCE.** Classifier spec §1 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Scope: objects inside the BATL / BryGemi system only — never people or private life.

## CLASSIFICATION RECORD

**Definition.** The per-object record created at intake and carried forward: ID, provenance path, stamps, type, handling class, the six axes, tests-to-ends, and the capability envelope with its disposition.

**NOT THIS.** Not a label: a record with provenance, axes, and ends — a bare label without them is filing, not classification.

**SOURCE.** Classifier spec §1–§4 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Read as of its stamp (Time Layer); stale records of moving objects are re-checked before reliance.

## AXES

**Definition.** The six reads every classification record carries: (1) premise label, (2) evidence state, (3) jurisdiction, (4) maturity, (5) dependencies, (6) cost and reversibility.

**NOT THIS.** Not optional fields: a classification that cannot name its object's dependencies, or skips an axis, is incomplete.

**SOURCE.** Classifier spec §2 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Each axis is read per jurisdiction where they differ (maturity is per-jurisdiction: sim-verified and hardware-unverified can both be true).

## JURISDICTION

**Definition.** Classifier Axis 3: which layer's rules judge the object — mathematics, engineering, hardware, market, legal-record, or the hypothesis/framing layer. A claim judged in the wrong jurisdiction is a category error the classifier exists to catch.

**NOT THIS.** Not a topic label: vision material is never engineering evidence and a market route is never a mathematics verdict, whatever their subject matter.

**SOURCE.** Classifier spec §2, Axis 3; stack rule 'Respect jurisdiction'.

**STATUS.** CANONICAL

**LATITUDE.** An object keeps the jurisdiction of the claim it actually makes, not the one it would prefer to be judged in.

## MATURITY LADDER

**Definition.** Classifier Axis 4, the rung order: idea → scoped → built → sim-verified → hardware-verified → field-used. Rungs are earned in order, per jurisdiction, under the per-type upgrade criteria.

**NOT THIS.** Not a seniority scale: a method with no hardware claim never carries the hardware rung and is not deficient for lacking it.

**SOURCE.** Classifier spec §2, Axis 4; per-type criteria spec (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the jurisdiction the rung was earned in; a hardware claim is never earned on the simulator rung.

## TEST TO ITS ENDS

**Definition.** The classifier's testing rule: for each object, intended use and bars are declared before testing, then the object is probed along declared boundary axes — center, edge, null/ablation, counterexample, scale, environment ladder, precision, cost/time — each with stop conditions.

**NOT THIS.** Not open-ended testing: 'ends' are declared boundaries, and an end that cannot be reached is recorded UNREACHED with why, never narrated past.

**SOURCE.** Classifier spec §3 (2026-12-06); Bryan's directive 17:42 CST.

**STATUS.** CANONICAL

**LATITUDE.** Holds per object, per test plan; the plan's declared axes bound what 'tested' may claim.

## UNREACHED

**Definition.** The recorded state of an end that cannot be reached — no funds, no access, no instrument, no approval. It caps the capability envelope at exactly that point and blocks any upgrade that would implicitly claim past it.

**NOT THIS.** Not a gap to be narrated over: an unreached end is a fact about the system's reach, recorded like any other.

**SOURCE.** Classifier spec §3; earned-upgrade stop rule (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds until the blocking condition changes and the end is actually reached under declared bars.

## CAPABILITY ENVELOPE

**Definition.** The classifier's output per object: what it can do, under what conditions, at what confidence; what it cannot do; where it breaks, with numbers; and its one disposition.

**NOT THIS.** Not a summary or a pitch: the cannot-do and breaks-at entries are stated as plainly as the can-do entries, or it is not an envelope.

**SOURCE.** Classifier spec §4 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the conditions, calibration, scale, and jurisdiction the tests actually demonstrated — nothing outside them is inside the envelope.

## DISPOSITION

**Definition.** The classifier's closing act on an object — exactly one of USE / REFINE (object) / REFINE (instrument) / REWORK / ADVANCE / PARK / ROUTE / DISCARD / ASK BRYAN / UPDATE TO CURRENT — assigned from the capability envelope and, for bar-measured outcomes, through the Failure Classification Layer.

**NOT THIS.** Not a mood and not a grade: a disposition follows the envelope's evidence, and outcomes not measured against bars take theirs from the envelope alone.

**SOURCE.** Classifier spec §4 (2026-12-06; UPDATE TO CURRENT added by F3, 17:55 CST).

**STATUS.** CANONICAL

**LATITUDE.** One disposition at a time per object per classification; a later classification may replace it under the Water Layer, with provenance kept.

## USE

**Definition.** Disposition: employ the object for the uses inside its capability envelope. In the Class A chain, USE is also the employment that follows integration of an ADVANCE.

**NOT THIS.** Not 'use for anything': use outside the envelope's conditions is use the classification never granted.

**SOURCE.** Classifier spec §4; F1 canonical chain (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the envelope's stated conditions, confidence, and ends.

## REFINE (OBJECT)

**Definition.** Disposition: the object holds, and is polished, extended, or tightened inside its capability envelope — the object itself is what changes.

**NOT THIS.** Not REFINE (instrument): there the object is held unchanged at its pre-run state and the apparatus is what changes. Unqualified REFINE is not a term of the system (Bryan's ruling, 2026-12-06 18:13 CST).

**SOURCE.** Classifier spec §4 table (2026-12-06); split into its own term by Bryan's ruling, 2026-12-06 18:13 CST — the joint REFINE entry stood CONTESTED until the ruling (see the amendment note at the head of this dictionary).

**STATUS.** CANONICAL

**LATITUDE.** Holds inside the object's earned envelope; refinement under this term never reaches outside the conditions the classification demonstrated.

## REFINE (INSTRUMENT)

**Definition.** The state of an F-classified object: the object is held unchanged at its pre-run state while the instrument or criterion is refined between runs — the apparatus is what changes — and the object is then re-tested for real.

**NOT THIS.** Not REFINE (object): there the object itself is polished inside its envelope. Unqualified REFINE is not a term of the system (Bryan's ruling, 2026-12-06 18:13 CST). Not FLAG either: FLAG names the correction act; this term names the object's held state during it.

**SOURCE.** Failure Classification Layer spec, Class F section (F2, adopted 2026-12-06 17:55 CST); split into its own term by Bryan's ruling, 2026-12-06 18:13 CST — the joint REFINE entry stood CONTESTED until the ruling (see the amendment note at the head of this dictionary).

**STATUS.** CANONICAL

**LATITUDE.** One correction cycle: the state holds until the corrected setup re-tests the object; a second consecutive Class F escalates to ASK BRYAN (F6), so the state cannot persist by repetition.

## REWORK (DISPOSITION)

**Definition.** Disposition: a component is defective against its declared mark — remove and change it. Class R routes here; the disposition is the classifier-level act whose component-level content is FIX.

**NOT THIS.** Not a rewrite of the record: the failed run stands; the component is what changes. (The class and the disposition share the word REWORK by the F1-era texts' own usage; context — class vs disposition — carries which is meant.)

**SOURCE.** Classifier spec §4 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for the defective component named in the Class R ruling.

## PARK

**Definition.** Disposition: the object is sound or unresolved but not actionable now — carried labeled, at full size, with its ends marked (standing example: the Box, HYPOTHESIS, PARK).

**NOT THIS.** Not a discard and not a burial: a parked object keeps its labels and its route back to action.

**SOURCE.** Classifier spec §4 and worked example (e) (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds until conditions change or Bryan directs otherwise; parking upgrades nothing and hides nothing.

## ROUTE

**Definition.** Disposition: the object belongs to another jurisdiction or another person — send it there, whole, as a self-contained document under the Portability Layer (standing example: the bridge paper, ROUTE to the Richa G pitch, with the send itself ASK BRYAN).

**NOT THIS.** Not a send: ROUTE classifies the destination; the act of sending remains Bryan-approved without exception.

**SOURCE.** Classifier spec §4 and worked example (d) (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the package travels whole or the route is not executed; link chains are outside this disposition.

## DISCARD

**Definition.** Disposition: the object is demonstrated false or superseded with nothing downstream standing on it; DISCARD retires the object — never its provenance, which stays in the record.

**NOT THIS.** Not deletion: the record of a discarded object remains retrievable with its path intact (Braid Layer).

**SOURCE.** Classifier spec §4 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Barred while anything downstream still stands on the object; dependencies are checked on Axis 5 first.

## ASK BRYAN

**Definition.** Disposition: the next step is Bryan's call — a spend, a send, an approval, an irreversible move, an escalation (second consecutive Class F, F6), or a judgment the record cannot make for him. Irreversible and expensive steps route here by default.

**NOT THIS.** Not a stall: it is the boundary of the system's authority, stated as a disposition so the object waits in the open, not in a queue nobody declared.

**SOURCE.** Classifier spec §2 Axis 6 and §4; F6 escalation (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds until Bryan rules; the automation never answers its own ASK BRYAN.

## UPDATE TO CURRENT

**Definition.** Disposition, the Time Layer's on loan to the classifier: the claim was true when it was made and events overtook it — update the record to current, stating what was true, when it stopped, and what replaced it. Assigned at the change-class pre-check, before the gate; failure classification is never reached.

**NOT THIS.** Never an error and never a fail: correcting it as an error falsifies the record of when it was true.

**SOURCE.** Change class (2026-12-02/03); classifier §4 table (F3, adopted 2026-12-06 17:55 CST).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: claims with a truth-interval; it does not apply to claims wrong when made.

## HANDLING CLASS

**Definition.** Intake field: public / private / patent-sensitive / legal-record. Handling governs storage and sharing only — never the verdict: a sensitive object is classified as honestly inside the record as a public one, and a legal-record object keeps its source wording word-for-word.

**NOT THIS.** Not a softening license: handling restricts who may see a classification, never what the classification may say.

**SOURCE.** Classifier spec §1 and §5 (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for the life of the record; sharing outside the class requires Bryan's direction.

## BOUNDARY CHECK

**Definition.** The canonical pipeline's last step: the check that automation has governed internal classification only — labels, maturity, dispositions — and authorized no external act. Sends, spends, hardware runs, publications, and filings remain Bryan-approved acts.

**NOT THIS.** Not a review step that can wave an act through: it can only stop one; approval itself is Bryan's.

**SOURCE.** Canonical pipeline (integration, 2026-12-06 18:00 CST); classifier Amendment, boundary.

**STATUS.** CANONICAL

**LATITUDE.** Holds at every pipeline exit, without exception cases.

## MEANING RECORD

**Definition.** The Deviation Meaning Layer's output, attached to the map and traveling with the number: exactly one primary meaning, the run-context fields relied on, the sizing evidence at full precision, and a Frame Layer label carried by the meaning itself.

**NOT THIS.** Not an interpretation layered over the numbers: it is part of the record of the run, correctable under the Water Layer when fuller context arrives, with downstream citations re-read against the correction.

**SOURCE.** Deviation Meaning Layer spec, 'The meaning record' (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Required before a deviation is classified or cited as upgrade evidence; classification without one is incomplete.

## MARGIN

**Definition.** Meaning: an exceedance whose meaning is headroom — the result cleared its bar in the good direction, with the distance past the bar sized against the tolerance scales in play. Reported sized, never as comfort; a margin barely wider than its own measurement's uncertainty is a thin margin (standing example: C4's word circuits, ≈0.058 against the 0.05 bar).

**NOT THIS.** Not a pass to relax: the sizing is the meaning, and a thin margin says the opposite of comfort.

**SOURCE.** Deviation Meaning Layer spec, categories (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for the run and scales that produced it; a margin does not transfer to a recalibrated machine or a different scale.

## OVERSHOOT

**Definition.** Meaning: an exceedance in a direction where more is worse — risk, instability, or cost — read off the run's direction-of-goodness field.

**NOT THIS.** Not a margin with a bad attitude: without the direction-of-goodness field, no exceedance may be called good at all.

**SOURCE.** Deviation Meaning Layer spec, categories (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Decided per run by its declared direction of goodness; the same sign is MARGIN under the opposite declaration.

## SATURATION

**Definition.** Meaning: the reading sits at an instrument or ceiling limit, so the deviation measures the instrument, not the subject — it carries no information about the subject beyond 'at or past the limit.'

**NOT THIS.** Not a subject result of any class: nothing about the subject was measured past the limit.

**SOURCE.** Deviation Meaning Layer spec, categories (2026-12-06). Note: the integrated sim (2026-12-06) records SATURATION as one of two meanings with no test case yet — proven latitude is narrower than the category's definition.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the named instrument and its limit; as of the 2026-12-06 integrated sim this meaning is defined but untested (UNRESOLVED coverage, recorded in the sim report).

## NOISE-CONSISTENT

**Definition.** Meaning: the deviation lies inside the noise / grain scales in play, so no departure exists — there is nothing to classify, fix, or hunt. Standing precedent: the 2026-11-17 machine-limit example, the 2^-54 β pair.

**NOT THIS.** Not 'small enough to ignore' by eyeball: it is sized against this run's scales, which are re-derived per computation, never inherited blind.

**SOURCE.** Deviation Meaning Layer spec, categories; machine-limit example (2026-11-17).

**STATUS.** CANONICAL

**LATITUDE.** Holds at the grain of the machine that produced the reading; a finer machine re-opens the question honestly.

## IN-TRANSIT

**Definition.** Meaning: a deficiency whose meaning is that the system is still traveling toward its target — the reading measures state at a moment, not arrival. It is the run-side form of the 2026-12-05 speedometer rule, and it is a data point about position, never a shortfall.

**NOT THIS.** Not an excuse available at an endpoint: stage is a required context field, and at an endpoint the same number must find a different meaning or none.

**SOURCE.** Deviation Meaning Layer spec, categories; MISS refinement (2026-12-05).

**STATUS.** CANONICAL

**LATITUDE.** Holds only while the declared trajectory is genuinely in progress; a departure from the trajectory itself is a different object.

## TRUE SHORTFALL

**Definition.** Meaning: a deficiency beyond tolerance, at an endpoint, attributable to the subject — the subject was tested at its declared mark and fell short by a sized amount. This meaning feeds Class R candidacy; the Failure Layer still applies its own test before ruling R.

**NOT THIS.** Not a Class R ruling by itself: a meaning never auto-classifies.

**SOURCE.** Deviation Meaning Layer spec, categories (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for that subject, mark, and endpoint; environment contribution, where sized, is recorded alongside as ENVIRONMENT-BOUND cause.

## ENVIRONMENT-BOUND

**Definition.** Meaning: a deficiency attributable to the environment's limits, sized as demand vs budget — the subject's demand exceeded a budget the environment actually holds (standing example: construction depth 9,005–18,878 against a live-derived budget of 1,432 nonlocal gates at 23 qubits).

**NOT THIS.** Not an acquittal of the subject: it is a statement about fit between subject and environment, and the rework it implies (fit the budget) still belongs to the subject.

**SOURCE.** Deviation Meaning Layer spec, categories and worked example (2) (2026-12-06). Note: the integrated sim records ENVIRONMENT-BOUND as one of two meanings with no test case yet as a primary meaning — it stands in the record as a sized cause inside worked example (2).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the named environment and its budget as derived at that time; budgets are re-derived per calibration, never inherited.

## STRUCTURE SIGNAL

**Definition.** Meaning: the deviation's pattern — its exact size, sign, or scaling with a parameter — itself carries new structure the plan did not contain; the deviation is a measurement of something, not merely a miss distance. Standing example: 273/125, the largest deviation of 2026-12-06, which was the integrated Yang–Baxter law seen from the identity's side.

**NOT THIS.** Not a compliment paid to a big miss: the pattern must be stated exactly — size, location, scaling — or the meaning is UNRESOLVED. Feeds Class A candidacy; the Failure Layer still rules.

**SOURCE.** Deviation Meaning Layer spec, categories and worked example (4) (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for the pattern as stated; a pattern that dissolves under a finer check is corrected under the Water Layer, with the Class A citation re-read.

## CRITERION SIGNAL

**Definition.** Meaning: the deviation pattern indicates the bar or the target's form was mis-set — the wrong quantity, the wrong direction, a point bar where a band belonged. It feeds the between-runs criteria correction under the criteria doctrine.

**NOT THIS.** Never a mid-run bar move: the run that produced the signal is judged by the bar it ran under, in full.

**SOURCE.** Deviation Meaning Layer spec, categories (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Its actuation latitude is strictly between runs; inside a run it is a record, not a lever.

## EARNED UPGRADE

**Definition.** A label, maturity, or disposition raised only after the classification is mapped — provenance, all six axes, tests-to-ends, capability envelope — with the why written in the record from the map: tests run, bars cleared, ends reached, ends still UNREACHED, and what changed since the prior classification.

**NOT THIS.** Not an upgrade by narrative, enthusiasm, or repetition: an upgrade whose why cannot be written from the map does not happen. The rule is symmetric — downgrades and reclassifications need the same mapped evidence.

**SOURCE.** Classifier Amendment, 2026-12-06 17:46 CST (Bryan's directive).

**STATUS.** CANONICAL

**LATITUDE.** Holds inside the system's classification only; an earned upgrade never authorizes an external act (automation boundary).

## LEARNED EXPERIENCE

**Definition.** What the map is, in Bryan's words: the system's learned experience — mapped outcomes (tests run, ends found, numbers kept) that an upgrade decision stands on, turning it from a story into an educated decision. His summary of the rule in action: 'learning experience in action' (2026-12-06 17:46 CST).

**NOT THIS.** Not anecdotes the system tells about its past: experience counts only as mapped record that changes what the system may do next.

**SOURCE.** Classifier Amendment, 2026-12-06 17:46 CST; Bryan's gloss, 2026-12-06.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the mapped record itself; unmapped recollection is not learned experience in this system.

## UPGRADE CRITERIA

**Definition.** The declared-in-advance statement, per object type, of what mapped evidence an upgrade to each state requires — under the same discipline as bars: fixed for the case they govern, correctable only between cases with the reason logged. Standing defaults live in the per-type criteria spec (F4); a run's own declared criteria govern that run.

**NOT THIS.** Not a vibe about readiness: criteria not declared in advance do not exist for the automation, however reasonable they look afterward.

**SOURCE.** Classifier Amendment (2026-12-06 17:46 CST); batl-upgrade-criteria-per-type-2026-12-06.md (F4, adopted 17:55 CST).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the case or run they were declared for, under the criteria version logged with each upgrade.

## STOP RULE

**Definition.** The upgrade automation's refusal rule: if any declared criterion is unmet, or an end the upgrade would implicitly claim is UNREACHED, the automation does not upgrade and does not approximate — the object holds its state, or routes to ASK BRYAN where the missing piece is his call. A partial map earns no partial upgrade.

**NOT THIS.** Not a soft preference: it is the hard stop that keeps automation honest, and it fired in the standing record (C4's hardware-verification upgrade refused, 2026-12-06).

**SOURCE.** Classifier Amendment, 2026-12-06 17:46 CST.

**STATUS.** CANONICAL

**LATITUDE.** Holds for every automated upgrade, every type, without exception cases.

## AUTOMATION BOUNDARY

**Definition.** The boundary of the upgrade automation's authority: internal classification only — labels, maturity, dispositions. An automated upgrade to 'ready' is a classification, not a launch; sends, spends, hardware runs, publications, and filings remain Bryan-approved acts, exactly as before.

**NOT THIS.** Not a hurdle the system may route around by reclassifying an act as internal: the act's nature, not its label, decides which side of the boundary it is on.

**SOURCE.** Classifier Amendment, 2026-12-06 17:46 CST; canonical pipeline, boundary check.

**STATUS.** CANONICAL

**LATITUDE.** Holds at every pipeline exit; there are no exception cases inside the system's authority.

## GENERAL GATE (UPGRADE)

**Definition.** The four conditions every upgrade of any type must meet in addition to its type criteria: the classification is mapped; the why is written; the target state claims no UNREACHED end; and the upgrade is an internal classification only.

**NOT THIS.** Not a substitute for per-type criteria: it is the floor under all of them.

**SOURCE.** Per-type criteria spec, 'The general gate' (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Applies to every upgrade, including ones a run's own declared criteria govern.

## BRYGEMI MATHEMATICS

**Definition.** The name Bryan Houk chose on 2026-12-06 for his mathematics as a body: the Euclid/pivot algebra (rules B1–B6), the formula I = M·b²/24 with the gyro ledger, the integrated Yang–Baxter law, and the Box mapping system.

**NOT THIS.** Not a label for everything Bryan works on: it names the mathematics — BATL is the method that carries it, BryGemi the wider program.

**SOURCE.** Naming record: brygemi-mathematics-naming-2026-12-06.md; CHAPTER.md (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Holds for the body as constituted in the Pivot Chapter; later chapters extend it only by Bryan's designation, recorded the same way.

## PIVOT CHAPTER

**Definition.** Bryan's designation (2026-12-06) for the work of that day as the first chapter of BryGemi Mathematics: the pivot algebra fixed form, the formula set, the Euclid rerun verdicts, and the integrated Yang–Baxter law.

**NOT THIS.** Not a summary of the whole mathematics: it is one chapter, with its own records (Run 2, the rerun, the integration report) as its provenance.

**SOURCE.** CHAPTER.md (2026-12-06), head and §Origin.

**STATUS.** CANONICAL

**LATITUDE.** Its claims hold on the declared board and at the scales its runs tested; the chapter says itself where each result's ends are.

## PIVOT ALGEBRA (RULES B1–B6)

**Definition.** The chapter's rule set: B1 perpendicularity is primitive, local, and invariant (Postulate 4 only); B2 parallels are earned (Euclid I.28, Postulates 1–4 — existence asserted, uniqueness never, Postulate 5 never invoked); B3 no translation parallel to an axis; B4 the only motion is the pivot, rotation about a rotor's own axis; B5 identical specs at any center reproduce identical measures; B6 gyro bookkeeping (L = Iω, I = M·b²/24; counter-rotation cancels L, adds E).

**NOT THIS.** Not Euclidean geometry with a preference: it never crosses to a global claim about lines at infinity — it rotates on earned lines and reads the global structure from what returns.

**SOURCE.** CHAPTER.md §2, 'The system — Bryan's algebra, fixed form (THE FIX, 2026-12-06)'.

**STATUS.** CANONICAL

**LATITUDE.** Holds on the board as constructed (declared centers, earned parallel axes, equal-angle pivots where the law requires them); spherical-geometry parallels are a separate regime, labeled whenever the board is carried onto the sphere.

## PIVOT

**Definition.** The chapter's only motion and Bryan's shortcut between Postulate 4 and Postulate 5: rotation R_ℓ(θ) about a rotor's own perpendicular axis — where the classical road crosses to a global axiom, the pivot does not cross at all; it rotates and reads what returns.

**NOT THIS.** Not a translation and not a professor's shortcut: the professor takes no shortcut — he pays Postulate 5 openly at I.29 (Bryan's correction, 2026-12-06 11:27 CST). Attribution of the pivot as the shortcut is Bryan's.

**SOURCE.** CHAPTER.md §Origin and §2 (B4).

**STATUS.** CANONICAL

**LATITUDE.** Defined about a declared center and axis; the pair's observable is the relative phase Δθ = θ₁ − θ₂.

## EARNED PARALLEL

**Definition.** A parallel line in the pivot algebra: two lines perpendicular to the same line are parallel by Euclid I.28, proved from Postulates 1–4 — existence is earned by construction, and uniqueness is never asserted because Postulate 5 is never spent.

**NOT THIS.** Not a parallel by postulate: nothing in the system assumes how parallels behave at infinity.

**SOURCE.** CHAPTER.md §2 (B2).

**STATUS.** CANONICAL

**LATITUDE.** Holds in the plane construction of the chapter; on a sphere the axes are great-circle routes and reconverge — a separate, labeled regime.

## GYRO LEDGER

**Definition.** The pivot system's bookkeeping (B6): for each rotor, L = I·ω along the axis and E = ½·I·ω², with I = M·b²/24; across a pair, momenta add or cancel by sense while energies always add; extended by the augmented ledger (turned total, E, net signed angle, resultant fixed center / Δq) for paths.

**NOT THIS.** Not an energy source: the ledger accounts; it never creates. (Conservation is the stack-wide rule for machine claims.)

**SOURCE.** CHAPTER.md §2 (B6) and §3 (formula set); augmented ledger, §4.

**STATUS.** CANONICAL

**LATITUDE.** The ledger depends on the rotor's specs, never on the axis's length — verified to axis extension Λ = 10¹² with deviations exactly 0.

## I = M·b²/24

**Definition.** The board's moment of inertia about its altitude (pivot) axis, by strip integration: I = M·b²/24 for the rotor-triangle lamina of full base width b — declared instance I = 3M/2 at b = 6, confirmed by direct numerical integration (I/M = 1.5000000000375004 against the exact 1.5).

**NOT THIS.** Not Bryan's lost original inertial stability equation: that equation remains lost and is not reconstructed or replaced by this derivation (CHAPTER.md states this itself).

**SOURCE.** CHAPTER.md §3 (formula set; FORMULA.md, lines-first run).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: this board's lamina and axis (a principal axis by symmetry); the three centroidal moments differ by axis (Mh²/18 about a base-parallel axis, ≈2.3889M about the normal) and are not interchangeable with it.

## INTEGRATED YANG–BAXTER LAW

**Definition.** The Pivot Chapter's standing law: for equal-angle pivots P₁, P₂ about distinct earned parallel axes, the two braid words share the identical rotation part R(3θ) and their fixed centers differ by the exact offset Δq = [(u²−u+1)/(u²+u+1)]·(c₂−c₁) — Yang–Baxter holds in the turning; the ledger carries the exact placement offset. Verified classically at 50 digits and in exact rational arithmetic, on Aer, and on IBM hardware; ruled ACHIEVEMENT (Class A), not fail.

**NOT THIS.** Not bare Yang–Baxter: the bare identity does not hold in this algebra (deviation exactly 273/125 on the declared board), and full identity holds only under the derived condition θ = ±π/3 or θ = 0.

**SOURCE.** CHAPTER.md §4; INTEGRATION-REPORT.md in batl-euclid-rerun-2026-12-06/.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: equal-angle pivots on distinct earned parallel axes in this algebra; at the board angle the ratio is exactly 3/13 — a property of the board's 3-4-5 angle, not a universal constant.

## Δq (PLACEMENT OFFSET)

**Definition.** The exact difference between the two braid words' fixed centers in the pivot algebra: Δq = [(u²−u+1)/(u²+u+1)]·(c₂−c₁) — on the declared board Δq = (21/13, 0). It is a deterministic function of the word's generators: computed, never fitted, and not recoverable from Δθ alone.

**NOT THIS.** Not a correction term or a fudge: rotation part, turned total, E, and net signed angle are all blind to it (differences exactly 0), which is exactly why the augmented ledger carries it as its fourth entry.

**SOURCE.** CHAPTER.md §4 (integrated law; augmented ledger).

**STATUS.** CANONICAL

**LATITUDE.** Defined against a declared reference word and axis pair; coincident axes (d = 0) are outside the B1–B6 construction.

## AUGMENTED LEDGER

**Definition.** The integrated law's bookkeeping form: a path's record is (turned total, E, net signed angle, resultant fixed center — or Δq against a declared reference word). The fourth entry is what keeps two paths with identical ledgers and rotation parts from being conflated when their tracked arrivals differ (on the board, by 21√10/25).

**NOT THIS.** Not an optional annotation: without the fourth entry the record provably conflates distinct paths.

**SOURCE.** CHAPTER.md §4, 'The augmented ledger.'

**STATUS.** CANONICAL

**LATITUDE.** Holds for paths in the pivot algebra; carried into the bridged construction, where the grid registers hold the offset.

## GRID REGISTER

**Definition.** In the bridged braid×pivot construction: one of two 11-qubit registers that hold a placement coordinate as a quantum observable, in units of 1/125 — the Box grid made literal — so the placement offset is read back from the quantum state itself rather than loaded classically (the bridge's self-composition requirement).

**NOT THIS.** Not a classical side-table: a phase ancilla was rejected for this job because a phase is one scalar and Δq is a vector (measured in the integration sims, IA-4).

**SOURCE.** Integration folder: batl-brygemi-braid-integration-2026-12-06/ (SCOPE.md, BRIDGE.md); CHAPTER.md's law carried into the construction.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the bridged construction at its declared units and register size; the auto-adjust layer's C4 rescaling (g = 7, n = 8) is a different declared configuration of the same term, judged under its own criteria.

## THE BRIDGE (GATE-LEVEL)

**Definition.** The construction that composes placement at gate level: each paired braid–pivot generator block performs the Euclid update t ↦ R_i·t + t_i itself (rotations as three-shear decompositions over the register's ring, shifts as Draper adders), so word circuits produce their own placements and nothing classically composed is loaded. Simulator-verified 8/8; on hardware its turning sector passed and its placement sector failed at full size (Class R), whose rework is the auto-adjust layer.

**NOT THIS.** Not the loaded design it replaced: the loaded-placement baseline is the ablation the bridge is measured against, and the two are never conflated in a verdict.

**SOURCE.** BRIDGE.md / BRIDGE-REPORT.md / HARDWARE-BRIDGE-REPORT.md in batl-brygemi-braid-integration-2026-12-06/ (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the declared board, units, and register ring of its construction; its hardware latitude at full size on ibm_kingston was measured and found exceeded — that end is part of its envelope.

## AUTO-ADJUST LAYER

**Definition.** The compiler layer built as the Class R rework of the bridge's hardware placement failure: it reads the target backend's live properties, derives the depth budget from them, searches construction variants (fusion, unit scale, adder, transpiler settings) behind an exactness gate, and selects the shallowest configuration clearing the declared bar — C4 on 2026-12-06 (total CZ 3,151 vs 40,171 unadjusted).

**NOT THIS.** Not an approximator: any variant whose compiled update differs from the exact Euclid update on a reachable state is rejected by the exactness gate, never relabeled — it adjusts construction, never mathematics.

**SOURCE.** AUTOADJUST.md / AUTOADJUST-REPORT.md in batl-brygemi-braid-integration-2026-12-06/ (2026-12-06, Bryan's directives 17:20 and 17:23 CST).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the backend and calibration snapshot it read; a recalibration derives a new budget and may select differently, and that is the layer working, not drifting.

## CANONICAL START

**Definition.** The bridge/grid construction's declared starting configuration, chosen because every value is exact rational arithmetic and Run 2 reproduced it at deviation 0.0: origin O = (0, 0); axes (−7, 0), (0, 0), (7, 0); α = atan(3/4) with u = 4/5 + 3i/5 exact; board specs h = 4, p = 3, b = 6, s = 5; grid units 1/125; I = 3M/2.

**NOT THIS.** Not a universal origin: it is this construction's declared start, reproducible because it is declared — other constructions declare their own.

**SOURCE.** START.md in batl-brygemi-braid-integration-2026-12-06/ (2026-12-06).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the bridged construction and its sims; results quoted from it carry its specs with them.

## THE BOX

**Definition.** Bryan's framing premise, named by him 2026-12-06 'a quantum universe-mapping grid and precision-location telemetry guidance system for the known universe': the spherical grid from a declared center, under which braided returns triangulate our exact point within the expanding known universe — claims holding, by his own scope, 'in what the system has mapped': exact inside the mapped region, silent beyond its frontier.

**NOT THIS.** Not evidence and not a result: it is HYPOTHESIS — no run in the Pivot Chapter tests the correspondence, no claim in the mathematics depends on it, and the mathematics is not evidence for it. Quantum precision is floored by the uncertainty principle (stated to Bryan 2026-12-06 12:04 CST).

**SOURCE.** CHAPTER.md §Labels; classifier worked example (e): HYPOTHESIS, physical-correspondence axis UNREACHED, disposition PARK.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: Bryan's own scope — inside the mapped region only, and only as a framing premise; any declared correspondence test routes to ASK BRYAN before it is designed.

## φ (BATL EVENT ANGLE)

**Definition.** The BATL canon angle φ = 12.7328° (0.22222928299793399 rad) of the chain M = aJ + |b|·e^{iφ}·C: an event-local angle belonging to the event it was derived from.

**NOT THIS.** Never a universal constant, and never the golden ratio (≈1.618) — the symbol collision is guarded in the stack; in Box/grid writing the azimuth is θ, never φ.

**SOURCE.** BATL canon (MEMORY-level record; canon-amendments-2026-11-17.md); BATL stack skill, True Rite section.

**STATUS.** CANONICAL

**LATITUDE.** Latitude: one event — the event φ was derived from. Extending it to other events or to the universe is the standing example of a latitude violation.

## POSITION STAMP

**Definition.** The run-side form of the Time Layer: every run is stamped with UTC timestamp, Julian date, GMST and local sidereal angle for the run location, approximate orbital angle, and displacement since session start at the established rates — logged only, because exact reproduction is never expected (every run happens at a different position; the result is the invariant that holds under the change).

**NOT THIS.** Not a correction factor: how a corridor quantity depends on position difference — the coupling function — is UNRESOLVED, and is never fitted retroactively to a run's output.

**SOURCE.** Bryan, confirmed 2026-11-15; BATL stack skill, position stamp section (BATL-Q5).

**STATUS.** CANONICAL

**LATITUDE.** Latitude: the stamp is calculable fact (ephemeris layer, ESTABLISHED); any causal reading of position correlation is outside it until a pre-stated coupling survives a run.

## CONSERVATION LEDGER

**Definition.** The stack-wide rule for machine claims: a BryGemi machine converts and routes energy and never creates it — every machine claim is held to a ledger in which what comes out is accounted by what went in and what was spent.

**NOT THIS.** Not a metaphor when applied to machines: a claim that fails the ledger is not a machine claim the stack will carry, whatever its other merits.

**SOURCE.** BATL stack skill, 'Respect jurisdiction' (standing).

**STATUS.** CANONICAL

**LATITUDE.** Holds for every energy claim in the engineering jurisdiction; the gyro ledger is its form inside the pivot algebra.

## EXTENSION LADDER

**Definition.** The integrated pipeline's component for the exhausted-space state: when a completed map's ceiling sits below its governing bar and the mapped space is provably exhausted (every cell gated and scored), the ladder generates new construction vocabularies — one per rung — in a declared order, gates each against the exact update it must realize, scores each on the map's own recalibrated estimator with a widened out-of-space uncertainty band, places each on the map, and either escorts the first rung that reaches the bar within its band to Bryan or escalates the exhausted ladder to him with the full record.

**NOT THIS.** Not a re-tune of the exhausted space: a candidate that merely re-selects the old knobs is rejected at definition and logged. Not an authorization: the ladder is classification machinery — it never submits jobs, spends, or sends; an escorted rung is a recommendation, and hardware remains Bryan's separate approval.

**SOURCE.** Bryan's directive, 2026-12-06 20:00 CST ('code an extension ladder when it sees this'); spec and first run: ~/workspace/ai-collab/batl-extension-ladder-2026-12-06/ (EXTENSION-LADDER.md; LADDER-RUN-REPORT.md).

**STATUS.** CANONICAL

**LATITUDE.** Engages only on its exact trigger (bar present; map complete over its declared space; ceiling below the bar at its upper uncertainty bound; space declared exhausted). Its scores are predictions under the map's estimator with the widened band U_ladder = U^2 — an escorted rung is a candidate for Bryan's hardware decision, never a hardware claim.

---

*Generated 2026-12-06 by build_dictionary.py from the harvested governing texts: the BATL stack skill; the Failure Classification Layer, Full System Classifier, Deviation Meaning Layer, and per-type upgrade criteria specs; the integrated-system record; and the BryGemi Mathematics Pivot Chapter. Nothing sent or published anywhere.*
