import fs from 'fs';
import path from 'path';
import { SENTENCES_PART_1 } from './sentences-part1.mjs';
import { SENTENCES_PART_2 } from './sentences-part2.mjs';

const ALL_SENTENCES = { ...SENTENCES_PART_1, ...SENTENCES_PART_2 };

const wordPoolPath = path.resolve('src/shared/wordPool.ts');
const content = fs.readFileSync(wordPoolPath, 'utf-8');
const arrayMatch = content.match(/export const wordPool: PoolWord\[\] = (\[[\s\S]*?\]);/);
if (!arrayMatch) throw new Error('Could not find wordPool array');
const wordPool = eval(arrayMatch[1]);

const RADICAL_GROUPS = [
  { glyph: '氵', icon: '💧', name: 'Water', position: 'left', chars: '海湯汽清油泥注浮温泳決治法消演漢浪漬泉流洗活測深港湖池波酒' },
  { glyph: '水', icon: '💧', name: 'Water', position: 'whole', chars: '水氷永' },
  { glyph: '扌', icon: '✋', name: 'Hand', position: 'left', chars: '持打押投招操挨拶折披担抜払提接指捨拾掃描' },
  { glyph: '手', icon: '✋', name: 'Hand', position: 'whole', chars: '手挙拝掌' },
  { glyph: '亻', icon: '🧍', name: 'Person', position: 'left', chars: '休体作何住信借働僧侍俳仲伝仮件任価保係供便倒停備傷優健億' },
  { glyph: '人', icon: '🧍', name: 'Person', position: 'whole', chars: '人入今会合企余全命' },
  { glyph: '儿', icon: '🧒', name: 'Person / Legs', position: 'whole', chars: '兄児元先光免党' },
  { glyph: '弓', icon: '🏹', name: 'Bow / Lineage', position: 'left', chars: '弟引強弱張弾弦' },
  { glyph: '女', icon: '👩', name: 'Woman / Family', position: 'left', chars: '娘婆姉姉妹夫婦婚嫁姑姓委妥始好妙' },
  { glyph: '父', icon: '👨', name: 'Father / Elder', position: 'top', chars: '父母爺' },
  { glyph: '子', icon: '👶', name: 'Child', position: 'left', chars: '子孫字学季存孝孤' },
  { glyph: '言', icon: '💬', name: 'Speech', position: 'left', chars: '話語読説談調試請警謝謹記訪設訳証評認誤論講計討許訓詞詩' },
  { glyph: '口', icon: '👄', name: 'Mouth', position: 'left', chars: '口味喧嘩喫茶唱問品員商器営厳告' },
  { glyph: '忄', icon: '❤️', name: 'Heart / Mind', position: 'left', chars: '情忙快怪慣懐慌慎性怖悔悟' },
  { glyph: '心', icon: '❤️', name: 'Heart / Mind', position: 'whole', chars: '心意思急忘念愛感悲悪怒恐忠応態憲' },
  { glyph: '木', icon: '🌳', name: 'Wood / Tree', position: 'left', chars: '校機株様格権橋桜梅棚棒材村林森札机本末未果楽業標模' },
  { glyph: '艹', icon: '🌿', name: 'Plant / Herb', position: 'top', chars: '花草茶薬落葉菜芸苦若英菓葬華落蒸蓄薪' },
  { glyph: '飠', icon: '🍜', name: 'Food', position: 'left', chars: '飲飯館餅養餓飼飽飾' },
  { glyph: '食', icon: '🍜', name: 'Food', position: 'whole', chars: '食餐' },
  { glyph: '钅', icon: '🪙', name: 'Metal', position: 'left', chars: '銀鉄銭針鉛釣鐘鏡鍵剣鎮録' },
  { glyph: '金', icon: '🪙', name: 'Metal / Gold', position: 'whole', chars: '金釜' },
  { glyph: '火', icon: '🔥', name: 'Fire', position: 'left', chars: '焼煙灯畑炒炉' },
  { glyph: '灬', icon: '🔥', name: 'Fire', position: 'whole', chars: '熱照無焦然点煎' },
  { glyph: '車', icon: '🚗', name: 'Vehicle', position: 'left', chars: '車輪転軽輸輩軍' },
  { glyph: '走', icon: '🏃', name: 'Run / Move', position: 'left', chars: '走起超越趣' },
  { glyph: '辶', icon: '🛤️', name: 'Path / Movement', position: 'left', chars: '道通進遠近送返迷追退速遅運過違達選' },
  { glyph: '疒', icon: '🏥', name: 'Sickness', position: 'top', chars: '病痛痴疲症療' },
  { glyph: '目', icon: '👁️', name: 'Eye / Sight', position: 'left', chars: '目見看相省眠着眼' },
  { glyph: '日', icon: '☀️', name: 'Sun / Time', position: 'left', chars: '日時明暗晴暑暖早晩昨映景' },
  { glyph: '月', icon: '🌙', name: 'Moon / Body', position: 'left', chars: '月朝期服肌肉脂脳' },
  { glyph: '糸', icon: '🧵', name: 'Thread / Tie', position: 'left', chars: '紙絵結約素細経綿緑線練続組総' },
  { glyph: '門', icon: '🚪', name: 'Gate / Door', position: 'top', chars: '門間開関閉閣' },
  { glyph: '宀', icon: '🏠', name: 'Roof / House', position: 'top', chars: '家室宿案定客実害容密富寒' },
  { glyph: '广', icon: '🏛️', name: 'Building', position: 'top', chars: '床店府庭座庫広庁' },
  { glyph: '土', icon: '🌍', name: 'Earth / Ground', position: 'left', chars: '土地場境墓増報執' },
  { glyph: '山', icon: '⛰️', name: 'Mountain', position: 'whole', chars: '山島岩岸峰' },
  { glyph: '雨', icon: '🌧️', name: 'Weather / Sky', position: 'top', chars: '雨雪雲電雷露霧' },
  { glyph: '風', icon: '🌬️', name: 'Wind', position: 'whole', chars: '風' },
  { glyph: '貝', icon: '💰', name: 'Value / Wealth', position: 'left', chars: '財貨買売貸費賞質貴貯' },
  { glyph: '刀', icon: '⚔️', name: 'Blade / Cut', position: 'left', chars: '切分判別制刷刻' },
  { glyph: '力', icon: '💪', name: 'Power / Effort', position: 'left', chars: '力功加助努勉動務勝勢' },
  { glyph: '竹', icon: '🎋', name: 'Bamboo', position: 'top', chars: '竹笑第筆算答管箱節簡' },
  { glyph: '米', icon: '🌾', name: 'Grain / Rice', position: 'left', chars: '米料精粉粗粮' },
  { glyph: '衣', icon: '👘', name: 'Clothing', position: 'left', chars: '衣初被装裏製複' },
  { glyph: '示', icon: '⛩️', name: 'Sacred / Ritual', position: 'left', chars: '社神祖祝祭禁礼福' },
  { glyph: '魚', icon: '🐟', name: 'Fish', position: 'left', chars: '魚鯉鮮' },
  { glyph: '鳥', icon: '🐦', name: 'Bird', position: 'left', chars: '鳥鳴鶴' },
  { glyph: '鬼', icon: '👹', name: 'Spirit / Demon', position: 'left', chars: '鬼魔魂' },
];

const CHAR_TO_RADICAL = new Map();
for (const group of RADICAL_GROUPS) {
  for (const ch of group.chars) {
    if (!CHAR_TO_RADICAL.has(ch)) {
      CHAR_TO_RADICAL.set(ch, {
        glyph: group.glyph,
        icon: group.icon,
        name: group.name,
        position: group.position,
      });
    }
  }
}

function getRadicalInfo(kanji) {
  for (let i = 0; i < kanji.length; i++) {
    const ch = kanji[i];
    const hit = CHAR_TO_RADICAL.get(ch);
    if (hit) {
      return {
        charIndex: i,
        glyph: hit.glyph,
        icon: hit.icon,
        name: hit.name,
        position: hit.position,
        breakdown: `${ch} contains ${hit.glyph} (${hit.name})`,
      };
    }
  }
  const first = kanji[0] || '';
  return {
    charIndex: 0,
    glyph: first,
    icon: '🔍',
    name: 'Root Form',
    position: 'whole',
    breakdown: `${first} carries the core character meaning`,
  };
}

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
  w.radical = getRadicalInfo(w.kanji);
});

const out = `export type PoolRelation = "true_friend" | "false_friend" | "half_friend";

export interface PoolWord {
  id: number;
  kanji: string;
  jp_reading: string;
  zh_pinyin: string;
  meaning_en: string;
  relation: PoolRelation;
  fun_fact: string;
  clues: [string, string];
  radical?: { charIndex: number; glyph: string; icon: string; name: string; position: "left" | "top" | "whole"; breakdown: string; };
}

export const wordPool: PoolWord[] = ${JSON.stringify(wordPool, null, 2)};
`;

fs.writeFileSync(wordPoolPath, out);
console.log(`Successfully updated all ${wordPool.length} words (missing: ${missing}).`);