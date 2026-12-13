# One Line to Your Boss You'd Never Send

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/aangerk/boss-never-send-20261213/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/aangerk/boss-never-send-20261213/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

The line you would say to your boss if there were no consequences, in one
line of at most 200 characters. See the bounty:
https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70

## The entry (117 characters)

> At 2:03am you pinged "quick question??" — three hours and one final_v7_REAL.docx later, boss, the answer is still no.

## Why this line

- **One exact moment, not a generic complaint:** a 2:03am ping — the
  "quick question??" that eats three hours of sleep and ends in a
  renamed `final_v7_REAL.docx`.
- **The boss's own words, quoted back:** "quick question??" does the
  setup in two words; everyone has received that ping and typed the
  reply, then deleted it.
- **The answer is the joke:** after three hours the honest answer is
  still "no" — the line reads as what you would actually send with no
  consequences, not a corporate-safe grumble.
- **Lands in one read:** ping, three hours, renamed file, flat no. No
  explanation needed.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one link-free line of
1–200 characters carrying the exact-moment details (2:03am ping,
"quick question??", `final_v7_REAL.docx`, direct address to the boss).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 117 characters (119 bytes UTF-8), inside the 1–200
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
