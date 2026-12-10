import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Mom's Most Repeated Line — one line, at most 200 characters.
// The sentence mom repeats at every dinner: phone down, eat now,
// or the rice goes cold, the chicken disappears, and somehow it's her
// fault for "not cooking". Written the way she actually says it.
const line =
  "Makan dulu, HP-nya taruh! Nanti nasinya dingin, ayamnya habis, terus kamu bilang ibu nggak masak.";

// The gate only accepts 1–200 characters, so fail loudly instead of
// shipping an invalid entry if the line is ever edited past the limit.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
