# Placement Is Part of the Path

## BryGemi Mathematics, Fibonacci Braiding, and a Gate-Level Bridge for Exact Placement Bookkeeping

**Author:** Bryan Houk  
**Compiled with:** Muse (AI assistant), from the BryGemi archive  
**Date:** December 6, 2026  
**Status:** Draft for the author's review. Nothing in this draft has been sent, published, posted, or submitted.

## Abstract

A braid word can be complete as an operator on a fusion space while remaining incomplete as a record of a path whose events also compose as rigid motions: the two Yang–Baxter words \(W_{121}\) and \(W_{212}\), evaluated in Bryan Houk's BryGemi pivot algebra on a declared 3-4-5 board, have exactly the same rotation part, \(R(3\alpha)\), but turn about different fixed centers, \(q_L=(-56/13,0)\) and \(q_R=(-35/13,0)\), so the placement offset \(\Delta q=(21/13,0)\) is real, exact, and invisible to the turning readout and to the original gyro ledger. This paper states the integrated law that replaces bare Yang–Baxter for the joined braid–pivot system — equality in the turning sector, conjugacy in placement, with \(\Delta q=[(u^2-u+1)/(u^2+u+1)](c_2-c_1)\) carried in an augmented ledger — and gives a circuit construction in which that offset is not merely inferred but held in two 11-qubit grid registers and produced gate-by-gate by paired braid–pivot generator blocks: the rotation update \(t\mapsto R_i t+t_i\) is implemented over \(\mathbb Z_{2048}\) by a three-shear decomposition of \(R(\alpha)\), and the per-generator translation is added by a Draper adder, so word circuits contain generator blocks only and no classically composed placement is loaded. The construction is verified classically in exact rational arithmetic and at 50-digit precision, and on IBM's Aer simulator, where the bridged discrepancy circuit prepares the exact translation state and \(\Delta q\) is read back with error \(2.6727647100921956\times10^{-51}\); on IBM Quantum hardware (ibm_kingston, four 23-qubit circuits, 4,096 shots each) the turning sector and the ablation pass their declared bars, while the placement sector **fails at full size** — the exact placement sites receive 0 of 4,096 counts in each deep circuit, at transpiled depths of 9,005–18,878 with 8,334–18,058 nonlocal gates — a failure diagnosed, from the near-ideal shallow observables in the same jobs, as decoherence of the deep placement network rather than an error in the composed values, and left as the paper's named open item: a shallower placement vocabulary.

## How to read the labels

The paper uses the record discipline of the program that produced it. A claim's label states the strongest thing the record supports:

- **ESTABLISHED** — exact arithmetic, verified at the stated precision (exact rational arithmetic, or mpmath at 50 digits).
- **MODELED** — a simulator result (IBM Quantum Aer, noiseless statevector or counts), reported against bars declared before the run.
- **MEASURED** — a result from IBM Quantum hardware, reported against bars declared before submission, with job IDs in §7.
- **DERIVED CONDITION** — a solved condition, stated as a solution and nothing more; no significance is attached to a solution beyond its being one.
- **CONSTRUCTION CHOICE** — a builder's decision, declared where it is made.
- **OPEN** — a stated limit or unsolved problem. An OPEN item is part of the result, not an apology appended to it.

Criteria in this program are declared before runs and are not moved after them. Where a test failed as declared — including one simulator sub-check whose bar was later shown to have read the wrong quantity, and the hardware placement sector of §5.3 — the failure is printed at its measured size, with its diagnosis, in the body of the paper.

---

## 1. The problem: an operator equality is not a path record

### 1.1 Two sectors, one event sequence

The system built in this paper joins two sectors over a single sequence of events.

The first sector is the standard Fibonacci braid representation. Three Fibonacci anyons with total charge \(\tau\) have a two-dimensional fusion space. With \(\varphi_g=(1+\sqrt5)/2\) — the anyon golden ratio, a constant of anyon theory that is never mixed with any angle in this paper — the representation is

\[
R=\operatorname{diag}\!\left(e^{-4\pi i/5},\, e^{3\pi i/5}\right),\qquad
F=\begin{pmatrix} \varphi_g^{-1} & \varphi_g^{-1/2} \\ \varphi_g^{-1/2} & -\varphi_g^{-1} \end{pmatrix},
\qquad \sigma_1=R,\quad \sigma_2=FRF .
\]

Its governing identity is bare Yang–Baxter, \(\sigma_1\sigma_2\sigma_1=\sigma_2\sigma_1\sigma_2\), exact in the representation (the morning control run of December 6, 2026 measured a deviation of \(1.57\times10^{-16}\) at float64, consistent with representation exactness at double precision). **ESTABLISHED** as representation arithmetic.

The second sector is a system of plane pivots. A pivot is a rigid motion: rotation by an angle \(\theta\) about a perpendicular axis through a declared center \(c\). Pivots compose by the SE(2) law, and a composite pivot is in general a rotation about a *resultant* center that is neither of its factors' centers. That resultant center — the placement — is a property of the whole word, not of any one generator.

Joining the sectors is a **CONSTRUCTION CHOICE**: the pairing is made at the event level. Event \(i\) is the pair \(\hat G_i=(\sigma_i,P_i)\) — the braid generator and the pivot, declared together — and a word evaluates both sectors along the same event sequence. Neither sector's internal composition law is altered by the pairing. What the pairing creates is a bookkeeping obligation: a record of the word that keeps *both* sectors' outcomes, because the two sectors do not see the same distinctions.

### 1.2 What the braid sector cannot see

Bare Yang–Baxter is an equality in the turning sector. It says the two words are the same operator on the fusion space, and in the pivot sector it has a precise analogue: the two words have the same rotation part. It says nothing about placement, because placement is not a quantity the identity tracks.

On the declared board of this paper (§2.3), the cost of that silence is exactly computable. The words \(W_{121}\) and \(W_{212}\) — pivots by \(\alpha=\operatorname{atan}(3/4)\) about the board's first two axes — satisfy:

- their rotation parts are identical: both are \(R(3\alpha)\), with \(\cos 3\alpha=-44/125\) and \(\sin 3\alpha=117/125\) exactly;
- their fixed centers differ: \(W_{121}\) is a pure rotation about \(q_L=(-56/13,0)\), and \(W_{212}\) is a pure rotation about \(q_R=(-35/13,0)\);
- a tracked point carried by the two words therefore arrives at two different points, separated by \(21\sqrt{10}/25=2.6563132345414386389\ldots\)

**ESTABLISHED** (exact rational arithmetic; §3 gives the full anatomy). A readout that reports only the turning sector — the rotation matrix, the total angle, the fusion state — reports these two words as one. A downstream consumer that depends on where the motion turns about, or on where a carried point lands, is then working from a record that has silently conflated two different paths. The conflation is not an approximation error that shrinks with precision. It is a missing coordinate.

### 1.3 What a ledger is for

The pivot system already keeps a ledger — turned total, energy, net signed angle (§2.2) — and the first form of that ledger is *also* blind to the offset: all three entries agree exactly between \(W_{121}\) and \(W_{212}\). Even the relative phase \(\Delta\theta\) between the two axes registers only that the words differ (by the axis-count asymmetry, \(+\alpha\) against \(-\alpha\)); the placement offset is not recoverable from it.

The design rule the parent programs share is that determinants and ledgers are for bookkeeping, and discrimination claims are discharged at the level of the state or the readout. Placement is a discrimination claim: two words either land in the same place or they do not. The integrated system of this paper therefore does three things, in order. It states the exact law that governs the offset (§3). It augments the ledger with the one entry that carries the offset (§2.4). And it builds a circuit construction in which the offset is a quantum observable — held in a register, produced by the generators themselves, and read back out of the state (§4). Section 5 then reports what happened when each level of that construction was checked, including the level at which it failed.

---

## 2. BryGemi Mathematics in brief

### 2.1 Origin and rules

BryGemi Mathematics is the name Bryan Houk gave, on December 6, 2026, to the mathematics he has been building; the work of that day is its Pivot Chapter. The system grows out of his Euclid parallels work of November 3–4, 2026 and its re-derivation on December 6. Its starting observation is about the classical angle-sum derivation: the step from local right-angle facts (Euclid's Postulate 4) to global claims about parallels (Postulate 5) is the one step the classical road does not earn locally. This system does not take that step. It builds parallels from Postulates 1–4, rotates on them, and reads global structure from what returns.

The system's objects are a center \(O\) (the centroid of the rotor figure), a perpendicular axis \(\ell\) through \(O\), and a symmetric rotor-triangle on \(\ell\). Its rules, in the fixed form recorded December 6, 2026 (THE FIX), are:

- **B1 (local right angle).** Perpendicularity is primitive and invariant; all right angles are equal (Postulate 4). The rule is local only — it asserts nothing about infinity.
- **B2 (earned parallels).** Two lines perpendicular to the same line are parallel (Euclid I.28, from Postulates 1–4). Existence of parallels is asserted; uniqueness is not. Postulate 5 is never invoked in this system.
- **B3 (no axial motion).** Translation parallel to an axis is forbidden; every axial coordinate is constant. In the author's words: you cannot move parallel to the perpendicular; you can rotate on each's own axis.
- **B4 (pivot only).** The only motion is rotation \(R_\ell(\theta)\) about a rotor's own axis. A pair's state is \((\theta_1,\theta_2)\); the observable between them is the relative phase \(\Delta\theta=\theta_1-\theta_2\).
- **B5 (reproduction).** Identical specifications at any center give identical measures — geometry, moment of inertia, angular momentum, and energy all reproduce. The system is center-independent.
- **B6 (gyro bookkeeping).** Angular momentum is carried along the axis as \(L=I\omega\), with \(I=M b^2/24\) for the board's lamina (\(b\) the full base width); counter-rotation cancels \(L\) and adds \(E\).

Derived on the board, not assumed: the half-turn exchange of the rotor figure's base vertices; the cone swept by the pivot, of half-angle \(\alpha=\operatorname{atan}(p/h)\); an axial velocity component identically zero (every point's velocity \(v=\omega\times r\) is perpendicular to the axis); and the response of the axis to an external torque as precession, never as axial drift. Not claimed anywhere in the system: Postulate 5, uniqueness of parallels, or — §6.5 — any correspondence between the system and the physical universe.

### 2.2 The formula and the gyro ledger

For the rotor-triangle of altitude \(h\), half-base \(p\), full base \(b=2p\), and slant \(s=\sqrt{h^2+p^2}\), strip integration about the altitude axis (a principal axis, by symmetry) gives the moment of inertia

\[
I=\frac{M b^2}{24},
\qquad\text{with}\qquad
L=I\omega,
\qquad
E=\tfrac12 I\omega^2=\frac{M b^2}{48}\,\omega^2 .
\]

An external torque \(\tau\) cannot slide or tip the axis; it precesses it, at \(\Omega\approx\tau/L\). This is axle-constrained stability — the regime of the author's machines — and the formula set displays the board's three centroidal moments so the free-body regime can be read from it as well. These are **ESTABLISHED** as derivations on the declared board; the run record confirms the instance \(I=3M/2\) by direct numerical integration (\(I/M=1.5000000000375004\) against the exact \(1.5\)).

The gyro ledger of a path, in its original form, is the triple

\[
(\text{turned total},\ E,\ \text{net signed angle}).
\]

It is exact, cheap, and — as §1.3 showed — blind to placement. That blindness is a property of the triple, not an error in it: none of its entries is a function of where the composite motion turns about.

### 2.3 The declared board

Every computation in this paper runs on one declared board, the canonical start configuration (START.md in the run folder), chosen so that every value it generates is exact rational arithmetic:

- origin \(O=(0,0)\); axes \(A_1=(-7,0)\), \(A_2=(0,0)\), \(A_3=(7,0)\), adjacent separation \(d=7\);
- pivot angle \(\alpha=\operatorname{atan}(3/4)\), with \(u=e^{i\alpha}=4/5+3i/5\) exactly (\(\cos\alpha=4/5\), \(\sin\alpha=3/5\));
- board specifications \(h=4\), \(p=3\), \(b=6\), \(s=5\);
- grid units of \(1/125\), the board's exact denominator (\(125=5^3\));
- gyro ledger per §2.2, board instance \(I=3M/2\) (unit mass \(I=3/2\)), reference rate \(\omega_0=2\pi\).

The board reproduces: the December 6 lines-first run translated the whole board to a second center and every length reproduced with maximum deviation \(0.0\). A start configuration that cannot be reproduced exactly cannot anchor a system whose positions are claimed exact against a declared origin; this one can, and §7 fixes it as the reproducibility anchor for everything that follows.

### 2.4 The augmented ledger

The integrated law of §3 forces one addition to the ledger. A path's record in the integrated system is

\[
\Lambda(w)=\bigl(\text{turned total},\ E,\ \text{net signed angle},\ q(w)\ \text{or}\ \Delta q\bigr),
\]

where \(q(w)\) is the word's resultant fixed center, or equivalently \(\Delta q\) against a declared reference word. The fourth entry is not measured and not fitted: §3 shows it is a deterministic function of the word's generators, computable in closed form. Without it, two paths with identical ledgers and identical rotation parts are conflated although their tracked arrivals differ by \(21\sqrt{10}/25\) on this board. With it, the ledger keeps what the turning sector cannot say.

---

## 3. The integrated law

### 3.1 Anatomy of the disagreement

Let \(P_1,P_2\) be pivots by the board angle \(\alpha\) about the axes through \(c_1=A_1=(-7,0)\) and \(c_2=A_2=(0,0)\), and let \(W_{121}=P_1P_2P_1\) and \(W_{212}=P_2P_1P_2\) in the composition order of the run record. Each word is a plane rigid motion, and each decomposes (Chasles) into a rotation part, a resultant axis placement, and a translation part. The decomposition was computed at 50-digit precision and confirmed by exact rational arithmetic with \(u=4/5+3i/5\). **ESTABLISHED:**

**Rotation part — identical.** The two rotation blocks agree with deviation \(0.0\). Each word turns by \(3\alpha=1.9305033263798531604084276861519679141245317733459\) rad about the common axis direction \(+\hat z\), with

\[
\cos 3\alpha=-\frac{44}{125},\qquad \sin 3\alpha=\frac{117}{125}
\]

exactly.

**Axis placement — the entire disagreement.** Since \(3\alpha\not\equiv 0\pmod{2\pi}\), each word is intrinsically a pure rotation about its own fixed center:

\[
W_{121}:\ q_L=\left(-\frac{56}{13},\,0\right)=(-4.3076923076923076923\ldots,\,0),
\qquad
W_{212}:\ q_R=\left(-\frac{35}{13},\,0\right)=(-2.6923076923076923077\ldots,\,0).
\]

(Fixed points extracted numerically agree with these fractions to \(<2\times10^{-51}\); in rational arithmetic the imaginary parts cancel exactly.) The placement offset is

\[
\Delta q=q_R-q_L=\left(\frac{21}{13},\,0\right),\qquad |\Delta q|=\frac{21}{13}=1.6153846153846153846\ldots
\]

**Translation part — differs by an exact vector.** In homogeneous form (origin-dependent, as translation parts are), \(t_L=(-728/125,\ 504/125)=(-5.824,\ 4.032)\) and \(t_R=(-455/125,\ 315/125)=(-3.64,\ 2.52)\), so

\[
t_L-t_R=\left(-\frac{273}{125},\ \frac{189}{125}\right)=(-2.184,\ 1.512),
\qquad
|t_L-t_R|=\frac{21\sqrt{10}}{25}=2.6563132345414386388790705773234835683244263170332.
\]

The classical deviation figure \(2.184\) that the Euclid rerun recorded against the bare Yang–Baxter bar is exactly \(273/125\) — the \(x\)-component of this difference, the rotation entries contributing \(0\). It is derived, not fitted: it falls out of \((1-u)(u^2-u+1)=(39-27i)/125\) at the board angle (§3.3).

**Who sees it.** The rotation matrix, the total angle, the axis direction, the turned total, the gyro energy, and the net signed angle are all blind to the disagreement — their differences are exactly \(0\). The relative phase \(\Delta\theta\) sees that the words differ (\(+\alpha\) against \(-\alpha\), a difference of \(2\alpha\)) but encodes only the axis-count asymmetry; \(\Delta q\) is not recoverable from it. Axis placement and the tracked point see the disagreement exactly. This table of the blind and the seeing is the empirical content of §1: the offset lives in exactly the quantities the unaugmented record does not carry.

### 3.2 The statement

> **Integrated Yang–Baxter law (braid × pivot).** Let \(P_1,P_2\) be pivots by an equal angle \(\theta\) (\(u=e^{i\theta}\)) about distinct parallel axes through centers \(c_1\neq c_2\). Then the two braid words have the same rotation part \(R(3\theta)\) about the common axis direction, and their fixed centers differ by the exact offset
> \[
> \Delta q=\frac{u^2-u+1}{u^2+u+1}\,(c_2-c_1),
> \]
> so that \(W_{212}=T_{\Delta q}\circ W_{121}\circ T_{\Delta q}^{-1}\), and \(W_{121}^{-1}\circ W_{212}\) is the pure translation by \((R(3\theta)^{-1}-I)\Delta q\). In words: **Yang–Baxter holds in the turning; the ledger carries the exact placement offset.** For the integrated system of §4, bare Yang–Baxter is replaced by: *equality in the turning sector, conjugacy in placement* — with the offset carried in the augmented ledger \(\Lambda\) and, in the bridged construction, readable from the placement register.

On the declared board: \(\Delta q=(21/13,0)\), and the discrepancy translation is

\[
W_{121}^{-1}\circ W_{212}\ =\ \text{translation by}\ \left(-\frac{273}{125},\ -\frac{189}{125}\right)=(-2.184,\ -1.512),
\]

of magnitude \(21\sqrt{10}/25\). (The sign of the \(y\)-component differs from \(t_L-t_R\) because the discrepancy composes one word against the other's inverse; both vectors are exact, and the run record keeps them distinct.) The conjugacy form was verified directly: with \(T\) the translation by \((21/13,0)\), \(W_{212}=T\circ W_{121}\circ T^{-1}\) holds to a maximum deviation of \(5.3455294201843912922810729343029637576303937602101\times10^{-51}\) against a declared bar of \(10^{-45}\). **ESTABLISHED.**

### 3.3 The offset is a generator formula, not a fit

The ratio in the \(\Delta q\) formula is, at the board angle, exactly the real number \(3/13\): \(u^2-u+1=(12+9i)/25=3(4+3i)/25\) and \(u^2+u+1=(52+39i)/25=13(4+3i)/25\) — the 3-4-5 structure of the board angle, cancelling in the quotient. The formula was checked on the board pair (agreement \(5.3492\times10^{-51}\)) and on an independent pair, \((A_1,A_3)\) at separation \(14\), where it predicts \(\Delta q=42/13=3.2307692307692307692\ldots\) and the extracted offset matches (agreement \(5.3455\times10^{-51}\); both against bars of \(10^{-45}\) declared before the runs). The augmented ledger's fourth entry is therefore a deterministic function of the generators. Nothing in it is measured from the words it describes, and nothing is adjusted after the fact.

### 3.4 The derived condition, and the absence of a placement fix

Full Yang–Baxter — placement included — for distinct centers holds if and only if \((1-u)(u^2-u+1)=0\). Its solutions are:

- \(\theta=\pm\pi/3\pmod{2\pi}\): full Yang–Baxter holds exactly, for any distinct axis placement (verified at both signs to \(5.249581483975273866414236561251976459451510328056\times10^{-51}\), bar \(10^{-40}\)). **DERIVED CONDITION** — \(\pi/3\) enters only as a root of \(u^2-u+1=0\). It is a solution; no significance is attached to it beyond that. On a board whose split angle were \(\pi/3\) the board would satisfy \(p/h=\sqrt3\) — a different board from the declared 3-4-5 board, on which \(\alpha\neq\pi/3\) and full Yang–Baxter does not hold.
- \(\theta=0\): deviation exactly \(0\), the degenerate solution — the generators are the identity and no pivot occurs. Recorded, and recorded as trivial.

No placement-only fix exists at a non-special angle. At the board angle the deviation for axis separation \(d\) is exactly \(39d/125\) (verified at \(d=1\to0.312\), \(d=7\to2.184\), \(d=13\to4.056\), agreement \(<10^{-45}\)), which vanishes only at \(d=0\) — coincident axes, outside the construction (B2's earned parallels are distinct). Generic angles fail at size: \(\theta=\pi/2\to7.0\); \(\theta=2\pi/3\to24.248711305964282109384248781082213137199273553345\); \(\theta=\pi\to42.0\). Equal generator angles are necessary: with \(\theta_1=\alpha,\ \theta_2=\pi/3\) even the rotation totals differ, by \(0.40369644240331335935140523237584499002421254200972\) rad. The integrated law of §3.2 is therefore not one option among several repairs of the bare identity on this board; at the board angle, with distinct axes, it is the statement the algebra supports.

### 3.5 What the law is not

The law does not rehabilitate the bare identity. Against the pre-declared Yang–Baxter bar, the identity does not hold in the pivot algebra, at any of the three levels at which the Euclid rerun measured it: classical placement deviation \(2.184\); Aer state-level joint total variation \(0.2527629936490925\); IBM hardware full-law total variation \(0.239013671875\) (Euclid rerun hardware run 1, job `dcaq3n4o36ts73d4hud0`; §7 indexes all hardware jobs). Those figures stand. The integrated law is the replacement statement for the joined system — equality where the sectors agree, an exact carried offset where they do not — and §5 tests the joined system against *its* bars, declared in advance, not against the identity it replaces.

---

## 4. The construction

### 4.1 Paired generators and the integrated state

For each strand pair \(i\in\{1,2\}\) the integrated generator is the pair

\[
\hat G_i=(\sigma_i,\ P_i),
\]

\(\sigma_i\) the Fibonacci braid generator of §1.1 and \(P_i\) the Euclid pivot by the board angle about axis \(A_i\). A word \(w=(i_1,\ldots,i_k)\) evaluates both sectors along the same event sequence. The integrated state is

\[
|\Psi(w)\rangle=|\psi_{\mathrm{braid}}(w)\rangle\otimes |g(w)\rangle,
\qquad\text{with the augmented ledger }\Lambda(w)\text{ carried alongside},
\]

where \(|\psi_{\mathrm{braid}}(w)\rangle\in\mathbb C^2\) is the fusion state (the \(\sigma\)-word applied to the declared input \(|0\rangle\)) and \(|g(w)\rangle\) is the placement sector: a grid-register state holding the word's homogeneous translation part \(t(w)\in\mathbb Z^2\) in units of \(1/125\). On the board, \(t_{121}=(-728,504)\) and \(t_{212}=(-455,315)\) grid units (**ESTABLISHED**). The word's full motion is \((R(\Theta(w)),t(w))\) with \(\Theta(w)\) the turned total, and its resultant fixed center is recoverable as \(q(w)=(I-R(\Theta(w)))^{-1}t(w)\) whenever \(\Theta(w)\not\equiv0\pmod{2\pi}\).

Composition is sector-wise, and each sector keeps its own law. Braid sector: ordinary operator composition. Motion sector: \((R,t)\circ(R',t')=(RR',\ t+Rt')\) for rigid motions applied right-to-left. Ledger: turned total and energy add; the center updates by the fixed-center formula. The pairing itself is the **CONSTRUCTION CHOICE** of §1.1: the sectors interact through the shared event sequence and through nothing else — a limit stated again in §6.3, because a tensor join alone does not manufacture interaction, and this paper does not pretend otherwise.

### 4.2 The grid register, and why the alternatives were not picked

The placement sector is two registers \((x,y)\) of \(n=11\) qubits each, holding signed grid coordinates in units of \(1/125\) modulo \(2^{11}\) — range \(\pm1024\) units, i.e. \(\pm8.192\) board units, which covers \(t_{121}\), \(t_{212}\), and the discrepancy \((-273,-189)\) with margin. A translation by an integer vector \((a,b)\) acts as the shift \(S(a,b)=A(a)\otimes A(b)\), where \(A(k)\) is the Draper QFT adder for the constant \(k\): a quantum Fourier transform, per-qubit phases \(2\pi k/2^{j+1}\), and the inverse transform. The adder is exact modular arithmetic, not an approximation; its construction was verified against basis states before the test bars of §5 were declared. In this vocabulary a placement is a computational-basis state \(|t(w)\rangle\) — a quantum observable, readable to the exact grid unit — and the discrepancy operator \(\hat D=\hat W_{121}^{-1}\hat W_{212}\) acts on the placement sector as the shift \(S(-273,-189)\) exactly. The pure translation that the Euclid rerun's Aer vocabulary had no gate for (its IA-4 test: the circuit discrepancy operator was not a pure phase, maximum off-diagonal \(0.30000000000000004\)) is, here, a native operation.

Two alternatives were evaluated in the scope paper (SCOPE.md) and not picked as primary:

- **Phase ancilla (kickback).** One ancilla carrying \(\Delta q\) as a controlled phase \(e^{i\kappa\cdot\Delta q}\). Minimal cost — and a fatal defect: a phase is one scalar modulo \(2\pi\), while \(\Delta q\) is a two-component vector of magnitude \(21/13\). A phase can carry an argument or one projected component, never the vector exactly; forcing the offset into a phase discards precisely the information the integration exists to keep, and the rerun's IA-4 measurement is the empirical record of that loss. Rejected as primary; retained as an alternate for magnitude-only readouts.
- **Hybrid (quantum turning sector, classical ledger).** Zero additional qubits, the offset exact — but it never enters a quantum state, so no quantum readout can recover it. That is bookkeeping adjacency, not integration. Retained as the declared fallback and as the ablation baseline of §5: it is what the grid-register design must beat by making \(\Delta q\) an observable.

The grid register is primary because it is the only candidate in which the placement offset is inside the quantum state and exactly readable. Its costs are stated where they belong — 22 placement qubits plus 1 fusion qubit, and adder depth that becomes the hardware problem of §5.3.

### 4.3 The bridge: placement composed by the generators

The grid-register design as first scoped still had a declared boundary: the word's translation part \(t(w)\) was composed classically, exactly, and loaded into the registers as a single Draper shift. The register carried and read the placement, but the generators did not produce it. The bridge removes the loading.

The per-generator update the Euclid composition rules prescribe is exact. Carry the accumulated motion as \((R,t)\); a pivot about center \(c\) by angle \(\theta\) is the affine map \(x\mapsto R(\theta)x+(I-R(\theta))c\), and composing a new generator \(i\) in time order updates

\[
(R,t)\ \leftarrow\ (R_iR,\ R_i t+t_i),\qquad t_i=(I-R_i)c_i,
\]

so the placement update a generator block must perform on the registers is

\[
t\ \mapsto\ R_i t+t_i \tag{\(\star\)}
\]

— the new generator's rotation first mixes the accumulated translation, then the generator's own translation is added. Both halves are the generator's own defining data. On the declared board, in grid units: \(P_1\) (\(c_1=(-7,0)\)) has \(t_1=(-175,525)\); \(P_2\) (\(c_2=(0,0)\)) has \(t_2=(0,0)\) — its block is the rotation mixing alone. Both generators share \(R_i=R(\alpha)\).

The map \((\star)\) is a lattice map on the states this construction visits. \(R(\alpha)\) has entries in fifths, and from \(t=0\) every held state and every pre-update state of the declared words and their inverses has integer image under \(R(\alpha)\) and \(R(\alpha)^{-1}\) — verified state by state in the bridge control (§5.2). Division by 5 is multiplication by \(5^{-1}\bmod 2^{11}\) (\(5^{-1}=1229\)), so over \(\mathbb Z_{2048}\)

\[
R=\begin{pmatrix} 820 & 409 \\ 1639 & 820 \end{pmatrix},
\qquad \det R=1\ \text{(exactly, mod }2^{11}\text{)},
\]

with entries \(4\cdot5^{-1}\), \(-3\cdot5^{-1}\), \(3\cdot5^{-1}\), \(4\cdot5^{-1}\bmod 2^{11}\). Since \(\det R=1\) and the \((2,1)\) entry is odd, \(R\) decomposes into three shears over \(\mathbb Z_{2048}\) (verified by direct multiplication before the bridge bars were declared):

\[
R=U(s)\,L(\tau)\,U(r),\qquad s=r=1365,\quad \tau=1639,
\]

where \(U(s):(x,y)\mapsto(x+sy,\ y)\) and \(L(\tau):(x,y)\mapsto(x,\ y+\tau x)\). A shear is an in-place circuit: QFT on the target register, one controlled phase per (control bit, target bit) pair — adding the constant \(s\cdot2^j\) into the target, controlled by bit \(j\) of the source — then inverse QFT. The shift half of \((\star)\) is the Draper constant adder of §4.2, adding \(t_i\). A generator block is therefore, in circuit order:

> **Block\(_i\)** = [ braid unitary \(\sigma_i\) on the fusion qubit ] → [ \(U(r)\) shear ] → [ \(L(\tau)\) shear ] → [ \(U(s)\) shear ] → [ Draper shifts by \(t_i\) ].

(The circuit applies \(U(r)\) first; the factorisation is written in operator order.) The block's inverse — needed for discrepancy circuits — is the circuit inverse of the block; its placement action is \(t\mapsto R_i^{-1}(t-t_i)\), the SE(2) inverse update, obtained from the gates and never from a composed placement. A word circuit is its blocks in time order and nothing else: no word-level shift, no loaded register content, no classical composition anywhere in the circuit path. The discrepancy circuit is \(W_{212}\) followed by the circuit inverse of \(W_{121}\). The bridge sim's construction log (§5.2) inventories exactly this, and its list of loaded placement values is empty.

Off the visited set, the circuit implements the unique modular extension of \((\star)\). That boundary is declared, not discovered: the bridge claims exact composition on the reachable state set of the declared board — the set the system's own returns ever present to it — and §6.2 carries the limit.

### 4.4 What remains classical, named

Three classical inputs remain, each with the same status the braid sector's \(R\) and \(F\) matrices have always had:

1. **Generator constants.** The shear coefficients \((s,r,\tau)\), the per-generator shifts \(t_i\), and the braid matrices \(\sigma_i\) are computed classically from the generators' defining data \((c_i,\alpha)\). No quantity composed from more than one generator is computed classically anywhere in the circuit path — that is the line the bridge draws, and the construction log is the evidence it was held.
2. **Readout processing.** \(\Delta q\) is recovered from a read vector \(v\) by the classical solve \(\Delta q=(R(3\alpha)^{-1}-I)^{-1}v\), at 50-digit precision — readout arithmetic, identical in the loaded and bridged designs.
3. **The ledger.** \(\Lambda\) is classical bookkeeping in both designs, by the design rule both parent systems share: ledgers are for bookkeeping; discrimination is discharged at the state and readout level — which is where the register now carries it.

---

## 5. Verification at three levels

The construction was checked at three levels, in ascending order of cost and descending order of forgiveness: exact classical arithmetic, the Aer simulator, and IBM Quantum hardware. Bars were declared before each stage ran — for the simulator stages, in SCOPE.md §5 and BRIDGE.md §3 respectively; for hardware, in the run script's header before submission — and no bar was moved after any result. The pivot sector itself had already been taken to hardware in the Euclid rerun (run 1: 11 of 11 checks PASS, job `dcaq3n4o36ts73d4hud0`; refined run: 7 of 7 checks PASS across jobs `dcaq5rg6hquc73a7ud70`, `dcaq704o36ts73d4i5fg`, `dcaq78ko36ts73d4i620`; 54 QPU seconds in total). The new hardware claim of this paper is the bridged run of §5.3, and it is reported separately, at its own size.

### 5.1 Classical: exact rational arithmetic and 50 digits

The classical level is **ESTABLISHED** throughout; it is the level at which the integrated law itself lives.

- **The anatomy (§3.1)** was computed at 50-digit precision and confirmed by exact rational arithmetic in `fractions.Fraction` with \(u=4/5+3i/5\): every closed form — \(3\alpha\) with cos \(-44/125\), sin \(117/125\); \(q_L\), \(q_R\); \(\Delta q=(21/13,0)\); \(t_L-t_R=(-273/125,189/125)\); \(|t_L-t_R|=21\sqrt{10}/25\) — reproduces with zero rational error.
- **The integration candidates** were tested against bars declared in the run scripts' headers: rotation-sector Yang–Baxter PASS (rotation deviation \(0.0\), bar \(<10^{-45}\)); pure-translation discrepancy PASS (the discrepancy is the translation by \((-273/125,-189/125)\), rotation part identity to \(<10^{-45}\)); conjugacy PASS (\(5.35\times10^{-51}\), bar \(<10^{-45}\)); ledger-carried law PASS (the §3.3 formula, verified on two independent axis pairs); generator adjustment resolved as the DERIVED CONDITION of §3.4.
- **The bridge controls.** Composing the two words by iterating the update \((\star)\) generator by generator in exact rational arithmetic — never by a closed-form word formula — reproduces \(t_{121}=(-728,504)\), \(t_{212}=(-455,315)\), \(\Delta q=(21/13,0)\), and the discrepancy \((-273,-189)\) with zero rational error (control B-REF-1). The modular shear map of §4.3 equals the exact rational update on all six forward pre-update states the declared constructions visit, and its inverse on all three inverse-block inputs, with zero error (B-REF-2). The shear decomposition identity itself was verified by direct multiplication over \(\mathbb Z_{2048}\) before the bridge bars were declared.

### 5.2 Simulator: the integrated design, then the bridge

Simulator results are **MODELED** (Qiskit 2.6.2 / Aer 0.18.2; statevector and 4,096-shot counts).

**Stage 1 — the integrated design with loaded shifts** (`run_integration_sim.py`; bars in SCOPE.md §5):

- **C-REF PASS.** The script's exact rational SE(2) composition reproduces every declared classical value with zero rational error; at \(\theta=\pi/3\), \(|\Delta q(\pi/3)|=0.0\) and \(|t_{121}(\pi/3)-t_{212}(\pi/3)|=1.3363823550460978\times10^{-50}\) (bar \(<10^{-40}\)).
- **T-INT-1 FAIL as declared — with its core at full strength.** The test's purpose was the offset: the integrated discrepancy circuit prepares the grid state \(|-273,-189\rangle\) with statevector probability \(0.999999999999992\) (bar \(>1-10^{-9}\)); counts over 4,096 shots give the modal site exactly (fusion 0, \(-273\), \(-189\)) at frequency \(1.0\) (bar \(\geq0.99\)); and \(\Delta q\) recovered from the read vector is \((1.6153846153846153846\ldots,0)=(21/13,0)\) with error \(2.6727647100921956\times10^{-51}\) (bar \(<10^{-9}\)). The sub-check that failed read the two word circuits' probability of the exact site *jointly with fusion \(=0\)*: \(0.3819660112501023\) and \(0.38196601125010193\) against a declared bar of \(>1-10^{-9}\). The cause was verified by a saved diagnostic (`diag_tint1_marginal.py`): the joint probability necessarily carries the fusion sector's \(|0\rangle\) weight \(|\langle0|\psi_{\mathrm{braid}}\rangle|^2=0.3819660112501023\), while the design's claim concerns the placement sector — whose marginals, summed over the fusion qubit, are \(0.9999999999999928\) (\(W_{121}\)) and \(0.9999999999999922\) (\(W_{212}\)). The bar was not moved; the test stands FAIL as declared, and the correction — *word-site probabilities are read as placement marginals* — is logged in the sim report as a between-runs criteria note with its demonstrated reason, for future runs to adopt before they start. The bridge sim of Stage 2 adopted it in advance, in BRIDGE.md §3.
- **T-INT-2 PASS.** Fusion reduced fidelity between the integrated words: \(0.9999999999999847\) (bar \(>1-10^{-12}\)) — the turning sector cannot tell the words apart. Full-state fidelity: \(1.1968129749961696\times10^{-65}\) (bar \(<10^{-9}\)) — the integrated states are orthogonal, and the entire difference is placement.
- **T-INT-3 PASS (ablation).** With the placement register removed, the fusion-only word fidelity is \(0.9999999999999998\) (bar \(>1-10^{-12}\)), the fusion discrepancy operator is the identity to \(1.77658883116938\times10^{-16}\) (bar \(<10^{-12}\)), and the register's presence does not disturb the turning readout (with/without-register fusion fidelity \(0.9999999999999927\)). Removing the placement sector removes exactly the offset and nothing else, in both directions.
- **T-INT-4 PASS, at its declared scope.** At \(\theta=\pi/3\) the integrated discrepancy is the identity on both sectors (zero-shift register deviation \(0.0\); fusion discrepancy \(1.77658883116938\times10^{-16}\); bar \(<10^{-12}\)); at the board angle the shift discrepancy stands at \(\|P-I\|_{\max}=0.9999999999999996\) (bar \(>0.1\)). Declared scope, kept: the DERIVED CONDITION is *represented* exactly in this vocabulary; it is not re-derived from gates, and no significance attaches to the angle.

**Stage 2 — the bridged design** (`bridge_sim.py`; bars in BRIDGE.md §3): **8 of 8 PASS.**

- **B-REF-1, B-REF-2 PASS** — the classical controls of §5.1.
- **B-LOG PASS.** Word circuits contain generator blocks only — \(W_{121}=[\hat G_1,\hat G_2,\hat G_1]\), \(W_{212}=[\hat G_2,\hat G_1,\hat G_2]\), each block carrying its pivot update; the discrepancy circuit is those blocks plus the three block circuit-inverses. The construction inventory's `loaded_placement_values` is **empty**: no word-level shift is loaded anywhere in any circuit.
- **B-EMG-1 PASS (emergence, words).** From \(|0\rangle\otimes|0,0\rangle\), the bridged word circuits prepare their own placements: placement marginals at the exact sites \(0.9999999999999987\) (\(|t_{121}\rangle\)) and \(0.9999999999999991\) (\(|t_{212}\rangle\)), bar \(>1-10^{-9}\).
- **B-EMG-2 PASS (emergence, discrepancy and readback).** The bridged discrepancy circuit prepares \(|-273,-189\rangle\): marginal \(0.9999999999999951\) (bar \(>1-10^{-9}\)); counts modal site (fusion 0, \(-273\), \(-189\)) at frequency \(1.0\) (bar \(\geq0.99\)); \(\Delta q\) recovered at 50 digits \(= (21/13,0)\) with error \(2.6727647100921956\times10^{-51}\) (bar \(<10^{-9}\)) — the same recovery precision the loaded design achieved, now on a state the generators built themselves.
- **B-TURN PASS.** Fusion reduced fidelity between the bridged words \(0.9999999999999978\) (bar \(>1-10^{-12}\)); full-state fidelity \(1.0760816084475877\times10^{-30}\) (bar \(<10^{-9}\)). The bridged full-state figure is larger than the loaded baseline's \(1.2\times10^{-65}\) because the shear arithmetic carries roughly \(10^{-15}\) of phase residue per block; both are eleven-plus orders of magnitude inside the bar, and the difference is reported rather than rounded away.
- **B-ABL PASS.** Blocks with the placement update removed: registers sit at the origin (marginals \(1.0\) and \(0.9999999999999998\) at \((0,0)\)), the offset readout dies (marginals at the \(t(w)\) sites exactly \(0.0\)), and the turning readout is undisturbed (bridged-vs-ablated fusion fidelities \(0.9999999999999987\) / \(0.9999999999999991\), bar \(>1-10^{-12}\)).
- **B-PI3 PASS, at its declared scope.** Iterating \((\star)\) generator by generator at \(\theta=\pi/3\) (50 digits) gives \(|t_{121}(\pi/3)-t_{212}(\pi/3)|=0.0\) (bar \(<10^{-40}\)): the identity discrepancy of the DERIVED CONDITION survives per-generator composition. No gate-level \(\pi/3\) block is claimed — \(R(\pi/3)\) is not a lattice map at units of \(1/125\) (§6.1).

Two instrument defects in the bridge build are part of the record. The first execution path (library QFT gates with a Python statevector path) was killed after 25 minutes on the build machine without producing results — a runtime failure of the execution path only; the recorded run builds the QFT from elementary gates (pre-flight assertion: unitary identical to the library QFT at \(n=4\); shear circuit exact on test states) and executes on Aer's statevector method, with construction and bars unchanged. The first *bridged* execution's B-EMG-2 FAIL was traced to `QuantumCircuit.compose` defaulting to `inplace=False`, which silently dropped the inverse word circuit; it was fixed by assignment plus a circuit-size assertion, and that run's results are preserved in the folder as `bridge_results_run1_compose_defect.json`. Every bridged number above is from the corrected execution. Neither fix touched a bar.

**Simulator summary.** At the representation level, the integrated law holds as constructed: the braid sector obeys bare Yang–Baxter; the pivot placement offset is a quantum observable, produced by the generator blocks alone and recovered to \(2.67\times10^{-51}\); removing the placement sector removes exactly the offset; and the \(\pi/3\) condition is representable in the vocabulary at its declared scope. What the simulator cannot say is whether any of this survives a physical device. That is §5.3.

### 5.3 Hardware: the placement sector fails at full size

The four bridged circuits — \(W_{121}\), \(W_{212}\), the discrepancy circuit, and the fusion-only ablation — were run on **ibm_kingston**, 23 qubits × 4,096 shots each, under Bryan Houk's approval of December 6, 2026. Bars were declared in the run script's header **before submission**, from the simulator values of §5.2, at hardware tolerances. No bar was moved after results. The run spent **19 QPU seconds** in total (per-job increments of 5, 5, 6, and 3 s, read live between submissions), against a declared hard cap of 90 s; the pre-submission gate (at least 120 s remaining) passed at 260 s, and the instance balance after the run is 241 s. No circuit was skipped; no duplicate was ever submitted. Hardware results are **MEASURED**; the diagnosis in §5.3.3 is analysis, and is labeled as such where it appears.

#### 5.3.1 Circuits, jobs, and depths

| Circuit | Job ID (ibm_kingston) | Transpiled depth | Nonlocal gates |
|---|---|---:|---:|
| \(W_{121}\) | `dcaulv86hquc73a86pj0` | 9,532 | 9,462 |
| \(W_{212}\) | `dcaum2g6hquc73a86png` | 9,005 | 8,334 |
| Discrepancy | `dcaum6saia7s73es1n50` | 18,878 | 18,058 |
| Ablation (fusion only) | `dcaum9g6hquc73a86q00` | 4 | 0 |

The three placement-carrying circuits are deep for a reason the construction makes unavoidable in this vocabulary: each generator block carries three shear networks (each on the order of 121 controlled phases, plus QFT pairs) and two Draper adders, and the discrepancy circuit carries six blocks. The ablation, which omits the placement update entirely, transpiles to depth 4. That contrast — depth 4 against depths of 9,005 to 18,878 — is the hardware story in one line, and the outcomes follow it exactly.

#### 5.3.2 Outcomes against the declared bars

**H-EMG-1 — word placements: FAIL.** *Bar:* for both words, the placement marginal's modal site is the exact site, with frequency \(\geq 0.05\). *Measured:* \(W_{121}\)'s modal site is \((629,827)\) at frequency \(0.00048828125\) — 2 of 4,096 counts; the exact site \((-728,504)\) received **0 of 4,096 counts**. \(W_{212}\)'s modal site is \((-652,331)\) at \(0.00048828125\); the exact site \((-455,315)\) received **0 of 4,096 counts**. Both modal frequencies sit at the statistical noise floor of the \(2^{22}\)-site marginal distribution. The words' placements did not survive the hardware.

**H-EMG-2 — discrepancy placement and \(\Delta q\): FAIL.** *Bar:* modal site \(=(-273,-189)\) at frequency \(\geq0.05\), with \(\Delta q=(21/13,0)\) recovered exactly from the modal site. *Measured:* modal site \((-249,279)\) at \(0.00048828125\); the exact site \((-273,-189)\) received **0 of 4,096 counts**; \(\Delta q\) was therefore not recovered on hardware. The quantity that the simulator read back at \(2.67\times10^{-51}\) is, on this device and this construction, unreadable — not approximately, but at zero counts on its exact site in every deep circuit.

**H-TURN — fusion-sector agreement: PASS.** *Bar:* \(|P_{W_{121}}(\mathrm{fus}=0)-P_{W_{212}}(\mathrm{fus}=0)|\leq0.05\). *Measured:* \(P_{W_{121}}(\mathrm{fus}=0)=0.380859375\) and \(P_{W_{212}}(\mathrm{fus}=0)=0.374267578125\), difference \(\mathbf{0.006591796875}\). The two words' turning sectors agree on hardware, as the integrated law requires.

**H-ABL — fusion-only ablation: PASS.** *Bars:* marginal modal site \(=(0,0)\) with frequency \(\geq0.50\), and \(|P_{\mathrm{abl}}(\mathrm{fus}=0)-P_{W_{121}}(\mathrm{fus}=0)|\leq0.10\). *Measured:* modal site \((0,0)\) at \(\mathbf{0.891845703125}\) (3,653 of 4,096 counts; the shortfall from 1.0 is readout error across 22 untouched register qubits, as the bar assumed); \(P_{\mathrm{abl}}(\mathrm{fus}=0)=0.390625\), difference against \(W_{121}\) of \(0.009765625\). The coupling removes exactly the placement, on hardware as in simulation.

**Observation (not a declared bar).** The discrepancy circuit's fusion return is \(P(\mathrm{fus}=0)=0.9814453125\) against an ideal of \(1.0\): in the braid sector Yang–Baxter holds, so the discrepancy's net fusion unitary is the identity and the fusion qubit returns to \(|0\rangle\). The turning sector survived a depth-18,878 circuit at 0.98 because the fusion qubit itself carries only the six single-qubit generator unitaries; the placement network acts on the other 22 qubits.

**Score: H-GATE PASS · H-EMG-1 FAIL · H-EMG-2 FAIL · H-TURN PASS · H-ABL PASS.**

#### 5.3.3 Diagnosis

The two FAILs are localized, and the localization is measured, not conjectured (analysis, labeled). The three deep circuits returned placement distributions at the noise floor — modal frequency \(0.00048828125\), exact sites at zero counts — while every shallow observable in the *same jobs* behaved near-ideally: fusion agreement \(0.006591796875\), discrepancy fusion return \(0.9814453125\), and the depth-4 ablation's modal frequency \(0.891845703125\). The transpiled placement networks carry 8,334–18,058 nonlocal gates; at any realistic two-qubit fidelity — even 99.5% per gate — the exact-site survival probability over 9,462 gates is on the order of \(0.995^{9462}\approx10^{-21}\). The placement information is not miscomputed. It is decohered away, gate by gate, exactly where the circuit is deep, and nowhere else.

The hardware verdict therefore splits along the same seam as the mathematics. **The turning sector is hardware-verified. The placement sector is verified at the classical and simulator levels (§5.1, §5.2 — the bridge at 8 of 8 bars) and is beyond the depth budget of current hardware in this construction.** A placement readout that survives hardware needs a shallower placement vocabulary. That is a design problem for a future run — stated here as the paper's named open item, and not attempted in this one.

---

## 6. Limits and open problems

### 6.1 Angles the grid vocabulary cannot hold

The bridge's shear construction exists because \(R(\alpha)\) is a lattice map in units of \(1/125\): its entries are fifths, \(5\) is invertible modulo \(2^{11}\), and the resulting modular matrix has determinant \(1\) and a three-shear decomposition. None of that survives a generic angle. The DERIVED CONDITION angle is the standing example: \(R(\pi/3)\) has irrational entries and is not a lattice map at units of \(1/125\), so **no gate-level \(\pi/3\) block exists in this vocabulary, and none is claimed**. What the record shows for \(\pi/3\) is exact at two weaker levels — the classical offset vanishes (§3.4), and the bridge's composition rule, iterated classically at \(\pi/3\), produces the identity discrepancy (§5.2, B-PI3) — and the scope paper's Stage-1 test showed the condition *representable* in the loaded grid vocabulary (T-INT-4). A vocabulary in which \(\pi/3\)-class rotations compose at gate level with the same exactness is **OPEN**. So is the general question the board's arithmetic luck conceals: the construction leans on \(\cos\alpha\) and \(\sin\alpha\) being rationals with denominator \(5\). Boards whose angles lack a small-denominator rational point are outside the construction as built, not outside the integrated law — the law of §3 is angle-general; the gate vocabulary is not.

### 6.2 The reachable set, the finite grid, and scale

The shear map is the exact update \((\star)\) on the visited, reachable state set of the declared board, and its unique modular extension off that set (§4.3). The bridge's exactness claim is scoped to the reachable set — the states the declared words, their inverses, and the discrepancy constructions actually present — and B-REF-2 verified the map on exactly those states. A longer word, a different board, or a driven excursion off the reachable set meets the modular extension, whose relationship to the rational update would have to be re-established state by state. The registers are likewise finite: 11 bits per coordinate at units of \(1/125\) is a window of \(\pm1024\) units (\(\pm8.192\) board units) with modular wrap, sized for this board's words with margin. Widening the window costs qubits linearly in bits and adder depth accordingly; refining the unit costs the same. No scaling law for the construction — in word length, in board size, in register width — is established in this paper, and no quantum advantage of any kind is claimed for it. The construction is a bookkeeping representation. Its costs are printed in §5.3.1 because they are part of what it is.

### 6.3 Pairing is not interaction

The integrated generator pairs a braid unitary and a pivot update over one event sequence; the two halves act on their own registers, and the integrated state is a tensor product throughout. The sectors do not interact beyond the pairing — there is no back-action of placement on the fusion sector, no coupling term, and no claim that one sector's physics drives the other's. This is the morning combined model's Level-1 factorization limit, inherited knowingly: a tensor join alone does not make sectors interact. What the integration adds over bookkeeping adjacency is narrower and, for the problem of §1, sufficient: the placement is *inside* the quantum state, produced by the same generator blocks that apply the braid word, and recoverable from the state by a declared readout. A genuinely interacting braid–pivot dynamics — in which the pivot data would enter the braid sector's unitaries, or the fusion outcome would steer subsequent pivots — is a different construction, and it is **OPEN** in the strong sense that this paper does not sketch one.

A related scope limit deserves its own sentence. The Fibonacci sector here is the standard two-dimensional braid representation, used as mathematics; the pivot sector is a system of plane rigid motions joined to it by the pairing construction. Nothing in this paper claims that material anyons undergo the board's pivots, that the grid register models a physical position of any quasiparticle, or that the integrated system describes a physical device. It is a representation-level construction joining two exact systems, verified as a representation.

### 6.4 The classical residue

Section 4.4 named the three places classical computation remains: the generator constants (computed from \((c_i,\alpha)\), with the same status as the braid representation's \(R\) and \(F\)), the readout solve that recovers \(\Delta q\) from a read vector, and the ledger \(\Lambda\) itself. A reader who wants the quantum part of the system to be self-contained in a stronger sense — generator constants derived in-circuit, \(\Delta q\) produced by a quantum algorithm rather than a classical solve of a measured vector, a ledger with a quantum carrier — is asking for a different, larger construction. The present one is explicit about its residue because the residue is where a future overclaim would live: the exactness of the offset recovery, for instance, is exactness of a classical solve applied to a state whose preparation the quantum side performed. On the simulator that preparation is near-perfect and the recovery error is \(2.67\times10^{-51}\); on hardware the preparation failed first (§5.3), and no readout arithmetic, however exact, recovers an offset from a state that decohered before measurement.

### 6.5 The hardware boundary, restated as an open problem

The hardware result of §5.3 is one run, on one backend (ibm_kingston), at one point in that device's calibration life. Its internal structure — shallow observables near-ideal in the same jobs whose deep placement distributions sit at the noise floor — supports the depth diagnosis, but the paper does not generalize the numbers beyond the run: a different backend, a different transpile, or error mitigation not attempted here could move the measured frequencies, and none of that is in this record. What generalizes is the arithmetic of the problem: a placement network of 8,334–18,058 nonlocal gates asks each gate to be right, in effect, eighteen thousand times in a row, and current devices do not do that. **The named open item is a shallower placement vocabulary**: a construction that carries exact placement — the same reachable-set exactness, the same generator-level composition — at a small fraction of the bridged circuits' depth. Candidate directions are design work for a future run and are not prejudged here; the requirement any of them must meet is fixed by this paper's bars, and the bars will be declared before that run starts, from the values in §5.

### 6.6 The excluded correspondence

One paragraph, labeled, and no more. **HYPOTHESIS:** the author's wider framing — recorded in the archive as the Box, a spherical grid from a declared center, which he names a quantum universe-mapping grid and precision-location telemetry guidance system for the known universe — holds that mathematics of this kind corresponds to the physical universe in a way that would make it a navigation instrument. This paper neither tests nor uses that correspondence. No claim in §§1–5 depends on it, no result in this paper is evidence for or against it, and it appears here only so that a reader of the archive meets it with its label already attached: it is the author's premise, awaiting a declared test of its own, and it is not part of what this construction establishes.

---

## 7. Reproducibility

### 7.1 The canonical start

All computations in this paper start from the configuration of §2.3, fixed in START.md: origin \(O=(0,0)\); axes \(A_1=(-7,0)\), \(A_2=(0,0)\), \(A_3=(7,0)\); \(\alpha=\operatorname{atan}(3/4)\) with \(u=4/5+3i/5\); \(h=4\), \(p=3\), \(b=6\), \(s=5\); grid units \(1/125\); gyro ledger \(I=M b^2/24\) (board instance \(I=3M/2\)), \(L=I\omega\), \(E=\tfrac12 I\omega^2\), reference rate \(\omega_0=2\pi\); generators \(\hat G_i=(\sigma_i,P_i)\) from the input state \(|0\rangle\otimes|0,0\rangle\). The board's five numbers \((h,p,b,s,d)=(4,3,6,5,7)\) regenerate every classical value in the paper; the board itself was reproduced at a second center with maximum deviation \(0.0\) in the December 6 lines-first run.

### 7.2 Precision and software

Classical values were computed in exact rational arithmetic (`fractions.Fraction`, complex rationals in \(u=4/5+3i/5\)) and cross-checked with mpmath at 50-digit precision. Circuit simulations used Qiskit 2.6.2 / Aer 0.18.2 in the program's `batl-qc` environment (statevector and 4,096-shot counts). Hardware used IBM Quantum's ibm_kingston via the same environment, 4,096 shots per circuit. Bars for every barred run were declared in the design paper or script header before the run and were not moved after results; the one criteria correction in the record (T-INT-1's marginal reading, §5.2) is logged as a between-runs note with its demonstrated reason, and was adopted in advance by the next stage's design paper — the mechanism this program uses, in place of quietly editing a bar.

### 7.3 Script and artifact inventory

All scripts were saved in their run folders, with provenance headers, before or with their execution.

*Integration folder* (`~/workspace/ai-collab/batl-brygemi-braid-integration-2026-12-06/`): design and record papers — `START.md`, `SCOPE.md`, `SIM-REPORT.md`, `BRIDGE.md`, `BRIDGE-REPORT.md`, `HARDWARE-BRIDGE-REPORT.md`, and this paper. Stage 1: `run_integration_sim.py`, `integration_sim_results.json`, and the diagnostic `diag_tint1_marginal.py`. Stage 2: `bridge_sim.py`, `bridge_results.json`, and the preserved first execution `bridge_results_run1_compose_defect.json`. Hardware: `run_bridge_ibm_hardware.py`, `hardware_bridge_jobs.json`, `hardware_bridge_results.json`, `fetch_bridge_exact_sites.py`, `hardware_bridge_exact_sites.json`.

*Euclid rerun folder* (`~/workspace/ai-collab/batl-euclid-rerun-2026-12-06/`): the classical integration — `yb_integration_classical.py`, `yb_integration_results.json`; its Aer stage — `run_yb_integration_aer.py`, `yb_integration_aer_results.json`; the rerun's builds — `pivot_field.py`, `multiaxis_pivots.py`, `combined_euclid.py`, `axis_extension.py`, `euclid_circuits.py`, with their results files; its hardware — `run_euclid_ibm_hardware.py`, `run_refined_euclid_ibm_hardware.py`, with job-ID, usage, and results files; and the reports — `TRANSLATION.md`, `SIM-REPORT.md`, `REFINE-REPORT.md`, `RERUN-REPORT.md`, `FULL-REPORT-EUCLID.md`, `INTEGRATION-REPORT.md`, `RUN-MAPS-EUCLID.md`. The chapter record is `~/workspace/ai-collab/brygemi-mathematics-2026-12-06/CHAPTER.md`; the naming record is `~/workspace/ai-collab/brygemi-mathematics-naming-2026-12-06.md`.

### 7.4 Hardware job index

Every hardware claim in this paper traces to one of these jobs, all on ibm_kingston. A hardware job is a record, not a recipe: the counts archived in the results files are the measurement; a fresh submission would be a new measurement on a recalibrated device, not a bit-for-bit reproduction, and this paper's claims rest on the archived counts.

| Stage | Job ID | Content | Outcome of record |
|---|---|---|---|
| Euclid rerun, run 1 | `dcaq3n4o36ts73d4hud0` | 11 circuits × 4,096 shots, 14 QPU s | 11 of 11 checks PASS; the bare-Yang–Baxter full-law TV \(0.239013671875\) of §3.5 was measured in this run's suite |
| Euclid rerun, refined | `dcaq5rg6hquc73a7ud70` | refined-run job, 8 QPU s | part of the refined run's 7 of 7 checks PASS |
| Euclid rerun, refined | `dcaq704o36ts73d4i5fg` | refined-run job, 4 QPU s | part of the refined run's 7 of 7 checks PASS |
| Euclid rerun, refined | `dcaq78ko36ts73d4i620` | refined-run job, 28 QPU s | part of the refined run's 7 of 7 checks PASS |
| Bridge hardware | `dcaulv86hquc73a86pj0` | bridged \(W_{121}\), 23 qubits × 4,096 shots, 5 QPU s | H-EMG-1 FAIL (§5.3.2); fusion probability enters H-TURN PASS |
| Bridge hardware | `dcaum2g6hquc73a86png` | bridged \(W_{212}\), 23 qubits × 4,096 shots, 5 QPU s | H-EMG-1 FAIL (§5.3.2); fusion probability enters H-TURN PASS |
| Bridge hardware | `dcaum6saia7s73es1n50` | bridged discrepancy, 23 qubits × 4,096 shots, 6 QPU s | H-EMG-2 FAIL (§5.3.2); fusion return \(0.9814453125\) (observation) |
| Bridge hardware | `dcaum9g6hquc73a86q00` | fusion-only ablation, 23 qubits × 4,096 shots, 3 QPU s | H-ABL PASS (§5.3.2) |

Usage accounting, sequential and live-read at the time: the Euclid rerun spent 54 QPU seconds across its five jobs (instance balance 314 s before, 260 s after); the bridge hardware run spent 19 QPU seconds across its four jobs (balance 260 s before, 241 s after).

### 7.5 What a reader can check, in order

1. From \((h,p,b,s,d)=(4,3,6,5,7)\) and \(u=4/5+3i/5\), recompute §3's anatomy in rational arithmetic; every closed form should reproduce with zero error.
2. Run `yb_integration_classical.py` and compare against §3.2–§3.4, including the independent \((A_1,A_3)\) pair and the \(39d/125\) deviation law.
3. Run `run_integration_sim.py` and compare against §5.2 Stage 1 — including the T-INT-1 FAIL as declared and the marginal diagnostic that explains it.
4. Run `bridge_sim.py` and compare against §5.2 Stage 2: the construction log's empty `loaded_placement_values`, the emergence marginals, and the \(\Delta q\) readback error of \(2.6727647100921956\times10^{-51}\).
5. Read the archived hardware counts (`hardware_bridge_results.json`, `hardware_bridge_exact_sites.json`) against §5.3's table — the passes and the failures alike — and the job index of §7.4 against the run folders' job-ID files.

---

## Conclusion

The problem this paper set out to solve was a bookkeeping gap with an exact size: two braid words, identical in every quantity their unaugmented records carry, land \(21\sqrt{10}/25\) apart. BryGemi Mathematics — the pivot algebra Bryan Houk built out of his Euclid work — names the missing quantity, and its integrated law states the joined system's behavior exactly: equality in the turning sector, conjugacy in placement, the offset \(\Delta q\) a deterministic function of the generators and a carried entry of the augmented ledger. The bridge construction then does the thing the first integrated design did not: it makes the placement *earned* — produced inside the quantum state by the generator blocks alone, through a shear-and-adder arithmetic that is exact on the board's reachable set, and read back out of the state at \(2.67\times10^{-51}\) on the simulator.

The same record that establishes the construction also fixes its current boundary, measured rather than argued: on present hardware the placement network is too deep to survive, and the exact sites come back at zero counts while the shallow sectors of the same jobs pass near-ideally. Both halves are the result. A construction that carries placement exactly, a law that says where the bare identity stops, a simulator verification at eight of eight bars, and a hardware failure localized to the gate depth of one vocabulary — that is the complete statement of what was built, and the open item it leaves is the one the next run starts from: a shallower way to say the same exact thing.

---

*Draft written December 6, 2026, from the BryGemi archive, at Bryan Houk's direction. Sources of record: the integration folder's START.md, SCOPE.md, SIM-REPORT.md, BRIDGE.md, BRIDGE-REPORT.md, and HARDWARE-BRIDGE-REPORT.md; the Euclid rerun's INTEGRATION-REPORT.md; and the Pivot Chapter record, CHAPTER.md. Nothing in this draft has been sent, published, posted, or submitted.*
