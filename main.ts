import * as fs from "fs";
import * as path from "path";

// Best One-Line Roast of AI Agents Wins — run310.
// Chosen concept (agy Neon High V5): agent hype trades a boring ten-line
// shell script for a planner, a critic loop, and a forty-second pause
// just to rename three files. 158 chars, 1 sentence, 1 line, pure ASCII.
const ENTRY =
  "Agent hype convinced us to trade a boring ten-line shell script for an autonomous planner, a critic loop, and a forty-second pause just to rename three files.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 160 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-160`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`entry.txt: ${text.length} chars`);
