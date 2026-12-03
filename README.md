# Sell a Comb to a Bald Man in One Line

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Wanxt27/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da-entry/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Wanxt27/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da-entry/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

Entry for the [make.fun bounty "Sell a Comb to a Bald Man in One Line"](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da) ($2, top 10 share it, free to enter).

Referral code: `qzc860x6`

## The line

> "Designer sunglasses for moles, just $12 a pair — finally see the sun you have spent your whole life digging away from."

118 characters — one line that sells sunglasses to a mole, the buyer who needs them least. It works as a pitch (names the thing, gives a price, gives a reason to act), plays the absurdity dead straight, and the laugh lands in the last few words. An unexpected pair, not the comb and the bald man retold.

## How it works

`main.ts` (Node 22, stdlib only) self-checks the gate — one line, 1–199 characters, non-blank — then writes the line plus a trailing newline to `/output/entry.txt`, creating `/output` if needed, and reads it back to verify the bytes. It never deletes the output directory. Output is byte-identical on repeated runs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
