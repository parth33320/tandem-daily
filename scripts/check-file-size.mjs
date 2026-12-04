// Used by .kiro/hooks/file-size-guard.kiro.hook (guardrails.md §7).
// Fails when an edited source file in src/ is over MAX_LINES, so new code goes into a
// small module instead. Rules:
//   - tests (__tests__/, *.test.*, *.spec.*) are exempt;
//   - generated / data-table files in EXEMPT are exempt;
//   - deleted files are skipped;
//   - a file that was already over the limit at HEAD may be edited, but must not grow.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const MAX_LINES = 250;
const EXEMPT = ['src/shared/wordPool.ts', 'src/shared/game/radicals.ts'];
const isTest = (f) => /(^|\/)__tests__\/|\.(test|spec)\.tsx?$/.test(f);

const sh = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const countLines = (text) => text.split('\n').length;

function headLines(file) {
  try {
    return countLines(sh(`git show HEAD:${file}`));
  } catch {
    return 0; // new file
  }
}

const changed = new Set(
  [...sh('git diff --name-only HEAD -- src/').split('\n'), ...sh('git ls-files --others --exclude-standard -- src/').split('\n')]
    .map((f) => f.trim())
    .filter((f) => /\.(ts|tsx)$/.test(f))
);

const problems = [];
for (const file of changed) {
  if (isTest(file) || EXEMPT.includes(file) || !existsSync(file)) continue;
  const now = countLines(readFileSync(file, 'utf8'));
  if (now <= MAX_LINES) continue;
  const before = headLines(file);
  if (before > MAX_LINES && now <= before) continue; // legacy file, not growing
  problems.push(
    before > MAX_LINES
      ? `${file} grew from ${before} to ${now} lines (already over ${MAX_LINES}); move the new code into a sub-module.`
      : `${file} is ${now} lines (limit ${MAX_LINES}); extract a sub-module.`
  );
}

if (problems.length) {
  console.error(`FILE TOO LARGE:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
