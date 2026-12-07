# HARDWARE-AB-ESTIMATOR-TEST — the ladder's estimator, tested out-of-space

**Directive:** Bryan Houk selected "Run AB on hardware as an estimator
test" from the Extension Ladder's escalation, 2026-12-06 20:23 CST.
**Subject of the test:** the ladder's recalibrated estimator applied
OUT OF SPACE — does the AB construction's measured hardware frequency
land inside the band the ladder predicted for it? **This is NOT a
bar attempt.** The 0.05 bar attempt on AB is a predicted fail (the
ladder's own record, `LADDER-RUN-REPORT.md` §5) and is not what is
being run; the bar comparison appears below only as recorded
information (criterion T3).

**Construction under test:** Extension Ladder rung 4 — AB,
affine-shear × biased-encoding placement (`extension_ladder.py`,
`build_ab`): affine shears (27, 27, 89) in offset-binary encoding
(bias (104, 45) per axis) at n = 7, modulus 128; 15 qubits
(fusion + two 7-bit placement registers); operational input the
encoded origin. Ladder record: CZ 941 / 941, depths 1451 / 1453
(unmeasured transpile, seed 20261206, opt 3, live ibm_kingston
target), gate PASS (encoding gate + affine identity in encoded
coordinates + ideal-statevector circuit correspondence).

**Exact sites (scaled units, g = 7):** W[1,2,1] = (−104, 72),
stored (0, 117); W[2,1,2] = (−65, 45), stored (39, 90). Placement
frequencies are the marginal over the fusion qubit, as in the C4
hardware run's bars.

---

## 1. Run plan — DECLARED BEFORE SUBMISSION

**Predictions (from the ladder record, per word — both words carry
the same prediction):**

- Predicted exact-site frequency, each word:
  **p = 0.034001829118690735**
- Ladder uncertainty factor: **U_ladder = 1.4629970881145193**
- Predicted band, each word:
  **[p / U_ladder, p × U_ladder]
  = [0.023241214486975907, 0.04974457699121202]**

**Criteria (the test):**

- **T1 — band containment, per word.** The measured exact-site
  frequency (placement marginal, 4,096 shots) lies inside
  [0.023241214486975907, 0.04974457699121202]. PASS/FAIL per word.
- **T2 — modal site, per word.** The exact site is the modal site
  of the placement marginal. If it is not, the modal site's
  identity and frequency are reported as the finding (the
  criterion's verdict is then FAIL with the modal data carried at
  size).
- **T3 — bar comparison, for the record only.** Each word's
  measured frequency is also stated against the 0.05 bar.
  Expected: below. This comparison is information, not the test;
  no verdict on the construction's bar status is taken from this
  run beyond what the ladder already recorded.

**Gate (before submission):** the AB exactness gate re-verifies on
the as-built circuits — `gate_ab()` (encoding gate + affine
identity of the AB composition in encoded coordinates) plus the
ideal-statevector circuit correspondence on all trajectory inputs
for both words, plus the exact fixed-point check that the word
maps' turning centers differ by Δq = (21/13, 0) exactly. If any
part fails: STOP, nothing submitted, report the failure.

**Execution:** live usage check first (standing balance 221 s;
materially below → STOP). Both AB word circuits on ibm_kingston,
4,096 shots each, transpiled opt 3, seed 20261206 (the ladder's
and C4's settings). **HARD CAP: 15 QPU seconds total** for this
test; before the second circuit, if cumulative spend already
exceeds 12 s, the second circuit is NOT submitted. No re-runs,
no variants. **FULL COUNTS SAVED for both circuits** — the
complete counts dictionaries and the complete decoded site
tables are persisted; no top-5 truncation anywhere.

**Estimator verdict rule (declared):** both words PASS T1 → the
estimator is VALIDATED at this out-of-space point. Any word FAIL
T1 → the estimator is CORRECTED: AB's measured points enter the
anchor set as new anchors, the recalibration is refit with them,
and the refit (new coefficients, residuals, uncertainty factor)
is computed and logged as a between-runs instrument correction.
A correction moves no verdict of any prior run.

---

---

## 2. Gate re-verification (before submission) — PASS

- `gate_ab()`: **PASS** — encoding gate (all trajectory states
  encodable; 9/9 per-generator transitions decode exactly; word
  map exact on the origin) + affine identity of the AB
  composition in encoded coordinates for both words.
- Circuit correspondence (ideal statevector, all 8 trajectory
  inputs × both words): **PASS** — probability 1 on the compiled
  output everywhere, including the exact sites at the origin.
- Δq fixed-point check (exact rational arithmetic): turning
  centers q121 = (−56/13, 0), q212 = (−35/13, 0) in grid units;
  **Δq = (21/13, 0) exactly.** PASS.

## 3. Execution

Usage at start: **221.0 s remaining** (consumed 379.0 of 600) —
the standing balance confirmed live; gate passed. Backend
ibm_kingston. Transpile opt 3, seed 20261206; as-run transpiled
counts reproduce the ladder record exactly (CZ 941 / 941).

| Word | Job ID | Depth | CZ | Shots |
|---|---|---|---|---|
| W[1,2,1] | `dcb1iacaia7s73es7mcg` | 1452 | 941 | 4096 |
| W[2,1,2] | `dcb1ici47qes73blvhqg` | 1454 | 941 | 4096 |

**QPU spent: 6.0 s** (3.0 s per circuit) — under the 15 s hard
cap. **Balance after: 215.0 s.** Full counts saved:
`hardware_ab_results.json` carries the complete raw counts
dictionaries and complete decoded site tables for both circuits
(3,046 and 3,131 distinct sites observed); no truncation
anywhere. Job IDs also in `hardware_ab_jobs.json`.

## 4. Results — verdicts vs the declared criteria

| Word | Measured exact-site freq | T1 band [0.023241214486975907, 0.04974457699121202] | T2 modal | T3 vs 0.05 bar (record only) |
|---|---|---|---|---|
| W[1,2,1] | **0.009765625** (40/4096) | **FAIL** — below the band | **PASS** — modal site IS the exact site (−104, 72), at 0.009765625 | below (5.12×) |
| W[2,1,2] | **0.005615234375** (23/4096) | **FAIL** — below the band | **FAIL** — modal site is **(−37, −44)** at 0.009765625 (40/4096); the exact site (−65, 45) drew 23 counts | below (8.90×) |

P(fusion = 0): 0.37548828125 (W121), 0.385498046875 (W212) —
carried for the record; no criterion turns on it here.

The estimator overpredicted AB's central value by factors of
**3.4817873017539314** (W121) and **6.055282263919881** (W212):
the measured points land below the band's lower edge by 2.38×
and 4.14× respectively. The two words, at identical transpiled
counts (941 CZ, Q = 15) and identical predictions, measured
0.009765625 and 0.005615234375 — a 1.74× spread between the
words themselves, scatter that no (N_CZ, Q) estimator can see.

## 5. Estimator verdict — CORRECTED (between-runs instrument correction)

Per the rule declared in §1: any T1 failure corrects the
estimator. **Verdict: the ladder's recalibrated estimator is
NOT validated at this out-of-space point; it is CORRECTED.**
AB's two measured points enter the anchor set (as-run CZ 941,
Q = 15), and the recalibration ln(measured) ≈ a·N_CZ + b·Q is
refit over all six anchors (`analyze_ab_estimator.py`;
`ab_estimator_correction.json`):

- New coefficients: **a′ = −0.0038319468092478616** (effective
  per-CZ error 0.0038246142700302244, was 0.003489556360270041),
  **b′ = −0.017473231167621856** (effective per-qubit term
  0.017321459529871408, was 0.006109645054768742 — a 2.84×
  growth in the per-qubit term).
- New uncertainty factor: **U′ = 3.722187509977495** (was
  U = 1.2095441654253554 on the four-anchor fit) — set by
  AB-W212, now the worst anchor (ln residual −1.314311535773629
  under the refit). The refit's fitted value at AB's point is
  0.020900955256221283 — still 2.14× / 3.72× above the two
  measured words — and the C4 anchors' own residuals grew under
  the refit (worst: C4-W121, 0.190244 → 0.8495370490464254).
  Stated plainly: the two-term (N_CZ, Q) form fits the six
  anchors *worse* than it fit the four. Adding the out-of-space
  points did not just shift the instrument; it showed the
  instrument's functional form straining — AB's gate mix
  (affine shears in a biased encoding) disperses more per CZ
  than the exhausted vocabulary's mix did, and a single
  effective per-CZ error cannot carry both mixes at the old
  uncertainty.
- Under the corrected instrument, AB's band would read
  [0.005615234374999999, 0.07779727460130532] — wide enough to
  contain both measured values. That is the corrected
  instrument's honest statement of its own scatter. It is NOT
  a retroactive pass: T1's verdicts against the band declared
  before submission stand exactly as scored in §4.

This correction moves no prior verdict: the ladder's AB score
and band stand as recorded in `LADDER-RUN-REPORT.md`; the C4
bars and the dispersion map stand as recorded. The correction
governs future predictions.

## 6. Classification

- **Meaning (Deviation Meaning Layer).** Run context: quantity
  = exact-site frequency per word; target form = the declared
  prediction band (a tolerance band around a fitted
  instrument's central estimate); stage = endpoint. The
  deviation of the measured values from the band is a
  **CRITERION SIGNAL about the instrument**: both words fell
  on the same side, by factors (3.48×, 6.06× vs central) far
  outside the declared out-of-space uncertainty (U_ladder =
  1.4629970881145193) — the pattern indicts the estimator's
  uncertainty statement for out-of-space gate mixes, not a
  single circuit's luck. Against the 0.05 bar (T3, record
  only), the measured values are a **TRUE SHORTFALL** at
  measured size — the same classification the ladder predicted
  for AB, now measured rather than modeled.
- **Failure class.** The estimator: **Class F** — the
  instrument's criterion (its band) was mis-set for the
  out-of-space point it claimed to cover; the correction is
  the between-runs refit of §5, logged here, applied to no
  verdict retroactively. The AB construction: **no new
  classification from this test** — it was not a bar attempt,
  and its bar status was classified by the ladder run; this
  run confirms that status at measured size. W[2,1,2]'s T2
  modal displacement (mode at (−37, −44), not the exact site)
  is recorded as a finding of this run: at AB's dispersion
  level, W212's placement mode no longer sits on the exact
  site, where C4's and AB-W121's modes do.
- **Disposition:** the estimator, as corrected, routes to the
  next map/ladder use with U′ and the widened per-qubit term
  on its record; whether a second ladder is declared remains
  Bryan's decision from the ladder's escalation.

## 7. Files

`run_ab_hardware.py` (the run; header declares the criteria it
executes), `hardware_ab_jobs.json` (job IDs, persisted at
submission), `hardware_ab_results.json` (full counts, full
site tables, gate record, verdicts), `hardware_ab_run.log`,
`analyze_ab_estimator.py` + `ab_estimator_correction.json`
(the between-runs correction), this report. Nothing else was
submitted to IBM; nothing sent or published anywhere.

---

*Written 2026-12-06 in
`~/workspace/ai-collab/batl-extension-ladder-2026-12-06/` under
Bryan Houk's selection of 2026-12-06 20:23 CST. Plan and
criteria declared in §1 before submission; gate, execution,
results, and the estimator correction follow in §§2–6.
Sources of record: LADDER-RUN-REPORT.md (the prediction),
DISPERSION-MAP.md (the estimator and its anchors),
hardware_ab_results.json (the measurement).*
