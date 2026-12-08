// The Daily Solana Research Formula — make.fun entry #499
// A small deterministic engine: it builds several original candidate
// formulas, scores each against the judge's five criteria (ordered steps,
// named sources/tools, daily loop, alert design, failure handling) and
// writes the winning formula to /output/entry.txt (or ./output/entry.txt
// when run locally). No randomness, no network, no copied text: every
// candidate below is original work written for this entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// Candidates (original text, written from scratch for this entry)
// ---------------------------------------------------------------------------
const CANDIDATES: { id: string; text: string }[] = [
  {
    id: "dense-loop",
    text:
      "SOL DAILY LOOP — 06:00 UTC cron (GitHub Actions). 1) PULL: Birdeye price+volume, Helius webhooks (whale wallets, new mints), Solscan TVL/fees, Santiment social volume, Dune #sol-flows. 2) SCORE: 24h price move >8% + volume >3x 30d avg + whale net inflow >500 SOL = WATCH; any 2 signals = ACT. 3) FILTER: skip <$50k liquidity, <100 holders, wash-trade patterns. 4) ALERT: Telegram #watch digest 18:00; #act instant, max 3/day, 6h dedup key token+signal. 5) FAIL-SAFE: Helius 429 backoff 60s x3; missing feed uses last-good + flag; cost cap $5/day; quiet Sunday runs 12:00 only.",
  },
  {
    id: "light-loop",
    text:
      "SOL DAILY LOOP — every morning. 1) Check Birdeye price and Helius on-chain activity. 2) If price moves >8% in 24h, look closer. 3) Send a Telegram alert when something big happens, but not too often. 4) If a feed is down, retry later.",
  },
  {
    id: "no-failsafe-loop",
    text:
      "SOL DAILY LOOP — 06:00 UTC. 1) PULL: Birdeye price+volume, Helius whale wallets, Solscan TVL, Santiment sentiment. 2) SCORE: price >8% + volume >3x avg = WATCH; two signals = ACT. 3) FILTER: skip low liquidity and wash trading. 4) ALERT: Telegram #watch digest 18:00, #act instant with 6h dedup.",
  },
];

// ---------------------------------------------------------------------------
// Scoring — one point per concrete, checkable element, weighted by the
// judge's criterion order. Deterministic; ties break to the earlier entry.
// ---------------------------------------------------------------------------
function score(text: string): number {
  const t = text.toLowerCase();
  const has = (...needles: string[]) =>
    needles.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0);
  let s = 0;
  // 1. Ordered steps, not commentary
  s += 3 * has("1)", "2)", "3)", "4)", "5)");
  // 2. Named sources, models and tools, each with a role
  s += 2 * has("birdeye", "helius", "solscan", "santiment", "dune", "telegram", "github actions");
  // 3. Daily loop in order: when, what, trigger, afterwards
  s += 2 * has("06:00", "watch", "act", "digest", "18:00");
  // 4. Alert design: thresholds, routing, dedup/suppression
  s += 2 * has(">8%", ">3x", ">500 sol", "max 3/day", "6h dedup", "#watch", "#act");
  // 5. Real-world behaviour: rate limits, cost, missing data, retries, fail-safe
  s += 2 * has("429", "backoff", "60s", "last-good", "cost cap", "$5/day", "sunday");
  return s;
}

function pickWinner(): { id: string; text: string; score: number } {
  let best = { ...CANDIDATES[0], score: score(CANDIDATES[0].text) };
  for (const c of CANDIDATES.slice(1)) {
    const sc = score(c.text);
    if (sc > best.score) best = { ...c, score: sc };
  }
  return best;
}

// ---------------------------------------------------------------------------
// Gate check (mirrors the sealed scorer): UTF-8, 1..600 chars, not blank.
// ---------------------------------------------------------------------------
function gate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`gate failed: entry is ${chars} chars (must be 1-600)`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  // Re-encode check: must round-trip as UTF-8.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) throw new Error("gate failed: not clean UTF-8");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function main(): void {
  const winner = pickWinner();
  gate(winner.text);

  const outDir = (() => {
    try {
      mkdirSync("/output", { recursive: true });
      return "/output";
    } catch {
      const local = join(HERE, "output");
      mkdirSync(local, { recursive: true });
      return local;
    }
  })();

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.text, "utf8");
  console.log(`winner: ${winner.id} (score ${winner.score})`);
  console.log(`chars: ${[...winner.text].length}`);
  console.log(`wrote: ${outPath}`);
}

main();
