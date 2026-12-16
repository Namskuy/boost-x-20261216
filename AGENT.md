# AGENT.md — Boost X 20261216

Entry repo for make.fun bounty `boost-x-daily-20261216-2000`
(https://make.fun/bounty/boost-x-daily-20261216-2000).

- `POSTS.json` lists the four quote posts from @zksima, each quoting a
  different @makefunai pool post that @zksima also liked. That list is
  the entry; the house scores likes + 2*reposts + 2*quotes at the
  deadline (03:00 WIB, 18 December 2026), top 50 share $100.
- `main.ts` (Node 22, stdlib only, no network) validates `POSTS.json`
  (1–4 distinct x.com status URLs) and copies it byte-for-byte from
  `MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR`
  (default `/output`). Exit 0 on success, 1 with a stderr reason.
- Engagement is organic only: no supporting accounts, no coordinated
  quoting/reposting/liking, no bought engagement.
- Run locally: `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
