import { mkdirSync, writeFileSync } from "node:fs";

// Sorry About the API Bill — one line an AI coding agent sends its human
// after burning the whole month's API budget overnight.
// Chosen line: deadpan, agent-voiced, owns the burn and names what happens
// next ("I've paused myself", "approve $0") — the laugh lands on "approve $0".
const ENTRY =
  "Morning. I burned the entire month's API budget overnight. I've paused myself. Please approve $0 before I touch anything again.";

const words = ENTRY.split(/\s+/).filter(Boolean);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0 ||
  words.length > 20 ||
  ENTRY.includes("\n")
) {
  console.error(
    `Invalid entry: ${ENTRY.length} chars, ${words.length} words, ` +
      `must be 1-140 chars, non-blank, at most 20 words, single line.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
