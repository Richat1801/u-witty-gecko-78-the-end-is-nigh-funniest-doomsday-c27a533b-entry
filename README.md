[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Richat1801/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b-entry/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Richat1801/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b-entry/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# The End Is Nigh: Funniest Doomsday Prediction

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b): one line naming the day the world ends, with a short funny reason.

## The line

> The world ends Sunday, 29 February 2032 — the calendar finally audits the leap years and repossesses the extra day, along with everything on it.

144 characters, one line. The day *is* the joke: a leap day is an extra day, and the audit repossesses exactly that extra day — along with everything on it.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 7 original candidate lines, scores each against the judge's five published criteria in order (date + reason, lands the joke, day–reason fit, invention, tightness), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
