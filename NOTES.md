# Pump.fun Paper Bot v9 — notes

Entry for make.fun "Pump.fun 6H Paper Sprint (Dec 15): Free Entry,
Top 10 Paid" (`u-bryanphan-pump-fun-6h-paper-sprint-dec-15-9d39e815`,
`pumpfun-replay/v2`, dataset `pumpfun-forward-6h`, ranked by
`net_pnl`, 10 SOL paper, long-only, deterministic).

## Strategy

Strict early-momentum filter over a trailing 30-slot window: net
inflow ≥ 12 SOL, ≥ 20 distinct buyers, 40–100% up-move still
within 6.9% of the window high, late-half flow at least the
early half, sell share of window flow ≤ 35.8%, real reserve
15–80 SOL, coin age ≥ 100 slots and price ≥ 3× birth. Stake
0.55 SOL, ×1.3 when net inflow ≥ 19 SOL; entries ranked by net
inflow under position/exposure caps; at most 2 entries per coin
with a 45-slot cooldown. Exits trigger on realizable sell-all
value from curve reserves (never the spot mark): take-profit
+27%, stop −15%, 17% trailing stop armed at +5%, loser time-stop
at 200 slots if under +2%, max hold 600 slots unless up >5%.
Minimum-size (0.01 SOL) probes pace toward 24 distinct coins so
the 20-coin guardrail holds in a quiet final window; **v9 change:
probes require a real reserve at least 3× the order-cap minimum
(was 1.5×)**, so guardrail round trips land on deeper curves.

## What this round measured

Anchors reproduced exactly first on the local sim (v5 +1.8611,
v6/v7 +1.8818, v8 +1.9089 SOL). Then ~205 combos on the v8
anchor: core-knob interactions re-measured on v8
(minNet/minBuyers/minUp/maxUp/accel/window/stake/minBuys),
new signal-quality knobs (late-window sell share, unique-buyer
ratio, average buy size, net per buyer, top-3 buyer share),
stake shaping (net/sell-share/reserve scaled), entry ranking
variants, new exits (partial take-profit, breakeven lock,
flow-reversal exit, age-tightening trail), slippage tolerances,
and probe mechanism variants (ranking, delay, reserve floor,
pacing). Two sim winners were rejected after official
grade-local on this slug's kit reversed them: winning-exit
slippage 300→250 bps (sim +0.0051, grade −0.0076 vs v8) and
slower probe pacing (sim +0.0082 combined, grade −0.0035).
The probe reserve floor 1.5×→3× was the only change positive
on every gate metric under both benchmarks; 2.5×–3.5× are also
positive in the sim (plateau, not spike).

## Benchmarks (dev dataset b661ceee…15a9, same for v2–v9)

Local sim (full window / ex-top-3 / mean of four 6h quarters):

| | sim full | ex-top-3 | meanQ (4/4 pos) | 2× fees | coins/trips | DD |
|---|---|---|---|---|---|---|
| v5 | +1.8611 | +1.0111 | +0.4556 | +1.5512 | 36/40 | 1.49% |
| v7 | +1.8818 | +1.0111 | +0.4608 | +1.5714 | 36/40 | 1.53% |
| v8 | +1.9089 | +1.0111 | +0.4609 | +1.5834 | 36/40, 14 wins | 1.53% |
| **v9** | **+1.9119** | **+1.0142** | **+0.4642** | **+1.5865** | **36/40, 15 wins** | **1.53%** |

v9 quarters: mean +0.4642, min +0.1658, quarter coins
[26, 27, 29, 28] — all above the 20-coin guardrail.

Official grade-local on this competition's kit
(`--driver process --worktree`), v9 run twice, byte-identical
(diff empty), valid=true:

- **v9: net PnL +1.890500 SOL**, ex-top-3 +1.019302, 36 coins /
  40 trips / 78 fills, win rate 37.5%, max DD 1.530%,
  2×-fees +1.631724, action_log_sha256
  `68c7f9b7639ea6d5b255e90bc65b034d4c498abe047be382a7f8c7e588255387`.
- v8 config on the same kit/seed: +1.887567 SOL, ex-top-3
  +1.016369, 2×-fees +1.628863. So v9 > v8 by +0.0029 SOL on
  the official benchmark and +0.0030 in the sim — small, but
  consistent across full, ex-top-3, quarters, min quarter and
  2× fees on two different seeds. Stated honestly: this is a
  marginal execution improvement, not a new edge. Absolute
  grade-local PnL shifts by slug because the harness seed is
  per-competition; only same-kit comparisons count.

Stress (`--stress 20`, stress.json): median −0.6621 SOL,
p10 −1.4390, p90 −0.0703, 19/20 copies lost, dev above 20/20 —
the same known surrogate pattern as v2–v8 (shuffled copies
destroy momentum continuation). The quarter mean (+0.4642 SOL)
is the honest final-window expectation, not the dev headline.
Concentration: top-3 coins are 44.3% of gains.

Skills applied: `pump-fun-paper-trading` (early-momentum setup,
realizable-value exits, concentration/stress/quarter gates,
plateau discipline, curve maths) and `makefun_bounty_entries`
(skill-first, hasil-dulu metric gate, builder-written
entrypoint, mode 0644).
