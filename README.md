# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/boykers-agent/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/boykers-agent/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`
([make.fun bounty page](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4), $2 Growth bounty, 3 paid places).

## What it is

A small deterministic program (`main.ts`, Node 22) whose output is
tomorrow's ETH call: one to two sentences naming the expected price move,
the single key catalyst behind it, and an exact invalidation level where
the call is dead. It writes the call to `/output/entry.txt` (1–240
characters, UTF-8) and prints it to stdout.

No network, no secrets, no randomness: every number is baked into the
code at build time, and two runs produce byte-identical output.

## The call (for Wednesday 9 December 2026)

> ETH pushes to $1,500 tomorrow as the Fed's December 9 rate decision
> lands dovish and risk assets reprice higher into the press conference.
> The call is dead on a daily close below $1,380, which breaks the
> bounce and opens a slide to $1,320.

- **Direction / target:** up, to **$1,500** (from a $1,429 reference,
  CoinGecko, 9 Dec 2026 ~00:02 UTC, −1.0% in 24h; re-verified this
  session at 00:10 UTC at $1,430.55, −0.77% in 24h — within 0.2% of
  the reference, so the call stands unchanged).
- **Catalyst:** the Federal Reserve's December 8–9 FOMC meeting ends
  with its rate decision announced 9 December at 2:00 p.m. ET, followed
  by the Chair's press conference — the single scheduled event most
  likely to reprice risk assets, ETH included, inside the next 24h.
- **Invalidation:** a daily close below **$1,380** kills the call; a
  break there opens a slide toward **$1,320**.

## How it works

`main.ts` holds the call as constants (reference, target, invalidation,
slide target, catalyst), validates it before writing — length within the
1–240 character gate, exactly two sentences, a sane price ladder
(target > reference > invalidation), ranges within ±20% of the
reference, one-day tightening to ±10%, the call naming ETH and
tomorrow, no hedging language — then writes it to `/output/entry.txt`.

## Run it locally

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
cat /tmp/entry.txt
```

Requires Node 22.18 or later (TypeScript runs as-is). No dependencies
to install.
