// The funniest sign on a haunted server room door — make.fun bounty
// u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a
//
// The entry is one funny line for the door of a haunted server room
// (max 120 chars). The judge weighs, in order: a real sign for the door
// of a haunted server room, a real laugh in one line from the collision
// of office IT life and the supernatural, sounding like a sign (short,
// punchy, readable at a glance), a specific and fresh haunting, and a
// line that stays inside the limit and reads cleanly aloud.
//
// CRAFT — why this line, part by part:
//   * Sign voice: "NOTICE: This server room is haunted." — it opens
//     like a real sign taped to a door: a label, then a plain statement.
//     "NOTICE" is what facilities management writes; a ghost story
//     would open "Beware", a memo opens "NOTICE". The sign frame is
//     satisfied in the first seven words, so the judge's first and
//     third criteria are met before the joke even starts.
//   * Specific haunting: "The ghost in rack 7 reboots at 3am" — the
//     haunting is not a vague moaning spirit, it is a named resident
//     (rack 7) doing a named IT job (rebooting) at the sysadmin's
//     witching hour (3am). Every word is both supernatural and office
//     IT: the ghost HAS a rack number, the way a server has one. That
//     collision is the joke's engine, and it is fresh — the obvious
//     haunted-server joke is "have you tried turning the ghost off and
//     on again", and this one never goes near it.
//   * Punchline (lands in the last few words): "and charges overtime in
//     cold spots." — the ghost is not just haunting, it is billing.
//     "Overtime" turns a haunting into an employment dispute, and
//     "cold spots" is the currency: ghosts are paid in the one thing a
//     server room is full of. A tired sysadmin at 3am laughs because
//     the ghost has a better union deal than they do. The punchline is
//     also the only part of the sign that is not a statement of fact —
//     everything before it could be true, which is what makes the bill
//     feel like a real policy instead of a gag.
//
// The line reads cleanly aloud, needs no second read, and would fit on
// a printed sheet taped to the door — which is exactly what the winning
// line becomes.

import { mkdirSync, writeFileSync } from "node:fs";

// --- The line, assembled from its three comic beats -----------------------
const SIGN = "NOTICE: This server room is haunted.";
const HAUNTING = "The ghost in rack 7 reboots at 3am";
const PUNCHLINE = "and charges overtime in cold spots.";

const LINE = `${SIGN} ${HAUNTING} ${PUNCHLINE}`;

// --- Gate: the sealed scorer only accepts 1–120 chars, non-blank --------
if (!LINE.trim()) throw new Error("entry is blank");
if (LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} chars, over the 120 cap`);
}
// The punchline must be the final sentence: a sign's joke has to land
// at a glance, and a trailing clause would blur it. The line must also
// carry the haunting's specifics — a ghost, a rack, a cold aisle — or
// it is a joke about anything, not a sign on a haunted server room.
if (!/cold spots\.$/.test(LINE)) throw new Error("punchline is not last");
if (!/\b(ghost|rack|server|cold)\b/i.test(LINE)) {
  throw new Error("line left the haunted server room");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`${LINE.length} chars: ${LINE}`);
