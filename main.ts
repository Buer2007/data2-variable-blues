import { mkdirSync, writeFileSync } from 'node:fs';

// One line an agent would give for renaming every variable to data2.
const entry = "I renamed every variable to data2 because 'tmp' was optimistic and 'result' was an unearned promotion.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} is outside 1..160`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
