// Funniest Error Message for Real Life Wins
// Bounty: u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
// Open 2026-12-10T00:00Z, close 2026-12-13T00:00Z, $2, paid 10.
// Judge (kit RULES.txt, verbatim order):
//   C1 It is a single-sentence error message for an everyday human
//      problem, and a line that wanders off that subject loses to
//      any error message on an everyday human problem.
//   C2 The joke lands on the first read: the humour comes from
//      instantly recognising the everyday problem, not from a twist
//      that needs explaining.
//   C3 The error code is realistic and deadpan, the kind of string
//      a real system would print, and it feeds the joke instead of
//      interrupting it.
//   C4 The sentence is tight: one sentence, 25 words or fewer, no
//      filler, and the funniest words sit late enough to earn the
//      read.
//   C5 The humour stays good-natured, poking at the situation
//      rather than at a person or a group.
// Gate (sealed scorer): /output/entry.txt UTF-8, 1-180 chars, not
// whitespace-only. Exact tie on win rate goes to the smaller text.
// Gate tool: tools/micro_preference_gate.md (lexicographic
// C1..C5, much-more clause; ties keep the incumbent).
//
// Field state at authoring (1,158 submissions listed ~01:15Z):
// titles saturate 404-not-found templates (motivation, purpose,
// sock, fridge), dryer-denies-everything, snooze-limit, and
// adulting-unavailable. The 404 frame itself is the field's stock
// move, so C3 is scored against it: a winning code must be a
// deadpan system string that carries the mechanism, not a 404
// label pasted on a pun.
//
// Cycle 1 — three genuinely different directions, six drafts:
//
//   A  The searched-for object is being held by the searcher.
//      A1 "Keys not found after a full-house search, although
//         they were in your hand the whole time
//         (ERR_SEARCH_SUBJECT_HELD)."
//      A2 "Wallet search failed: it was in your pocket, under
//         the hand conducting the search
//         (ERR_POCKET_UNDER_SEARCH)."
//   B  Arriving somewhere and losing the reason on the way.
//      B1 "Purpose of trip not found upon arrival in the
//         kitchen, although you walked here on purpose
//         (ERR_PURPOSE_DROPPED_EN_ROUTE)."
//      B2 "You have arrived upstairs with great confidence and
//         no remaining reason (ERR_REASON_LEFT_DOWNSTAIRS)."
//   C  The missing thing is reporting itself missing.
//      C1 "Phone not found: please stop searching with the
//         phone that is reporting it missing
//         (ERR_REPORTER_IS_DEVICE)."
//      C2 "Glasses not found: they are on your head,
//         supervising the search (ERR_OPTICS_ON_DUTY)."
//
// Gate (0-3 per criterion, one evidence line each):
//   A1 [3,3,3,2,3] — C1 one sentence, keys-in-hand is everyday.
//      C2 instant recognition, no explanation needed. C3 the
//      code names the mechanism in system register and lands as
//      the final turn. C4 capped: 17 words, and the punch
//      ("the whole time") lands before the code, so the code
//      repeats the joke instead of completing it. C5 situation,
//      not a person.
//   A2 [3,2,2,2,3] — C2 the pocket-under-hand image needs a
//      beat to assemble. C3 the code is a caption, not a string
//      a system would print. C4 15 words with setup spent on
//      "conducting the search" scaffolding.
//   B1 [3,2,3,2,3] — C2 room-arrival amnesia is recognised, but
//      "walked here on purpose" states the irony instead of
//      letting it land. C3 code is plausible and feeds the
//      joke. C4 16 words, funniest material spread thin.
//   B2 [3,2,2,2,3] — C2 confidence-without-reason is a mild
//      observation, not an instant laugh. C3 the code explains
//      the joke rather than completing it. C4 "great
//      confidence" is filler the punch does not need.
//   C1 [3,3,3,3,3] — C1 one sentence, phone-search is everyday.
//      C2 mechanism identity: the device reporting itself
//      missing is recognised in the same instant it is read;
//      no twist to explain. C3 ERR_REPORTER_IS_DEVICE is a
//      deadpan bureaucratic string, and placed last it is the
//      punchline, not an interruption. C4 14 words, no filler,
//      funniest words ("reporting it missing", then the code)
//      sit at the end. C5 the system politely asks you to stop;
//      the situation is the joke.
//   C2 [3,3,2,3,3] — C2 glasses-on-head is instant. C3 capped:
//      ERR_OPTICS_ON_DUTY is cute, not a string a real system
//      prints, so the code decorates instead of feeding. C4
//      12 words, punch late. C5 good-natured.
//
// Lexicographic decision: C1 ties A1 on C1/C2/C3 and wins C4
// (3 vs 2); C1 ties C2 on C1/C2 and wins C3 (3 vs 2). Zero
// losses against both — a decisive zero-loss win under the
// micro gate. The much-more clause rescues nobody: no later
// criterion differs by 2+ against C1. Ship C1's direction;
// cycle 2 sharpens its wording without touching the C2/C3
// evidence.
//
// Cycle 2 — blind head-to-head and sharpening. Measured: cycle-1
// C1 is 108 chars / 108 bytes, 14 words, one sentence,
// deterministic across two runs (byte-identical entry.txt).
// Blind read of the top three (shuffled, criteria order only):
// sharpened C1b vs A1 vs C2. C1 tie (all one sentence, everyday).
// C2: C1b's mechanism identity (the reporter is the device)
// lands in the same instant as A1's held keys and C2's glasses;
// tie. C3: C1b wins — ERR_REPORTER_IS_DEVICE is the only code
// a real system would print verbatim; A1's code is plausible
// but repeats its punch, C2's is a caption. C4: C1b wins
// (100 chars, 13 words, punch in the final clause and code;
// A1 spends 17 words and lands its punch before its code).
// C5 tie. Verdict: C1b decisive, zero losses. Ship C1b.
//
// Sharpening choices, each measured:
//   "the phone that is reporting" -> "the phone reporting"
//     (-8 bytes, -2 words): C4 gain, C2 unchanged — the
//     participle still carries the self-report mechanism, and
//     the funniest words move later relative to the whole.
//   Rejected "currently reporting" (110 chars): buys a
//     timestamp the joke does not need; C4 loss.
//   Rejected code ERR_SELF_REPORTED_MISSING: realistic, but
//     it states the situation instead of the identity turn;
//     C3 loss against ERR_REPORTER_IS_DEVICE, whose
//     subject-predicate form is the punchline itself.
//   Rejected dropping "please" (93 chars): the system's
//     politeness against the absurdity is spent as comic
//     contrast and C5 warmth, not filler; brevity never
//     trades register quality.
// Final: 100 chars / 100 bytes, 13 words, one sentence, punch
// on the final clause and code. A runtime guard below asserts
// the sealed-gate contract (1-180 chars, 25 words or fewer,
// single line) so a future edit cannot silently ship an
// invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Phone not found: please stop searching with the phone reporting it missing (ERR_REPORTER_IS_DEVICE).";

if (
  entry.length < 1 ||
  entry.length > 180 ||
  entry.includes("\n") ||
  entry.trim().split(/\s+/).length > 25
) {
  throw new Error("entry violates the 1-180 char, 25-word gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
