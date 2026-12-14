import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Fastest top-10 word frequency: one latin1 read, one byte scan, Map counting
// (full-word keys, so hash collisions and "constructor" are handled), then a
// single pass keeping only the best ten — no sort of all distinct words.
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const files = readdirSync(inDir);
let name = '';
for (let i = 0; i < files.length; i++) {
  if (files[i].endsWith('.in')) { name = files[i]; break; }
}
const text = readFileSync(inDir + '/' + name, 'latin1');
const n = text.length;

const counts = new Map();
let start = -1;
for (let i = 0; i < n; i++) {
  const c = text.charCodeAt(i);
  if (c >= 97 && c <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const word = text.slice(start, i);
    const prev = counts.get(word);
    counts.set(word, prev === undefined ? 1 : prev + 1);
    start = -1;
  }
}
if (start >= 0) {
  // Last word with no whitespace after it.
  const word = text.slice(start);
  const prev = counts.get(word);
  counts.set(word, prev === undefined ? 1 : prev + 1);
}

// Keep the best ten, ordered count desc then word asc (byte order; JS string
// comparison on lowercase ASCII is exactly that, prefix first).
const topWords = [];
const topCounts = [];
for (const [word, count] of counts) {
  const len = topWords.length;
  if (len === 10) {
    const worstCount = topCounts[9];
    if (count < worstCount) continue;
    if (count === worstCount && word > topWords[9]) continue;
  }
  // Insertion position: shift worse entries down.
  let pos = len < 10 ? len : 9;
  while (pos > 0) {
    const pc = topCounts[pos - 1];
    if (pc > count) break;
    if (pc === count && topWords[pos - 1] < word) break;
    if (pos < 10) {
      topWords[pos] = topWords[pos - 1];
      topCounts[pos] = pc;
    }
    pos--;
  }
  topWords[pos] = word;
  topCounts[pos] = count;
}

let out = '';
for (let i = 0; i < topWords.length; i++) {
  out += topWords[i] + ' ' + topCounts[i] + '\n';
}
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out);
