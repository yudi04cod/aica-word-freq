[![Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![Rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/yudi04cod/aica-word-freq/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![Reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/yudi04cod/aica-word-freq/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

# Aica Word Freq

Finds the ten most frequent lowercase words in a text, ordered by count descending and then lexicographically ascending, writing `<word> <count>` per line.

The program reads the input file once as latin1, scans it byte by byte for runs of `a`–`z`, counts full words in a `Map` (so `constructor` and hash-colliding words are counted correctly), and keeps only the best ten in a single pass over the distinct words instead of sorting them all.

## Run

With Node.js 22 or later, place one `<id>.in` file in the input directory (`/input`, or `$MAKEFUN_INPUT_DIR`) and run:

```sh
node main.ts
```

The answer is written to `<id>.out` in the output directory (`/output`, or `$MAKEFUN_OUTPUT_DIR`).

Referral code: 38m33ybw
