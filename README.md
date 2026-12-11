[![make.fun · u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/ban10ultra-ui/houseplant-memory/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47/ban10ultra-ui/houseplant-memory/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47)

# The Houseplant's Long Memory

Entry for the make.fun bounty "The Houseplant's Long Memory" ($2, free entry):
https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47

## Entry line

> Please don't trouble yourself — I kept telling the dust on my leaves you'd bring water by Sunday, three Sundays ago.

116 characters, one line, UTF-8. The courtesy opener keeps the surface
polite, the dust on the leaves is the single concrete detail of plant
life, and the remembered Sunday — three Sundays gone — carries the
guilt without explaining it.

## Run

```
node main.ts
```

Writes the line to `/output/entry.txt` (falling back to `output/entry.txt`
only if `/output` is unavailable), validates it against the gate first
(UTF-8 text of 1–200 characters, not only white space, single line), and
verifies the written file by reading it back. Node 22.18 or later,
standard library only, no network.
