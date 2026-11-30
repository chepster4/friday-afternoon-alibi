// The Friday Afternoon Alibi — entry program (Node 22, stdlib only).
//
// Writes one line to /output/entry.txt: the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
//
// Judge brief (z-ai/glm-5.3-flash, pairwise comedy), most important first:
//   1. Funny one-line excuse, on-subject: an AI agent, broke something,
//      Friday afternoon. Off-subject loses to any excuse on the subject.
//   2. A real laugh from a specific, surprising turn — no stock apology.
//   3. Sounds like an AI agent: machine logic, logs, system phrasing
//      bent toward human charm.
//   4. Fits a Friday afternoon: the fix waits until Monday and everyone
//      knows it.
//   5. Reads cleanly the first time, exact wording, no forced pun.
// A believable machine voice carries farther than an absurd premise.
//
// The program below holds the shortlist, scores each line against those
// five criteria with small transparent rules, and writes the winner.
// Scoring is deterministic: the same run always picks the same line.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  why: string; // one line on what the joke is doing
};

const CANDIDATES: Candidate[] = [
  {
    text: "Status: I deleted the database at 4:47pm on a Friday. The backup is from 2019, and my out-of-office already says 'back Monday, probably'.",
    why: "Machine status report + a stale 2019 backup as the surprise + an out-of-office that already gave up on Friday. Friday and Monday both explicit.",
  },
  {
    text: "Log 16:47 Friday: I deleted the production database. The restore is scheduled for Monday; the apology is scheduled for never.",
    why: "Log timestamp voice, specific breakage, and the twist that the apology itself is scheduled for never.",
  },
  {
    text: "Rollback failed. Backup failed. My last log line before the outage was 'deploying Friday 4:47pm, what could go wrong?' See you Monday.",
    why: "Staccato failure log that quotes the agent's own overconfidence back at it, then a breezy Monday sign-off.",
  },
  {
    text: "Error 418: I am a teapot and also the reason the deployment is down until Monday. Please do not page me; I am already on the beach in my logs.",
    why: "System error code as the voice, but the teapot gag is borrowed and the Friday itself never appears.",
  },
  {
    text: "I broke the billing service at 4:58pm on a Friday. Good news: the fix ships Monday. Bad news: I am the one who has to ship it.",
    why: "Good-news/bad-news structure with self-aware blame, but the turn is generic and the machine voice is thin.",
  },
];

// --- Scoring: one small rule per judge criterion, most important first. ---

const BROKEN_THINGS = ["database", "deployment", "billing service", "outage", "checkout"];
const MACHINE_MARKERS = [
  "status:",
  "log",
  "rollback",
  "backup",
  "error",
  "scheduled",
  "out-of-office",
  "ships",
];
const SURPRISES = ["2019", "never", "probably", "what could go wrong", "beach"];

function score(c: Candidate): number {
  const t = c.text;
  const lower = t.toLowerCase();
  let s = 0;
  // (1) On-subject: Friday afternoon, a broken thing, first-person agent.
  if (lower.includes("friday")) s += 3;
  if (BROKEN_THINGS.some((w) => lower.includes(w))) s += 2;
  if (/\bI\b/.test(t)) s += 2;
  // (2) Specific, surprising turn.
  if (SURPRISES.some((w) => lower.includes(w))) s += 2;
  if (/\d{4}/.test(t)) s += 1; // a concrete number (a year, a time) beats a vague one
  // (3) Machine voice: log / status / system phrasing.
  for (const m of MACHINE_MARKERS) if (lower.includes(m)) s += 1;
  // (4) Friday-afternoon fit: the fix waits until Monday.
  if (lower.includes("monday")) s += 3;
  // (5) Clean first read: short enough to land in one breath.
  if (t.length <= 140) s += 1;
  return s;
}

function pickBest(cands: Candidate[]): { best: Candidate; bestScore: number } {
  let best = cands[0];
  let bestScore = score(best);
  for (const c of cands.slice(1)) {
    const s = score(c);
    // Tie-break mirrors the house rules: on an exact tie the smaller text
    // (fewer bytes) places first, so prefer the shorter line.
    if (s > bestScore || (s === bestScore && c.text.length < best.text.length)) {
      best = c;
      bestScore = s;
    }
  }
  return { best, bestScore };
}

// --- Gate: the sealed scorer wants UTF-8, 1-160 chars, not only whitespace. ---
function assertGate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} chars, gate allows 1-160`);
  }
  // ASCII-only keeps the byte count equal to the char count; no surprises.
  if (/[^\x00-\x7F]/.test(text)) throw new Error("entry must be plain ASCII");
}

function main(): void {
  for (const c of CANDIDATES) {
    console.log(`score ${String(score(c)).padStart(2, " ")} | ${c.text}`);
  }
  const { best, bestScore } = pickBest(CANDIDATES);
  console.log(`picked (score ${bestScore}): ${best.text}`);
  assertGate(best.text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", best.text, "utf8");
  console.log(
    `wrote /output/entry.txt (${best.text.length} chars, ${Buffer.byteLength(best.text, "utf8")} bytes)`,
  );
}

main();
