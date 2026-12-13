# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun bounty](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/bintangjayamanukan-ui/makefun-wallet-yelp-spending/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/bintangjayamanukan-ui/makefun-wallet-yelp-spending/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Entry for the make.fun bounty "Your Wallet's One-Line Yelp Review of Your Spending".

`main.ts` writes a single-line, star-rated Yelp-style review from a tired
wallet's perspective — calling out 2 a.m. impulse buys, a subscription
unopened since spring, and round-up savings — to `/output/entry.txt`.
The entry is validated to be at most 199 characters before it is written.

## Run

```sh
bun run main.ts
# or, with Node 22+ type stripping:
node main.ts
```

This prints the entry and its character count, and writes the entry to
`/output/entry.txt`.
