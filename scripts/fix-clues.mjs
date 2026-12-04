import fs from 'fs';
import path from 'path';
import { SENTENCES_PART_1 } from './sentences-part1.mjs';
import { SENTENCES_PART_2 } from './sentences-part2.mjs';
// Node 22.18+/24 strips TypeScript types, so the shared runtime module is the single source of truth.
import { analyzeWordRadicals } from '../src/shared/game/radicals.ts';

const ALL_SENTENCES = { ...SENTENCES_PART_1, ...SENTENCES_PART_2 };

const wordPoolPath = path.resolve('src/shared/wordPool.ts');
const content = fs.readFileSync(wordPoolPath, 'utf-8');
const arrayMatch = content.match(/export const wordPool: PoolWord\[\] = (\[[\s\S]*?\]);/);
if (!arrayMatch) throw new Error('Could not find wordPool array');
const wordPool = eval(arrayMatch[1]);


let missing = 0;
wordPool.forEach((w) => {
  const pair = ALL_SENTENCES[w.id];
  if (!pair) {
    missing++;
    throw new Error(`Missing sentence pair for word id ${w.id} (${w.kanji})`);
  }
  // clues[0] = Japanese meaning fill-in-the-blank sentence
  // clues[1] = Chinese meaning fill-in-the-blank sentence
  w.clues = [pair[0], pair[1]];
  w.radical = analyzeWordRadicals(w.kanji);

  // Validation gate: refuse to write wordPool.ts with any broken radical.
  const chars = Array.from(w.kanji);
  const parts = w.radical?.parts ?? [];
  chars.forEach((ch, idx) => {
    const charParts = parts.filter((p) => p.charIndex === idx);
    if (charParts.length === 0) {
      throw new Error(`Word ${w.id} (${w.kanji}) char ${ch} has no radical parts`);
    }
    if (charParts.length === 1 && charParts[0].position !== 'whole') {
      throw new Error(
        `Word ${w.id} (${w.kanji}) char ${ch} has partial position "${charParts[0].position}" without a second half`
      );
    }
    for (const p of charParts) {
      if (['character body', 'ideograph', 'mark / handle'].includes(p.meaning)) {
        throw new Error(`Word ${w.id} (${w.kanji}) char ${ch} uses banned placeholder "${p.meaning}"`);
      }
    }
  });
});

const out = `import type { RadicalInfo } from "./game/content";

export type PoolRelation = "true_friend" | "false_friend" | "half_friend";

export interface PoolWord {
  id: number;
  kanji: string;
  jp_reading: string;
  zh_pinyin: string;
  meaning_en: string;
  relation: PoolRelation;
  fun_fact: string;
  clues: [string, string];
  radical?: RadicalInfo;
}

export const wordPool: PoolWord[] = ${JSON.stringify(wordPool, null, 2)};
`;

fs.writeFileSync(wordPoolPath, out);
console.log(`Successfully updated all ${wordPool.length} words (missing: ${missing}).`);