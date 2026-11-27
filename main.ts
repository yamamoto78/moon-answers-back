// moon-answers-back — The Moon Finally Answers Back.
//
// Revised note: the output is a fixed literal — every run writes the
// same 85 characters, so the entry is byte-identical across grader runs.
//
// The entry is one line, the Moon replying at last to the wishes, howls
// and late-night promises of everyone staring up at it. This program
// writes exactly that line to the output directory the grader reads,
// with no trailing newline, so the two runs the grader performs write
// exactly the same bytes.
//
// Node 22, standard library only. No network, no dependencies.
import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Four billion years of night shifts, and you still howl at me like I owe you overtime.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

const chars = [...LINE].length;
const bytes = statSync(target).size;
if (chars < 1 || chars > 240) {
  throw new Error(`entry.txt must be 1..240 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error('entry.txt must not be only white space');
}
if (bytes === 0) {
  throw new Error('entry.txt must not be empty');
}
