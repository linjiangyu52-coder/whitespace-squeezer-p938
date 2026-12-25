// Whitespace Squeezer: fastest Node 22 normalizer.
//
// One in-place pass over the raw bytes of the input Buffer; the output is
// the same buffer compacted, written back as a subarray. Nothing is ever
// decoded, so UTF-8 sequences, a BOM, Unicode spaces, vertical tabs and
// form feeds all pass through byte-exact. Only space (32) and tab (9) are
// blanks and only LF (10) ends a line.
//
// State machine: 0 = at line start (blanks are dropped), 1 = inside line
// content, 2 = a blank run after content (one space is owed, paid only if
// more content follows on the same line, so trailing blanks vanish).
// Ordinary bytes are copied in a tight inner run with no state checks;
// on the 2.8 MB practice file this beat a plain per-byte loop, a
// span-copy variant and a regex version in local timing.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = readdirSync(inputDir);
const name = names.find((n) => n.endsWith(".in")) ?? names[0];
const buf = readFileSync(inputDir + "/" + name);
const n = buf.length;

let w = 0;
let state = 0;
let i = 0;
while (i < n) {
  const c = buf[i];
  if (c !== 32 && c !== 9 && c !== 10) {
    if (state === 2) buf[w++] = 32;
    buf[w++] = c;
    i++;
    while (i < n) {
      const d = buf[i];
      if (d === 32 || d === 9 || d === 10) break;
      buf[w++] = d;
      i++;
    }
    state = 1;
  } else if (c === 10) {
    buf[w++] = 10;
    state = 0;
    i++;
  } else {
    if (state === 1) state = 2;
    i++;
  }
}

const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync(outputDir + "/" + outName, buf.subarray(0, w));
