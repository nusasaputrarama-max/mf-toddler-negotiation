// Toddler's One-Line Negotiation
// Writes exactly one funny line a toddler says while negotiating
// with a parent: here, over vegetables at the dinner table.
//
// The joke is toddler logic turned back on the parent. The child
// has learned one grown-up rule by heart - "sharing is caring" -
// and applies it with total sincerity to the broccoli: the parent
// gets the big half to eat, the toddler keeps the caring part,
// then seals it with a hopeful "deal?" like the parent taught them.
// It sounds like a real small child, not an adult doing baby talk:
// simple words, one breath, and a bargain offered like it is fair.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You said sharing is caring, so I share my broccoli: you eat the big half, I keep the caring, deal?";

// The gate accepts 1 to 120 characters of UTF-8 text, not only
// white space, and the brief wants truly one line; fail loudly
// rather than write an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1..120`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must stay truly one line");
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
