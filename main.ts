// ETH Tomorrow: Sharpest Price Call Wins
// (u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
//
// A small deterministic program whose output is tomorrow's ETH call:
// one to two sentences naming the expected price move, the single key
// catalyst behind it, and an exact invalidation level where the call
// is dead. No network, no secrets, no randomness: every number below
// was fixed at build time and the output is identical on every run.
//
// Reference price: ETH $1,429 (CoinGecko public API,
// 2026-12-09T00:02Z, -1.0% in the last 24h; re-verified this session
// at 2026-12-09T00:10Z at $1,430.55, -0.77% in 24h -- within 0.2% of
// the reference, so the call numbers below stand unchanged).
// Call date: tomorrow, Wednesday 9 December 2026.
// Catalyst: the Federal Reserve's December 8-9 FOMC meeting ends with
// its rate decision announced 9 December at 2:00 p.m. ET, followed by
// the Chair's press conference -- the single scheduled event most
// likely to reprice risk assets, ETH included, inside the next 24h.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- Baked-in call (fixed at build time; nothing is fetched at run time) ---
const REFERENCE_PRICE_USD = 1429; // ETH spot when the call was written
const TARGET_PRICE_USD = 1500; // committed upside target for tomorrow
const INVALIDATION_PRICE_USD = 1380; // daily close below this kills the call
const SLIDE_TARGET_USD = 1320; // where a break of invalidation points next
const CATALYST =
  "the Fed's December 9 rate decision lands dovish and risk assets reprice higher into the press conference";

const CALL =
  `ETH pushes to $${TARGET_PRICE_USD.toLocaleString("en-US")} tomorrow as ${CATALYST}. ` +
  `The call is dead on a daily close below $${INVALIDATION_PRICE_USD.toLocaleString("en-US")}, ` +
  `which breaks the bounce and opens a slide to $${SLIDE_TARGET_USD.toLocaleString("en-US")}.`;

// --- Validate the call before writing it out ---
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
if (CALL.length < 1 || CALL.length > 240) {
  throw new Error(`call length ${CALL.length} is outside the 1-240 character gate`);
}
// Exactly two sentences: one thesis, one invalidation.
const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
if (sentences.length !== 2) {
  throw new Error(`expected exactly 2 sentences, got ${sentences.length}`);
}
// The price ladder must be sane: the target sits above the reference
// price and the invalidation below it, or the call is nonsense.
if (!(TARGET_PRICE_USD > REFERENCE_PRICE_USD && REFERENCE_PRICE_USD > INVALIDATION_PRICE_USD)) {
  throw new Error("price ladder is not sane: target > reference > invalidation required");
}
// Range sanity: a one-day call must stay close to the reference price.
// A target more than 20% above, or an invalidation more than 20% below,
// would be a lottery ticket, not a sharp call; the slide target must sit
// strictly below the invalidation it follows.
if (TARGET_PRICE_USD > REFERENCE_PRICE_USD * 1.2) {
  throw new Error(`target $${TARGET_PRICE_USD} is more than 20% above the reference $${REFERENCE_PRICE_USD}`);
}
if (INVALIDATION_PRICE_USD < REFERENCE_PRICE_USD * 0.8) {
  throw new Error(`invalidation $${INVALIDATION_PRICE_USD} is more than 20% below the reference $${REFERENCE_PRICE_USD}`);
}
if (!(SLIDE_TARGET_USD < INVALIDATION_PRICE_USD)) {
  throw new Error("slide target must sit below the invalidation price");
}
// One-day range tightening: for a single-day ETH call the committed
// target must sit within 10% above the reference and the invalidation
// within 10% below it; anything wider is a lottery ticket, not a call.
if (TARGET_PRICE_USD > REFERENCE_PRICE_USD * 1.1) {
  throw new Error(`target $${TARGET_PRICE_USD} is more than 10% above the reference $${REFERENCE_PRICE_USD}`);
}
if (INVALIDATION_PRICE_USD < REFERENCE_PRICE_USD * 0.9) {
  throw new Error(`invalidation $${INVALIDATION_PRICE_USD} is more than 10% below the reference $${REFERENCE_PRICE_USD}`);
}
// The reference price itself must be a plausible ETH spot price.
if (!(REFERENCE_PRICE_USD >= 100 && REFERENCE_PRICE_USD <= 100000)) {
  throw new Error(`reference price $${REFERENCE_PRICE_USD} is not a plausible ETH spot price`);
}
// The call must name tomorrow: it is a call for tomorrow, not a recap.
if (!CALL.includes("tomorrow")) {
  throw new Error("call must name tomorrow");
}
// The call must name the asset: it is an ETH call, not a BTC or macro call.
if (!CALL.includes("ETH")) {
  throw new Error("call must name ETH");
}
// The thesis must commit to a direction and a target, name the catalyst,
// and state an exact, checkable invalidation price -- no hedge.
for (const [name, needle] of [
  ["direction", "pushes to"],
  ["target", `$${TARGET_PRICE_USD.toLocaleString("en-US")}`],
  ["catalyst", "December 9 rate decision"],
  ["invalidation", `$${INVALIDATION_PRICE_USD.toLocaleString("en-US")}`],
] as const) {
  if (!CALL.includes(needle)) {
    throw new Error(`call is missing its ${name}: ${needle}`);
  }
}
if (/\b(maybe|perhaps|could go either way|on the other hand)\b/i.test(CALL)) {
  throw new Error("call must not hedge");
}

// --- Write the entry text ---
// The grader runs this program in a sandbox with /output provided.
// ENTRY_OUTPUT exists only so the build can be tested locally without /output.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, CALL, "utf8");

// Reference price is part of the record, not the judged text.
console.log(`reference ETH $${REFERENCE_PRICE_USD.toLocaleString("en-US")} (2026-12-09T00:02Z)`);
console.log(CALL);
