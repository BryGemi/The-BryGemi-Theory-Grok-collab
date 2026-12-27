#!/usr/bin/env python3
"""Live Meko verification — written 2026-12-26 for ContextCon Wiser entry.
Runs against datapack wiser-not-smarter via custom.meko connector client
(dynamic_credentials surrogate; key never read/printed/stored here).
Phases: list | add | search | trace. Each saves JSON under outputs/.
Inspect outputs before retrying any uncertain write."""
import json, subprocess, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "outputs"; OUT.mkdir(exist_ok=True)
CLIENT = pathlib.Path.home() / "workspace/custom-connectors/custom.meko/bin/client.py"
DATAPACK = "083f227d-a6ca-4149-ab0c-5b472e50d1cd"
MARKER = "WISER-LIVE-TEST-2026-12-26"

def run(args):
    r = subprocess.run([sys.executable, str(CLIENT), *args],
                       capture_output=True, text=True, timeout=90)
    print(r.stdout[:8000]); print(r.stderr[:2000], file=sys.stderr)
    return r

def conv_id():
    d=json.loads((OUT/"meko-conversation-create.json").read_text())
    sc=d.get("structuredContent") or {}
    if sc.get("conversation_id"): return sc["conversation_id"]
    if sc.get("id"): return sc["id"]
    for c in d.get("content",[]):
        try:
            t=json.loads(c.get("text","{}"))
            if t.get("conversation_id"): return t["conversation_id"]
            if t.get("id"): return t["id"]
        except Exception: pass
    raise SystemExit("no conversation_id in create output; inspect before retry")

def call(name, arguments, outfile):
    af = OUT / f"args-{name}.json"; af.write_text(json.dumps(arguments))
    r = run(["call-tool", "--name", name, "--arguments-file", str(af)])
    (OUT / outfile).write_text(r.stdout)
    return r

if __name__ == "__main__":
    phase = sys.argv[1] if len(sys.argv) > 1 else "list"
    if phase == "list":
        r = run(["list-tools"]); (OUT / "meko-tools.json").write_text(r.stdout)
    elif phase == "add":
        text = (f"[{MARKER}] Label: ESTABLISHED. Source: Bryan Houk direction "
                f"2026-12-26. Claim: We do not have to build smarter AI, "
                f"we are wiser. Gate: source+label+conflict check before conclusion.")
        call("memory_add", {"datapack_id": DATAPACK, "conversation_id": conv_id(), "agent_id": "wiser-gate", "text": text,
             "metadata": json.dumps({"label": "ESTABLISHED", "source": "Bryan Houk 2026-12-26",
                          "marker": MARKER, "project": "wiser-not-smarter"})},
             "meko-memory-add.json")
    elif phase == "search":
        call("memory_search", {"datapack_id": DATAPACK, "conversation_id": conv_id(), "agent_id": "wiser-gate", "query": MARKER},
             "meko-memory-search.json")
        call("context_search", {"datapack_id": DATAPACK, "conversation_id": conv_id(), "agent_id": "wiser-gate", "query": MARKER},
             "meko-context-search.json")
    elif phase == "describe":
        call("datapack_describe", {"datapack_id": DATAPACK, "include_status": True},
             "meko-datapack-describe.json")
    elif phase == "trace":
        call("conversation_create", {"datapack_id": DATAPACK, "agent_id": "wiser-gate",
             "session_id": "wiser-live-test-2026-12-26",
             "title": "Wiser gate live test 2026-12-26"},
             "meko-conversation-create.json")
    elif phase == "trace-message":
        call("conversation_add_message", {"datapack_id": DATAPACK,
             "conversation_id": conv_id(), "agent_id": "wiser-gate",
             "input": "Should the agent conclude from an unsourced memory?",
             "output": "VERIFY: no source, no conclusion.",
             "reasoning": "Wiser gate: source+label+conflict check before conclusion.",
             "plan": ["recall", "label", "conflict-check", "gate"]},
             "meko-conversation-message.json")
    print("phase done:", phase)
