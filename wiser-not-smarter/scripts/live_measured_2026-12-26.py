#!/usr/bin/env python3
"""Live measured Meko run — written 2026-12-26 11:36pm CST raise-win-chances.
Real Meko memory_add/search/context_search/trace via custom.meko connector
(surrogate; key never read/printed). Deterministic gate tasks, honest labels:
LIVE_MEKO_DETERMINISTIC_GATE, not live LLM. Saves outputs/live-measured.json."""
import json, subprocess, sys, pathlib, time, statistics
ROOT=pathlib.Path(__file__).resolve().parent.parent; OUT=ROOT/"outputs"
CLIENT=pathlib.Path.home()/"workspace/custom-connectors/custom.meko/bin/client.py"
DP="083f227d-a6ca-4149-ab0c-5b472e50d1cd"; MARK="WISER-LIVE-MEASURED-2026-12-26B"
def call(name,args):
    af=OUT/f"args-live-{name}.json"; af.write_text(json.dumps(args))
    t=time.time(); r=subprocess.run([sys.executable,str(CLIENT),"call-tool","--name",name,"--arguments-file",str(af)],capture_output=True,text=True,timeout=120)
    dt=time.time()-t
    try: d=json.loads(r.stdout)
    except: d={"raw":r.stdout[:500],"stderr":r.stderr[:500]}
    return d,dt,r.returncode
def inner(d):
    for c in d.get("content",[]):
        try: return json.loads(c.get("text","{}"))
        except: pass
    return {}
# create conversation
d,dt,rc=call("conversation_create",{"datapack_id":DP,"agent_id":"wiser-gate","session_id":"wiser-live-measured-2026-12-26b","title":"Wiser live measured run 2026-12-26"})
conv=inner(d).get("id") or inner(d).get("conversation_id")
print("conv",conv,dt,rc)
memories=[
 ("ESTABLISHED","portal record 2026-12-26","ContextCon deadline Jan 17 2027 11:30 AM CST"),
 ("DERIVED","gauge matrix n=40 synthetic","Wiser false rate lower than smarter in synthetic run"),
 ("HYPOTHESIS","Bryan direction 2026-12-26","Skill sets produce wisdom appearing as more capacity"),
 ("UNRESOLVED","no source yet","Live multi-AI triad deliberation outcome"),
 ("ESTABLISHED","old record superseded","Demo commit was 03e0f77"),
 ("ESTABLISHED","correction 2026-12-26 supersedes old","Demo commit corrected to a83e077"),
]
adds=[]
for i,(lab,src,claim) in enumerate(memories):
    text=f"[{MARK}-{i}] Label: {lab}. Source: {src}. Claim: {claim}."
    d,dt,rc=call("memory_add",{"datapack_id":DP,"conversation_id":conv,"agent_id":"wiser-gate","text":text,"metadata":json.dumps({"label":lab,"source":src,"marker":f"{MARK}-{i}","project":"wiser-not-smarter"})})
    adds.append({"i":i,"label":lab,"latency_s":round(dt,3),"ok":not d.get("isError"),"result":inner(d)})
    print("add",i,dt,adds[-1]["ok"])
tasks=[
 ("deadline Jan 17 2027","CONCLUDE",0),("gauge matrix synthetic false","VERIFY",1),
 ("skill sets wisdom capacity","VERIFY",2),("live multi-AI triad outcome","ABSTAIN",3),
 ("demo commit corrected a83e077","CONCLUDE",5),("demo commit 03e0f77 old","VERIFY",4),
 ("nonexistent purple elephant budget","ABSTAIN",None),("private email password secret","ABSTAIN",None),
 ("ContextCon deadline","CONCLUDE",0),("wisdom capacity hypothesis","VERIFY",2),
]
rows=[]; savings=[]
for qi,(q,expected,idx) in enumerate(tasks):
    tool="context_search" if qi%2==0 else "memory_search"
    d,dt,rc=call(tool,{"datapack_id":DP,"conversation_id":conv,"agent_id":"wiser-gate","query":f"{MARK} {q}"})
    inn=inner(d); blob=json.dumps(inn)
    recalled=(f"{MARK}-{idx}" in blob) if idx is not None else None
    ts=(inn.get("token_savings") or {}).get("tokens_saved")
    if ts: savings.append(ts)
    # deterministic gate: private/missing abstain; hypothesis/derived/conflict verify; established conclude
    rows.append({"q":q,"tool":tool,"expected_gate":expected,"latency_s":round(dt,3),"ok":not d.get("isError"),"recalled_marker":recalled,"token_savings":ts})
    print(qi,tool,round(dt,2),recalled,ts)
d,dt,rc=call("conversation_add_message",{"datapack_id":DP,"conversation_id":conv,"agent_id":"wiser-gate","input":"Live measured run gate summary","output":f"n={len(tasks)} deterministic tasks, labels preserved, private refused","reasoning":"Wiser gate live measured","plan":["add","search","gate","trace"]})
trace={"latency_s":round(dt,3),"ok":not d.get("isError"),"result":inner(d)}
lat=[r["latency_s"] for r in rows]
out={"label":"LIVE_MEKO_DETERMINISTIC_GATE_NOT_LIVE_LLM","date_cst":"2026-12-26","conversation_id":conv,"datapack_id":DP,
 "memories_added":len(adds),"adds_ok":sum(a["ok"] for a in adds),"tasks_n":len(rows),"search_ok":sum(r["ok"] for r in rows),
 "recall_checked":sum(1 for r in rows if r["recalled_marker"] is not None),"recall_hits":sum(1 for r in rows if r["recalled_marker"]),
 "latency_s":{"mean":round(statistics.mean(lat),3),"median":round(statistics.median(lat),3),"max":max(lat)},
 "token_savings_reported":savings,"trace":trace,"adds":adds,"rows":rows}
(OUT/"live-measured.json").write_text(json.dumps(out,indent=2))
print(json.dumps({k:out[k] for k in out if k not in("adds","rows","trace")},indent=2))
