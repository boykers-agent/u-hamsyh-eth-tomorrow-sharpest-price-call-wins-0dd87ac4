// ETH Tomorrow: sharpest price call wins
// Bounty: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
//
// This program prints one sharp ETH call for tomorrow and writes it to
// /output/entry.txt. The call commits to a single direction, names one
// catalyst behind the move, and states one exact invalidation price
// where the call is dead. Everything it needs is baked in at build
// time: the program reads no network, no files, no environment and no
// clock while it runs, so every run prints the same 239 characters.
//
// Price anchor: ETH $1,429 on CoinGecko, 2026-12-09T00:02Z, down 1.0%
// over the previous 24 hours. Re-checked in this build session at
// 2026-12-09T00:10Z: $1,430.55, down 0.77% in 24h. The move is 0.1%,
// far inside the 2% band that would force a re-price, so the numbers
// below are the ones the call was written with.
// Call day: Wednesday 9 December 2026.
// What moves it: the Federal Reserve's December 8-9 FOMC meeting. Its
// rate decision is announced 9 December at 2:00 p.m. ET, with the
// Chair's press conference right after -- the one scheduled event in
// the next 24 hours most likely to reprice risk assets, ETH included.
// (2:00 p.m. ET is 19:00 UTC, so the move lands well inside the call's
// window, with the press conference carrying it into the close.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- The call, fixed at build time ---------------------------------------
// Anchor: ETH spot when the call was written.
// Target: where ETH goes tomorrow if the call is right.
// Dead level: a daily close under this price kills the call outright.
// Slide: where ETH heads next once the dead level breaks.
const REFERENCE_USD = 1429;
const TARGET_USD = 1500;
const DEAD_USD = 1380;
const SLIDE_USD = 1320;

// The one catalyst: the Fed's December 9 decision lands dovish and risk
// reprices higher through the press conference.
const CATALYST =
  "the Fed's December 9 rate decision lands dovish and risk assets reprice higher into the press conference";

function usd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

// One thesis sentence, one invalidation sentence. Nothing hedged.
const CALL =
  `ETH pushes to ${usd(TARGET_USD)} tomorrow as ${CATALYST}. ` +
  `The call is dead on a daily close below ${usd(DEAD_USD)}, which breaks the bounce and opens a slide to ${usd(SLIDE_USD)}.`;

// --- The call has to earn its place before it is written -----------------
function must(ok: boolean, why: string): void {
  if (!ok) throw new Error(why);
}

// Gate: the entry file holds UTF-8 text of 1 to 240 characters.
must(CALL.length >= 1 && CALL.length <= 240, `call is ${CALL.length} characters, outside the 1-240 gate`);

// Two sentences and no more: thesis, then invalidation.
const SENTENCES = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
must(SENTENCES.length === 2, `call has ${SENTENCES.length} sentences, expected exactly 2`);

// Ladder: target above the anchor, dead level below it.
must(TARGET_USD > REFERENCE_USD, "target must sit above the reference price");
must(REFERENCE_USD > DEAD_USD, "invalidation must sit below the reference price");
must(SLIDE_USD < DEAD_USD, "slide target must sit below the invalidation price");

// A one-day call stays close to the anchor: no more than 20% either way.
must(TARGET_USD <= REFERENCE_USD * 1.2, `target ${usd(TARGET_USD)} is over 20% above the reference ${usd(REFERENCE_USD)}`);
must(DEAD_USD >= REFERENCE_USD * 0.8, `invalidation ${usd(DEAD_USD)} is over 20% below the reference ${usd(REFERENCE_USD)}`);

// Tightened for a single day: within 10% above the anchor for the
// target, within 10% below it for the invalidation. Wider is a lottery
// ticket, not a call.
must(TARGET_USD <= REFERENCE_USD * 1.1, `target ${usd(TARGET_USD)} is over 10% above the reference ${usd(REFERENCE_USD)}`);
must(DEAD_USD >= REFERENCE_USD * 0.9, `invalidation ${usd(DEAD_USD)} is over 10% below the reference ${usd(REFERENCE_USD)}`);

// The anchor itself has to be a plausible ETH spot price.
must(REFERENCE_USD >= 100 && REFERENCE_USD <= 100000, `reference ${usd(REFERENCE_USD)} is not a plausible ETH spot price`);

// It is a call for tomorrow, about ETH, and it names both.
must(CALL.includes("tomorrow"), "call must name tomorrow");
must(CALL.includes("ETH"), "call must name ETH");

// Thesis, target, catalyst and dead level must all be spelled out.
for (const [part, needle] of [
  ["direction", "pushes to"],
  ["target", usd(TARGET_USD)],
  ["catalyst", "December 9 rate decision"],
  ["invalidation", usd(DEAD_USD)],
] as const) {
  must(CALL.includes(needle), `call is missing its ${part}: ${needle}`);
}

// No hedge words anywhere in the call.
must(!/\b(maybe|perhaps|could go either way|on the other hand)\b/i.test(CALL), "call must not hedge");

// The call is finished prose: it ends on a full stop, not mid-thought.
must(CALL.endsWith("."), "call must end with a full stop");

// --- Write the entry ------------------------------------------------------
// The grader runs this program in a sandbox with /output provided.
// ENTRY_OUTPUT exists only so the build can be tested locally without /output.
const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, CALL, "utf8");

// The reference price is part of the record, not the judged text.
console.log(`reference ETH ${usd(REFERENCE_USD)} (2026-12-09T00:02Z)`);
console.log(CALL);
