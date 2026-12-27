# ContextCon: Remember Everything — Rules Record
Checked: Saturday, December 26, 2026, 10:43 p.m. CST (America/Chicago)
Status labels: ESTABLISHED = official page/docs read; UNRESOLVED = conflict/not verified live in portal.

## Sources
- Official challenge page (parent read): https://www.hackerearth.com/community/challenges/hackathon/contextcon-remember-everything/
- Official landing: https://www.hackerearth.com/lp/challenges/contextcon
- Meko docs: https://docs.mekodata.ai/integrations/ ; https://docs.mekodata.ai/reference/mcp-server/

## Terms (ESTABLISHED from official read supplied by parent + landing search extract)
- Sponsor: YugabyteDB / Meko. Host: HackerEarth. Fully virtual.
- Registration/build opened Nov 7, 2026. Team 1–4. Solo allowed.
- Every project must use Meko as its context layer (mandatory).
- Eight themes; this entry: Theme 7 Best Auditability — "Show Your Work": anyone should answer "why did the agent do that?" in 2 minutes; trace end to end, readable, span several agents, replay/resume.
- Prizes $10,000 total: Grand $4,000; Runner-up $2,500; Second runner-up $1,500; Best use of shared memory $1,000; People's choice $1,000.
- Judging: Meko use 30%, impact/usefulness 25%, technical execution 20%, innovation 15%, presentation 10%.
- Submission requires: theme selection, demo video URL under 5 minutes, presentation upload, live demo link, GitHub repository, setup instructions. (Parent official-page read; re-verify exact form fields in portal before submit.)
- Judging Jan 18–24, 2027; finalists live demo TBD; winners Feb 2027.

## Deadline — UNRESOLVED conflict, build to stricter
- Parent official-page display: Jan 17, 2027, 11:30 a.m. America/Chicago.
- Official landing extract: "Jan 17, 2027 — Submissions due, 11:59 PM PT" (= Jan 18, 2027, 1:59 a.m. CST).
- Third-party extract: Jan 18, 2027, 12:29 p.m. IST (= Jan 18, 12:59 a.m. CST) — inconsistent with both.
- Working internal deadline (stricter): **Sunday, Jan 17, 2027, 11:30 a.m. CST**. Re-verify in HackerEarth portal after Bryan registers; portal clock governs.

## Eligibility / IP — UNRESOLVED
- Age 18+, worldwide (third-party extracts; confirm official terms in portal).
- IP/license, publicity, prize tax/payout, originality, prior-work rules: NOT verified from official terms text yet. Do not submit until Bryan reads/accepts terms in portal. This build is drink-only (method/proof/results labeled; no formula/core/private architecture disclosed).

## Meko access (ESTABLISHED, docs checked Dec 26, 2026)
- Signup route: https://cloud.mekodata.ai (account creation = Bryan tap; not done).
- Cloud MCP endpoint (same for all datapacks): https://mcp.mekodata.ai/mcp ; select datapack via `datapack_id` argument per tool call.
- Auth: API key from Settings > API Keys (starts mko_tkn_, shown once) sent as `Authorization: Bearer <key>` plus required `User-Agent` header; or OAuth in supported clients. Key never in chat/repo/browser.
- Free tier lifetime limits incl. 1,000 conversation turns, 10,000 memory adds, 1,000 searches of each type.
- Tools used here: `context_search` (memory+knowledge+conversation buckets), `memory_add`, `memory_search`, `conversation_create`, `conversation_add_message` (decision trace), `datapack_list` (verify).
- Open-source local Meko exists (Apache 2.0, github.com/yugabyte/meko); not installed here.
- LIVE MEKO STATUS: NOT CONNECTED. No account/key/datapack yet. Demo runs local fallback, labeled as such everywhere.
