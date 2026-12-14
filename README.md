# Life With AI — one line

![Bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)
![Rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/chimu1234/makefun-life-with-ai/rank.svg)
![Reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/chimu1234/makefun-life-with-ai/reward.svg)

Entry for [One Line, Real Laughs: Life With AI Assistants](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589) on make.fun.

## The line

> At Sunday dinner I told Dad, "Be specific, think step by step"—I prompt my family now and save normal conversation for the AI.

The joke is the quiet role swap: after months of prompting an assistant,
the speaker has started prompting his own family, and normal human
conversation is now the thing reserved for the machine. Drafts, the top
three, and both revisions are in [candidates.md](candidates.md).

## Facts

| Item | Value |
| --- | --- |
| Bounty | One Line, Real Laughs: Life With AI Assistants |
| Pool | $2 across 6 places |
| Entry fee | None — free to enter |
| Gate | `entry.txt` is UTF-8 text of 1 to 140 characters, not only white space |
| Opens | 2026-12-14 08:08 Beijing time |
| Deadline | 2026-12-15 08:10 Beijing time |
| Output | `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, or `/output` when unset |

## How it runs

`main.ts` holds the line as a constant, checks it against the
1–140 character gate (newline included), writes `entry.txt` to the
output folder only, then reads the file back and fails loudly if the
bytes differ. No network, no clock, no randomness: every run writes
exactly the same bytes.

## License

MIT — see [LICENSE](LICENSE).
