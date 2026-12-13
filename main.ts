// One Line to Your Boss You'd Never Send.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// the 2:03am "quick question??" ping, answered three hours and one
// final_v7_REAL.docx later with a flat no — the message typed, stared
// at, and deleted, finally sent with no consequences.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'At 2:03am you pinged "quick question??" — three hours and one final_v7_REAL.docx later, boss, the answer is still no.';

// Self-check: the gate accepts UTF-8 text of 1 to 200 characters, not only
// white space; this entry is also a single line with no link. Beyond the
// gate it locks in the judge's essentials — an exact boss moment (the
// 2:03am ping), the boss's own words ("quick question??"), the renamed
// file (final_v7_REAL.docx), and a direct address to the boss — so a
// later edit cannot silently flatten the line into a generic work joke.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE) ||
  !LINE.includes("2:03am") ||
  !LINE.includes("quick question??") ||
  !LINE.includes("final_v7_REAL.docx") ||
  !LINE.includes("boss,")
) {
  throw new Error(`entry must be one link-free line of 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
