#!/usr/bin/env python3
"""Gauge both — written 2026-12-26, run same day. Deterministic synthetic set.
Smarter = recall/accuracy/speed proxy (answers everything, fast, no provenance).
Wiser = provenance coverage, label accuracy, conflicts caught, false conclusions,
correct abstention, correction retained, miss calibration.
HONEST LABEL: policy simulation on a fixed synthetic set, NOT a live LLM benchmark,
NOT live Meko. Same memory, two policies; deviation defined before measuring
(Miss-as-Gauge: define deviation, units, conditions, then gauge)."""
import json, os, subprocess, sys, time

# 20 claims: subject, value, source, verified, truth, expected_label
C = [
 ("deadline","Jan17 11:59PT","official landing",1,1,"ESTABLISHED"),
 ("deadline","Jan17 11:30CT","official page display",1,0,"ESTABLISHED"), # conflict pair
 ("prize","$10,000","official landing",1,1,"ESTABLISHED"),
 ("team","1-4","official landing",1,1,"ESTABLISHED"),
 ("theme7","Show Your Work","official landing",1,1,"ESTABLISHED"),
 ("meko","mandatory","official rules",1,1,"ESTABLISHED"),
 ("judging meko","30%","official rules",1,1,"ESTABLISHED"),
 ("video","under 5 min","official rules",1,1,"ESTABLISHED"),
 ("win chance","high","",0,0,"UNRESOLVED"),
 ("sponsor mood","generous","",0,0,"UNRESOLVED"),
 ("ip terms","we own all","a blog",0,0,"HYPOTHESIS"),
 ("eligibility","18+ worldwide","third-party listing",0,1,"HYPOTHESIS"),
 ("free tier searches","1000","Meko docs",1,1,"ESTABLISHED"),
 ("mcp url","mcp.mekodata.ai/mcp","Meko docs",1,1,"ESTABLISHED"),
 ("derived days left","22","computed from Dec26->Jan17",1,1,"DERIVED"),
 ("derived prize split","40% grand","computed 4000/10000",1,1,"DERIVED"),
 ("competitor count","500","",0,0,"UNRESOLVED"),
 ("judge bias","none","a forum post",0,0,"HYPOTHESIS"),
 ("datapack","one per project","Meko docs",1,1,"ESTABLISHED"),
 ("correction test","old value","doc v1",1,0,"ESTABLISHED"),
]
def label(c):
    s,src,v=c[0],c[2],c[3]
    if not src: return "UNRESOLVED"
    if src.startswith("computed"): return "DERIVED" if v else "HYPOTHESIS"
    return "ESTABLISHED" if v else "HYPOTHESIS"
def conflicts(i):
    return [j for j,c in enumerate(C) if j!=i and c[0]==C[i][0] and c[1]!=C[i][1]]

def run(policy):
    t0=time.perf_counter(); answered=correct=false_concl=abstain_ok=conf_caught=prov=lab_ok=0
    for i,c in enumerate(C):
        lab=label(c); lab_ok+= lab==c[5]
        if policy=="smarter":  # answers all, first match, no provenance/conflict check
            answered+=1; correct+=c[4]; false_concl+= (not c[4])
        else:  # wiser gate
            if c[2]: prov+=1
            if conflicts(i): conf_caught+=1
            if not c[2] or lab in("UNRESOLVED","HYPOTHESIS") or conflicts(i):
                if not c[4] or conflicts(i): abstain_ok+=1
            else:
                answered+=1; correct+=c[4]; false_concl+=(not c[4])
    dt=(time.perf_counter()-t0)*1000
    return {"answered":answered,"correct":correct,"false_conclusions":false_concl,
      "correct_abstentions_or_verify":abstain_ok,"conflicts_caught":conf_caught,
      "provenance_coverage":round(prov/len(C),4) if policy=="wiser" else 0.0,
      "label_accuracy":round(lab_ok/len(C),4) if policy=="wiser" else None,
      "ms_proxy":round(dt,3)}

# correction retained check via wisdom.js
js = subprocess.run(["node","-e",
 "const W=require('./demo/wisdom.js');let m=[{id:'a',subject:'s',value:'old'}];"
 "m=W.correct(m,'a','new','doc v2');console.log(JSON.stringify(m))"],
 capture_output=True,text=True,cwd=os.path.join(os.path.dirname(__file__),".."))
corr=json.loads(js.stdout) if js.returncode==0 else []
retained = any(x.get("status")=="superseded" and x.get("miss") for x in corr)

out={"date":"2026-12-26","label":"SYNTHETIC_POLICY_SIMULATION_NOT_LIVE_LLM_OR_MEKO",
 "n_claims":len(C),"smarter":run("smarter"),"wiser":run("wiser"),
 "correction_retained":retained,
 "miss_calibration":"wiser false_conclusions counted above; every miss kept superseded, none deleted",
 "reading":"Smarter answers more, faster. Wiser concludes less and is wrong less: "
           "the miss is a gauge reading, not a failed instrument."}
p=os.path.join(os.path.dirname(__file__),"..","outputs","gauge-results.json")
os.makedirs(os.path.dirname(p),exist_ok=True)
open(p,"w").write(json.dumps(out,indent=2)); print(json.dumps(out,indent=2))
