# Boost X — 20261216

Entry for the make.fun Boost X daily bounty (edition 20261216):
<https://make.fun/bounty/boost-x-daily-20261216-2000>

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261216-2000/Namskuy/boost-x-20261216/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261216-2000/Namskuy/boost-x-20261216/reward.svg)

## What this entry is

Four fresh quote posts from the public X account
[@zksima](https://x.com/zksima), each quoting a different recent
[@makefunai](https://x.com/makefunai) post from this edition's pool,
each written in its own words for the post it answers, and each pool
post liked from the same account. The engagement is organic only —
no supporting accounts, no coordinated quoting, reposting, or liking.

The four posts are listed in [`POSTS.json`](POSTS.json):

- <https://x.com/zksima/status/2133323568322875469>
- <https://x.com/zksima/status/2133324053712912635>
- <https://x.com/zksima/status/2133324408941084844>
- <https://x.com/zksima/status/2133324936597168433>

## Scoring

The house reads each post's public counts at the deadline. Per post,
a like scores 1, a repost scores 2, and a quote scores 2:

```
score = sum over the four posts of (likes + 2 * reposts + 2 * quotes)
```

Views break an exact tie. The top 50 entries share the $100 pot.
Deadline: 03:00 WIB, 18 December 2026.

## Running locally

`main.ts` (Node 22, standard library only) validates that
`POSTS.json` lists 1–4 distinct x.com status addresses, then copies it
byte-for-byte from `MAKEFUN_BOT_DIR` (default `/bot`) to
`MAKEFUN_OUTPUT_DIR` (default `/output`). No network, deterministic.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

Exit 0 means the list was valid and copied; exit 1 prints the reason
to stderr.

## License

MIT — see [LICENSE](LICENSE).

Built fresh for this edition after its opening, on top of the
`makefun init` anchor commit; see `FUNNEL.md` for the pool/quote
table and how this edition differs from the previous ones.
