// CSV dedupe sprint: the judged artifact is the Node program below, written
// to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// The program itself is one pass with a Set: header once, exact duplicate
// data rows dropped, first occurrence and original order kept, a single
// trailing empty line ignored, and every output line newline-terminated.
// Set lookups keep it linear; nothing is sorted, parsed or re-serialized,
// so untouched rows stay byte-for-byte identical to the input.

import { mkdirSync, writeFileSync } from 'node:fs';

const program = `import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// One pass: header once unchanged, exact duplicate rows dropped,
// first occurrence keeps its position. Rows compare as whole lines.
const file = process.argv[2] ?? readdirSync('/input').find((f) => f.endsWith('.in'));
const path = file.startsWith('/') ? file : \`/input/\${file}\`;
const lines = readFileSync(path, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // the final newline's artifact
if (lines.at(-1) === '') lines.pop(); // one trailing empty line, ignored

const seen = new Set();
const out = lines.length ? [lines[0]] : [];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    out.push(row);
  }
}

mkdirSync('/output', { recursive: true });
const name = file.split('/').pop().replace(/\\.in$/, '.out');
writeFileSync(\`/output/\${name}\`, out.length ? out.join('\\n') + '\\n' : '');
`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, program);
