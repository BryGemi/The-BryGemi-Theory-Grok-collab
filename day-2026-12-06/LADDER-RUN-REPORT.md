# LADDER-RUN-REPORT — the Extension Ladder's first climb

**Run:** 2026-12-06, on the dispersion map of 2026-12-06 (the ladder's
first live case). **Directive:** Bryan Houk, 2026-12-06 20:00 CST —
"code an extension ladder when it sees this." **Spec:**
`EXTENSION-LADDER.md` in this folder (declared before the climb).
**Code:** `extension_ladder.py` (provenance header in the file);
machine record `extension_ladder_results.json`; run log
`ladder_run.log`. **No IBM jobs were submitted** — the backend was
read read-only for the transpile target, exactly as in the map build.
The ladder never submits jobs (spec §4).

**Outcome, in one line:** the trigger fired; all four declared rungs
were climbed and gated **PASS**; the ladder raised the map's ceiling
**4.898×** (0.006942176295397702 → 0.034001829118690735); no rung
reached the bar within its stated band — the best rung's upper band
is 0.04974457699121202 against the 0.05 bar, short by a factor of
1.005135 — so **the ladder is exhausted and the outcome escalates to
ASK BRYAN** with the sized remainder in §5.

---

## 1. Trigger evidence (spec §2)

Read off `dispersion_map.json` by the code, not asserted:

| Condition | Evidence | Verdict |
|---|---|---|
| T1 — bar exists | bar = 0.05 (exact-site frequency per word, declared before the C4 run, unmoved) | PASS |
| T2 — map complete | 36 cells; the cell set equals the full fusion {none, word, full} × g {1, 7} × adder {draper, draper_shared, ripple} × opt {3, 2} product; every cell gated, every admissible cell scored | PASS |
| T3 — ceiling below bar | ceiling cell `word-g7-draper_shared-o3` (≡ C4) at 0.006942176295397702; upper bound ×U = 0.0083968688334525 < 0.05 | PASS |
| T4 — space exhausted | the grid is the full knob product (T2), so no unsearched combination of the same knobs remains; the map record states the knobs exhausted | PASS |

**Trigger fires.** The state is the one Bryan named: the rework target
lies provably outside the searched vocabulary.

**Instrument (unchanged from the map):** the recalibrated estimator
of `dispersion_map.json` — score = exp(a·N_CZ + b·Q), a =
−0.003495659063352857, b = −0.006128385305961675, fitted on the four
C4 hardware anchors; map uncertainty U = 1.2095441654253554; the
ladder's out-of-space band **U_ladder = U² = 1.4629970881145193**
(spec §3.2, declared before the climb). Transpilation: live
ibm_kingston target, seed 20261206, optimization level 3 — the map's
own settings. A rung's score is its worse word.

## 2. The rungs

### Rung 1 — AS, affine-shear placement

*Vocabulary:* the word map as three **affine shears** (shear +
offset in one primitive; offsets ride as phases inside the shears'
open Fourier residencies) instead of linear shears plus separate
Draper adds. Shear triple (s, r, τ) = (27, 27, 89) at modulus 256;
offsets — W[1,2,1]: (0, 72, 0); W[2,1,2]: (0, 45, 0) (the third
offset comes out 0 for both words: w_x − s·w_y ≡ 0 mod 256).

*Gate:* **PASS** — the composed AS map is affine-identical to R³
mod 256 with the exact word offsets (full map identity over Z₂₅₆),
and agrees with the exact rational word map at the G2 probe triple
(origin, +(125, 0), +(0, 125) in scaled units), 0 mismatches.
Circuit correspondence: ideal statevector, all 8 trajectory states
as inputs × both words — probability 1 on the compiled output
everywhere, and on the exact site at the origin. **PASS.**

*Score:* CZ 1268 / 1268, Q 17, depths 1723 / 1718 → **0.010708919972270019**
per word; rung score **0.010708919972270019**, band
[0.007319850503647588, 0.015667118736282456]. **1.543× the old
ceiling; below the bar** (upper band 3.19× short). The saving over
C3/C4 is real but small: folding the adds into the shears removes
only the y-add's transform pair — the x-register's residency must
still close around the middle shear, exactly as the build found.

### Rung 2 — HC, split-register hierarchical placement

*Vocabulary:* each axis register split 4+4 (coarse/fine nibbles);
the update computed in two exact stages — fine stage affine over
Z₁₆ into 8-bit accumulators, coarse stage fed by the fine stage's
exact carry — through auxiliary registers (41 qubits total).

*Gate:* **PASS** at the levels stated — the stage function is
verified **exhaustively** against the exact affine map on all
65,536 stored input pairs × both words (0 mismatches; the fine sum
S maxes at 203 / 208, inside the 8-bit accumulators; the carry
maxes at 12 / 13, inside 4 bits); the generalized ladder primitive
is verified against integer addition on all basis states of six
(width, coefficient) cases; stage L is verified in ideal simulation
on 12 deterministic samples × 4 row-cases (0 bad). A full-circuit
simulation is **not** among the checks — 41 qubits is beyond
statevector reach — and the rung's record says so rather than
narrating past it.

*Score:* CZ 1515 / 1515, Q 41, depths 1052 / 1040 → rung score
**0.003898406969998357**, band [0.002664671721953011,
0.005703358045392942]. **0.562× the old ceiling — placed below it.**
The nibble arithmetic is cheaper per operation, but 24 extra qubits
of accumulators and output registers cost more in the estimator's
per-qubit term and in routing than the split saves at n = 8. The
map, not the grade: HC is a real vocabulary that lands mid-map,
and its placement is the finding.

### Rung 3 — BE, biased-encoding reduced-modulus placement

*Vocabulary:* placement stored in **offset-binary** (bias B = (104,
45) per axis, the trajectory spans' minima) on 7-bit registers —
modulus 128, a width the old space's signed range rule forbids at
g = 7. Word-fusion op list in the bias-conjugated coordinates
(ŵ = w + B − R³B), Draper-shared realization.

*Gate:* **PASS** on its declared domain (spec §6, stated in
advance): all 8 trajectory states encodable; all 9 per-generator
trajectory transitions (6 forward + 3 inverse, the compiler gate's
own list) decode to the exact next state under the encoded
forward/inverse updates; the word map is exact on its operational
input (the origin); the op list is affine-identical to (R³ mod 128,
ŵ) in encoded coordinates. Circuit correspondence: ideal
statevector, all trajectory inputs × both words, probability 1 on
the compiled output. **PASS.** Latitude, stated as declared: off
the reachable set the mod-128 map wraps where the exact map does
not — the probe domain of the old gate is not representable at
this modulus, and that is this rung's boundary, carried on its
record.

*Score:* W[1,2,1] CZ 1096 → 0.0197783353805687; W[2,1,2] CZ 1056 →
0.022746550976886035; Q 15, depths 1697 / 1631. Rung score (worse
word) **0.0197783353805687**, band [0.013519053141834077,
0.02893564706952438]. **2.849× the old ceiling; below the bar**
(upper band 1.73× short).

### Rung 4 — AB, affine-shear × biased encoding

*Vocabulary:* rung 1's affine shears in rung 3's biased encoding
at n = 7 — a distinct construction, declared as its own rung.
Shear triple (27, 27, 89) at modulus 128; offsets — W[1,2,1]:
(0, 57, 2); W[2,1,2]: (0, 30, 2).

*Gate:* **PASS** — rung 3's encoding gate (shared, above) plus
affine identity of the AB composition in encoded coordinates for
both words; circuit correspondence in ideal statevector on all
trajectory inputs, probability 1 throughout.

*Score:* CZ 941 / 941, Q 15, depths 1451 / 1453 → **0.034001829118690735**
per word; rung score **0.034001829118690735**, band
[0.023241214486975907, **0.04974457699121202**]. **4.898× the old
ceiling — the extended map's new ceiling.** Against the bar: the
central estimate is 1.470509× short; the upper band is **1.005135×
short** — the closest any construction in either space has come,
and under the declared escort rule (score × U_ladder ≥ 0.05) it
does **not** reach. The rule was declared before the climb; the
record does not move it after.

## 3. The extended map

The rung cells are appended to `dispersion_map.json` as its
`extension_ladder` section (the 36 original cells untouched;
`ladder_map.json` in this folder carries the same section).
Recomputed over the extended frame:

- **Floor (unchanged):** `none-g1-ripple-o3` — 1.9608004627786318e-19.
- **Ceiling (extended):** `ladder-ab` — **0.034001829118690735**
  (was 0.006942176295397702; the ladder raised it ×4.897863).
- Placement order of the new cells: AB (0.034001829118690735) >
  BE (0.0197783353805687) > AS (0.010708919972270019) > old ceiling
  (0.006942176295397702) > HC (0.003898406969998357).

## 4. Build record — the gates caught the ladder's own defects first

Three defects in this build's first implementation were caught by
the gates **before any scoring**, and fixed between the check and
the climb (the discipline working on the ladder itself):

1. The AS gate's first probe set applied the word map at every
   trajectory state — a domain the compiler's G2 never claimed
   (word-fused segments probe at their base). Corrected to mirror
   G2 exactly; the affine-identity half of the gate is the stronger
   check and was unaffected.
2. The BE encoding gate's first form applied the forward encoded
   map to the inverse trajectory transitions. The inverse steps
   carry R⁻¹, not R; the gate now branches on the transition kind,
   with the bias-conjugated inverse offset derived and checked.
3. The HC stage function's first form swapped self/other axes in
   row 1 (A's a-coefficients multiply x in both rows). The
   exhaustive gate caught it at 65,280 of 65,536 pairs; the
   corrected form passes at 0.

## 5. Escalation — ASK BRYAN, with the remainder sized

The declared ladder is exhausted: four vocabularies climbed, four
gates passed, no escort under the declared rule. What remains is
sized, at AB's Q = 15:

- A construction reaching the bar at its **central estimate** needs
  **≤ 830 CZ** — AB stands at 941, **110 CZ over** that line
  (a further ×1.470509 in score).
- At the **band edge**, the line is 939.5 CZ — AB is **1.5 CZ over**
  it. The gap between AB's upper band (0.04974457699121202) and the
  bar is a factor of **1.005135** — half a percent, and on the
  wrong side of a rule declared before the climb.

The record supports three honest next moves, and chooses none of
them — the choice is Bryan's:

1. **Declare a second ladder.** The directions the first ladder's
   map points to: a vocabulary that attacks routing directly
   (placement laid out natively on the Kingston coupling graph
   instead of transpiled onto it), or a deeper composition along
   the AB line. A second ladder is a new declared act, with its
   rungs declared before it climbs.
2. **Run AB on hardware as a measurement, not as a bar attempt.**
   Its prediction interval [0.023241214486975907, 0.04974457699121202]
   lies entirely below the bar, so under the standing spend
   discipline a bar attempt is a predicted fail and is **not**
   recommended by this record. A measurement run would instead
   test the estimator itself at an out-of-space point — a
   Class F question (is U_ladder honest?) — and would need its
   own declared purpose and bar before any approval.
3. **Revisit the bar between runs**, with the reason logged — the
   criteria doctrine's own path, outside the ladder entirely.
   Nothing in this report argues for or against it; the ladder
   does not move bars.

## 6. Self-classification of this run

- **Object:** the Extension Ladder's first climb. **Type:** result
  (a run of a method). **Premise:** ESTABLISHED as record — every
  number above is in `extension_ladder_results.json` and the
  extended map. **Evidence:** derived (exact gates) and modeled
  (transpiled counts, recalibrated scores); **nothing measured on
  hardware in this run.**
- **Meaning (Deviation Meaning Layer):** the ladder's outcome is a
  **TRUE SHORTFALL of the declared ladder**, sized — not of the
  program: the extended ceiling moved ×4.898 in one climb, and the
  remaining distance to the bar is 110 CZ at central estimate on
  the best vocabulary found. The AB band-edge figure (1.005135×
  short) is a MARGIN read in reverse — the distance is now smaller
  than the instrument's own out-of-space uncertainty, which is
  itself a finding about the instrument, recorded for the
  between-runs correction path (option 2 in §5 names it).
- **Disposition: ASK BRYAN** (escalation, per spec §3.3) — with the
  ladder itself at USE as house procedure (spec §5), its
  hardware-confirmation end UNREACHED, its payoff HYPOTHESIS.

---

*Written 2026-12-06 in
`~/workspace/ai-collab/batl-extension-ladder-2026-12-06/` under
Bryan Houk's directive of 2026-12-06 20:00 CST. Sources of record:
EXTENSION-LADDER.md (the spec, declared before the climb),
extension_ladder.py + extension_ladder_results.json + ladder_run.log
(the climb), dispersion_map.json (the map, extended in place) and
ladder_map.json (the extension section). No IBM jobs submitted;
nothing sent or published anywhere.*
