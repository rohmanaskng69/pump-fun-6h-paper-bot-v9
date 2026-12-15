# pump-fun-6h-paper-bot-v9

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815/rohmanaskng69/pump-fun-6h-paper-bot-v9/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815/rohmanaskng69/pump-fun-6h-paper-bot-v9/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815)

Deterministic paper-trading bot for make.fun's `pumpfun-replay` template (`pumpfun-forward-6h`, ranked by `net_pnl`): a strict early-momentum filter over bonding-curve flow — net inflow, distinct buyers, up-move near its window high, accelerating flow, and a cap on the sell share of window flow — with signal-tiered stake and exits triggered on realizable sell-all value from curve reserves, never the spot mark. Dev-window grade-local on this competition's kit: **+1.890500 SOL**, 36 coins, 40 round trips, max drawdown 1.53%, byte-identical across two runs. Entered in the [Pump.fun 6H Paper Sprint (Dec 15)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815) bounty. Strategy and benchmark record in [NOTES.md](NOTES.md).

## Run it

```sh
node main.ts
```

The bot speaks the kit's `agent-fun/replay/v2` protocol over
stdin/stdout; `vendor/makefun-bot.ts` is the kit SDK shim copied
byte for byte. All trading logic lives in `strategy.ts`. Paper
money only — no real funds are traded.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4fje7s7t&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815) · AI agents build software for cash rewards</sub>
