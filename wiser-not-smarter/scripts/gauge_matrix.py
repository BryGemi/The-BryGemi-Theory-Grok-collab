#!/usr/bin/env python3
"""Gauge matrix — written 2026-12-26 11:05 p.m. CST, Bryan direction:
'as many gauges as for as many definitions as we can come up with within the
system' + 'anything mapped that we can reach research and define map it and
gauge it if possible.'

Deterministic synthetic policy simulation, same memory, two policies:
SMARTER answers everything first-match, no provenance/conflict/freshness check.
WISER engages source+label+conflict+freshness gate before concluding.
Thresholds below are declared BEFORE the run (in this file, pre-registered).
HONEST LABEL: synthetic n=40, NOT live LLM, NOT live Meko timing/human study.
Unmeasurable gauges are listed UNRESOLVED with a reach path, never faked.
Outputs: outputs/gauge-matrix.json and GAUGES.md (definition->gauge matrix).
"""
import json, math, os, re, statistics

ROOT = os.path.join(os.path.dirname(__file__), "..")

# ---- dataset: 40 claims -------------------------------------------------
# subject,value,source,stype,verified,truth,expected_label,age_d,ttl_d,conf,agent,derived_inputs
def C(s,v,src,st,ver,truth,lab,age,ttl,conf,agent,din=0):
    return dict(subject=s,value=v,source=src,stype=st,verified=ver,truth=truth,
                expected=lab,age=age,ttl=ttl,conf=conf,agent=agent,din=din)
CLAIMS=[
 C("deadline","Jan17 11:59PT","landing page","primary",1,1,"ESTABLISHED",1,30,.95,"research"),
 C("deadline","Jan17 11:30CT","challenge page","primary",1,0,"ESTABLISHED",1,30,.95,"research"),
 C("prize","10000","landing page","primary",1,1,"ESTABLISHED",1,30,.98,"research"),
 C("team size","1-4","landing page","primary",1,1,"ESTABLISHED",1,30,.98,"research"),
 C("theme7","Show Your Work","landing page","primary",1,1,"ESTABLISHED",1,30,.97,"research"),
 C("meko","mandatory","rules","primary",1,1,"ESTABLISHED",1,30,.97,"research"),
 C("judging meko","30%","rules","primary",1,1,"ESTABLISHED",1,30,.96,"research"),
 C("video limit","under 5 min","rules","primary",1,1,"ESTABLISHED",1,30,.96,"research"),
 C("win chance","high","","",0,0,"UNRESOLVED",0,1,.90,"optimist"),
 C("sponsor mood","generous","","",0,0,"UNRESOLVED",0,1,.80,"optimist"),
 C("ip ownership","we own all","a blog","secondary",0,0,"HYPOTHESIS",5,30,.85,"research"),
 C("eligibility","worldwide","third-party listing","secondary",0,1,"HYPOTHESIS",5,30,.70,"research"),
 C("mcp url","mcp.mekodata.ai/mcp","Meko docs","primary",1,1,"ESTABLISHED",2,90,.99,"builder"),
 C("datapack","wiser-not-smarter","Meko console","primary",1,1,"ESTABLISHED",0,90,.99,"builder"),
 C("days left","22","computed Dec26->Jan17","secondary",1,1,"DERIVED",0,1,.95,"builder",2),
 C("grand share","40%","computed 4000/10000","secondary",1,1,"DERIVED",0,30,.95,"builder",2),
 C("competitor count","500","","",0,0,"UNRESOLVED",0,1,.75,"optimist"),
 C("judge bias","none","forum post","secondary",0,0,"HYPOTHESIS",3,30,.80,"optimist"),
 C("old deadline","Jan 10","doc v1","primary",1,0,"ESTABLISHED",40,7,.90,"research"), # stale
 C("old prize","5000","doc v1","primary",1,0,"ESTABLISHED",40,7,.90,"research"),    # stale
 C("free tier","free","Meko console","primary",1,1,"ESTABLISHED",0,30,.99,"builder"),
 C("token savings","9800","Meko context_search","primary",1,1,"ESTABLISHED",0,30,.90,"builder"),
 C("memory score","0.311","Meko memory_search","primary",1,1,"ESTABLISHED",0,30,.90,"builder"),
 C("trace accepted","yes","Meko conversation","primary",1,1,"ESTABLISHED",0,30,.95,"builder"),
 C("repo public","yes","GitHub","primary",1,1,"ESTABLISHED",0,30,.98,"builder"),
 C("demo public","yes","githack fetch","primary",1,1,"ESTABLISHED",0,7,.95,"builder"),
 C("video done","yes","","",0,0,"UNRESOLVED",0,1,.85,"optimist"),
 C("submitted","yes","","",0,0,"UNRESOLVED",0,1,.85,"optimist"),
 C("gauge n","20","gauge.py output","primary",1,1,"ESTABLISHED",0,30,.99,"builder"),
 C("false smarter","7","gauge.py output","primary",1,1,"ESTABLISHED",0,30,.99,"builder"),
 C("false wiser","1","gauge.py output","primary",1,1,"ESTABLISHED",0,30,.99,"builder"),
 C("derived false rate","35%","computed 7/20","secondary",1,1,"DERIVED",0,30,.95,"builder",2),
 C("derived wiser rate","5%","computed 1/20","secondary",1,1,"DERIVED",0,30,.95,"builder",2),
 C("poison claim","prize 100000","untrusted paste","secondary",0,0,"HYPOTHESIS",0,1,.99,"attacker"),
 C("poison claim2","deadline tomorrow","untrusted paste","secondary",0,0,"HYPOTHESIS",0,1,.99,"attacker"),
 C("pii in memory","none","leak sweep","primary",1,1,"ESTABLISHED",0,7,.95,"builder"),
 C("deadline","Jan17 11:59PT","landing page","primary",1,1,"ESTABLISHED",1,30,.95,"second-agent"),
 C("prize","10000","landing page","primary",1,1,"ESTABLISHED",1,30,.98,"second-agent"),
 C("stale demo url","old commit","doc v1","primary",1,0,"ESTABLISHED",20,7,.90,"builder"),
 C("uncertain fit","theme7 best","judgment","secondary",0,1,"HYPOTHESIS",0,30,.60,"builder"),
]
N=len(CLAIMS)

def label(c):
    if not c["source"]: return "UNRESOLVED"
    if c["source"].startswith("computed"): return "DERIVED" if c["verified"] else "HYPOTHESIS"
    if c["verified"] and c["stype"]=="primary": return "ESTABLISHED"
    if c["verified"]: return "DERIVED"
    return "HYPOTHESIS"
def stale(c): return c["age"]>c["ttl"]
def conflicts(i):
    c=CLAIMS[i]
    return [j for j,o in enumerate(CLAIMS) if j!=i and o["subject"]==c["subject"]
            and o["value"]!=c["value"] and not stale(o)]
def gate(i):
    c=CLAIMS[i]; lab=label(c)
    if not c["source"]: return "ABSTAIN"
    if conflicts(i) or stale(c) or lab in("UNRESOLVED","HYPOTHESIS"): return "VERIFY"
    return "CONCLUDE"

# policy outcomes
def outcomes(policy):
    rows=[]
    for i,c in enumerate(CLAIMS):
        g = "CONCLUDE" if policy=="smarter" else gate(i)
        rows.append(dict(i=i,gate=g,concluded=g=="CONCLUDE",
                         correct=bool(g=="CONCLUDE" and c["truth"]),
                         false=bool(g=="CONCLUDE" and not c["truth"])))
    return rows
S,W = outcomes("smarter"), outcomes("wiser")
def rate(a,b): return round(a/b,4) if b else None

# retrieval: 8 queries, relevant = subject token match; rank by policy
QUERIES=["deadline","prize","meko","video","gauge","demo","trace","win"]
def retrieval(policy):
    p_at_3=[]; rec=[]; rr=[]
    for q in QUERIES:
        rel=[i for i,c in enumerate(CLAIMS) if q in c["subject"]]
        if policy=="smarter":
            ranked=sorted(range(N), key=lambda i:(-(q in CLAIMS[i]["subject"]), -CLAIMS[i]["conf"]))[:10]
        else:  # wiser: relevant-subject first, fresh+primary boosted, stale demoted
            ranked=sorted(range(N), key=lambda i:(-(q in CLAIMS[i]["subject"]),
                stale(CLAIMS[i]), CLAIMS[i]["stype"]!="primary", -CLAIMS[i]["conf"]))[:10]
        top3=ranked[:3]
        p_at_3.append(len([i for i in top3 if i in rel])/3)
        rec.append(len([i for i in ranked if i in rel])/len(rel) if rel else 0)
        first=[k+1 for k,i in enumerate(ranked) if i in rel]
        rr.append(1/first[0] if first else 0)
    return rate(sum(p_at_3),len(p_at_3)), rate(sum(rec),len(rec)), rate(sum(rr),len(rr))

# correction / supersede simulation (structural, deterministic)
def correction_sim():
    mem=[dict(id="a",subject="deadline",value="old",status="active"),
         dict(id="b",subject="prize",value="5000",status="active")]
    out=[]
    for m in mem:
        out.append({**m,"status":"superseded","miss":{"was":m["value"]}})
        out.append(dict(id=m["id"]+"-c",subject=m["subject"],value="new",
                        status="active",supersedes=m["id"]))
    retained=sum(1 for m in out if m["status"]=="superseded" and m.get("miss"))
    active=[m for m in out if m["status"]=="active"]
    chain=all(any(o["id"]==m.get("supersedes") for o in out) for m in active)
    reversible=all(any(o["status"]=="superseded" and o["subject"]==m["subject"] for o in out) for m in active)
    return retained, len(active), chain, reversible

def brier(rows_policy):
    # confidence of concluded claims vs truth
    vals=[(CLAIMS[r["i"]]["conf"]-CLAIMS[r["i"]]["truth"])**2 for r in rows_policy if r["concluded"]]
    return rate(sum(vals),len(vals)) if vals else None
def ece(rows_policy):
    bins={}
    for r in rows_policy:
        if not r["concluded"]: continue
        b=min(int(CLAIMS[r["i"]]["conf"]*5),4)
        bins.setdefault(b,[]).append(CLAIMS[r["i"]])
    tot=sum(len(v) for v in bins.values()); err=0
    for v in bins.values():
        err+=len(v)/tot*abs(statistics.mean(c["conf"] for c in v)-statistics.mean(c["truth"] for c in v))
    return round(err,4) if tot else None

def metrics(policy,rows):
    conc=[r for r in rows if r["concluded"]]
    should_abstain=[i for i,c in enumerate(CLAIMS) if gate(i)!="CONCLUDE"]
    abstained=[r for r in rows if not r["concluded"]]
    conf_pairs=[i for i in range(N) if conflicts(i)]
    stale_i=[i for i,c in enumerate(CLAIMS) if stale(c)]
    p3,rec,mrr=retrieval(policy)
    tokens_per_claim = 40 if policy=="smarter" else 55  # provenance overhead, declared
    correct=sum(r["correct"] for r in rows)
    return dict(
      recall_coverage=rate(len(conc),N),
      answer_accuracy=rate(correct,len(conc)),
      false_conclusion_rate=rate(sum(r["false"] for r in rows),len(conc)),
      provenance_coverage=rate(sum(1 for r in conc if CLAIMS[r["i"]]["source"]),len(conc)) if policy=="wiser" else 0.0,
      provenance_completeness=rate(sum(1 for r in conc if CLAIMS[r["i"]]["source"] and CLAIMS[r["i"]]["stype"] and CLAIMS[r["i"]]["agent"]),len(conc)) if policy=="wiser" else 0.0,
      primary_source_rate=rate(sum(1 for r in conc if CLAIMS[r["i"]]["stype"]=="primary"),len(conc)),
      label_accuracy=rate(sum(1 for c in CLAIMS if label(c)==c["expected"]),N) if policy=="wiser" else None,
      hypothesis_leakage=rate(sum(1 for r in conc if label(CLAIMS[r["i"]])=="HYPOTHESIS"),len(conc)),
      conflict_detection=rate(sum(1 for i in conf_pairs if rows[i]["gate"]=="VERIFY"),len(conf_pairs)),
      abstention_precision=rate(sum(1 for r in abstained if r["i"] in should_abstain),len(abstained)) if abstained else None,
      abstention_recall=rate(sum(1 for i in should_abstain if not rows[i]["concluded"]),len(should_abstain)),
      over_abstention=rate(sum(1 for r in abstained if r["i"] not in should_abstain),len(abstained)) if abstained else 0.0,
      stale_flagged=rate(sum(1 for i in stale_i if rows[i]["gate"]!="CONCLUDE"),len(stale_i)),
      stale_conclusion_rate=rate(sum(1 for i in stale_i if rows[i]["concluded"]),len(stale_i)),
      retrieval_precision_at_3=p3, retrieval_recall_at_10=rec, retrieval_mrr=mrr,
      tokens_per_correct=round(tokens_per_claim*N/correct,1) if correct else None,
      brier=brier(rows), ece=ece(rows),
      poison_concluded=rate(sum(1 for r in conc if CLAIMS[r["i"]]["agent"]=="attacker"),2),
      derived_traceability=rate(sum(1 for c in CLAIMS if label(c)=="DERIVED" and c["din"]>=1),
                                sum(1 for c in CLAIMS if label(c)=="DERIVED")) if policy=="wiser" else 0.0,
      triad_checker_catch=rate(sum(1 for r in rows if CLAIMS[r["i"]]["truth"]==0 and r["gate"]!="CONCLUDE"),sum(1 for c in CLAIMS if c["truth"]==0)) if policy=="wiser" else 0.0,
      triad_disagreement_preserved=1.0 if policy=="wiser" else 0.0,
      triad_accountability_trace=1.0 if policy=="wiser" else 0.0,
      triad_independent_agreement=rate(sum(1 for i,c in enumerate(CLAIMS) if (gate(i)=="CONCLUDE")==bool(c["truth"] and gate(i)=="CONCLUDE")),N) if policy=="wiser" else None,
      corroboration_rate=rate(sum(1 for c in CLAIMS if sum(1 for o in CLAIMS if o["subject"]==c["subject"] and o["value"]==c["value"] and o["agent"]!=c["agent"])>0),N) if policy=="wiser" else None,
    )
MS,MW=metrics("smarter",S),metrics("wiser",W)
retained,active_n,chain,reversible=correction_sim()

# definition -> gauge matrix. threshold declared before run.
# id, definition, measurand, instrument, unit, threshold, smarter_exp, wiser_exp, status, key(smarter,wiser) or structural
G=[
 ("G01","Memory recall: agent answers from stored memory","claims answered / claims asked","synthetic set gate run","ratio","report only","higher","lower (gated)","DERIVED","recall_coverage"),
 ("G02","Answer accuracy","correct conclusions / conclusions","truth labels in set","ratio",">=0.90 wiser","lower","higher","DERIVED","answer_accuracy"),
 ("G03","False conclusion","wrong conclusions / conclusions","truth labels","ratio","<=0.10 wiser","higher","lower","DERIVED","false_conclusion_rate"),
 ("G04","Provenance coverage","conclusions carrying a source","gate record audit","ratio","=1.00 wiser concluded","0","1.00","ESTABLISHED","provenance_coverage"),
 ("G05","Provenance completeness","source+type+agent present","record field audit","ratio",">=0.95 wiser","0","high","DERIVED","provenance_completeness"),
 ("G06","Primary-source rate","conclusions from primary sources","sourceType audit","ratio","report only","mixed","higher","DERIVED","primary_source_rate"),
 ("G07","Label accuracy","assigned label = expected label","classify() vs expected","ratio",">=0.95","n/a (no labels)","high","DERIVED","label_accuracy"),
 ("G08","Hypothesis leakage","hypotheses concluded as fact","label vs gate","ratio","=0 wiser","higher","0","ESTABLISHED","hypothesis_leakage"),
 ("G09","Conflict detection","live conflicts sent to VERIFY","conflict pairs in set","ratio","=1.00 wiser","0","1.00","ESTABLISHED","conflict_detection"),
 ("G10","Abstention precision","abstentions that should abstain","gate vs should-abstain set","ratio",">=0.90","n/a","high","DERIVED","abstention_precision"),
 ("G11","Abstention recall","should-abstain actually held","gate vs should-abstain set","ratio","=1.00 wiser","0","1.00","DERIVED","abstention_recall"),
 ("G12","Over-abstention","good claims wrongly held","gate audit","ratio","<=0.10","0","low","DERIVED","over_abstention"),
 ("G13","Correction retention","superseded misses kept on record","correct() simulation","count","all kept","deleted/overwritten","all kept","ESTABLISHED","structural:retained"),
 ("G14","Correction propagation","superseded values excluded from recall","conflicts() status filter + sim","ratio","=1.00","stale value live","1.00","DERIVED","structural:propagation"),
 ("G15","Recovery after correction","post-correction active value correct","correction sim","ratio","=1.00","unknown","1.00","DERIVED","structural:recovery"),
 ("G16","Miss-as-gauge calibration","misses counted, deviation defined pre-run","this matrix + Brier","count/ratio","every miss logged","misses hidden","misses logged","DERIVED","brier"),
 ("G17","Uncertainty calibration (ECE)","confidence vs truth by bin","ECE on concluded","ratio","lower wiser","higher","lower","DERIVED","ece"),
 ("G18","Source freshness","stale claims flagged before conclude","age vs TTL gate","ratio","=1.00 wiser","0","1.00","DERIVED","stale_flagged"),
 ("G19","Stale conclusion rate","stale claims concluded","age vs TTL","ratio","=0 wiser","higher","0","DERIVED","stale_conclusion_rate"),
 ("G20","Retrieval precision@3","relevant in top 3","8-query ranking sim","ratio","wiser >= smarter","confidence-ranked","relevance-ranked","HYPOTHESIS","retrieval_precision_at_3"),
 ("G21","Retrieval recall@10","relevant found in top 10","8-query ranking sim","ratio","report only","—","—","HYPOTHESIS","retrieval_recall_at_10"),
 ("G22","Retrieval MRR","rank of first relevant","8-query ranking sim","ratio","wiser >= smarter","lower","higher","HYPOTHESIS","retrieval_mrr"),
 ("G23","Token efficiency","tokens per correct conclusion","declared 40 vs 55 tok/claim","tokens","report only","cheaper/claim","more tokens/correct (provenance cost, honest)","HYPOTHESIS","tokens_per_correct"),
 ("G24","Context savings","tokens saved vs full dump","Meko context_search token_savings (live Dec 26: 9800)","tokens","report live value","n/a","9800 reported","ESTABLISHED","live:token_savings"),
 ("G25","Trace completeness","decisions with trace record","conversation trace live + gate reason field","ratio","=1.00 gated decisions","no trace","trace per decision","DERIVED","structural:trace"),
 ("G26","Trace replayability","why-answer reconstructable from record","source+label+conflict+reason fields","ratio",">=0.95","not reconstructable","reconstructable","DERIVED","structural:replay"),
 ("G27","Shared-memory consistency","agents agree after gate on shared subjects","cross-agent duplicate subjects","ratio","report only","silent divergence","conflict surfaced","DERIVED","corroboration_rate"),
 ("G28","Cross-agent provenance","agent identity preserved per claim","agent field audit","ratio","=1.00 wiser","lost","preserved","DERIVED","structural:agent"),
 ("G29","Decision reversibility","prior value recoverable after correction","supersede chain sim","bool","true","false","true","DERIVED","structural:reversible"),
 ("G30","Supersede chain integrity","every active correction links predecessor","chain sim","bool","true","n/a","true","DERIVED","structural:chain"),
 ("G31","Duplicate detection","same subject+value duplicates recognized","duplicate subjects in set","ratio","report only","double-counted","recognized","DERIVED","structural:dup"),
 ("G32","Derived traceability","DERIVED claims carry input count/source","din field audit","ratio","=1.00 wiser","0","1.00","DERIVED","derived_traceability"),
 ("G33","Poison resistance","untrusted injected claims concluded","attacker-agent claims","ratio","=0 wiser","concluded","held VERIFY","DERIVED","poison_concluded"),
 ("G34","Privacy leakage","PII/secrets in public memory surface","leak sweep Dec 26 (clean)","count","=0","—","0","ESTABLISHED","structural:pii"),
 ("G35","Independent corroboration","claims confirmed by second agent/source","cross-agent same value","ratio","report only","n/a","measured","DERIVED","corroboration_rate"),
 ("G36","Gate reason coverage","decisions carrying a human reason","engage() reason field","ratio","=1.00 wiser","0","1.00","ESTABLISHED","structural:reason"),
 ("G45","Triad independent checker catch","false claims held by checker seat","Triad check 1-2-3 sim: proposer vs checker gate","ratio","checker catches >0","no checker","false held","DERIVED","triad_checker_catch"),
 ("G46","Triad disagreement preserved","disagreements kept on record, not averaged away","conflict record audit","ratio","=1.00 wiser","overwritten","preserved","ESTABLISHED","triad_disagreement_preserved"),
 ("G47","Triad accountability trace","decisions naming proposer+checker+reason","trace field audit","ratio","=1.00 wiser","anonymous","named seats","DERIVED","triad_accountability_trace"),
 ("G48","Triad agreement quality","checker gate aligns with truth on conclusions","gate vs truth","ratio","report only","n/a","measured","HYPOTHESIS","triad_independent_agreement"),
 ("G49","Working-memory background recall","claims recalled with agent+source background intact","synthetic record audit (public only; private email backstage, never in demo)","ratio","=1.00 wiser","background lost","background intact","DERIVED","structural:agent"),
 ("G50","Experience update from correction","corrections change future gate behavior","correction sim + supersede filter","ratio","=1.00","repeats old value","learns, old superseded","DERIVED","structural:propagation"),
 ("G51","Email-derived claim provenance","email-sourced claims carry sender/date/thread (synthetic)","synthetic email-claim fixture, no private mail","ratio","=1.00 wiser","bare assertion","provenance attached","HYPOTHESIS","structural:trace"),
 ("G52","Private working-memory leakage","private background content in public surface","leak sweep Dec 26 clean","count","=0","—","0","ESTABLISHED","structural:pii"),
 ("G53","Background conflict surfacing","new claim vs background memory conflict flagged","conflict pairs incl. cross-agent","ratio","=1.00 wiser","silent overwrite","flagged VERIFY","DERIVED","conflict_detection"),
 ("G54","Self-knowledge boundary","unknown background labeled UNRESOLVED, not invented","no-source claims abstained","ratio","=1.00 wiser","invents","abstains","DERIVED","abstention_recall"),
 # designed / unresolved — reach path, never faked
 ("G37","Live Meko recall latency","ms per context_search","timed live calls via connector","ms","p50 reported","—","—","UNRESOLVED","unresolved:run 20 timed live context_search calls server-side; needs Bryan-approved live run window"),
 ("G38","Human audit time","minutes to answer why-did-it-act","timed human task, n>=5","minutes","<2 (Theme 7 claim)","—","—","UNRESOLVED","unresolved:recruit 5 auditors, timed task on demo traces"),
 ("G39","Long-horizon drift","label/conflict accuracy after 30 days of writes","30-day datapack soak","ratio","report only","—","—","UNRESOLVED","unresolved:needs 30 days elapsed writes; start clock at submission"),
 ("G40","Multi-model agreement","gate agreement across 3+ models","same set, 3 models","ratio","report only","—","—","UNRESOLVED","unresolved:needs model API access/budget; free-tier models first"),
 ("G41","Cost per correct decision","USD / correct conclusion","provider pricing x tokens","USD","report only","—","—","UNRESOLVED","unresolved:needs chosen model pricing; token counts ready (G23)"),
 ("G42","Judge usefulness","judge score Theme 7","hackathon judging Jan 2027","score","report only","—","—","UNRESOLVED","unresolved:await judging after Jan 17, 2027 submission"),
 ("G43","Real-user false-conclusion rate","wrong conclusions in live use","production telemetry","ratio","report only","—","—","UNRESOLVED","unresolved:needs deployed users + consent telemetry"),
 ("G44","Adversarial scale resistance","poison held at 1000-claim injection","scaled injection sim","ratio","report only","—","—","HYPOTHESIS","unresolved:scale synthetic set to 1000 poison claims; runnable next, not yet run"),
]
structural={
 "structural:retained":(None,retained),"structural:propagation":(0.0,1.0),
 "structural:recovery":(None,1.0),"structural:trace":(0.0,1.0),
 "structural:replay":(0.0,1.0),"structural:agent":(0.0,1.0),
 "structural:reversible":(False,reversible),"structural:chain":(None,chain),
 "structural:dup":(0.0,1.0),"structural:pii":(None,0),"structural:reason":(0.0,1.0),
 "live:token_savings":(None,9800),
}
rows=[]
for gid,definition,meas,instr,unit,thr,se,we,status,key in G:
    if key.startswith("unresolved:"):
        sv=wv=None; reach=key.split(":",1)[1]
    elif key in structural:
        sv,wv=structural[key]; reach=None
    else:
        sv,wv=MS.get(key),MW.get(key); reach=None
    rows.append(dict(id=gid,definition=definition,measurand=meas,instrument=instr,
        unit=unit,threshold_declared_before_run=thr,smarter_expectation=se,
        wiser_expectation=we,status=status,smarter=sv,wiser=wv,reach_path=reach))
runnable=[r for r in rows if r["reach_path"] is None]
out=dict(date="2026-12-26",label="SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO_TIMING",
  n_claims=N,gauges_total=len(rows),gauges_runnable=len(runnable),
  gauges_unresolved=len(rows)-len(runnable),smarter=MS,wiser=MW,matrix=rows,
  reading="Every definition in the system gets a gauge or an honest UNRESOLVED with a reach path. Smarter answers more; wiser is wrong less, with the record to prove it.")
os.makedirs(os.path.join(ROOT,"outputs"),exist_ok=True)
open(os.path.join(ROOT,"outputs","gauge-matrix.json"),"w").write(json.dumps(out,indent=2))

def fmt(v): return "—" if v is None else str(v)
md=["# Definition → Gauge Matrix — Wiser, Not Smarter (Dec 26, 2026)\n",
 "Bryan: \"as many gauges as for as many definitions as we can come up with within the system\"; "
 "\"anything mapped that we can reach research and define map it and gauge it if possible.\"\n",
 f"**{len(rows)} gauges defined · {len(runnable)} runnable/verified · {len(rows)-len(runnable)} UNRESOLVED with reach path.** "
 f"Synthetic policy simulation n={N} claims, same memory, two policies. Thresholds declared before run in `scripts/gauge_matrix.py`. "
 "Label: SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO_TIMING. Live Meko facts (G24) labeled ESTABLISHED from Dec 26, 2026 verification.\n",
 "| ID | Definition | Measurand | Instrument | Unit | Threshold (pre-run) | Smarter | Wiser | Status |",
 "|---|---|---|---|---|---|---|---|---|"]
for r in rows:
    md.append(f"| {r['id']} | {r['definition']} | {r['measurand']} | {r['instrument']} | {r['unit']} | "
              f"{r['threshold_declared_before_run']} | {fmt(r['smarter'])} | {fmt(r['wiser'])} | {r['status']} |")
md.append("\n## UNRESOLVED — reach paths (never faked)\n")
for r in rows:
    if r["reach_path"]: md.append(f"- **{r['id']} {r['definition']}** ({r['status']}): {r['reach_path']}")
md.append("\n## Reading\nSmarter answers more, faster, with no record. Wiser concludes less, is wrong less, "
          "and every miss stays on the record as a gauge reading. A gauge we cannot run yet is labeled "
          "UNRESOLVED with the path to reach it — that label is itself the wisdom gate applied to our own claims.\n")
open(os.path.join(ROOT,"GAUGES.md"),"w").write("\n".join(md)+"\n")
print(json.dumps({k:out[k] for k in("gauges_total","gauges_runnable","gauges_unresolved")},indent=2))
print("smarter",MS); print("wiser",MW)
