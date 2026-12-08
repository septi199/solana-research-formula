// The Daily Solana Research Formula — make.fun entry
// Writes one research workflow formula to /output/entry.txt.
// Deterministic: no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const pull = "Daily Solana research, 07:00 UTC. 1) Pull: Jupiter /recent new pairs, Birdeye price and volume, DexScreener trending, Helius on-chain transfers for the top 20 wallets.";
const filter = "2) Filter in order: market cap over $50k, 1h volume over $10k, holder count rising,";
const holders = "no single wallet over 20% of supply.";
const signal = "3) Signal, not noise, only when 5m price is up AND 1h volume is up AND txns1h > 0 — one leg alone is noise.";
const alert = "4) Alert once per token per day with price, market cap, volume, top-holder share and the exact trigger; dedupe by mint plus level, never repeat within 24h.";
const calm = "5) Quiet day: if nothing passes, send one line, no signal, and stop; violent day: cap alerts at 5, rank by volume, never alert the same token twice.";
const entry = [pull, filter, holders, signal, alert, calm].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
