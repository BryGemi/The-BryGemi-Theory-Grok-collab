# Default Upgrade Criteria Per Object Type

**Status:** standing defaults, adopted 2026-12-06 (Bryan Houk's adoption, 17:55 CST, of finding F4 of the BATL system sim, `~/workspace/ai-collab/batl-system-sim-2026-12-06/SIM-REPORT.md`).
**Purpose:** the Full System Classifier's earned-upgrade Amendment requires upgrade criteria "declared in advance per object type." Before this spec, the only criteria in force were per-run declarations (C4's selection bar is the standing example). These defaults are what the automation fires on when a run has not declared its own; a run's own declared criteria, where they exist, govern that run.
**Discipline:** these criteria are fixed for the case they govern and correctable only **between cases**, with the reason logged — the criteria doctrine of 2026-12-04/05, applied to the criteria themselves. A correction never retroactively changes an upgrade already logged; the log keeps the criteria version each upgrade was judged under.

## The general gate (all types, every upgrade)

No upgrade of any object, of any type, fires unless all of these hold:

1. **Mapped.** The classification is mapped: provenance path recorded, all six axes read, tests-to-ends run along the declared boundary axes, capability envelope stated.
2. **The why is written.** The upgrade's why is written from the map: which tests ran, which bars cleared, which ends were reached, which ends remain UNREACHED, and what changed since the prior classification.
3. **No unreached end claimed.** The target state claims no end that is UNREACHED. A partial map earns no partial upgrade.
4. **Boundary.** The upgrade is an internal classification only. Sends, spends, hardware runs, publications, and filings are never automated upgrades; they remain Bryan-approved acts, and any object whose next step is one of them routes to ASK BRYAN at exactly that step.

Where a type's ladder below names a state, the general gate applies **in addition to** the type's criteria for that state.

## Claims

Claims move on the premise and evidence axes, not the maturity ladder.

- **asserted → derived:** a stated derivation exists, every step recorded, every input carrying its own premise label; the derivation is reproducible from the record alone.
- **derived / asserted → ESTABLISHED:** the claim survives an independent check — a second derivation, a cross-engine check, or a measurement — that reproduces it; a counterexample search at a declared size has been run and has not broken it; every load-bearing dependency is itself ESTABLISHED or the claim carries the dependency's label instead of its own upgrade.
- **→ hardware-verified** (claims about hardware behavior only): the quantity was measured on the hardware under bars declared before the run, reported beside its classical baseline with the deviation stated.
- A HYPOTHESIS claim about physical correspondence cannot be upgraded on internal or model-internal evidence: it requires a declared correspondence test, which routes to ASK BRYAN before it is designed.

## Results

A result is born at the evidence state its run produced; it upgrades only by being re-earned at a higher rung.

- **modeled → measured:** the same quantity, under the same declared bars, is returned by an instrument or by hardware; the deviation between model and measurement is mapped (side / difference / reason), not narrated.
- **sim-verified → hardware-verified:** a hardware run under bars declared before submission reproduces the result within its declared bars, beside its classical/simulator baseline.
- A result overtaken by events is not upgraded or downgraded: it is a **change** — UPDATE TO CURRENT (see the change-class pre-check in the classifier spec).

## Components and constructions

The maturity ladder: idea → scoped → built → sim-verified → hardware-verified → field-used.

- **idea → scoped:** function, interfaces, and dependencies are declared in writing; the jurisdiction is named.
- **scoped → built:** the thing exists — code, document, or hardware — with provenance recorded and retrievable.
- **built → sim-verified:** declared tests pass in simulation or classical computation, including a null or ablation test wherever a load-bearing part claims an effect; bars declared before the tests, none moved during.
- **sim-verified → hardware-verified:** it runs on its target hardware under bars declared before the run and meets them; the run is logged with its costs.
- **hardware-verified → field-used:** it is used in a real task outside its test harness and the outcome is recorded, whatever the outcome was.
- Where a construction claims an invariant (an exactness gate, a conservation property), that gate is one of its declared criteria at every rung it claims: a rung is not earned by a construction whose claimed invariant was not tested at that rung. (Instance on record: C4's selection bar — exactness gate G1–G3, survival bars against the live snapshot — is this rule applied per-run.)

## Methods

- **idea → scoped:** the procedure is written: inputs, outputs, order of operations, and stop conditions declared.
- **scoped → built:** the procedure exists as a usable spec or skill another operator (human or AI) could run cold.
- **built → sim-verified:** the procedure is exercised on seeded cases with expectations declared before the run, and routes them as declared. (Instance on record: the BATL system sim of 2026-12-06 is this rung for the classifier itself.)
- **sim-verified → field-used:** the procedure is applied to live work and the outcomes are recorded over that use.
- **hardware-verified** applies to a method only where the method claims machine behavior; a method with no hardware claim never carries the rung and is not deficient for lacking it.

## Routes

- **→ scoped:** destination, channel, contents, and cost are declared.
- **scoped → built:** the package exists complete — for a send, the exact wording — ready for its approval step.
- **built → ready:** internal verification passed (contents traced to their sources; the route's own rules checked). *Ready is a classification, not a launch:* the send, submission, or filing itself is Bryan-approved, always, and the route object routes to ASK BRYAN at that step without exception.
- **→ field-used:** the route was completed once — sent, submitted, filed — under Bryan's approval, and its outcome is recorded.

## Artifacts

- **→ built:** the artifact exists complete in its declared form.
- **built → verified:** an internal verification pass against its sources passes (claims traced, labels carried, numbers at full precision); the pass edits nothing it measures.
- **verified → ready:** the artifact meets its jurisdiction's outward rules (redaction, handling class, label discipline) — again, a classification, not a launch.
- **→ field-used:** the artifact is in external use (sent, published, submitted) under Bryan's approval, with the use recorded.

## Decisions

- **→ scoped:** the options and the decision criteria are declared before the decision is taken.
- **scoped → decided:** decided by Bryan, or — where the decision is an internal classification and declared criteria are met in full — by the automation under the earned upgrade rule, with the why written.
- **decided → field-used:** the decision was acted on and its outcome recorded; a decision whose outcome contradicts its criteria is reclassified on that evidence (Water Layer), never quietly forgotten.

## Jurisdiction notes

- **Mathematics:** upgrades rest on derivation and exact checks; no measurement substitutes for a proof step, and no proof step substitutes for a measurement a claim of fact requires.
- **Engineering / hardware:** the ladder's rungs are earned in order; a hardware claim is never earned on the simulator rung.
- **Market:** a route's or artifact's market state upgrades only on records (replies, submissions, payments), never on expectation.
- **Legal-record:** wording is the record; a legal-record object upgrades only on the document itself, and its classification never rewrites its source wording.
- **Hypothesis / framing:** premise upgrades out of this jurisdiction require a declared test in the jurisdiction the claim is about, routed through ASK BRYAN before design (see Claims).

## Labels

- These criteria are ESTABLISHED as house procedure by Bryan's adoption of 2026-12-06 17:55 CST.
- The payoff claim — that standing per-type criteria make the automated upgrades trustworthy at system scale — is HYPOTHESIS, testable only by use, like the classifier's own.

---

*Written 2026-12-06 in `~/workspace/ai-collab/` under Bryan Houk's adoption of the BATL system sim's findings. Companion to: `~/workspace/ai-collab/batl-full-system-classifier-2026-12-06.md` (Amendment, 2026-12-06 17:46 CST) and `~/workspace/ai-collab/batl-failure-classification-layer-2026-12-06.md`. Nothing sent or published anywhere.*
