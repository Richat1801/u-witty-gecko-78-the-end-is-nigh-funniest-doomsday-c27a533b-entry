// The End Is Nigh: Funniest Doomsday Prediction
// Entry program (Node 22, stdlib only, deterministic).
//
// The task: write ONE line to /output/entry.txt naming the day the world
// ends plus a short funny reason (1-200 chars, UTF-8, single line).
// The judge (z-ai/glm-5.3-flash, pairwise, margin 1-5) weighs, in order:
//   1. names a date AND a funny reason in one line
//   2. lands the joke: genuinely funny, surprising, not the obvious pun
//   3. fits the predicted day to the joke (day and reason read as one idea)
//   4. invention: a fresh scenario / unlikely cause / twist
//   5. tight and readable in a single line
//
// Design: a bank of ORIGINAL candidate lines, each scored on those five
// criteria (weights 3/3/3/3/2, plus a small economy bonus under 140 chars).
// The program writes only the highest-scoring line, byte-identical on
// every run (no clock, no randomness, no network, no input files).
//
// Weekdays were verified against the calendar before writing:
//   29 Feb 2032 is a Sunday; 13 Oct 2028 is a Friday (Friday the 13th);
//   1 Jan 2100 is a Friday; 14 Feb 2045 is a Tuesday;
//   1 Apr 2033 is a Friday; 31 Dec 2099 is a Thursday;
//   2 Nov 2031 is a Sunday (US daylight-saving end).
// Every line below is original work written for this entry; none copies
// another entrant's line or a house anchor/rung text (those are revealed
// only in the final kit, so originality is the only defence).

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-3 per judge criterion, in the judge's own order.
  dateReason: number; // names a date + a funny reason in one line
  landsJoke: number; // genuinely funny, surprising, not the obvious pun
  fit: number; // the day and the reason read as one idea
  invention: number; // fresh scenario / unlikely cause / twist
  tight: number; // tight, readable, single line
};

const CANDIDATES: Candidate[] = [
  {
    // The day IS the joke: a leap day is an extra day, and the audit
    // repossesses exactly that extra day. Surprise turn (an audit, not
    // a meteor), and "along with everything on it" lands the scale.
    // Re-scored on re-read: this is one clean clause with no wasted
    // words — 144 chars is well inside the 200 cap, so tight is 3, not
    // 2. It also beats the Friday-13th line on invention: the audit is
    // a fresher cause than the familiar "bug holding reality together".
    text: "The world ends Sunday, 29 February 2032 \u2014 the calendar finally audits the leap years and repossesses the extra day, along with everything on it.",
    dateReason: 3,
    landsJoke: 3,
    fit: 3,
    invention: 3,
    tight: 3,
  },
  {
    // Friday the 13th + the one IT guy holding reality together with a
    // bug. Strong date fit, but the "bug holding reality together" turn
    // is a known trope, so invention scores lower than the leap-day audit.
    text: "The world ends Friday, 13 October 2028, when the last IT guy finally fixes the bug that was holding reality together.",
    dateReason: 3,
    landsJoke: 3,
    fit: 3,
    invention: 2,
    tight: 3,
  },
  {
    // New Year's resolution kept for once. The fit is perfect (a
    // resolution made at midnight), the laugh is gentle rather than a
    // surprise, and the setup is a touch long.
    text: "The world ends Friday, 1 January 2100, at midnight \u2014 the universe's New Year's resolution is to stop existing, and for once it keeps one.",
    dateReason: 3,
    landsJoke: 2,
    fit: 3,
    invention: 2,
    tight: 2,
  },
  {
    // Valentine's Day + "till death do us part" taken literally. Clean
    // fit, but the vow line is a worn wedding joke, so invention is low.
    text: "The world ends Tuesday, 14 February 2045 \u2014 Valentine's Day, when humanity finally takes 'till death do us part' literally.",
    dateReason: 3,
    landsJoke: 2,
    fit: 2,
    invention: 1,
    tight: 3,
  },
  {
    // April Fools' Day: the universe pranks us. The fit is good, but
    // "nobody left to laugh" explains its own punchline instead of
    // landing it, and the prank angle is the obvious one for the date.
    text: "The world ends Friday, 1 April 2033 \u2014 the universe's April Fools' joke, and this time the punchline is that there is nobody left to laugh.",
    dateReason: 3,
    landsJoke: 2,
    fit: 3,
    invention: 2,
    tight: 2,
  },
  {
    // Last day of the century: the calendar runs out of pages. Nice
    // fit (year-end), but the refill gag is a single beat with no turn.
    text: "The world ends Thursday, 31 December 2099 \u2014 the universe runs out of calendar pages and nobody thought to order the refill.",
    dateReason: 3,
    landsJoke: 2,
    fit: 3,
    invention: 2,
    tight: 2,
  },
  {
    // Daylight saving ends: the clocks fall back, the universe falls
    // back further. Good fit, but "falls back" is the pun the date
    // hands you, so it lands as wordplay rather than a surprise.
    text: "The world ends Sunday, 2 November 2031 \u2014 daylight saving time ends, the clocks fall back an hour, and the universe falls back the rest of the way.",
    dateReason: 3,
    landsJoke: 2,
    fit: 3,
    invention: 2,
    tight: 2,
  },
];

function score(c: Candidate): number {
  const base =
    3 * c.dateReason + 3 * c.landsJoke + 3 * c.fit + 3 * c.invention + 2 * c.tight;
  // Economy bonus: the judge rewards tightness, so a shorter line that
  // keeps its beats earns a point per 20 chars under 140 (max +2).
  const economy = Math.max(0, Math.min(2, Math.floor((140 - c.text.length) / 20)));
  return base + economy;
}

const ranked = [...CANDIDATES]
  .map((c) => ({ ...c, total: score(c) }))
  .sort((a, b) => b.total - a.total || a.text.length - b.text.length);

const winner = ranked[0];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

console.log(`winner (${winner.text.length} chars, score ${winner.total}):`);
console.log(winner.text);
for (const c of ranked.slice(1)) {
  console.log(`  ${c.total}  ${c.text.length}c  ${c.text.slice(0, 60)}...`);
}
