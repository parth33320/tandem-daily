// Deterministic Kangxi radical + component lookup, shared by the build script
// (scripts/fix-clues.mjs), the client (lib/words.ts) and the server (routes/api.ts).
// Type-only import: erased by Node's type stripping, so the script can load this file.
import type { RadicalInfo, RadicalPart, RadicalPosition } from "./content";

export type { RadicalInfo, RadicalPart, RadicalPosition };

/** The analyzer always fills `parts`, one or more per character. */
export type AnalyzedRadicals = RadicalInfo & { parts: RadicalPart[] };

type RadicalDef = {
  glyph: string;
  alt?: string;
  icon: string;
  name: string;
  meaning: string;
  pos: RadicalPosition;
  chars: string;
};

// Kangxi radicals and the common characters built on them. First match wins.
const KANGXI_DEFS: RadicalDef[] = [
  { glyph: "水", alt: "氵", icon: "💧", name: "Water", meaning: "water / liquid", pos: "left", chars: "水氷永海湯汽清油泥注浮温泳決治法消演漢浪漬泉流洗活測深港湖池波酒満漁" },
  { glyph: "手", alt: "扌", icon: "✋", name: "Hand", meaning: "hand / action", pos: "left", chars: "手挙拝掌持打押投招操挨拶折披担抜払提接指捨拾掃描技" },
  { glyph: "人", alt: "亻", icon: "🧍", name: "Person", meaning: "person / human", pos: "left", chars: "人入今会合企余全命休体作何住信借働僧侍俳優仲伝仮件任価保係供便倒停備傷健億仏" },
  { glyph: "儿", icon: "🧒", name: "Person / Legs", meaning: "person / legs", pos: "bottom", chars: "兄児元先光免党" },
  { glyph: "大", icon: "📏", name: "Big / Person", meaning: "big / person", pos: "whole", chars: "大夫太天央失奇契奥" },
  { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / family", pos: "left", chars: "女婦娘婆姉妹婚嫁姑姓委妥始好妙妻" },
  { glyph: "父", icon: "👨", name: "Father", meaning: "father / elder", pos: "top", chars: "父母爺" },
  { glyph: "子", icon: "👶", name: "Child", meaning: "child / offspring", pos: "left", chars: "子孫字学季存孝孤" },
  { glyph: "言", alt: "讠", icon: "💬", name: "Speech", meaning: "speech / words", pos: "left", chars: "言語話読説談調試請警謝謹記訪設訳証評認誤論講計討許訓詞詩" },
  { glyph: "口", icon: "👄", name: "Mouth", meaning: "mouth / voice", pos: "left", chars: "口味喧嘩喫茶唱問品員商器営厳告" },
  { glyph: "心", alt: "忄", icon: "❤️", name: "Heart / Mind", meaning: "heart / emotion", pos: "left", chars: "心意思急忘念愛感悲悪怒恐忠応態憲情忙快怪慣懐慌慎性怖悔悟" },
  { glyph: "木", icon: "🌳", name: "Wood / Tree", meaning: "wood / tree", pos: "left", chars: "木本末未果楽業校機株様格権橋桜梅棚棒材村林森札机標模" },
  { glyph: "艹", icon: "🌿", name: "Plant / Grass", meaning: "plant / herb", pos: "top", chars: "花草茶薬落葉菜芸苦若英菓葬華蒸蓄薪蕎" },
  { glyph: "食", alt: "飠", icon: "🍜", name: "Food", meaning: "food / meal", pos: "left", chars: "食餐飲飯館餅養餓飼飽飾" },
  { glyph: "金", alt: "钅", icon: "🪙", name: "Metal / Gold", meaning: "metal / coin", pos: "left", chars: "金釜銀鉄銭針鉛釣鐘鏡鍵剣鎮録" },
  { glyph: "火", alt: "灬", icon: "🔥", name: "Fire", meaning: "fire / heat", pos: "left", chars: "火焼煙灯畑炒炉熱照無焦然点煎" },
  { glyph: "車", icon: "🚗", name: "Vehicle", meaning: "vehicle / wheel", pos: "left", chars: "車輪転軽輸輩軍" },
  { glyph: "走", icon: "🏃", name: "Run / Move", meaning: "run / movement", pos: "left", chars: "走起超越趣" },
  { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "path / movement", pos: "wrap-bl", chars: "道通進遠近送返迷追退速遅運過違達選" },
  { glyph: "疒", icon: "🏥", name: "Sickness", meaning: "illness / care", pos: "wrap-tl", chars: "病痛痴疲症療" },
  { glyph: "目", icon: "👁️", name: "Eye / Sight", meaning: "eye / sight", pos: "left", chars: "目見看相省眠着眼" },
  { glyph: "日", icon: "☀️", name: "Sun / Time", meaning: "sun / time", pos: "left", chars: "日時明暗晴暑暖早晩昨映景" },
  { glyph: "月", icon: "🌙", name: "Moon / Body", meaning: "moon / body", pos: "left", chars: "月朝期服肌肉脂脳" },
  { glyph: "糸", icon: "🧵", name: "Thread", meaning: "thread / tie", pos: "left", chars: "紙絵結約素細経綿緑線練続組総" },
  { glyph: "門", icon: "🚪", name: "Gate / Door", meaning: "gate / door", pos: "surround", chars: "門間開関閉閣" },
  { glyph: "宀", icon: "🏠", name: "Roof / Home", meaning: "roof / house", pos: "top", chars: "家室宿案定客実害容密富寒" },
  { glyph: "广", icon: "🏛️", name: "Building", meaning: "shelter / hall", pos: "wrap-tl", chars: "床店府庭座庫広庁度" },
  { glyph: "囗", icon: "⬜", name: "Enclosure", meaning: "enclosure / boundary", pos: "box", chars: "国園図団" },
  { glyph: "土", icon: "🌍", name: "Earth", meaning: "earth / ground", pos: "left", chars: "土地場境墓増報執" },
  { glyph: "山", icon: "⛰️", name: "Mountain", meaning: "mountain / peak", pos: "whole", chars: "山島岩岸峰" },
  { glyph: "雨", icon: "🌧️", name: "Weather / Sky", meaning: "rain / weather", pos: "top", chars: "雨雪雲電雷露霧" },
  { glyph: "風", icon: "🌬️", name: "Wind", meaning: "wind / air", pos: "whole", chars: "風" },
  { glyph: "貝", icon: "💰", name: "Wealth / Value", meaning: "value / trade", pos: "left", chars: "財貨買売貸費賞質貴貯" },
  { glyph: "刀", alt: "刂", icon: "⚔️", name: "Blade / Cut", meaning: "blade / cut", pos: "right", chars: "切分判別制刷刻" },
  { glyph: "力", icon: "💪", name: "Power / Effort", meaning: "strength / effort", pos: "left", chars: "力功加助努勉動務勝勢" },
  { glyph: "弓", icon: "🏹", name: "Bow", meaning: "bow / lineage", pos: "left", chars: "弟引強弱張弾弦" },
  { glyph: "竹", icon: "🎋", name: "Bamboo", meaning: "bamboo / craft", pos: "top", chars: "竹笑第筆算答管箱節簡" },
  { glyph: "米", icon: "🌾", name: "Grain / Rice", meaning: "grain / rice", pos: "left", chars: "米料精粉粗粮" },
  { glyph: "衣", alt: "衤", icon: "👘", name: "Clothing", meaning: "clothing / fabric", pos: "left", chars: "衣初被装裏製複襖" },
  { glyph: "示", alt: "礻", icon: "⛩️", name: "Sacred / Ritual", meaning: "altar / ritual", pos: "left", chars: "社神祖祝祭禁礼福" },
  { glyph: "魚", icon: "🐟", name: "Fish", meaning: "fish / aquatic", pos: "left", chars: "魚鯉鮮" },
  { glyph: "鳥", icon: "🐦", name: "Bird", meaning: "bird / avian", pos: "right", chars: "鳥鳴鶴雀烏" },
  { glyph: "鬼", icon: "👹", name: "Spirit / Demon", meaning: "spirit / demon", pos: "left", chars: "鬼魔魂" },
  { glyph: "巾", icon: "🧣", name: "Cloth", meaning: "cloth / curtain", pos: "left", chars: "市布帳幕" },
  { glyph: "石", icon: "🪨", name: "Stone", meaning: "stone / mineral", pos: "left", chars: "石砂磁研" },
  { glyph: "田", icon: "🌾", name: "Field", meaning: "field / land", pos: "top", chars: "田町男界留番畳" },
  { glyph: "白", icon: "⬜", name: "White / Clear", meaning: "white / pure", pos: "left", chars: "白百的皇" },
  { glyph: "立", icon: "🧍", name: "Stand", meaning: "stand / establish", pos: "left", chars: "立親競端" },
  { glyph: "耳", icon: "👂", name: "Ear / Hear", meaning: "ear / listen", pos: "left", chars: "耳聞職聴" },
  { glyph: "足", icon: "🦶", name: "Foot / Step", meaning: "foot / step", pos: "left", chars: "足踏路跳" },
  { glyph: "馬", icon: "🐎", name: "Horse", meaning: "horse / transit", pos: "left", chars: "馬駅駐騎" },
  { glyph: "王", icon: "👑", name: "Jade / King", meaning: "jade / royal", pos: "left", chars: "王玉理現球" },
  { glyph: "禾", icon: "🌱", name: "Grain Stalk", meaning: "grain / harvest", pos: "left", chars: "私秋科秒種積" },
  { glyph: "穴", icon: "🕳️", name: "Cave / Space", meaning: "space / hollow", pos: "top", chars: "空究窓" },
  { glyph: "彳", icon: "🚶", name: "Step", meaning: "walk / step", pos: "left", chars: "行後待律得御" },
  { glyph: "彡", icon: "🎨", name: "Brush / Shape", meaning: "pattern / form", pos: "right", chars: "形影彩" },
  { glyph: "皮", icon: "🧤", name: "Skin", meaning: "skin / surface", pos: "whole", chars: "皮" },
  { glyph: "止", icon: "🛑", name: "Stop / Right", meaning: "stop / upright", pos: "whole", chars: "止正武歩" },
  { glyph: "一", icon: "1️⃣", name: "One / Horizon", meaning: "one / unity", pos: "whole", chars: "一七三上下不世万" },
  { glyph: "二", icon: "2️⃣", name: "Two", meaning: "two / pair", pos: "whole", chars: "二五" },
  { glyph: "八", icon: "8️⃣", name: "Eight / Divide", meaning: "eight / divide", pos: "top", chars: "八公六共" },
  { glyph: "十", icon: "➕", name: "Ten / Complete", meaning: "ten / cross", pos: "whole", chars: "十千午半南" },
  { glyph: "夕", icon: "🌆", name: "Evening / Outside", meaning: "evening / outer", pos: "left", chars: "夕外多夜夢" },
  { glyph: "小", icon: "🔹", name: "Small", meaning: "small / fine", pos: "top", chars: "小少尚" },
  { glyph: "工", icon: "🔧", name: "Work / Craft", meaning: "work / craft", pos: "left", chars: "工左差" },
  { glyph: "干", icon: "⚖️", name: "Dry / Even", meaning: "even / shield", pos: "whole", chars: "干平年" },
  { glyph: "文", icon: "📜", name: "Writing / Culture", meaning: "writing / script", pos: "whole", chars: "文" },
  { glyph: "方", icon: "🧭", name: "Direction / Square", meaning: "direction / method", pos: "left", chars: "方放旅族" },
  { glyph: "气", icon: "💨", name: "Air / Spirit", meaning: "air / energy", pos: "top", chars: "気" },
  { glyph: "生", icon: "🌱", name: "Life / Birth", meaning: "life / birth", pos: "whole", chars: "生" },
  { glyph: "用", icon: "🛠️", name: "Use", meaning: "use / function", pos: "whole", chars: "用" },
  { glyph: "自", icon: "🪞", name: "Self / Origin", meaning: "self / natural", pos: "whole", chars: "自" },
  { glyph: "至", icon: "🎯", name: "Arrive", meaning: "arrive / reach", pos: "whole", chars: "至" },
  { glyph: "舌", icon: "👅", name: "Tongue", meaning: "tongue / speech", pos: "whole", chars: "舌" },
  { glyph: "舟", icon: "⛵", name: "Boat", meaning: "boat / vessel", pos: "left", chars: "舟船" },
  { glyph: "虫", icon: "🐛", name: "Insect", meaning: "insect / creature", pos: "left", chars: "虫蚊" },
  { glyph: "血", icon: "🩸", name: "Blood", meaning: "blood / kin", pos: "whole", chars: "血" },
  { glyph: "角", icon: "📐", name: "Angle / Horn", meaning: "corner / horn", pos: "left", chars: "角解" },
  { glyph: "豆", icon: "🫘", name: "Bean", meaning: "bean / vessel", pos: "left", chars: "豆頭豊" },
  { glyph: "酉", icon: "🍶", name: "Ferment / Wine", meaning: "ferment / alcohol", pos: "left", chars: "酒配酔" },
  { glyph: "頁", icon: "👤", name: "Head / Page", meaning: "head / page", pos: "right", chars: "頭題顔願預" },
  { glyph: "首", icon: "👤", name: "Neck / Chief", meaning: "head / chief", pos: "whole", chars: "首" },
  { glyph: "高", icon: "🏔️", name: "Tall / High", meaning: "high / tall", pos: "top", chars: "高" },
  { glyph: "麻", icon: "🌿", name: "Hemp", meaning: "hemp / numb", pos: "top", chars: "麻" },
  { glyph: "黒", icon: "⬛", name: "Black / Dark", meaning: "dark / black", pos: "whole", chars: "黒" },
  { glyph: "邑", alt: "阝", icon: "🏘️", name: "City / Mound", meaning: "town / place", pos: "right", chars: "都部邪" },
  { glyph: "欠", icon: "🌬️", name: "Breath / Yawn", meaning: "voice / breath", pos: "right", chars: "欠次欲" },
  { glyph: "斤", icon: "🪓", name: "Axe / Cut", meaning: "axe / fresh", pos: "right", chars: "斤所断" },
  { glyph: "井", icon: "🕳️", name: "Well", meaning: "well / shaft", pos: "whole", chars: "井" },
  { glyph: "戈", icon: "⚔️", name: "Halberd / Self", meaning: "weapon / self", pos: "right", chars: "我成戦" },
  { glyph: "段", icon: "🪜", name: "Step / Stage", meaning: "step / stage", pos: "right", chars: "段" },
  { glyph: "非", icon: "✖️", name: "Not / Wrong", meaning: "not / wrong", pos: "whole", chars: "非" },
  { glyph: "是", icon: "✔️", name: "Right / True", meaning: "right / true", pos: "whole", chars: "是" },
  { glyph: "屋", icon: "🏠", name: "Roof / Shop", meaning: "house / shop", pos: "top", chars: "屋" },
  { glyph: "中", icon: "🎯", name: "Center", meaning: "middle / center", pos: "whole", chars: "中" },
  { glyph: "束", icon: "🪢", name: "Bundle", meaning: "bind / bundle", pos: "whole", chars: "束" },
  { glyph: "内", icon: "📥", name: "Inside", meaning: "inside / inner", pos: "whole", chars: "内" },
  { glyph: "士", icon: "🎓", name: "Scholar / Warrior", meaning: "scholar / person", pos: "top", chars: "士吉" },
  { glyph: "匕", icon: "🥄", name: "Spoon / Change", meaning: "change / turn", pos: "right", chars: "化北" },
  { glyph: "己", icon: "🪞", name: "Self", meaning: "self", pos: "whole", chars: "己" },
  { glyph: "歴", icon: "📜", name: "History", meaning: "pass / history", pos: "top", chars: "歴" },
  { glyph: "史", icon: "📖", name: "Chronicler", meaning: "scribe / history", pos: "whole", chars: "史" },
  { glyph: "音", icon: "🎵", name: "Sound", meaning: "sound / music", pos: "top", chars: "音" },
  { glyph: "察", icon: "🔍", name: "Inspect", meaning: "observe / inspect", pos: "top", chars: "察" },
  { glyph: "艮", icon: "🛑", name: "Stillness", meaning: "boundary / stay", pos: "right", chars: "銀根限" },
  { glyph: "禾", icon: "🌾", name: "Grain", meaning: "grain / peace", pos: "left", chars: "和" },
  { glyph: "台", icon: "🏛️", name: "Platform", meaning: "stand / platform", pos: "top", chars: "台" },
  { glyph: "寸", icon: "📐", name: "Inch / Hand", meaning: "measure / hand", pos: "right", chars: "守対寺尊導" },
  { glyph: "皿", icon: "🥣", name: "Dish / Vessel", meaning: "bowl / dish", pos: "bottom", chars: "盆盤監" },
  { glyph: "玉", icon: "💎", name: "Jade / Gem", meaning: "jade / jewel", pos: "whole", chars: "玉国宝" },
  { glyph: "勿", icon: "🚫", name: "Do Not / Thing", meaning: "creature / thing", pos: "right", chars: "物" },
  { glyph: "宇", icon: "🌌", name: "Eaves / Space", meaning: "roof / space", pos: "top", chars: "宇" },
  { glyph: "宙", icon: "⏳", name: "Eternity / Time", meaning: "roof / time", pos: "top", chars: "宙" },
  { glyph: "陽", icon: "☀️", name: "Sun / Yang", meaning: "mound / sun", pos: "left", chars: "陽" },
  { glyph: "震", icon: "⚡", name: "Quake / Thunder", meaning: "rain / shake", pos: "top", chars: "震" },
  { glyph: "政", icon: "🏛️", name: "Govern", meaning: "upright / govern", pos: "left", chars: "政" },
  { glyph: "哲", icon: "🧠", name: "Wisdom", meaning: "wise / philosophy", pos: "top", chars: "哲" },
  { glyph: "術", icon: "🎭", name: "Skill / Art", meaning: "way / technique", pos: "left", chars: "術" },
  { glyph: "漫", icon: "🎨", name: "Free / Overflow", meaning: "water / freeform", pos: "left", chars: "漫" },
  { glyph: "画", icon: "🖼️", name: "Picture", meaning: "frame / drawing", pos: "whole", chars: "画" },
  { glyph: "僚", icon: "🏢", name: "Colleague", meaning: "person / official", pos: "left", chars: "僚" },
  { glyph: "交", icon: "🤝", name: "Cross / Mix", meaning: "intersect / exchange", pos: "top", chars: "交" },
  { glyph: "事", icon: "📋", name: "Matter / Affair", meaning: "affair / event", pos: "whole", chars: "事" },
  { glyph: "故", icon: "📜", name: "Cause / Old", meaning: "old / reason", pos: "left", chars: "故" },
  { glyph: "敗", icon: "📉", name: "Defeat", meaning: "value / strike", pos: "left", chars: "敗" },
  { glyph: "験", icon: "🔍", name: "Test / Verify", meaning: "horse / verify", pos: "left", chars: "験" },
  { glyph: "玄", icon: "🌑", name: "Dark / Deep", meaning: "mysterious / deep", pos: "whole", chars: "玄" },
  { glyph: "勘", icon: "🧮", name: "Intuition / Check", meaning: "check / effort", pos: "right", chars: "勘" },
  { glyph: "俗", icon: "🎭", name: "Custom", meaning: "person / custom", pos: "left", chars: "俗" },
  { glyph: "須", icon: "⏰", name: "Must / Need", meaning: "beard / necessary", pos: "right", chars: "須" },
  { glyph: "督", icon: "👁️", name: "Supervise", meaning: "uncle / eye", pos: "bottom", chars: "督" },
  { glyph: "辞", icon: "📖", name: "Word / Resign", meaning: "tongue / spicy", pos: "left", chars: "辞" },
  { glyph: "書", icon: "📚", name: "Book / Write", meaning: "brush / book", pos: "whole", chars: "書" },
  { glyph: "右", icon: "👉", name: "Right Side", meaning: "mouth / hand", pos: "whole", chars: "右" },
  { glyph: "必", icon: "❗", name: "Must / Certain", meaning: "heart / certain", pos: "whole", chars: "必" },
  { glyph: "死", icon: "💀", name: "Death", meaning: "bones / end", pos: "left", chars: "死" },
  { glyph: "雑", icon: "📚", name: "Mixed / Misc", meaning: "gather / bird", pos: "right", chars: "雑" },
  { glyph: "誌", icon: "📝", name: "Record / Magazine", meaning: "speech / record", pos: "left", chars: "誌" },
  { glyph: "習", icon: "🪶", name: "Learn / Practice", meaning: "feathers / practice", pos: "top", chars: "習" },
  { glyph: "予", icon: "📅", name: "Beforehand", meaning: "advance / give", pos: "whole", chars: "予" },
  { glyph: "復", icon: "🔙", name: "Return / Repeat", meaning: "step / return", pos: "left", chars: "復" },
  { glyph: "連", icon: "🔗", name: "Link / Connect", meaning: "path / vehicle", pos: "left", chars: "連" },
  { glyph: "絡", icon: "🕸️", name: "Entwine / Contact", meaning: "thread / each", pos: "left", chars: "絡" },
  { glyph: "集", icon: "🎯", name: "Gather", meaning: "birds / tree", pos: "top", chars: "集" },
  { glyph: "散", icon: "🍃", name: "Scatter", meaning: "strike / scatter", pos: "right", chars: "散" },
  { glyph: "乾", icon: "🏜️", name: "Dry / Toast", meaning: "mist / dry", pos: "left", chars: "乾" },
  { glyph: "杯", icon: "🍶", name: "Cup", meaning: "wood / cup", pos: "left", chars: "杯" },
  { glyph: "糖", icon: "🍬", name: "Sugar", meaning: "rice / sweet", pos: "left", chars: "糖" },
  { glyph: "醤", icon: "🍶", name: "Sauce / Paste", meaning: "ferment / paste", pos: "bottom", chars: "醤" },
  { glyph: "図", icon: "🗺️", name: "Diagram / Map", meaning: "enclosure / plan", pos: "whole", chars: "図" },
  { glyph: "居", icon: "🏠", name: "Reside", meaning: "corpse / old", pos: "top", chars: "居" },
  { glyph: "為", icon: "🤝", name: "Do / For", meaning: "claw / act", pos: "whole", chars: "為" },
  { glyph: "替", icon: "🔄", name: "Replace / Exchange", meaning: "husbands / sun", pos: "top", chars: "替" },
  { glyph: "羊", icon: "🐑", name: "Sheep", meaning: "sheep / ram", pos: "whole", chars: "羊" },
  { glyph: "羹", icon: "🍲", name: "Thick Soup", meaning: "lamb / broth", pos: "top", chars: "羹" },
  { glyph: "佃", icon: "🌾", name: "Cultivate", meaning: "person / field", pos: "left", chars: "佃" },
  { glyph: "煮", icon: "🍲", name: "Boil / Simmer", meaning: "person / fire", pos: "bottom", chars: "煮" },
  { glyph: "寄", icon: "🎁", name: "Send / Lodge", meaning: "roof / strange", pos: "top", chars: "寄" },
  { glyph: "付", icon: "📎", name: "Attach / Give", meaning: "person / inch", pos: "left", chars: "付" },
  { glyph: "有", icon: "🤝", name: "Have / Exist", meaning: "hand / meat", pos: "top", chars: "有" },
  { glyph: "者", icon: "🧍", name: "Person / One Who", meaning: "old / person", pos: "bottom", chars: "者" },
  { glyph: "忍", icon: "🗡️", name: "Endure / Conceal", meaning: "blade / heart", pos: "top", chars: "忍" },
  { glyph: "将", icon: "🎖️", name: "General / Lead", meaning: "inch / leader", pos: "right", chars: "将" },
  { glyph: "紅", icon: "🌺", name: "Crimson / Red", meaning: "silk / red", pos: "left", chars: "紅" },
  { glyph: "浴", icon: "🛁", name: "Bathe", meaning: "water / valley", pos: "left", chars: "浴" },
  { glyph: "駄", icon: "🐴", name: "Load / Clog", meaning: "horse / big", pos: "left", chars: "駄" },
  { glyph: "障", icon: "🛑", name: "Screen / Barrier", meaning: "mound / chapter", pos: "left", chars: "障" },
  { glyph: "簾", icon: "🎋", name: "Bamboo Screen", meaning: "bamboo / curtain", pos: "top", chars: "簾" },
  { glyph: "刺", icon: "📍", name: "Pierce / Slice", meaning: "thorn / blade", pos: "right", chars: "刺" },
  { glyph: "身", icon: "🧍", name: "Body / Self", meaning: "body / person", pos: "whole", chars: "身" },
  { glyph: "亭", icon: "🏛️", name: "Pavilion", meaning: "tall / pavilion", pos: "top", chars: "亭" },
  { glyph: "役", icon: "🛡️", name: "Duty / Service", meaning: "step / weapon", pos: "left", chars: "役" },
  { glyph: "裁", icon: "⚖️", name: "Judge / Cut", meaning: "clothing / halberd", pos: "right", chars: "裁" },
  { glyph: "統", icon: "🤝", name: "Unify / Rule", meaning: "silk / unite", pos: "left", chars: "統" },
  { glyph: "領", icon: "🎯", name: "Lead / Territory", meaning: "order / head", pos: "right", chars: "領" },
  { glyph: "式", icon: "📐", name: "Style / Right", meaning: "dart / form", pos: "right", chars: "式" },
  { glyph: "与", icon: "🎁", name: "Bestow / Give", meaning: "give / grant", pos: "whole", chars: "与" },
  { glyph: "残", icon: "⏳", name: "Remain", meaning: "bones / remain", pos: "left", chars: "残" },
  { glyph: "出", icon: "🚪", name: "Exit / Go Out", meaning: "sprout / exit", pos: "whole", chars: "出" },
  { glyph: "長", icon: "📏", name: "Chief / Long", meaning: "long / leader", pos: "whole", chars: "長" },
  { glyph: "面", icon: "👤", name: "Face / Surface", meaning: "face / surface", pos: "whole", chars: "面" },
  { glyph: "柔", icon: "🤸", name: "Soft / Gentle", meaning: "spear / tree", pos: "bottom", chars: "柔" },
  { glyph: "舞", icon: "💃", name: "Dance", meaning: "dance / feet", pos: "bottom", chars: "舞" },
  { glyph: "伎", icon: "🎭", name: "Skill / Perform", meaning: "person / craft", pos: "left", chars: "伎" },
  { glyph: "栽", icon: "🌱", name: "Plant / Cultivate", meaning: "plant / halberd", pos: "right", chars: "栽" },
  { glyph: "園", icon: "🏡", name: "Garden / Park", meaning: "enclosure / garden", pos: "whole", chars: "園" },
  { glyph: "団", icon: "🎯", name: "Group / Round", meaning: "enclosure / round", pos: "whole", chars: "団" },
  { glyph: "扇", icon: "🪭", name: "Fan", meaning: "door / feathers", pos: "top", chars: "扇" },
  { glyph: "漆", icon: "🎨", name: "Lacquer", meaning: "water / lacquer", pos: "left", chars: "漆" },
  { glyph: "陶", icon: "🏺", name: "Pottery", meaning: "mound / kiln", pos: "left", chars: "陶" },
  { glyph: "寿", icon: "🎍", name: "Longevity", meaning: "long life", pos: "whole", chars: "寿" },
  { glyph: "司", icon: "📜", name: "Administer", meaning: "govern / direct", pos: "whole", chars: "司" },
  { glyph: "納", icon: "📦", name: "Offer / Store", meaning: "silk / inside", pos: "left", chars: "納" },
  { glyph: "腐", icon: "🏮", name: "Ferment / Rot", meaning: "shelter / meat", pos: "top", chars: "腐" },
  { glyph: "麦", icon: "🌾", name: "Wheat / Barley", meaning: "grain / wheat", pos: "whole", chars: "麦" },
  { glyph: "冬", icon: "❄️", name: "Winter", meaning: "winter / chill", pos: "top", chars: "冬" },
  { glyph: "抹", icon: "🍵", name: "Rub / Grind", meaning: "hand / powder", pos: "left", chars: "抹" },
  { glyph: "酎", icon: "🍶", name: "Distilled Liquor", meaning: "ferment / liquor", pos: "left", chars: "酎" },
  { glyph: "院", icon: "🏛️", name: "Institution / Hall", meaning: "mound / courtyard", pos: "left", chars: "院" },
  { glyph: "侶", icon: "👥", name: "Companion", meaning: "person / companion", pos: "left", chars: "侶" },
  { glyph: "菩", icon: "🪷", name: "Enlightenment", meaning: "grass / bodhi", pos: "top", chars: "菩" },
  { glyph: "薩", icon: "🙏", name: "Bodhisattva", meaning: "grass / sage", pos: "top", chars: "薩" },
  { glyph: "観", icon: "👁️", name: "Observe", meaning: "see / observe", pos: "right", chars: "観" },
  { glyph: "閻", icon: "👹", name: "Gate / Yama", meaning: "gate / judge", pos: "top", chars: "閻" },
  { glyph: "極", icon: "🏔️", name: "Extreme / Utmost", meaning: "wood / peak", pos: "left", chars: "極" },
  { glyph: "獄", icon: "⛓️", name: "Prison / Hell", meaning: "dog / speech", pos: "left", chars: "獄" },
  { glyph: "廻", icon: "🔄", name: "Revolve / Turn", meaning: "stride / turn", pos: "left", chars: "廻" },
  { glyph: "涅", icon: "🖤", name: "Black Mud / Nirvana", meaning: "water / nirvana", pos: "left", chars: "涅" },
  { glyph: "槃", icon: "🏺", name: "Tray / Nirvana", meaning: "wood / dish", pos: "bottom", chars: "槃" },
  { glyph: "遺", icon: "🎁", name: "Bequeath / Leave", meaning: "path / leave behind", pos: "left", chars: "遺" },
  { glyph: "産", icon: "🏭", name: "Produce / Estate", meaning: "birth / property", pos: "top", chars: "産" },
  { glyph: "戚", icon: "🎭", name: "Relative / Kin", meaning: "halberd / kin", pos: "right", chars: "戚" },
  { glyph: "伯", icon: "👴", name: "Elder Uncle", meaning: "person / senior", pos: "left", chars: "伯" },
  { glyph: "叔", icon: "👨", name: "Younger Uncle", meaning: "uncle / junior", pos: "left", chars: "叔" },
  { glyph: "従", icon: "🤝", name: "Follow / Cousin", meaning: "step / follow", pos: "left", chars: "従" },
  { glyph: "義", icon: "⚖️", name: "Righteousness / In-law", meaning: "sheep / duty", pos: "top", chars: "義" },
];

type PartTemplate = Omit<RadicalPart, "charIndex">;

// Explicit multi-part decompositions for key characters. Order = pulse order.
const MULTI_PART_CHARS: Record<string, PartTemplate[]> = {
  // Family & People
  代: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "弋", icon: "🔄", name: "Stake / Replace", meaning: "substitute / era", position: "right" },
  ],
  老: [
    { glyph: "耂", icon: "👴", name: "Elder", meaning: "old / elder", position: "top" },
    { glyph: "匕", icon: "🦯", name: "Cane / Change", meaning: "aged / person", position: "bottom" },
  ],
  交: [
    { glyph: "亠", icon: "🎩", name: "Lid / Head", meaning: "lid / head", position: "top" },
    { glyph: "父", icon: "🦵", name: "Crossed Legs", meaning: "crossed legs / mix", position: "bottom" },
  ],
  体: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "本", icon: "🪵", name: "Root / Origin", meaning: "trunk / body", position: "right" },
  ],
  作: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "乍", icon: "🛠️", name: "Begin / Craft", meaning: "make / work", position: "right" },
  ],
  住: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "主", icon: "🕯️", name: "Master / Stay", meaning: "dwell / stay", position: "right" },
  ],
  信: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "言", icon: "💬", name: "Speech", meaning: "words / trust", position: "right" },
  ],
  借: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "昔", icon: "📅", name: "Past", meaning: "borrow / time", position: "right" },
  ],
  働: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "動", icon: "💪", name: "Move", meaning: "labor / work", position: "right" },
  ],
  仲: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "中", icon: "🎯", name: "Middle", meaning: "between / relation", position: "right" },
  ],
  会: [
    { glyph: "人", icon: "🧍", name: "Person / Roof", meaning: "gather / people", position: "top" },
    { glyph: "云", icon: "☁️", name: "Speak / Cloud", meaning: "meet / speak", position: "bottom" },
  ],
  合: [
    { glyph: "人", icon: "🧍", name: "Cover / Join", meaning: "bring together", position: "top" },
    { glyph: "口", icon: "👄", name: "Mouth / Vessel", meaning: "fit / match", position: "bottom" },
  ],
  全: [
    { glyph: "人", icon: "🧍", name: "Cover", meaning: "complete cover", position: "top" },
    { glyph: "王", icon: "👑", name: "Jade", meaning: "pure / whole", position: "bottom" },
  ],
  命: [
    { glyph: "人", icon: "🧍", name: "Gather", meaning: "command", position: "top" },
    { glyph: "叩", icon: "📜", name: "Seal / Mouth", meaning: "order / life", position: "bottom" },
  ],
  語: [
    { glyph: "言", icon: "💬", name: "Speech", meaning: "words / speech", position: "left" },
    { glyph: "吾", icon: "🗣️", name: "I / Self", meaning: "language / express", position: "right" },
  ],
  説: [
    { glyph: "言", icon: "💬", name: "Speech", meaning: "words / speech", position: "left" },
    { glyph: "兌", icon: "😊", name: "Exchange / Joy", meaning: "explain / persuade", position: "right" },
  ],
  談: [
    { glyph: "言", icon: "💬", name: "Speech", meaning: "words / speech", position: "left" },
    { glyph: "炎", icon: "🔥", name: "Flame", meaning: "lively chat / talk", position: "right" },
  ],
  念: [
    { glyph: "今", icon: "⏳", name: "Now / Hold", meaning: "keep in mind", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / thought", position: "bottom" },
  ],
  愛: [
    { glyph: "爫", icon: "🤲", name: "Claw / Embrace", meaning: "cherish", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / love", position: "bottom" },
  ],
  感: [
    { glyph: "咸", icon: "🔔", name: "All / Move", meaning: "stir / resonate", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / feeling", position: "bottom" },
  ],
  忘: [
    { glyph: "亡", icon: "💨", name: "Vanish / Lost", meaning: "disappear", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / forget", position: "bottom" },
  ],
  情: [
    { glyph: "忄", icon: "❤️", name: "Heart", meaning: "heart / emotion", position: "left" },
    { glyph: "青", icon: "🌿", name: "Blue / Fresh", meaning: "pure feeling", position: "right" },
  ],
  是: [
    { glyph: "日", icon: "☀️", name: "Sun", meaning: "sun / clear", position: "top" },
    { glyph: "疋", icon: "👣", name: "Foot / Straight", meaning: "upright / right", position: "bottom" },
  ],
  事: [
    { glyph: "一", icon: "1️⃣", name: "Top / Hand", meaning: "mark / handle", position: "top" },
    { glyph: "聿", icon: "🖌️", name: "Brush / Matter", meaning: "affair / task", position: "bottom" },
  ],
  書: [
    { glyph: "聿", icon: "🖌️", name: "Brush", meaning: "writing brush", position: "top" },
    { glyph: "日", icon: "📜", name: "Tablet / Say", meaning: "book / document", position: "bottom" },
  ],
  // L-shaped bottom-left wraps (辶 -> wrap-bl + inner-tr)
  道: [
    { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "road / travel", position: "wrap-bl" },
    { glyph: "首", icon: "🧭", name: "Head / Lead", meaning: "way / direction", position: "inner-tr" },
  ],
  通: [
    { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "movement / path", position: "wrap-bl" },
    { glyph: "甬", icon: "🚇", name: "Passage", meaning: "pass through", position: "inner-tr" },
  ],
  運: [
    { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "move / carry", position: "wrap-bl" },
    { glyph: "軍", icon: "🚚", name: "Transport / Army", meaning: "transport / fate", position: "inner-tr" },
  ],
  選: [
    { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "move / advance", position: "wrap-bl" },
    { glyph: "巽", icon: "✅", name: "Choose", meaning: "select / pick", position: "inner-tr" },
  ],
  // Top-left canopies (疒, 广 -> wrap-tl + inner-br)
  病: [
    { glyph: "疒", icon: "🏥", name: "Sickness", meaning: "illness bed", position: "wrap-tl" },
    { glyph: "丙", icon: "🤒", name: "Ailment", meaning: "disease / sick", position: "inner-br" },
  ],
  痛: [
    { glyph: "疒", icon: "🏥", name: "Sickness", meaning: "illness", position: "wrap-tl" },
    { glyph: "甬", icon: "😣", name: "Pierce / Ache", meaning: "pain / ache", position: "inner-br" },
  ],
  痴: [
    { glyph: "疒", icon: "🏥", name: "Sickness", meaning: "affliction", position: "wrap-tl" },
    { glyph: "知", icon: "😵", name: "Know / Mind", meaning: "dulled / foolish", position: "inner-br" },
  ],
  店: [
    { glyph: "广", icon: "🏛️", name: "Shelter / Roof", meaning: "building / stall", position: "wrap-tl" },
    { glyph: "占", icon: "🏪", name: "Occupy / Shop", meaning: "shop / counter", position: "inner-br" },
  ],
  庭: [
    { glyph: "广", icon: "🏛️", name: "Shelter / Roof", meaning: "courtyard wall", position: "wrap-tl" },
    { glyph: "廷", icon: "🏡", name: "Court / Grounds", meaning: "yard / garden", position: "inner-br" },
  ],
  // 3-sided gate enclosures (門 -> surround + center)
  間: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / doors", position: "surround" },
    { glyph: "日", icon: "☀️", name: "Sun / Gap", meaning: "light / interval", position: "center" },
  ],
  開: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / doors", position: "surround" },
    { glyph: "开", icon: "🔓", name: "Unbolt", meaning: "open / unlatch", position: "center" },
  ],
  関: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / barrier", position: "surround" },
    { glyph: "关", icon: "🔗", name: "Bolt / Link", meaning: "connect / barrier", position: "center" },
  ],
  // 4-sided box enclosures (囗 -> box + center)
  園: [
    { glyph: "囗", icon: "⬜", name: "Enclosure", meaning: "walled garden", position: "box" },
    { glyph: "袁", icon: "🌳", name: "Orchard / Park", meaning: "trees / park", position: "center" },
  ],
  図: [
    { glyph: "囗", icon: "⬜", name: "Enclosure", meaning: "frame / border", position: "box" },
    { glyph: "冬", icon: "🗺️", name: "Plan / Sketch", meaning: "diagram / map", position: "center" },
  ],
  団: [
    { glyph: "囗", icon: "⬜", name: "Enclosure", meaning: "circle / group", position: "box" },
    { glyph: "寸", icon: "🎯", name: "Unit / Hand", meaning: "cluster / team", position: "center" },
  ],
  // Nature, sky & time
  時: [
    { glyph: "日", icon: "☀️", name: "Sun", meaning: "sun / time", position: "left" },
    { glyph: "寺", icon: "🛕", name: "Temple", meaning: "temple bell / hour", position: "right" },
  ],
  地: [
    { glyph: "土", icon: "🌍", name: "Earth", meaning: "soil / ground", position: "left" },
    { glyph: "也", icon: "🗺️", name: "Extend", meaning: "land / earth", position: "right" },
  ],
  花: [
    { glyph: "艹", icon: "🌿", name: "Plant / Grass", meaning: "plant / flora", position: "top" },
    { glyph: "化", icon: "🌸", name: "Transform", meaning: "blossom / flower", position: "bottom" },
  ],
  草: [
    { glyph: "艹", icon: "🌿", name: "Plant / Grass", meaning: "grass / herb", position: "top" },
    { glyph: "早", icon: "🌱", name: "Early", meaning: "sprout / grass", position: "bottom" },
  ],
  茶: [
    { glyph: "艹", icon: "🌿", name: "Plant / Leaf", meaning: "leaf / herb", position: "top" },
    { glyph: "余", icon: "🍵", name: "Tea Plant", meaning: "tea / brew", position: "bottom" },
  ],
  薬: [
    { glyph: "艹", icon: "🌿", name: "Plant / Herb", meaning: "medicinal herb", position: "top" },
    { glyph: "楽", icon: "💊", name: "Ease / Cure", meaning: "medicine / relief", position: "bottom" },
  ],
  // Objects, food & culture
  紙: [
    { glyph: "糸", icon: "🧵", name: "Thread / Fiber", meaning: "fiber / silk", position: "left" },
    { glyph: "氏", icon: "📜", name: "Flat / Sheet", meaning: "paper / sheet", position: "right" },
  ],
  結: [
    { glyph: "糸", icon: "🧵", name: "Thread", meaning: "thread / cord", position: "left" },
    { glyph: "吉", icon: "🎀", name: "Auspicious", meaning: "tie / bind", position: "right" },
  ],
  約: [
    { glyph: "糸", icon: "🧵", name: "Thread", meaning: "cord / bind", position: "left" },
    { glyph: "勺", icon: "🤝", name: "Ladle / Compact", meaning: "promise / brief", position: "right" },
  ],
  銀: [
    { glyph: "金", icon: "🪙", name: "Metal / Gold", meaning: "metal / ore", position: "left" },
    { glyph: "艮", icon: "🥈", name: "Still / Bright", meaning: "silver", position: "right" },
  ],
  鉄: [
    { glyph: "金", icon: "🪙", name: "Metal", meaning: "metal", position: "left" },
    { glyph: "失", icon: "⚙️", name: "Iron", meaning: "iron / steel", position: "right" },
  ],
  銭: [
    { glyph: "金", icon: "🪙", name: "Metal", meaning: "metal", position: "left" },
    { glyph: "戋", icon: "💰", name: "Coin", meaning: "coin / money", position: "right" },
  ],
  飲: [
    { glyph: "飠", icon: "🍜", name: "Food / Drink", meaning: "nourishment", position: "left" },
    { glyph: "欠", icon: "🥤", name: "Open Mouth", meaning: "drink / sip", position: "right" },
  ],
  飯: [
    { glyph: "飠", icon: "🍜", name: "Food", meaning: "food / grain", position: "left" },
    { glyph: "反", icon: "🍚", name: "Turn / Cooked", meaning: "cooked rice / meal", position: "right" },
  ],
  館: [
    { glyph: "飠", icon: "🍜", name: "Food / Hospitality", meaning: "provisions", position: "left" },
    { glyph: "官", icon: "🏛️", name: "Official Hall", meaning: "hall / building", position: "right" },
  ],
  転: [
    { glyph: "車", icon: "🚗", name: "Vehicle / Wheel", meaning: "wheel", position: "left" },
    { glyph: "云", icon: "🔄", name: "Turn", meaning: "roll / turn", position: "right" },
  ],
  軽: [
    { glyph: "車", icon: "🚗", name: "Vehicle", meaning: "carriage", position: "left" },
    { glyph: "圣", icon: "🪶", name: "Light / Swift", meaning: "lightweight", position: "right" },
  ],
  駅: [
    { glyph: "馬", icon: "🐎", name: "Horse", meaning: "relay horse", position: "left" },
    { glyph: "尺", icon: "🚉", name: "Measure / Post", meaning: "station / post", position: "right" },
  ],
  高: [
    { glyph: "亠", icon: "🏯", name: "Tower Roof", meaning: "high roof", position: "top" },
    { glyph: "冋", icon: "🏔️", name: "Tall Base", meaning: "tall / elevated", position: "bottom" },
  ],
  黒: [
    { glyph: "里", icon: "⬛", name: "Soot / Field", meaning: "charred / dark", position: "top" },
    { glyph: "灬", icon: "🔥", name: "Fire", meaning: "smoke / black", position: "bottom" },
  ],
  兄: [
    { glyph: "口", icon: "👄", name: "Mouth", meaning: "mouth / speaking", position: "top" },
    { glyph: "儿", icon: "🧒", name: "Person / Legs", meaning: "person / legs", position: "bottom" },
  ],
  夫: [{ glyph: "夫", icon: "👨", name: "Husband / Man", meaning: "husband / man", position: "whole" }],
  婦: [
    { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / wife", position: "left" },
    { glyph: "帚", icon: "🧹", name: "Broom", meaning: "household / broom", position: "right" },
  ],
  祖: [
    { glyph: "礻", icon: "⛩️", name: "Altar (示)", meaning: "altar / ritual", position: "left" },
    { glyph: "且", icon: "🪦", name: "Tablet", meaning: "ancestral tablet", position: "right" },
  ],
  姉: [
    { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / sister", position: "left" },
    { glyph: "市", icon: "🏙️", name: "Market", meaning: "phonetic / elder", position: "right" },
  ],
  妹: [
    { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / sister", position: "left" },
    { glyph: "未", icon: "🌱", name: "Not Yet", meaning: "younger / not yet", position: "right" },
  ],
  娘: [
    { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / girl", position: "left" },
    { glyph: "良", icon: "✨", name: "Good", meaning: "good / young", position: "right" },
  ],
  好: [
    { glyph: "女", icon: "👩", name: "Woman", meaning: "mother / woman", position: "left" },
    { glyph: "子", icon: "👶", name: "Child", meaning: "child / fondness", position: "right" },
  ],
  明: [
    { glyph: "日", icon: "☀️", name: "Sun", meaning: "sun / light", position: "left" },
    { glyph: "月", icon: "🌙", name: "Moon", meaning: "moon / bright", position: "right" },
  ],
  休: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "木", icon: "🌳", name: "Tree", meaning: "tree / rest", position: "right" },
  ],
  思: [
    { glyph: "田", icon: "🧠", name: "Brain / Field", meaning: "head / thought", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / mind", position: "bottom" },
  ],
  意: [
    { glyph: "音", icon: "🔊", name: "Sound", meaning: "sound / voice", position: "top" },
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / intent", position: "bottom" },
  ],
  校: [
    { glyph: "木", icon: "🌳", name: "Wood", meaning: "wood / building", position: "left" },
    { glyph: "交", icon: "🤝", name: "Cross", meaning: "exchange / learn", position: "right" },
  ],
  話: [
    { glyph: "言", icon: "💬", name: "Speech", meaning: "words / speech", position: "left" },
    { glyph: "舌", icon: "👅", name: "Tongue", meaning: "tongue / speak", position: "right" },
  ],
  // Carried over from the previous hand-authored list in scripts/fix-clues.mjs.
  海: [
    { glyph: "氵", icon: "💧", name: "Water (水)", meaning: "water", position: "left" },
    { glyph: "毎", icon: "🌊", name: "Every", meaning: "vast / every", position: "right" },
  ],
  湯: [
    { glyph: "氵", icon: "💧", name: "Water (水)", meaning: "water", position: "left" },
    { glyph: "昜", icon: "☀️", name: "Sun / Heat", meaning: "heat / warmth", position: "right" },
  ],
  熱: [
    { glyph: "埶", icon: "🌡️", name: "Heat", meaning: "warmth", position: "top" },
    { glyph: "灬", icon: "🔥", name: "Fire (火)", meaning: "fire / flames", position: "bottom" },
  ],
  新: [
    { glyph: "亲", icon: "🌲", name: "Hazel / Wood", meaning: "standing wood", position: "left" },
    { glyph: "斤", icon: "🪓", name: "Axe", meaning: "axe / newly cut", position: "right" },
  ],
  聞: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / doorway", position: "top" },
    { glyph: "耳", icon: "👂", name: "Ear", meaning: "ear / listen", position: "bottom" },
  ],
  空: [
    { glyph: "穴", icon: "🕳️", name: "Cave / Space", meaning: "hollow / sky", position: "top" },
    { glyph: "工", icon: "🔧", name: "Work", meaning: "work / craft", position: "bottom" },
  ],
  港: [
    { glyph: "氵", icon: "💧", name: "Water", meaning: "water / sea", position: "left" },
    { glyph: "巷", icon: "🛤️", name: "Lane", meaning: "channel / harbor", position: "right" },
  ],
  歌: [
    { glyph: "哥", icon: "🗣️", name: "Chant", meaning: "chant / melody", position: "left" },
    { glyph: "欠", icon: "🌬️", name: "Breath", meaning: "breath / sing", position: "right" },
  ],
  襖: [
    { glyph: "衤", icon: "👘", name: "Clothing (衣)", meaning: "fabric / garment", position: "left" },
    { glyph: "奥", icon: "🏠", name: "Inner", meaning: "inner room / lining", position: "right" },
  ],
};

const CHAR_INDEX = new Map<string, RadicalDef>();
for (const def of KANGXI_DEFS) {
  for (const ch of def.chars) {
    if (!CHAR_INDEX.has(ch)) CHAR_INDEX.set(ch, def);
  }
}

const FALLBACK_ICON = "🈳";

// For wrapper radicals, the matching inner region that pulses second.
const INNER_FOR_WRAPPER: Partial<Record<RadicalPosition, RadicalPosition>> = {
  left: "right",
  top: "bottom",
  "wrap-bl": "inner-tr",
  "wrap-tl": "inner-br",
  surround: "center",
  box: "center",
};

/** Radical parts for every character in `kanji`; unknown characters fall back to a whole-glyph part. */
export function analyzeWordRadicals(kanji: string): AnalyzedRadicals {
  const chars = Array.from(kanji);
  const parts: RadicalPart[] = [];

  chars.forEach((ch, i) => {
    const explicit = MULTI_PART_CHARS[ch];
    if (explicit) {
      for (const p of explicit) parts.push({ charIndex: i, ...p });
      return;
    }
    const def = CHAR_INDEX.get(ch);
    if (def) {
      const isSelf = ch === def.glyph || ch === def.alt;
      const displayGlyph = def.alt && !ch.includes(def.glyph) ? `${def.alt}/${def.glyph}` : def.glyph;
      const pos: RadicalPosition = isSelf ? "whole" : def.pos;
      parts.push({
        charIndex: i,
        glyph: displayGlyph,
        icon: def.icon,
        name: def.name,
        meaning: def.meaning,
        // A character that *is* its radical (車, 鳥, 子) lights up whole, not half.
        position: pos,
      });
      // Pair a wrapper with its inner region so the whole character is covered.
      const innerPos = !isSelf ? INNER_FOR_WRAPPER[pos] : undefined;
      if (innerPos) {
        parts.push({
          charIndex: i,
          glyph: ch,
          icon: "🧩",
          name: "Inner / Phonetic",
          meaning: "character body",
          position: innerPos,
        });
      }
      return;
    }
    parts.push({ charIndex: i, glyph: ch, icon: FALLBACK_ICON, name: "Character", meaning: "ideograph", position: "whole" });
  });

  const fallback: RadicalPart = {
    charIndex: 0,
    glyph: chars[0] ?? "",
    icon: FALLBACK_ICON,
    name: "Character",
    meaning: "ideograph",
    position: "whole",
  };
  const primary = parts[0] ?? fallback;

  return {
    charIndex: primary.charIndex,
    glyph: primary.glyph,
    icon: primary.icon,
    name: primary.name,
    position: primary.position,
    breakdown: parts.map((p) => `${p.glyph} (${p.meaning})`).join(" + "),
    parts,
  };
}

/** True when the module has a real (non-fallback) entry for this character. */
export function isKnownRadicalChar(ch: string): boolean {
  return ch in MULTI_PART_CHARS || CHAR_INDEX.has(ch);
}
