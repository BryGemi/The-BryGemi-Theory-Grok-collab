# BryGemi Mathematics — the Pivot Chapter (a BATL component)

**Named 2026-12-06, 12:24 CST, by Bryan Houk's choice: "BryGemi
Mathematics." Designated the same minute: the work of 2026-12-06 is its
Pivot Chapter. Integrated into BATL 2026-12-06, 12:38 CST, by Bryan's
directive: "make sure all this is integrated in batl the platform and in
skillets."**

Naming record: `~/workspace/ai-collab/brygemi-mathematics-naming-2026-12-06.md`.

---

## Origin

The chapter grows out of Bryan's Euclid parallels work: Run 1
(2026-11-03/04, `~/workspace/ai-collab/euclid-parallels-derivation-2026-11-03.md`),
designated a benchmark by Bryan on 2026-12-06, and Run 2 (2026-12-06),
which re-derived the ground from 1 in two orders — triangles first
(`~/workspace/ai-collab/euclid-parallels-run2-2026-12-06.md`, carrying THE
FIX) and lines first
(`~/workspace/ai-collab/euclid-parallels-run2-lines-first-2026-12-06.md`).
Run 1's catch stands at the head of the chapter: in the classical
angle-sum derivation, the step from local right-angle facts (Postulate 4)
to global parallel behavior (Postulate 5) is the one unearned step.
Bryan's correction of 2026-12-06, 11:27 CST, governs the attribution: the
professor takes no shortcut — he follows Euclid's road and pays
Postulate 5 openly at I.29. **The shortcut between Postulate 4 and
Postulate 5 is Bryan's: the pivot.** Where the classical road crosses to a
global claim about lines at infinity, this system does not cross at all —
it rotates on lines built under Postulates 1–4 and reads the global
structure from what returns.

The same day, Bryan's audit of the morning's combined braid+chain
program found that its builds did not use this algebra at all (the
morning's addendum records the finding:
`~/workspace/ai-collab/batl-combined-pipeline-2026-12-06/EUCLID-ADDENDUM.md`).
At his directives of 11:44 and 11:46 CST the whole morning program was
rerun with this algebra in place of the morning's — the rerun whose
verdicts this chapter carries (§4).

## The system — Bryan's algebra, fixed form (THE FIX, 2026-12-06 11:28 CST)

OBJECTS. A center O (the centroid — the balance point). A perpendicular
axis ℓ through O (the never-moving perpendicular, extended without bound
under Postulate 2). A symmetric rotor-triangle on ℓ: declared instance
AH = 4, BH = HC = 3, AB = AC = 5; general specs altitude h, half-base p,
slant s = √(h² + p²), split angle α = atan(p/h). A second identical rotor
on a second axis ℓ′ beside the first, same specs.

RULES.

- **B1 (local right angle).** Perpendicularity is primitive and
  invariant; all right angles are equal (Postulate 4). This rule is
  LOCAL only — it asserts nothing about infinity.
- **B2 (earned parallels).** Two lines perpendicular to the same line
  are parallel (Euclid I.28, from Postulates 1–4). Existence of
  parallels is asserted; UNIQUENESS IS NOT — Postulate 5 is never
  invoked in this system.
- **B3 (no axial motion).** Translation parallel to an axis is
  forbidden; every axial coordinate is constant. (Bryan's motion law,
  2026-12-06 11:27 CST: "You cannot move parallel to the perpendicular;
  however, you can rotate on each's own axis.")
- **B4 (pivot only).** The only motion is rotation R_ℓ(θ) about a
  rotor's own axis. The pair's state is (θ₁, θ₂); the observable between
  them is the relative phase Δθ = θ₁ − θ₂.
- **B5 (reproduction).** Identical specs at any center give identical
  measures: geometry, I, L, E all reproduce. The system is
  center-independent.
- **B6 (gyro bookkeeping).** L = Iω along the axis, I = M·b²/24 for the
  board's lamina (b = full base width); counter-rotation cancels L and
  adds E.

DERIVED on the board (not assumed): half-turn exchange B ↔ C; the cone
of the pivot with half-angle α = atan(p/h); axial velocity component
identically zero (v = ω × r ⊥ ℓ); torque answered by precession,
τ = dL/dt, never by axial drift.

NOT CLAIMED: Postulate 5 / uniqueness of parallels; any correspondence
between this system and the physical universe (the Box premise —
HYPOTHESIS, §6); true spherical-geometry parallels (on a sphere the axes
are great-circle routes and reconverge — a separate regime, labeled
whenever the board is carried onto the sphere).

THE DIFFERENCE FROM EUCLID, one line: Euclid spends one global axiom to
make parallels behave at infinity; this system never sends anything to
infinity to be assumed — it pivots on earned lines and reads what
returns.

## The formula set (FORMULA.md, lines-first run folder)

Board: two parallel lines, infinite in both directions; between them the
symmetric rotor-triangle (altitude h, half-base p, full base b = 2p,
slant s = √(h² + p²), split angle α = atan(p/h)). Declared instance:
h = 4, p = 3, b = 6, s = 5, α = 36.86989764584402°. Postulate 5 is not
used anywhere.

- The pivot: R_ℓ(θ), axis pointwise fixed, all lengths and angles
  invariant, every point's velocity v = ω × r carrying axial component
  exactly 0.
- Moment of inertia about the altitude axis (a principal axis, by
  symmetry), by strip integration: **I = M·b²/24**. Declared instance:
  I = 3M/2 — confirmed by direct numerical integration in the run
  (I/M = 1.5000000000375004 against the exact 1.5).
- Gyro bookkeeping: **L = I·ω = (M·b²/24)·ω**; **E = ½·I·ω² =
  (M·b²/48)·ω²**. The pair on parallel axes: L_pair = (I₁ω₁ ± I₂ω₂)·n̂ —
  momenta add or cancel by sense; energies always add. Declared
  instance at unit mass, f = 1 rev/s: L = 3π, E = 3π² per rotor;
  counter-rotating pair L = 0, E = 6π².
- Stability: an external torque τ cannot slide or tip the axis; it can
  only precess it, at **Ω ≈ τ/L**. (Boundary, ESTABLISHED rigid-body
  theory: this is axle-constrained stability, as in Bryan's machines;
  the formula also displays the three centroidal moments —
  I_altitude = Mb²/24 = 1.5M, I_base-parallel = Mh²/18 ≈ 0.8889M,
  I_normal ≈ 2.3889M — so the free-body regime can be read off it too.)
  The identification of this formula as the working core of inertial
  stability in Bryan's machines is BRYAN'S STATEMENT, recorded as his.
  This formula is a derivation of 2026-12-06 on the Run 2 board; it is
  NOT Bryan's lost original inertial stability equation, which remains
  lost and is not reconstructed or replaced by it.
- Run to infinity (2026-12-06 11:40 CST; 50-digit precision; board
  scaled by k, fixed density ρ = 1, fixed ω = 2π): M = 12k² and
  I = 18k⁴ grow without bound (I = 1.8e49 at k = 10¹²), while the
  invariants hold at every scale — I/(M·b²) = 1/24 =
  0.041666666666666666667 identical at k = 1 and k = 10¹²; α =
  36.869897645844021297° unchanged; counter-rotating pair L = 0.0; the
  parallels' separation constant. The pivot returns to itself after n
  full turns with deviation 7.4097e-48 at n = 10³ and 1.3714e-39 at
  n = 10¹² at 50-digit precision (rounding residue of the large
  argument; exact in exact arithmetic).
- Bryan's addition of 2026-12-06 12:01 CST ("gyroscope the parallels to
  infinite"), verified in the rerun: the gyro ledger (I, L, E) depends
  on the rotor's specs and never on the axis's length — axis extension
  to Λ = 10¹² leaves every ledger number identical (deviations exactly
  0), while scaling the rotor grows I as k⁴. Infinite axes, finite
  exact numbers.

## The rerun — the morning's program in this algebra (verdicts)

Full record: `~/workspace/ai-collab/batl-euclid-rerun-2026-12-06/`
(FULL-REPORT-EUCLID.md, RERUN-REPORT.md, SIM-REPORT.md,
HARDWARE-REPORT.md, REFINE-REPORT.md, HARDWARE-REPORT-2.md,
RUN-MAPS-EUCLID.md; morning corpus:
`~/workspace/ai-collab/batl-combined-pipeline-2026-12-06/`). The swap:
the event object is a pivot carrying the gyro ledger, in place of the
morning's complex matrix M(φ) with its determinant field; braid
generators become pivots on the board's earned parallel axes
(A₁ = (−7, 0), A₂ = (0, 0), A₃ = (7, 0)); a path of pivots is evaluated
by its returns — final placement, relative phase Δθ, accumulated
ledger — instead of by determinants.

Classical (50-digit precision):

- Pivot field: a field of pivots is one global rigid motion iff its
  generator is constant (Maurer–Cartan curvature F = 0); the declared
  non-constant fields carry exact obstructions — π/2 (rate ramp) and
  4π² = 39.478417604357434475337963999504604541254797628963 (swirl).
  Same theorem shape as the morning's integrability result, different
  theorem (Cartan's, classical; the rerun claims the instance, not the
  theory).
- Exchanges exact (half-turn swaps, inside 1e-48 bars). The tracked
  center under [1,2] vs [2,1] separates by **exactly 14/5 = 2.8**.
- The commutator word [1,2,1⁻¹,2⁻¹] is a **pure translation of exactly
  14/5** with rotation part exactly the identity — invisible to every
  rotation readout, fully visible to placement. (The published
  plane-commutator closed form 4·sin(θ/2)·sin(φ/2)·|c − d| evaluates to
  exactly this number on this board — an exact cross-validation.)
- Combined model EC0–EC6 all PASS. Euclid-only readout: split-and-
  rejoin returns the placement to the identity (deviation < 1e-45)
  **and the ledger keeps the cost** — turned total 6α, spent E = 9πα,
  neither refunded. Ablation: placement-only readout sees the 14/5
  separation; ledger-only readout is blind to it (differences exactly
  0).
- N-center generality verified where a test exists (X4: an N = 5
  mixed-direction system — L_total = (3π, 3π, 3π) by vector sum, the
  counter-rotating pair cancelling inside the system, E_total = 15π²,
  per-center ledgers independent of N — all exact).
- What does not carry from the morning's edition (declared in the
  rerun's TRANSLATION.md): the determinant scaling sector, the tensor
  factorization / ablation identity, the |z| branch structure,
  constraint (i), anyon adjacency. Prior-art research (scoped negative
  search): the components are published and classical; **the
  combination was not found** in the searched literature.

Circuits and hardware (bars declared before every run, never moved):

- Aer: Q-E1–Q-E7 — 6 PASS, Q-E4 (the Yang–Baxter circuits) FAIL as
  predicted, outcome-law TV 0.2527629936490925, fidelity 0.9. MODELED.
- IBM hardware run 1: job **dcaq3n4o36ts73d4hud0**, ibm_kingston,
  11 circuits × 4096 shots, **14 QPU seconds — 11 of 11 checks PASS**
  (readout pair TV measured 0.072265625 against analytic 0.06; the YB
  q1-marginals agree, 0.008056640625, inside the failing joint law,
  whose full-law TV measured 0.239013671875). MEASURED.
- Refined hardware run: three jobs — **dcaq5rg6hquc73a7ud70** (8 s),
  **dcaq704o36ts73d4i5fg** (4 s), **dcaq78ko36ts73d4i620** (28 s) —
  **40 QPU seconds, 7 of 7 checks PASS** (non-collapsing return legs at
  depths 9/13/11, returns 0.9827 / 0.9705 / 0.9836; Ramsey k = 8
  deviation 0.0274, the closest call of the rerun, inside its 0.03
  bar; operator tomography distance 0.2857189426581162 against exact
  √2/5). MEASURED.
- **Totals: 54 QPU seconds across 5 jobs; instance balance 314 s
  before the rerun, 260 s remaining after.** Run maps:
  RUN-MAPS-EUCLID.md, endpoint checks 43/43 PASS.

## The integrated Yang–Baxter law

Full record: `~/workspace/ai-collab/batl-euclid-rerun-2026-12-06/INTEGRATION-REPORT.md`.
Logging classification: **ACHIEVEMENT**, per Bryan's ruling of
2026-12-06 12:19 CST (`LOGGING-ADDENDUM-2026-12-06.md` in the rerun
folder), with the bar comparison printed in full and unchanged:
against the pre-declared Yang–Baxter bar, the identity does not hold
in this algebra — placement deviation 2.184 (classical), TV
0.2527629936490925 (Aer), TV 0.239013671875 (hardware).

The exact anatomy (50-digit precision, confirmed by exact rational
arithmetic with u = e^{iα} = 4/5 + 3i/5): the two words' rotation parts
are **identical** — each turns by 3α about +ẑ, with cos 3α = −44/125
and sin 3α = 117/125 exactly. The entire disagreement is axis
placement: W[1,2,1] is a pure rotation about its fixed center
q_L = (−56/13, 0); W[2,1,2] about q_R = (−35/13, 0). The placement
offset is **Δq = (21/13, 0)**, magnitude 21/13. The recorded 2.184 is
**exactly 273/125** — the x-component of the translation-part
difference t_L − t_R = (−273/125, 189/125); |t_L − t_R| = 21√10/25,
also the tracked point's image separation. Rotation matrix, total
angle, axis direction, turned total, E, and net signed angle are all
blind to the disagreement (differences exactly 0); Δθ registers only
the axis-count asymmetry — the offset is not recoverable from Δθ alone.

The law, stated precisely:

> **Integrated Yang–Baxter law (Euclid pivot algebra).** Let P₁, P₂ be
> pivots by an equal angle θ (u = e^{iθ}) about distinct parallel axes
> through centers c₁ ≠ c₂. Then the two braid words have the same
> rotation part R(3θ) about the common axis direction, and their fixed
> centers differ by the exact offset
> **Δq = [(u² − u + 1)/(u² + u + 1)] · (c₂ − c₁)**, so that
> W₂₁₂ = T_Δq ∘ W₁₂₁ ∘ T_Δq⁻¹ and W₁₂₁⁻¹ ∘ W₂₁₂ is the pure
> translation by (R(3θ)⁻¹ − I)Δq. In words: **Yang–Baxter holds in the
> turning; the ledger carries the exact placement offset.** On the
> declared board: Δq = (21/13, 0) and the discrepancy translation is
> (−273/125, −189/125). At the board angle the ratio
> (u²−u+1)/(u²+u+1) is exactly the real number 3/13 — the 3-4-5
> structure of the board angle — and the formula was verified on an
> independent axis pair (predicted and extracted offset 42/13).

Candidates tested against bars declared in advance: rotation-sector
Yang–Baxter PASS; pure-translation discrepancy PASS; conjugacy PASS
(W[2,1,2] = T ∘ W[1,2,1] ∘ T⁻¹, verified to 5.35e-51); ledger-carried
law PASS. Generator adjustment: a DERIVED CONDITION exists — full
Yang–Baxter (placement included) holds iff (1−u)(u²−u+1) = 0, i.e.
θ = ±π/3 (a root of u²−u+1 = 0; a solution, with no significance
attached) or trivially θ = 0. No placement-only fix exists at a
non-special angle: at the board angle the deviation is exactly
39d/125 for axis separation d, zero only at d = 0 (coincident axes,
outside the B1–B6 construction).

**The augmented ledger.** The law's bookkeeping form, now part of the
chapter: a path's record is (turned total, E, net signed angle,
**resultant fixed center — or Δq against a declared reference word**).
Without the fourth entry, two paths with identical ledgers and
rotation parts are conflated though their tracked arrivals differ by
21√10/25. The offset is a deterministic function of the word's
generators (the Δq formula) — computed, never fitted.

Aer shadow of the integrated law (MODELED, labeled PARTIAL — plane
translations have no gate in the rerun's circuit vocabulary): IA-1
PASS (driven-axis marginals agree exactly, 0.01 on both words); IA-2
PASS (joint TV reproduces 0.2527629936490925 exactly); IA-3 FAIL as
predicted (the π/3 condition does not transfer to the geared circuits —
TV 0.48100952641916445); IA-4 FAIL as predicted (the circuit
discrepancy operator is not a pure phase). No IBM hardware was used in
the integration stage.

## Labels

- Board arithmetic (construction, formula, run to infinity, axis
  extension): **ESTABLISHED** — computed, scripted, saved, verified.
- Rerun classical results and the integrated law: **ESTABLISHED**;
  its Aer results **MODELED**; its hardware results **MEASURED**
  (job IDs above).
- The θ = ±π/3 condition: **DERIVED CONDITION** — a solved condition,
  stated as a solution and nothing more.
- The Maurer–Cartan compatibility theorem and the plane-commutator
  closed form are classical published mathematics; the chapter claims
  the instances computed on this board, not the theory.
- The prior-art verdict ("the combination was not found") is a scoped
  negative search result, not a proof of absence.
- **The Box correspondence is HYPOTHESIS.** The Box — the spherical
  grid from a declared center, named by Bryan 2026-12-06 "a quantum
  universe-mapping grid and precision-location telemetry guidance
  system for the known universe" — claims that this mathematics maps
  the physical universe. No run in this chapter tests that
  correspondence; it stands as Bryan's premise, awaiting its declared
  test, exactly as the morning's FULL-REPORT labels its own
  correspondence layer.
- The name and the chapter designation are Bryan's directives,
  recorded as house record (2026-12-06 12:24 CST).

## Where it lives

- This file (the chapter's record of record in BATL).
- The BATL stack skill (`~/workspace/custom-skills/batl-stack/SKILL.md`),
  section "BryGemi Mathematics — the Pivot Chapter."
- The source records: the naming record, THE FIX and the lines-first
  run (paths in §Origin), FORMULA.md, and the rerun folder
  (`~/workspace/ai-collab/batl-euclid-rerun-2026-12-06/`), with the
  morning corpus and its EUCLID-ADDENDUM.md cross-referenced above.
- The BryGemi platform package (local, not deployed as of this
  writing): one examples-feed entry, "BryGemi Mathematics named — the
  Pivot Chapter verified on IBM hardware," seeded in
  `~/workspace/ai-collab/brygemi-platform-v6/js/core/store.js`.
- The skill-set report's dated addendum:
  `~/workspace/ai-collab/skillsets-report-2026-12-03/ADDENDUM-2026-12-06.md`.

---

*Chapter written December 6, 2026, from the BryGemi archive, at Bryan
Houk's direction.*
