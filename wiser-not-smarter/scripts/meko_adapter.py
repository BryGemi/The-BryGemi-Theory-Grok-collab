#!/usr/bin/env python3
"""Meko adapter — written 2026-12-26 for ContextCon Wiser entry.
Env: MEKO_MCP_URL (default https://mcp.mekodata.ai/mcp), MEKO_API_KEY, MEKO_DATAPACK_ID.
Key stays server-side; never sent to browser. No key => local fallback, labeled.
MCP streamable-HTTP JSON-RPC: initialize -> notifications/initialized -> tools/call.
Docs checked 2026-12-26; LIVE VERIFIED 2026-12-26 (see RUNDOWN). Schema facts:
conversation_id required on memory/context calls; metadata is a JSON string;
conversation_create returns id inside content text.
"""
import json, os, urllib.request

URL = os.environ.get("MEKO_MCP_URL", "https://mcp.mekodata.ai/mcp")
KEY = os.environ.get("MEKO_API_KEY", "")
DATAPACK = os.environ.get("MEKO_DATAPACK_ID", "")
_local = []
_conv = None

def live(): return bool(KEY and DATAPACK)

def _rpc(method, params, session=None, notify=False):
    body = {"jsonrpc": "2.0", "method": method, "params": params}
    if not notify: body["id"] = 1
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "Authorization": f"Bearer {KEY}",
        "User-Agent": "wiser-not-smarter/1.0",
        **({"Mcp-Session-Id": session} if session else {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        sess = r.headers.get("Mcp-Session-Id", session)
        raw = r.read().decode()
    if notify: return None, sess
    for line in raw.splitlines():  # tolerate SSE framing
        if line.startswith("data:"): raw = line[5:].strip()
    return json.loads(raw), sess

def _parse(result):
    try: return json.loads(result["result"]["content"][0]["text"])
    except Exception: return {}

def ensure_conversation():
    global _conv
    if _conv: return _conv
    r = call_tool("conversation_create", {"session_id": "wiser-gate",
        "title": "Wiser gate decision traces"})
    _conv = _parse(r).get("id"); return _conv

def call_tool(name, arguments):
    """Call a Meko MCP tool, or local fallback with explicit label."""
    args = dict(arguments); args.setdefault("datapack_id", DATAPACK)
    args.setdefault("agent_id", "wiser-gate")
    if isinstance(args.get("metadata"), dict):
        args["metadata"] = json.dumps(args["metadata"])
    if live() and name != "conversation_create":
        args.setdefault("conversation_id", ensure_conversation())
    if not live():
        if name == "memory_add": _local.append(args)
        return {"mode": "LOCAL_FALLBACK_NOT_MEKO", "tool": name,
                "stored_locally": len(_local),
                "note": "Set MEKO_API_KEY + MEKO_DATAPACK_ID for live Meko."}
    _, sess = _rpc("initialize", {"protocolVersion": "2025-03-26",
        "capabilities": {}, "clientInfo": {"name": "wiser-not-smarter", "version": "1.0"}})
    _rpc("notifications/initialized", {}, sess, notify=True)
    result, _ = _rpc("tools/call", {"name": name, "arguments": args}, sess)
    return {"mode": "MEKO_LIVE", "tool": name, "result": result}

# Thin wrappers matching documented tool inputs
def context_search(query, limit=10):
    return call_tool("context_search", {"query": query, "limit": limit})
def memory_add(text, metadata=None):
    return call_tool("memory_add", {"text": text, "metadata": metadata or {}})
def memory_search(query, limit=10):
    return call_tool("memory_search", {"query": query, "limit": limit})
def trace_decision(title, question, decision, reasoning):
    """Decision trace: conversation_create + conversation_add_message."""
    c = call_tool("conversation_create", {"session_id": title, "title": title})
    cid = _parse(c).get("id") if live() else None
    return call_tool("conversation_add_message",
        {"conversation_id": cid, "input": question, "output": decision,
         "reasoning": reasoning, "plan": ["recall", "label", "conflict-check", "gate"]})

if __name__ == "__main__":
    print(json.dumps({"meko_live": live(), "url": URL,
                      "datapack_set": bool(DATAPACK)}, indent=2))
