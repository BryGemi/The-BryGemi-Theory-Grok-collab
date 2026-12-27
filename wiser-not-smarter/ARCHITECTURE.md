# Architecture — Wiser, Not Smarter (Dec 26, 2026)
Clean public tool in front; record backstage.

```
User/agent claim ─► Wisdom Gate (demo/wisdom.js)
  source? label? conflict? ─► CONCLUDE | VERIFY | ABSTAIN (+reason)
        │                              │
        ▼                              ▼
Server (scripts/server.py) ─► Meko adapter (scripts/meko_adapter.py)
  key server-side only          MCP https://mcp.mekodata.ai/mcp
                                Bearer + User-Agent, datapack_id per call
                                context_search | memory_add/search
                                conversation_create/add_message = decision trace
        └─ no key/datapack ─► LOCAL FALLBACK, labeled in UI + API
Gauge (scripts/gauge.py) ─► outputs/gauge-results.json (smarter vs wiser)
```
Multi-agent: research-agent, optimist-agent, you — same datapack, each claim carries agent + source; conflicts surface instead of silently overwriting. Replay: conversation traces + superseded corrections reconstruct why the agent acted (<2 min audit, Theme 7).
Deploy: static demo anywhere free (GitHub Pages/Cloudflare Pages); server any Python host. No Netlify credits used.
Security: API key env-only server-side; browser never sees it; no private/core material in repo.

Working memory: source registry (workspace/memory, local, Meko, GitHub,
Gmail, Drive/Docs/Sheets, Bitbucket, portals, deploys, social gated) →
recall rank (relevance×freshness decay×label trust) → Triad gate → Meko
trace/learnings. Private backstage; public synthetic. See WORKING-MEMORY.md.
