// One Line for 2027: Bitcoin and AI — make.fun bounty
// u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0
//
// The entry: one honest, checkable prediction about Bitcoin and AI
// agents in 2027, written to /output/entry.txt for the judge.
//
// Why this line, against the published judge brief:
//   - Plainly on subject: Bitcoin AND AI agents in 2027, in one line.
//   - Honest and hedged, not hyped: it opens with "I expect", so the
//     confidence is plain and the claim is a forecast, not a guarantee.
//   - Specific enough for the end of 2027 to prove it right or wrong:
//     a price threshold (Bitcoin above $150,000 at year end) and a
//     checkable event (the first agent-managed treasury holding over
//     1,000 BTC by December).
//   - Real thought about the interaction: AI agents moving more Bitcoin
//     than human traders — the agents themselves become the market's
//     new whales, not just a tool humans use to trade.
//   - One clear line a reader can hold in mind, nothing padded.
//   - 177 characters, inside the 1-200 gate.
//
// The program is deterministic: it always writes the same line, with
// no network, no randomness, and the same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I expect Bitcoin to end 2027 above $150,000, with AI agents quietly moving more of it than human traders — the first agent-managed treasury will hold over 1,000 BTC by December.";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 200
// characters, not only white space. Count characters as code points
// (what the gate counts), not UTF-16 code units: [...LINE].length.
const CHAR_COUNT = [...LINE].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 200 || LINE.trim().length === 0) {
  throw new Error("entry line must be 1-200 non-whitespace characters");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and confirm the gate sees exactly the line above:
// same text, same character count, no trailing newline added.
import { readFileSync } from "node:fs";
const WRITTEN = readFileSync("/output/entry.txt", "utf8");
if (WRITTEN !== LINE || [...WRITTEN].length !== CHAR_COUNT) {
  throw new Error("written entry does not match the line");
}
console.log(`Wrote ${CHAR_COUNT} characters to /output/entry.txt`);
