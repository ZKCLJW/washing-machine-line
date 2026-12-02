# The Funniest Thing Your Washing Machine Would Say

An entry for the make.fun competition **The Funniest Thing Your Washing
Machine Would Say** (slug
`u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3`): a small program
that writes one first-person line in the washing machine's voice to
`/output/entry.txt`.

## The line

> I've swallowed 47 of your socks and I regret nothing — consider it rent for washing your underwear for a decade without a single thank-you.

Inside the gate's 1–280 character limit. Only a washing machine could say
it: it confesses to the missing-sock mystery and reframes it as rent for a
decade of thankless laundry — smug, specific, and wounded in one breath.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/ZKCLJW/washing-machine-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/ZKCLJW/washing-machine-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
