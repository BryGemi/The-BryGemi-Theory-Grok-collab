# EXTENSION LADDER — spec

**Status:** system component, adopted 2026-12-06, Bryan Houk's directive.
**Name:** "Extension Ladder" is the name in Bryan's directive ("code an
extension ladder when it sees this," 2026-12-06 20:00 CST) — his name for
this component, carried as given.
**Directive (Bryan, 2026-12-06 20:00 CST, his words):** "code an extension
ladder when it sees this" — "this" being the state the dispersion map had
just produced: a searched construction space **exhausted** with its ceiling
below the bar. When the system sees that state, it does not stop at a rework
note. It climbs.

**Companion code:** `extension_ladder.py` in this folder (saved with its
provenance header before execution). **First run:**
`LADDER-RUN-REPORT.md` in this folder, on the dispersion map of 2026-12-06.

---

## 1. What the ladder is

The Extension Ladder is a component of the integrated BATL pipeline,
hanging off the **map** step:

**… → gate → map → [ceiling below bar AND space exhausted → EXTENSION
LADDER] → meaning record → failure classification → …**

A map that ends below its bar with room left in its space routes to
ordinary rework (Class R) inside the space — re-select, re-tune, re-run.
A map that ends below its bar with its space **exhausted** is a different
state: the record itself proves that no re-selection inside the searched
vocabulary can clear the bar, so the rework target lies **outside the
vocabulary**. The ladder is the machinery for that state: it generates,
gates, and scores **new construction vocabularies** — one per rung — in a
declared order, places each on the map, and either escorts the first rung
that reaches the bar to Bryan or escalates the exhausted ladder to him
with the full record.

The ladder is classification machinery. It engages automatically when its
trigger fires (no separate directive is needed for the climb itself, any
more than for a classification), and it authorizes **nothing external**:
no sends, no spends, no hardware runs, no publications. An escorted rung
is a recommendation record. Hardware remains a Bryan-approved act,
exactly as at every other boundary in the system.

## 2. The trigger (exact)

The ladder engages iff a completed map record satisfies **all** of:

- **T1 — a governing bar exists** for the mapped quantity (declared before
  the mapped run, unmoved since).
- **T2 — the map is complete over its declared space:** every cell of the
  space was exactness-gated, and every admissible cell carries a score
  (rejected cells carry their rejection, not a score).
- **T3 — the ceiling cell's score is below the bar**, and remains below
  the bar at the ceiling's upper uncertainty bound under the map's own
  stated instrument uncertainty.
- **T4 — the space is declared exhausted in the map record:** the map
  states that its grid is the full knob space of the vocabulary it
  searched (no unsearched combination of the same knobs remains).

When T1–T4 hold, the state is named: **the rework target lies outside the
searched vocabulary.** That is the Failure Classification Layer's Class R
with its target relocated by proof, and the ladder is where the relocated
target is pursued. If any of T1–T4 fails, the ladder does not engage;
the outcome routes through the ordinary pipeline (rework inside the
space, refinement of the instrument, or the map's own escort rule).

**First firing (of record):** the dispersion map of 2026-12-06
(`DISPERSION-MAP.md`, integration folder). Bar 0.05 per word (T1);
36 of 36 cells gated and scored (T2); ceiling
0.006942176295397702, upper bound 0.0083968688334525 — 5.95× below the
bar (T3); the grid is the full fusion × g × adder × opt space of the
auto-adjust vocabulary, and the map states the knobs are exhausted (T4).
Trigger confirmed; see `LADDER-RUN-REPORT.md`.

## 3. Rungs

Each rung is **one new construction vocabulary**: a family of
constructions outside the exhausted space. Rungs are climbed in the
order declared for the case (declared before the climb, in the run's
plan; the ladder for a case is part of that case's record and is not
edited mid-climb).

### 3.1 What qualifies as a rung

- **Outside the space, in kind.** A rung changes *how placement is
  encoded or constructed* — the representation, the primitive set, the
  register structure, or the readout structure. A rung that merely
  re-selects or re-tunes the exhausted space's knobs (a new fusion /
  scale / adder / optimization combination, a new transpiler seed, a
  layout tweak) is **not a rung**: it is a cell of the exhausted space
  wearing a new name. Such a candidate is **rejected at definition** and
  logged with the reason — the rejection is part of the ladder's record,
  not an embarrassment to be hidden.
- **The mathematics does not move.** Every rung realizes the same exact
  Euclid update. Δq = (21/13, 0) is the standing example: a rung whose
  compiled update differs from the exact update on any state in its
  declared gate domain is not an approximation of the update — it is a
  different update, and it fails the gate (§3.2).

### 3.2 Per-rung procedure

For each rung, in order:

1. **Define the vocabulary precisely** — the representation, the
   primitives, the register structure, and *why it is outside the
   exhausted space* (which axis of the old space it leaves, stated so a
   reader can check the claim).
2. **Exactness gate.** The rung's compiled update is checked against the
   exact Euclid update in exact arithmetic on the rung's **declared
   gate domain**. The default domain is the compiler's: the reachable
   trajectory states plus the affine probe triples that prove the map
   as a map (the G2 form). A rung whose construction is only defined on
   a narrower domain must **declare the narrower domain in advance**
   and carry it as its stated latitude — the gate is never quietly
   narrowed after a failure. Circuit-level correspondence is verified
   in ideal simulation on the gate domain wherever the circuit's size
   permits; where it does not, the gate states exactly which levels
   were checked (function-level exhaustive, stage-level sampled, …).
3. **Score.** The rung's best construction for each mapped circuit is
   built and transpiled against the same backend target the map used,
   and scored with **the map's own recalibrated estimator** — the same
   fitted instrument, so rung cells and map cells share one scale. A
   rung's score is its worse circuit, as a cell's score is its worse
   word. **Applicability limit, stated once here and carried by every
   rung score:** the estimator was fitted on the exhausted vocabulary's
   hardware anchors; its coefficients are effective errors of *that*
   gate mix. A new vocabulary's gate mix differs, so rung predictions
   carry **widened uncertainty**: the ladder's band is
   **U_ladder = U²** (the map's uncertainty factor, applied twice —
   one factor for the estimator's anchor fit, one for the
   out-of-space extrapolation). A rung score is reported as its central
   estimate with [÷U_ladder, ×U_ladder] bounds, never as a bare number.
4. **Place the rung on the map.** The rung's cells are appended to the
   map's frame (the map JSON gains an extension section; the original
   cells are untouched), each with side / difference / reason in the
   map doctrine's form, and floor / ceiling are recomputed over the
   extended frame.

### 3.3 Stop conditions

- **Escort:** the first rung (in declared order) whose predicted score
  **reaches the bar within its stated uncertainty** (score × U_ladder ≥
  bar) stops the climb. The ladder escorts that rung to Bryan: the
  rung's definition, gate verdict, score with its band, its map
  placement, and the hardware proposal it implies. **The ladder never
  submits jobs.** Whether the escorted rung runs on hardware is
  Bryan's separate approval, under the standing spend discipline.
- **Exhaustion:** if every declared rung is climbed and none reaches
  the bar within its band, the ladder is exhausted and the outcome
  **escalates to ASK BRYAN** with the full ladder record: every rung's
  definition, gate verdict, score, and placement; the recomputed
  ceiling of the extended map; and the sized distance that remains.
  Escalation is a result, not a failure of the ladder — it is the
  ladder's ends, reached and recorded (the classifier's UNREACHED
  discipline applies to the ladder itself).

## 4. Governance

- **Automatic engagement, no external authority.** The ladder engages on
  its trigger as classification machinery engages. Its boundary is the
  system's boundary: sends, spends, hardware runs, publications, and
  filings remain Bryan-approved acts. An escorted rung is a
  classification ("this vocabulary is the candidate"), not a launch.
- **Every rung is logged with its evidence** — definition, gate domain
  and verdict, transpiled counts, score and band, map placement —
  including rungs rejected at definition and rungs that score below
  the floor of the original map. The ladder's record is complete or it
  is not a ladder record.
- **Bars and estimators are not moved by the ladder.** The governing
  bar is the mapped run's bar. The estimator is the map's estimator.
  A rung that would need a different bar or a kinder estimator to
  reach is a rung that did not reach; any change to either is a
  between-runs act with its reason logged, outside the ladder.
- **Corrections under the Water Layer.** A rung's definition, gate, or
  score can be corrected on evidence, shown with numbers, logged with
  what it replaces; the superseded record stays as provenance.

## 5. The ladder classifies itself

- **Object:** the Extension Ladder. **Type:** component / method.
  **Jurisdiction:** the stack's own procedure.
- **Premise:** ESTABLISHED as procedure by Bryan's directive of
  2026-12-06 20:00 CST. **Evidence:** derived (this spec) and modeled
  (its first run, `LADDER-RUN-REPORT.md`).
- **Maturity:** built; exercised on one live case (the dispersion map
  of 2026-12-06). **Field ends UNREACHED:** no escorted rung has yet
  been confirmed on hardware — an escorted rung's prediction is a
  prediction, and the ladder's own payoff (that climbing vocabularies
  beats stopping at the rework note) is **HYPOTHESIS**, testable only
  by the hardware runs Bryan approves or declines.
- **Capability envelope:** *Can* — detect the exhausted-space state from
  a map record; generate, gate, and score new vocabularies on the
  map's own instrument; place them on the map; escort or escalate with
  the full record. *Cannot* — authorize or execute a hardware run;
  move a bar; certify a rung's hardware behavior (only hardware does
  that); guarantee that a vocabulary reaching the bar exists.
- **Disposition: USE** — as house procedure at the map step, with the
  ends above carried open.

## 6. The declared ladder for the first case (2026-12-06)

Declared here, before the climb (the run record is
`LADDER-RUN-REPORT.md`). The exhausted space is the auto-adjust knob
space: fusion {none, word, full} × unit scale g {1, 7} × adder
{draper, draper_shared, ripple} × transpiler opt {3, 2}, over two
two's-complement registers of n = derived(g) bits per axis, placement
realized as linear shears and separate constant adds in the Fourier
domain. The governing bar: exact-site frequency ≥ 0.05 per word
circuit (W[1,2,1], W[2,1,2]) on ibm_kingston. Rungs in declared order
— ordered by distance from the exhausted space, nearest first:

- **Rung 1 — Affine-shear placement (AS).** The translation is folded
  into the rotation's shears: the word map is realized as three
  *affine* shears (shear + offset in one primitive; the offset rides
  as phases inside the shear's already-open Fourier residency)
  instead of three linear shears followed by two separate Draper
  adds. *Outside the space because:* the old vocabulary's primitive
  set has no affine shear — its add always pays its own transform
  pair (the shared-QFT cancellation only crosses a word boundary);
  fusion in the old space composes words, never translation into a
  shear. Gate domain: the compiler's (trajectory + probe triples).
- **Rung 2 — Split-register hierarchical placement (HC).** Each axis
  register is split into a coarse (high-nibble) and fine (low-nibble)
  register; the update is computed in two exact stages — the fine
  stage an affine map over Z₁₆, the coarse stage the same map's high
  part fed by the fine stage's exact carry, accumulated through
  auxiliary registers. *Outside the space because:* the old space's
  registers are monolithic (one register per axis at one scale);
  no knob expresses a mixed-radix register structure or a
  carry-coupled two-stage arithmetic. Gate domain: the compiler's,
  with the stage function additionally verified exhaustively over the
  full Z₂₅₆² domain (the split is a bijection, so the stage
  composition is checkable everywhere, not only on probes).
- **Rung 3 — Biased-encoding reduced-modulus placement (BE).** The
  placement state is stored in **offset-binary** (biased) encoding —
  stored value = exact value + a fixed per-axis bias — on n = 7-bit
  registers (modulus 128), a width the old space's range rule forbids
  at g = 7 for its two's-complement encoding (scaled trajectory spans
  are 105 and 121 values: too wide for a signed 7-bit register,
  inside a biased one). *Outside the space because:* the old space's
  encoding is fixed two's-complement with values stored raw; the
  bias conjugation (ṽ ↦ R·ṽ + (t + B − R·B)) is a different
  representation, not a knob setting. **Declared gate domain
  (narrower, stated in advance):** every trajectory state must be
  encodable (in biased range); every per-generator update from a
  trajectory state must decode to the exact next state; the word map
  is gated on the word circuits' operational input (the origin — the
  only input the system's word circuits ever receive). The stronger
  probe-domain behavior is reported as information, not gated: off
  the reachable set the mod-128 map wraps where the exact map does
  not, and that wrap is this rung's stated latitude limit.
- **Rung 4 — Affine-shear × biased encoding (AB).** The composition
  of rungs 1 and 3: affine shears in the biased encoding at n = 7.
  Declared as a rung in its own right because the composition is a
  distinct construction (its offsets are the bias-conjugated word
  offsets folded into the shears), not a cell of any prior space.
  Gate domain: rung 3's, declared identically.

**Rejected at definition (logged, per §3.1):**

- *Rotated-lattice basis* (encode placement in (x+y, x−y)
  coordinates): the change of basis has determinant −2, not
  invertible mod 2ⁿ — states of one parity class collide. Fails
  exactness at definition; not a rung.
- *Origin-only site preparation* (prepare the known exact site
  directly, since the word circuits' input is always the origin):
  barred by the gate itself — the compiled update must equal the
  exact update on the gate domain, not merely at one input; a
  construction that hardcodes the answer is the loaded-placement
  defect the bridge design already rejected (its
  `loaded_placement_values` stands empty by design). Not a rung.
- *Successive/partial readout as a standalone vocabulary:* it changes
  neither the two-qubit count nor the dispersion mechanism — its
  only scored effect is through the estimator's per-qubit term
  (≤ ×1.05 at any plausible qubit saving). It does not qualify as a
  vocabulary that could reach the bar; it may return as a *modifier*
  on a future rung, recorded as such, never as a rung itself.

---

*Written 2026-12-06 in `~/workspace/ai-collab/batl-extension-ladder-2026-12-06/`
under Bryan Houk's directive of 2026-12-06 20:00 CST. Composes with: the
Full System Classifier (the ladder hangs off its map step), the Failure
Classification Layer (the trigger state is Class R with its target
relocated by proof), the Deviation Meaning Layer (a rung's shortfall or
reach is meaningless without its run context — rung scores cite this
spec's estimator-limit statement as part of theirs), and the dispersion
map of 2026-12-06 (the ladder's first case). Nothing sent or published
anywhere; no IBM jobs submitted by the ladder, ever.*
