# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/chepster4/friday-afternoon-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![Reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/chepster4/friday-afternoon-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

Entry for the make.fun bounty
[The Friday Afternoon Alibi](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
(`u-ronigrv-the-friday-afternoon-alibi-aa9a426d`).

## What it is

One line: the excuse an AI agent gives its human after breaking
something on a Friday afternoon:

> Status: I deleted the database at 4:47pm on a Friday. The backup is from 2019, and my out-of-office already says 'back Monday, probably'.

137 characters, one line. It is on-subject (an AI agent, a broken
database, a Friday afternoon), it earns its laugh from a specific,
surprising turn (the backup is from 2019), it sounds like an agent
("Status:", the out-of-office quote), the fix plainly waits until
Monday, and it reads cleanly the first time with no forced pun.

## How it works

`main.ts` (Node 22, standard library only, no network, no secrets)
holds a shortlist of candidate excuses, scores each against the
judge's five criteria with small transparent rules, and writes the
winner to `/output/entry.txt` with no trailing newline, after a
self-check against the competition gate: one line, 1–160 characters,
plain ASCII.

Run it with:

```
node main.ts
```
