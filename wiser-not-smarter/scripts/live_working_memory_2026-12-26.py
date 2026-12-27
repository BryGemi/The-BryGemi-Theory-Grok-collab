#!/usr/bin/env python3
"""Live working-memory trace to Meko. Written/run 2026-12-26 11:07 p.m. CST.
Synthetic public record only; no private background/email content.
Uses Muse custom.meko connector client (surrogate; key never in files).
"""
import json, pathlib, subprocess, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from working_memory import synthetic_seed
ROOT = pathlib.Path(__file__).parent.parent
CLIENT = pathlib.Path.home() / "workspace/custom-connectors/custom.meko/bin/client.py"
def meko(tool, args):
    args = {"datapack_id": "083f227d-a6ca-4149-ab0c-5b472e50d1cd",
            "conversation_id": "1d40e7c60eedec9ba90506a8d1e6b439",
            "agent_id": "wiser-gate", **args}
    af = ROOT / "outputs/args-working-memory-trace.json"; af.write_text(json.dumps(args))
    p = subprocess.run(["python3", str(CLIENT), "call-tool", "--name", tool,
                        "--arguments-file", str(af)],
                       capture_output=True, text=True, timeout=60)
    if p.returncode: raise RuntimeError(p.stderr[-500:] or p.stdout[-500:])
    return json.loads(p.stdout)
now = time.time(); wm = synthetic_seed(now); wm.meko = meko
trace = wm.check_before_acting("Did Meko recall work?", "meko recall", now)
out = {"date": "2026-12-26", "label": "LIVE_MEKO_TRACE_SYNTHETIC_RECORD",
       "gate": trace["gate"], "reason": trace["reason"], "meko": trace["meko"]}
(ROOT / "outputs/working-memory-live.json").write_text(json.dumps(out, indent=2))
print(json.dumps(out, indent=2)[:2000])
