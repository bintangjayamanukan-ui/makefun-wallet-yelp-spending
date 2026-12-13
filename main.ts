import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 199;

// One-line Yelp review from the wallet's point of view: tired, specific,
// and unimpressed by the owner's spending habits.
const entry =
  "★★☆☆☆ Would not recommend: funds 2 a.m. impulse buys, pays for a subscription unopened since spring, then rounds up pennies into savings like that fixes anything.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

if (entry.length > MAX_LENGTH) {
  throw new Error(
    `Entry is ${entry.length} characters, exceeding the ${MAX_LENGTH}-character limit.`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry + "\n", "utf8");

console.log(entry);
console.log(`${entry.length} characters`);
