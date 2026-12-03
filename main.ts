// The Worst Excuse for Replying k — deterministic emitter.
// Writes the winning line (see selection.md) to /output/entry.txt,
// then reads it back and checks the gate itself: UTF-8 text, 1-280
// characters, a single line, not only white space. Nothing is random,
// nothing is read from the environment: two runs write byte-identical files.
// The winner reframes the offence itself as praise: the three-paragraph
// message was so good there was nothing to add, and "k" is a standing
// ovation. Specific (the message, the reply), vivid (an ovation for a
// text), and the punchline lands on the last three words.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE =
  "The message was so good I had nothing to add. 'k' is my standing ovation.";

const LIMIT = 280;
const OUT = '/output/entry.txt';

const chars = [...LINE].length;
if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} characters, gate needs 1-${LIMIT}`);
if (LINE.trim().length === 0) throw new Error('entry is only white space');
if (LINE !== LINE.trim()) throw new Error('entry has leading or trailing whitespace');
if (LINE.includes('\n')) throw new Error('entry must be a single line');

mkdirSync('/output', { recursive: true });
writeFileSync(OUT, LINE + '\n', 'utf8');
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, 'utf8');
if (back !== LINE + '\n') throw new Error('read-back mismatch');
const body = back.replace(/\n$/, '');
const bodyChars = [...body].length;
if (bodyChars < 1 || bodyChars > LIMIT) throw new Error(`file body is ${bodyChars} characters, gate needs 1-${LIMIT}`);
if (body.includes('\n')) throw new Error('file body must be a single line');
if (body.trim().length === 0) throw new Error('file body is only white space');
console.log(`wrote ${OUT} (${chars} chars)`);
// SPDX-License-Identifier: MIT
