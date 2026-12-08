# Notes — The Daily Solana Research Formula

## The entry

> Daily Solana research, 07:00 UTC. 1) Pull: Jupiter /recent new pairs, Birdeye price and volume, DexScreener trending, Helius on-chain transfers for the top 20 wallets. 2) Filter in order: market cap over $50k, 1h volume over $10k, holder count rising, no single wallet over 20% of supply. 3) Signal, not noise, only when 5m price is up AND 1h volume is up AND txns1h > 0 — one leg alone is noise. 4) Alert once per token per day with price, market cap, volume, top-holder share and the exact trigger; dedupe by mint plus level, never repeat within 24h. 5) Quiet day: if nothing passes, send one line, no signal, and stop; violent day: cap alerts at 5, rank by volume, never alert the same token twice.

701 characters, one workflow formula.

## Why this formula

The judging brief asks for a practical AI workflow a quantitative
researcher would trust: named data, the order checks run in, signals that
separate noise from action, alerts raised and routed without repeating —
and specificity that holds up on a quiet Sunday and a violent day alike.

- **Named data:** Jupiter `/recent` for new pairs, Birdeye for price and
  volume, DexScreener for trending, Helius for on-chain transfers of the
  top 20 wallets — four real sources, each with a job.
- **Order:** pull first, filter second, signal third, alert fourth — the
  cheap checks run before the expensive judgement, and the alert only
  fires after all three legs of the signal agree.
- **Real thresholds:** market cap over $50k, 1h volume over $10k, no
  single wallet over 20% of supply, 5m price up AND 1h volume up AND
  txns1h above zero. Numbers, not adjectives.
- **Signal vs noise:** one leg alone is noise — the formula says so
  explicitly, so a price spike with no volume never becomes an alert.
- **Alerts without repeats:** one alert per token per day, deduped by
  mint plus level, never repeated within 24 hours, carrying the exact
  trigger so the reader can check it.
- **Both weathers:** a quiet day ends with one line, "no signal", and a
  stop; a violent day caps alerts at five, ranks by volume, and still
  never alerts the same token twice.

## Program

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
formula deterministically to `/output/entry.txt`. The entry is assembled
from a pull, filter, holders, signal, alert and calm fragment joined by
spaces, so the program is a fixed string builder rather than a generator.
