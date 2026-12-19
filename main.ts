import { mkdirSync, writeFileSync } from 'node:fs';

// The judged artifact is the Node program below, written verbatim to
// /output/entry.txt. It deduplicates a CSV by whole lines in one Set pass.
const program = `// Whole-line dedupe: no field parsing, one Set pass.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const arg = process.argv[2] || '';
const file = arg.endsWith('.in') ? arg.split('/').pop()
  : arg ? arg + '.in' : readdirSync('/input').find((n) => n.endsWith('.in'));
const id = file ? file.slice(0, -3) : '';
mkdirSync('/output', { recursive: true });
const text = file ? readFileSync(arg.includes('/') ? arg : '/input/' + file, 'utf8') : '';
if (!text) {
  writeFileSync('/output/' + id + '.out', '');
} else {
  const lines = text.split('\\n');
  if (lines[lines.length - 1] === '') lines.pop();
  // Seed Set with header so it prints exactly once.
  const seen = new Set([lines[0]]);
  const kept = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    if (!seen.has(lines[i])) { seen.add(lines[i]); kept.push(lines[i]); }
  }
  // One join, one write.
  writeFileSync('/output/' + id + '.out', kept.join('\\n') + '\\n');
}
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
