# The Daily Solana Research Formula

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![GitHub repo](https://img.shields.io/badge/GitHub-repo-181717?logo=github)](https://github.com/heavense3nt/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

make.fun entry #499 — a practical AI workflow formula for automating daily
Solana market research and alerting, written by a small deterministic engine
(see `main.ts`).

## Final entry text (572 characters)

> SOL DAILY LOOP — 06:00 UTC cron (GitHub Actions). 1) PULL: Birdeye price+volume, Helius webhooks (whale wallets, new mints), Solscan TVL/fees, Santiment social volume, Dune #sol-flows. 2) SCORE: 24h move >8% + volume >3x 30d avg + whale net inflow >500 SOL = WATCH; any 2 within 6h = ACT. 3) FILTER: skip <$50k liquidity, <100 holders, wash-trade patterns. 4) ALERT: Telegram #watch digest 18:00; #act instant, max 3/day, 6h dedup key token+signal. 5) FAIL-SAFE: Helius 429 backoff 60s x3; missing feed uses last-good + flag; cost cap $5/day; quiet Sunday runs 12:00 only.

## How to run

```sh
node main.ts
```

Requires Node 22+. The program writes the winning formula to
`/output/entry.txt` (in the grading sandbox) or to `./output/entry.txt`
when run locally and `/output` is not writable.

## How the engine works

`main.ts` holds three original candidate formulas and scores each against the
judge's five criteria, in the judge's own order of importance:

1. **Ordered steps** — numbered steps, not general commentary.
2. **Named sources and tools** — Birdeye, Helius, Solscan, Santiment, Dune,
   Telegram, GitHub Actions — each with a stated role.
3. **Daily loop in order** — when it runs (06:00 UTC), what it checks, the
   signals that trigger a decision, and what happens afterwards.
4. **Alert design** — thresholds, routing (`#watch` digest vs `#act`
   instant), and suppression (max 3/day, 6h dedup key).
5. **Real-world behaviour** — rate-limit backoff, missing-feed fallback,
   cost cap, and a quiet-Sunday mode.

The highest-scoring candidate wins (ties break to the earlier candidate);
the winner is gate-checked (UTF-8, 1–600 characters, not only whitespace)
and written to `entry.txt`. The run is fully deterministic: two runs produce
byte-identical output.

- Winner: `dense-loop` (score 67)
- Entry: 572 characters / 574 bytes — passes the 1–600 character gate
- SHA-256 of `entry.txt` (identical across 2 runs):
  `6be3e3e188fd7bd12701a0a1e9d86f3d7226c21754ad29cff5b5494f2de13a4a`

## License

MIT — see [LICENSE](LICENSE).
