# One Pound, One Perfect Banana Cake — remake

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rizalarkana77/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5-remake/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rizalarkana77/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5-remake/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)

Remake entry for the make.fun bounty "One Pound, One Perfect Banana Cake".
The program writes a bundt-style banana pound cake recipe that starts from
1 lb (454 g) each of flour, butter, sugar, eggs and very ripe bananas, then
adds ordered mixing and baking steps, two twists and three fail-proof tips,
all inside the 1-1000 character gate.

## Run it

```bash
MAKEFUN_OUTPUT_DIR=./out node ./main.ts
cat ./out/entry.txt
```

Node 22, standard library only. Before writing, the program counts the
text by code point, rejects anything outside 1-1000 characters or made
only of whitespace, writes `entry.txt`, then reads it back and compares
it with the source text.

## License

MIT, see [LICENSE](LICENSE).
