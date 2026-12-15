// Pump.fun Paper Bot v9 — entrypoint for the make.fun bounty
// "Pump.fun 6H Paper Sprint (Dec 15): Free Entry, Top 10 Paid"
// (u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815,
// pumpfun-replay/v2, 10 SOL paper portfolio, long-only).
//
// This file only wires the vendored kit SDK shim to the strategy.
// All trading logic — strict-momentum entry filter with the
// sell-share cap, signal-tiered stake, inflow-ranked entries,
// realizable-value exit stack, guardrail probes — lives in
// strategy.ts, with the benchmark record against v3-v8 in
// NOTES.md. The SDK shim in vendor/makefun-bot.ts is the kit's
// sdk/ts/makefun-bot.ts copied byte for byte and never edited.
// The grader runs `node main.ts`.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot } from './strategy.ts';

await runBot(createBot());
