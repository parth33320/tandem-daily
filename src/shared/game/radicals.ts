// Deterministic Kangxi radical + component lookup, shared by the build script
// (scripts/fix-clues.mjs), the client (lib/words.ts) and the server (routes/api.ts).
import type { RadicalInfo, RadicalPart, RadicalPosition } from "./content";

export type { RadicalInfo, RadicalPart, RadicalPosition };

export type AnalyzedRadicals = RadicalInfo & { parts: RadicalPart[] };

type RadicalDef = {
  glyph: string;
  alt?: string;
  icon: string;
  name: string;
  meaning: string;
  jaMeaning?: string;
  zhMeaning?: string;
  chars: string;
};

// Kangxi radicals for single-radical / whole-highlight characters across all 308 words.
const KANGXI_DEFS: RadicalDef[] = [
  { glyph: "水", alt: "氵", icon: "💧", name: "Water", meaning: "water / liquid", jaMeaning: "water / steam", zhMeaning: "water / liquid", chars: "水氷永汽油泥注浮温泳決治法消演漢浪漬泉流洗活測深湖池波酒満漁浴漆涅" },
  { glyph: "手", alt: "扌", icon: "✋", name: "Hand", meaning: "hand / action", chars: "手挙拝掌持打押投招操挨拶折披担抜払提接指捨拾掃描技" },
  { glyph: "人", alt: "亻", icon: "🧍", name: "Person", meaning: "person / human", chars: "人入今企余全僧侍俳優伝仮件任価保係供便倒停備傷健億仏佃付伎侶" },
  { glyph: "儿", icon: "🧒", name: "Person / Legs", meaning: "person / legs", chars: "児元先光免党" },
  { glyph: "大", icon: "📏", name: "Big / Person", meaning: "big / person", jaMeaning: "big / safe", zhMeaning: "big / man", chars: "大夫太天央失奇契奥" },
  { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / family", jaMeaning: "woman / elder", zhMeaning: "woman / wife", chars: "女婆婚嫁姑姓委妥始妙妻" },
  { glyph: "父", icon: "👨", name: "Father", meaning: "father / elder", chars: "父母爺" },
  { glyph: "子", icon: "👶", name: "Child", meaning: "child / offspring", chars: "子字学季存孝孤" },
  { glyph: "言", alt: "讠", icon: "💬", name: "Speech", meaning: "speech / words", jaMeaning: "words / speech", zhMeaning: "words / speak", chars: "言読調試請警謝謹記訪設訳証評認誤論講計討許訓詞詩誌" },
  { glyph: "口", icon: "👄", name: "Mouth", meaning: "mouth / voice", chars: "口味喧嘩喫茶唱問品員商器営厳告" },
  { glyph: "心", alt: "忄", icon: "❤️", name: "Heart / Mind", meaning: "heart / emotion", chars: "心急忠応態憲忙快怪慣懐慌慎性怖悔悟" },
  { glyph: "木", icon: "🌳", name: "Wood / Tree", meaning: "wood / tree", jaMeaning: "tree / stock share", zhMeaning: "tree / stump", chars: "木本末未果楽業機株様格権橋桜梅棚棒材村林森札机標模杯極" },
  { glyph: "艹", icon: "🌿", name: "Plant / Grass", meaning: "plant / herb", chars: "落葉菜芸苦若英菓葬華蒸蓄薪菩薩" },
  { glyph: "食", alt: "飠", icon: "🍜", name: "Food", meaning: "food / meal", jaMeaning: "food / meal", zhMeaning: "food / flatbread", chars: "食餐餅養餓飼飽飾" },
  { glyph: "金", alt: "钅", icon: "🪙", name: "Metal / Gold", meaning: "metal / coin", chars: "金釜針鉛釣鐘鏡鍵鎮録" },
  { glyph: "火", alt: "灬", icon: "🔥", name: "Fire", meaning: "fire / heat", jaMeaning: "fire / smoke", zhMeaning: "fire / heat", chars: "火煙灯畑炒炉照無焦然点煎" },
  { glyph: "車", icon: "🚗", name: "Vehicle", meaning: "vehicle / wheel", jaMeaning: "train / vehicle", zhMeaning: "car / vehicle", chars: "車輪輸輩軍" },
  { glyph: "走", icon: "🏃", name: "Run / Move", meaning: "run / walk", jaMeaning: "run", zhMeaning: "walk / go", chars: "走起超越趣" },
  { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "path / movement", chars: "進遠近送返迷追退速遅過違達遺連" },
  { glyph: "疒", icon: "🏥", name: "Sickness", meaning: "illness / care", chars: "疲症療" },
  { glyph: "目", icon: "👁️", name: "Eye / Sight", meaning: "eye / sight", jaMeaning: "eye / demeanor", zhMeaning: "eye / face", chars: "目見看相省眠着眼" },
  { glyph: "日", icon: "☀️", name: "Sun / Time", meaning: "sun / time", chars: "日暗晴暑暖早晩昨映景" },
  { glyph: "月", icon: "🌙", name: "Moon / Body", meaning: "moon / body", chars: "月朝期服肌肉脂脳" },
  { glyph: "糸", icon: "🧵", name: "Thread", meaning: "thread / tie", chars: "絵素細経綿緑線練続組総絡紅統" },
  { glyph: "門", icon: "🚪", name: "Gate / Door", meaning: "gate / door", jaMeaning: "gate / entrance", zhMeaning: "gate / pass", chars: "門閉閣閻" },
  { glyph: "宀", icon: "🏠", name: "Roof / Home", meaning: "roof / house", jaMeaning: "house / landlord", zhMeaning: "house / everyone", chars: "家室宿案定客実害容密富寒宇宙寄" },
  { glyph: "广", icon: "🏛️", name: "Building", meaning: "shelter / hall", jaMeaning: "floor / hall", zhMeaning: "bed / hall", chars: "床府座庫広庁度" },
  { glyph: "囗", icon: "⬜", name: "Enclosure", meaning: "enclosure / boundary", chars: "国" },
  { glyph: "土", icon: "🌍", name: "Earth", meaning: "earth / ground", chars: "土場境墓増報執" },
  { glyph: "山", icon: "⛰️", name: "Mountain", meaning: "mountain / peak", chars: "山島岩岸峰" },
  { glyph: "雨", icon: "🌧️", name: "Weather / Sky", meaning: "rain / weather", jaMeaning: "rain / electric", zhMeaning: "rain / weather", chars: "雨雪雲電雷霧震" },
  { glyph: "風", icon: "🌬️", name: "Wind", meaning: "wind / air", chars: "風" },
  { glyph: "貝", icon: "💰", name: "Wealth / Value", meaning: "value / trade", chars: "財貨買売貸費賞質貴貯敗" },
  { glyph: "刀", alt: "刂", icon: "⚔️", name: "Blade / Cut", meaning: "blade / cut", chars: "切分判別制刷刻刺" },
  { glyph: "力", icon: "💪", name: "Power / Effort", meaning: "strength / effort", jaMeaning: "effort / study", zhMeaning: "effort / force", chars: "力功加助努勉動務勝勢" },
  { glyph: "弓", icon: "🏹", name: "Bow", meaning: "bow / lineage", chars: "弟引強弱張弾弦" },
  { glyph: "竹", icon: "🎋", name: "Bamboo", meaning: "bamboo / craft", chars: "竹笑第筆算答管箱節簡簾" },
  { glyph: "米", icon: "🌾", name: "Grain / Rice", meaning: "grain / rice", chars: "米料精粉粗粮糖" },
  { glyph: "衣", alt: "衤", icon: "👘", name: "Clothing", meaning: "clothing / fabric", chars: "衣初被装裏製複" },
  { glyph: "示", alt: "礻", icon: "⛩️", name: "Sacred / Ritual", meaning: "altar / ritual", chars: "祝祭禁礼福" },
  { glyph: "魚", icon: "🐟", name: "Fish", meaning: "fish / aquatic", chars: "魚鯉鮮" },
  { glyph: "鳥", icon: "🐦", name: "Bird", meaning: "bird / avian", chars: "鳥鳴鶴烏" },
  { glyph: "鬼", icon: "👹", name: "Spirit / Demon", meaning: "spirit / demon", jaMeaning: "demon / hindrance", zhMeaning: "demon / spirit", chars: "鬼魔魂" },
  { glyph: "巾", icon: "🧣", name: "Cloth", meaning: "cloth / curtain", chars: "市布帳幕" },
  { glyph: "石", icon: "🪨", name: "Stone", meaning: "stone / mineral", chars: "石砂磁研" },
  { glyph: "田", icon: "🌾", name: "Field", meaning: "field / land", chars: "田町男界留番畳" },
  { glyph: "白", icon: "⬜", name: "White / Clear", meaning: "white / pure", chars: "白百的皇" },
  { glyph: "立", icon: "🧍", name: "Stand", meaning: "stand / establish", chars: "立競端" },
  { glyph: "耳", icon: "👂", name: "Ear / Hear", meaning: "ear / listen", chars: "耳職聴" },
  { glyph: "足", icon: "🦶", name: "Foot / Step", meaning: "foot / step", chars: "足踏路跳" },
  { glyph: "馬", icon: "🐎", name: "Horse", meaning: "horse / transit", chars: "馬駐騎駄" },
  { glyph: "王", icon: "👑", name: "Jade / King", meaning: "jade / royal", chars: "王玉理現球" },
  { glyph: "禾", icon: "🌱", name: "Grain Stalk", meaning: "grain / harvest", chars: "私秋科秒種積和" },
  { glyph: "穴", icon: "🕳️", name: "Cave / Space", meaning: "space / hollow", chars: "究窓" },
  { glyph: "彳", icon: "🚶", name: "Step", meaning: "walk / step", chars: "行後待律得御復役" },
  { glyph: "彡", icon: "🎨", name: "Brush / Shape", meaning: "pattern / form", chars: "形影彩" },
  { glyph: "皮", icon: "🧤", name: "Skin", meaning: "skin / surface", chars: "皮" },
  { glyph: "止", icon: "🛑", name: "Stop / Right", meaning: "stop / upright", chars: "止正武歩" },
  { glyph: "一", icon: "1️⃣", name: "One / Horizon", meaning: "one / unity", chars: "一七三上下不世万与" },
  { glyph: "二", icon: "2️⃣", name: "Two", meaning: "two / pair", chars: "二五" },
  { glyph: "八", icon: "8️⃣", name: "Eight / Divide", meaning: "eight / divide", chars: "八公六共" },
  { glyph: "十", icon: "➕", name: "Ten / Complete", meaning: "ten / cross", chars: "十千午半南" },
  { glyph: "夕", icon: "🌆", name: "Evening / Outside", meaning: "evening / outer", chars: "夕外多夜夢" },
  { glyph: "小", icon: "🔹", name: "Small", meaning: "small / fine", chars: "小少尚" },
  { glyph: "工", icon: "🔧", name: "Work / Craft", meaning: "work / craft", chars: "工左差" },
  { glyph: "干", icon: "⚖️", name: "Dry / Even", meaning: "even / shield", chars: "干平年" },
  { glyph: "文", icon: "📜", name: "Writing / Culture", meaning: "writing / script", chars: "文" },
  { glyph: "方", icon: "🧭", name: "Direction / Square", meaning: "direction / method", chars: "方放旅族" },
  { glyph: "气", icon: "💨", name: "Air / Spirit", meaning: "air / energy", chars: "気" },
  { glyph: "生", icon: "🌱", name: "Life / Birth", meaning: "life / birth", chars: "生産" },
  { glyph: "用", icon: "🛠️", name: "Use", meaning: "use / function", chars: "用" },
  { glyph: "自", icon: "🪞", name: "Self / Origin", meaning: "self / natural", chars: "自" },
  { glyph: "至", icon: "🎯", name: "Arrive", meaning: "arrive / reach", chars: "至" },
  { glyph: "舌", icon: "👅", name: "Tongue", meaning: "tongue / speech", chars: "舌辞" },
  { glyph: "舟", icon: "⛵", name: "Boat", meaning: "boat / vessel", chars: "舟船" },
  { glyph: "虫", icon: "🐛", name: "Insect", meaning: "insect / creature", chars: "虫蚊" },
  { glyph: "血", icon: "🩸", name: "Blood", meaning: "blood / kin", chars: "血" },
  { glyph: "角", icon: "📐", name: "Angle / Horn", meaning: "corner / horn", chars: "角解" },
  { glyph: "豆", icon: "🫘", name: "Bean", meaning: "bean / vessel", chars: "豆頭豊" },
  { glyph: "酉", icon: "🍶", name: "Ferment / Wine", meaning: "ferment / alcohol", chars: "酒配酔醤" },
  { glyph: "頁", icon: "👤", name: "Head / Page", meaning: "head / page", jaMeaning: "head / mind", zhMeaning: "head / start", chars: "頭題顔願預須領" },
  { glyph: "首", icon: "👤", name: "Neck / Chief", meaning: "head / chief", chars: "首" },
  { glyph: "麻", icon: "🌿", name: "Hemp", meaning: "hemp / numb", chars: "麻" },
  { glyph: "邑", alt: "阝", icon: "🏘️", name: "City / Mound", meaning: "town / place", chars: "都部邪陽障陶" },
  { glyph: "欠", icon: "🌬️", name: "Breath / Yawn", meaning: "voice / breath", chars: "欠次欲" },
  { glyph: "斤", icon: "🪓", name: "Axe / Cut", meaning: "axe / fresh", chars: "斤所断" },
  { glyph: "井", icon: "🕳️", name: "Well", meaning: "well / shaft", chars: "井" },
  { glyph: "戈", icon: "⚔️", name: "Halberd / Self", meaning: "weapon / self", chars: "我成戦裁栽" },
  { glyph: "段", icon: "🪜", name: "Step / Stage", meaning: "step / stage", chars: "段" },
  { glyph: "非", icon: "✖️", name: "Not / Wrong", meaning: "not / wrong", chars: "非" },
  { glyph: "屋", icon: "🏠", name: "Roof / Shop", meaning: "house / shop", chars: "屋" },
  { glyph: "中", icon: "🎯", name: "Center", meaning: "middle / center", chars: "中" },
  { glyph: "束", icon: "🪢", name: "Bundle", meaning: "bind / bundle", chars: "束" },
  { glyph: "内", icon: "📥", name: "Inside", meaning: "inside / inner", chars: "内" },
  { glyph: "士", icon: "🎓", name: "Scholar / Warrior", meaning: "scholar / person", chars: "士吉" },
  { glyph: "匕", icon: "🥄", name: "Spoon / Change", meaning: "change / turn", chars: "化北" },
  { glyph: "己", icon: "🪞", name: "Self", meaning: "self", chars: "己" },
  { glyph: "歴", icon: "📜", name: "History", meaning: "pass / history", chars: "歴" },
  { glyph: "史", icon: "📖", name: "Chronicler", meaning: "scribe / history", chars: "史" },
  { glyph: "察", icon: "🔍", name: "Inspect", meaning: "observe / inspect", chars: "察" },
  { glyph: "艮", icon: "🛑", name: "Stillness", meaning: "boundary / stay", chars: "限" },
  { glyph: "台", icon: "🏛️", name: "Platform", meaning: "stand / platform", chars: "台" },
  { glyph: "寸", icon: "📐", name: "Inch / Hand", meaning: "measure / hand", chars: "守対尊導将" },
  { glyph: "皿", icon: "🥣", name: "Dish / Vessel", meaning: "bowl / dish", chars: "盆盤監" },
  { glyph: "玉", icon: "💎", name: "Jade / Gem", meaning: "jade / jewel", chars: "宝" },
  { glyph: "勿", icon: "🚫", name: "Do Not / Thing", meaning: "creature / thing", chars: "物" },
  { glyph: "事", icon: "📋", name: "Matter / Affair", meaning: "affair / task", chars: "事" },
  { glyph: "故", icon: "📜", name: "Cause / Old", meaning: "old / reason", chars: "故" },
  { glyph: "験", icon: "🔍", name: "Test / Verify", meaning: "horse / verify", chars: "験" },
  { glyph: "玄", icon: "🌑", name: "Dark / Deep", meaning: "mysterious / deep", chars: "玄" },
  { glyph: "勘", icon: "🧮", name: "Intuition / Check", meaning: "check / effort", chars: "勘" },
  { glyph: "俗", icon: "🎭", name: "Custom", meaning: "person / custom", chars: "俗" },
  { glyph: "督", icon: "👁️", name: "Supervise", meaning: "uncle / eye", chars: "督" },
  { glyph: "右", icon: "👉", name: "Right Side", meaning: "mouth / hand", chars: "右" },
  { glyph: "必", icon: "❗", name: "Must / Certain", meaning: "heart / certain", chars: "必" },
  { glyph: "死", icon: "💀", name: "Death", meaning: "bones / end", chars: "死" },
  { glyph: "雑", icon: "📚", name: "Mixed / Misc", meaning: "gather / bird", chars: "雑" },
  { glyph: "習", icon: "🪶", name: "Learn / Practice", meaning: "feathers / practice", chars: "習" },
  { glyph: "予", icon: "📅", name: "Beforehand", meaning: "advance / give", chars: "予" },
  { glyph: "集", icon: "🎯", name: "Gather", meaning: "birds / tree", chars: "集" },
  { glyph: "散", icon: "🍃", name: "Scatter", meaning: "strike / scatter", chars: "散" },
  { glyph: "乾", icon: "🏜️", name: "Dry / Toast", meaning: "mist / dry", chars: "乾" },
  { glyph: "為", icon: "🤝", name: "Do / For", meaning: "claw / act", chars: "為" },
  { glyph: "替", icon: "🔄", name: "Replace / Exchange", meaning: "husbands / sun", chars: "替" },
  { glyph: "羊", icon: "🐑", name: "Sheep", meaning: "sheep / ram", chars: "羊" },
  { glyph: "煮", icon: "🍲", name: "Boil / Simmer", meaning: "person / fire", chars: "煮" },
  { glyph: "有", icon: "🤝", name: "Have / Exist", meaning: "hand / meat", chars: "有" },
  { glyph: "者", icon: "🧍", name: "Person / One Who", meaning: "old / person", chars: "者" },
  { glyph: "忍", icon: "🗡️", name: "Endure / Conceal", meaning: "blade / heart", chars: "忍" },
  { glyph: "身", icon: "🧍", name: "Body / Self", meaning: "body / person", chars: "身" },
  { glyph: "式", icon: "📐", name: "Style / Right", meaning: "dart / form", chars: "式" },
  { glyph: "残", icon: "⏳", name: "Remain", meaning: "bones / remain", chars: "残" },
  { glyph: "出", icon: "🚪", name: "Exit / Go Out", meaning: "sprout / exit", chars: "出" },
  { glyph: "長", icon: "📏", name: "Chief / Long", meaning: "long / leader", chars: "長" },
  { glyph: "面", icon: "👤", name: "Face / Surface", meaning: "face / surface", chars: "面" },
  { glyph: "柔", icon: "🤸", name: "Soft / Gentle", meaning: "spear / tree", chars: "柔" },
  { glyph: "舞", icon: "💃", name: "Dance", meaning: "dance / feet", chars: "舞" },
  { glyph: "扇", icon: "🪭", name: "Fan", meaning: "door / feathers", chars: "扇" },
  { glyph: "麦", icon: "🌾", name: "Wheat / Barley", meaning: "grain / wheat", chars: "麦" },
  { glyph: "冬", icon: "❄️", name: "Winter", meaning: "winter / chill", chars: "冬" },
  { glyph: "獄", icon: "⛓️", name: "Prison / Hell", meaning: "dog / speech", chars: "獄" },
  { glyph: "廻", icon: "🔄", name: "Revolve / Turn", meaning: "stride / turn", chars: "廻" },
  { glyph: "槃", icon: "🏺", name: "Tray / Nirvana", meaning: "wood / dish", chars: "槃" },
  { glyph: "画", icon: "🖼️", name: "Picture", meaning: "frame / drawing", chars: "画" },
  { glyph: "亭", icon: "🏛️", name: "Pavilion", meaning: "tall / pavilion", chars: "亭" },
  { glyph: "丈", icon: "📏", name: "Measure / Elder", meaning: "measure / elder", chars: "丈" },
  { glyph: "訴", icon: "⚖️", name: "Accuse / Sue", meaning: "accuse / sue", chars: "訴" },
  { glyph: "常", icon: "🔁", name: "Constant / Normal", meaning: "constant / normal", chars: "常" },
  { glyph: "真", icon: "✨", name: "True / Real", meaning: "true / real", chars: "真" },
  { glyph: "惑", icon: "🌀", name: "Bewilder / Doubt", meaning: "bewilder / doubt", chars: "惑" },
  { glyph: "階", icon: "🪜", name: "Step / Floor", meaning: "step / floor", chars: "階" },
  { glyph: "慮", icon: "🧠", name: "Think / Consider", meaning: "think / consider", chars: "慮" },
  { glyph: "同", icon: "🧑‍🤝‍🧑", name: "Same / Together", meaning: "same / together", chars: "同" },
  { glyph: "構", icon: "🏗️", name: "Build / Structure", meaning: "build / structure", chars: "構" },
  { glyph: "済", icon: "✅", name: "Settle / Finish", meaning: "settle / finish", chars: "済" },
  { glyph: "単", icon: "🔹", name: "Simple / Single", meaning: "simple / single", chars: "単" },
  { glyph: "参", icon: "🙋", name: "Join / Attend", meaning: "join / attend", chars: "参" },
  { glyph: "嫌", icon: "😒", name: "Dislike / Averse", meaning: "dislike / averse", chars: "嫌" },
  { glyph: "楚", icon: "🌿", name: "Clear / Pain", meaning: "clear / pain", chars: "楚" },
  { glyph: "写", icon: "📷", name: "Copy / Write", meaning: "copy / write", chars: "写" },
  { glyph: "荷", icon: "📦", name: "Load / Carry", meaning: "load / carry", chars: "荷" },
  { glyph: "友", icon: "🤝", name: "Friend", meaning: "friend", chars: "友" },
  { glyph: "発", icon: "📤", name: "Emit / Depart", meaning: "emit / depart", chars: "発" },
  { glyph: "表", icon: "📋", name: "Surface / Table", meaning: "surface / table", chars: "表" },
  { glyph: "具", icon: "🧰", name: "Tool / Prepare", meaning: "tool / prepare", chars: "具" },
  { glyph: "覚", icon: "🧠", name: "Awake / Remember", meaning: "awake / remember", chars: "覚" },
  { glyph: "数", icon: "🔢", name: "Number / Count", meaning: "number / count", chars: "数" },
  { glyph: "郵", icon: "📮", name: "Mail / Post", meaning: "mail / post", chars: "郵" },
  { glyph: "審", icon: "🔍", name: "Examine / Judge", meaning: "examine / judge", chars: "審" },
  { glyph: "乞", icon: "🙏", name: "Beg / Request", meaning: "beg / request", chars: "乞" },
  { glyph: "反", icon: "🔄", name: "Reverse / Anti", meaning: "reverse / anti", chars: "反" },
  { glyph: "板", icon: "🪵", name: "Board / Plank", meaning: "board / plank", chars: "板" },
  { glyph: "昆", icon: "🐛", name: "Insect / Swarm", meaning: "insect / swarm", chars: "昆" },
  { glyph: "植", icon: "🌱", name: "Plant / Grow", meaning: "plant / grow", chars: "植" },
  { glyph: "政", icon: "🏛️", name: "Govern / Politics", meaning: "govern / politics", chars: "政" },
  { glyph: "哲", icon: "🧠", name: "Wise / Philosophy", meaning: "wise / philosophy", chars: "哲" },
  { glyph: "美", icon: "🌸", name: "Beauty", meaning: "beauty", chars: "美" },
  { glyph: "漫", icon: "🎨", name: "Free / Overflow", meaning: "free / overflow", chars: "漫" },
  { glyph: "朋", icon: "👥", name: "Companion", meaning: "companion", chars: "朋" },
  { glyph: "慢", icon: "🐌", name: "Slow / Arrogant", meaning: "slow / arrogant", chars: "慢" },
  { glyph: "当", icon: "🎯", name: "Right / Match", meaning: "right / match", chars: "当" },
  { glyph: "噌", icon: "🍲", name: "Simmer / Sigh", meaning: "simmer / sigh", chars: "噌" },
  { glyph: "術", icon: "🎭", name: "Skill / Art", meaning: "way / technique", chars: "術" },
  { glyph: "僚", icon: "🏢", name: "Colleague", meaning: "person / official", chars: "僚" },
  { glyph: "悪", icon: "⬇️", name: "Sub / Cross", meaning: "inferior / bad", chars: "悪" },
];

type PartTemplate = Omit<RadicalPart, "charIndex">;

// Explicit multi-part decompositions for compound characters across all 308 words.
const MULTI_PART_CHARS: Record<string, PartTemplate[]> = {
  // Bean paste / Yokan (羊羹)
  羹: [
    { glyph: "羔", icon: "🍮", name: "Steamed Paste", meaning: "sweet / jelly", jaMeaning: "sweet bean jelly", zhMeaning: "thick broth", position: "top" },
    { glyph: "灬", icon: "🍲", name: "Simmer / Broth", meaning: "simmered / broth", position: "bottom" },
  ],
  // Shrine / Torii (鳥居)
  居: [
    { glyph: "尸", icon: "⛩️", name: "Shelter / Frame", meaning: "gate / shelter", jaMeaning: "shrine gate / dwell", zhMeaning: "perch / reside", position: "top" },
    { glyph: "古", icon: "🏛️", name: "Old / Dwell", meaning: "reside / stand", position: "bottom" },
  ],
  // Mahjong / Sparrow (麻雀)
  雀: [
    { glyph: "小", icon: "🔹", name: "Small", meaning: "small", position: "top" },
    { glyph: "隹", icon: "🐦", name: "Short-Tailed Bird", meaning: "sparrow", jaMeaning: "mahjong / sparrow", zhMeaning: "sparrow / bird", position: "bottom" },
  ],
  // Cousins, Uncles, In-laws & Relatives
  従: [
    { glyph: "彳", icon: "🚶", name: "Step", meaning: "walk / follow", position: "left" },
    { glyph: "疋", icon: "👣", name: "Foot / Track", meaning: "follow / cousin", position: "right" },
  ],
  義: [
    { glyph: "羊", icon: "⚖️", name: "Righteous / Duty", meaning: "duty / bond", jaMeaning: "in-law / adoptive", zhMeaning: "adoptive / sworn", position: "top" },
    { glyph: "我", icon: "🤝", name: "Self / Pledge", meaning: "righteous / bond", position: "bottom" },
  ],
  孫: [
    { glyph: "子", icon: "👶", name: "Child", meaning: "child / offspring", position: "left" },
    { glyph: "系", icon: "🧬", name: "Lineage", meaning: "descendant / lineage", position: "right" },
  ],
  親: [
    { glyph: "亲", icon: "👨‍👩‍👧", name: "Kin / Close", meaning: "parent / close", position: "left" },
    { glyph: "見", icon: "👁️", name: "See / Watch", meaning: "look after / kin", position: "right" },
  ],
  戚: [
    { glyph: "戌", icon: "🛡️", name: "Guard / Kin", meaning: "clan / kin", position: "wrap-tl" },
    { glyph: "尗", icon: "👪", name: "Relative", meaning: "extended family", position: "inner-br" },
  ],
  伯: [
    { glyph: "亻", icon: "🧍", name: "Person", meaning: "person", position: "left" },
    { glyph: "白", icon: "👴", name: "Elder / Senior", meaning: "senior / eldest", position: "right" },
  ],
  叔: [
    { glyph: "尗", icon: "🌱", name: "Junior / Pulse", meaning: "younger", position: "left" },
    { glyph: "又", icon: "👨", name: "Hand / Uncle", meaning: "younger uncle", position: "right" },
  ],
  // Radish (大根), Salary (給与), Kendo (剣道)
  根: [
    { glyph: "木", icon: "🌳", name: "Wood / Plant", meaning: "tree / plant", position: "left" },
    { glyph: "艮", icon: "🌱", name: "Still / Root", meaning: "root / base", position: "right" },
  ],
  給: [
    { glyph: "糸", icon: "🧵", name: "Thread", meaning: "tie / supply", position: "left" },
    { glyph: "合", icon: "🤝", name: "Join / Fit", meaning: "provide / pay", position: "right" },
  ],
  剣: [
    { glyph: "僉", icon: "⚔️", name: "Blade / Assemble", meaning: "sword blade", position: "left" },
    { glyph: "刂", icon: "🗡️", name: "Knife / Cut", meaning: "blade / cut", position: "right" },
  ],
  // Shrine, Temple & Religion
  神: [
    { glyph: "礻", icon: "⛩️", name: "Altar (示)", meaning: "sacred / spirit", position: "left" },
    { glyph: "申", icon: "⚡", name: "Extend / Spirit", meaning: "deity / divine", position: "right" },
  ],
  社: [
    { glyph: "礻", icon: "⛩️", name: "Altar (示)", meaning: "sacred / community", jaMeaning: "company / shrine", zhMeaning: "society / association", position: "left" },
    { glyph: "土", icon: "🌍", name: "Earth", meaning: "land / community", position: "right" },
  ],
  寺: [
    { glyph: "土", icon: "🌍", name: "Earth / Ground", meaning: "courtyard", position: "top" },
    { glyph: "寸", icon: "🛕", name: "Hand / Order", meaning: "temple / hall", position: "bottom" },
  ],
  院: [
    { glyph: "阝", icon: "🏘️", name: "Mound / Wall", meaning: "walled compound", position: "left" },
    { glyph: "完", icon: "🏛️", name: "Complete / Hall", meaning: "hall / temple", jaMeaning: "Buddhist temple / hospital", zhMeaning: "courtyard / institution", position: "right" },
  ],
  観: [
    { glyph: "雚", icon: "🦉", name: "Heron / Gaze", meaning: "watch / look", position: "left" },
    { glyph: "見", icon: "👁️", name: "See", meaning: "observe / view", position: "right" },
  ],
  音: [
    { glyph: "立", icon: "🗣️", name: "Stand / Voice", meaning: "rise / utter", position: "top" },
    { glyph: "日", icon: "🎵", name: "Mouth / Tone", meaning: "sound / tone", position: "bottom" },
  ],
  // Food, Tea & Sake
  寿: [
    { glyph: "士", icon: "🎍", name: "Elder / Long", meaning: "longevity", position: "top" },
    { glyph: "寸", icon: "⏳", name: "Measure / Age", meaning: "long life", position: "bottom" },
  ],
  司: [
    { glyph: "𠃌", icon: "📜", name: "Enclose / Rule", meaning: "direct", position: "top" },
    { glyph: "口", icon: "🗣️", name: "Command", meaning: "administer", position: "bottom" },
  ],
  納: [
    { glyph: "糸", icon: "🧵", name: "Thread", meaning: "bind / store", position: "left" },
    { glyph: "内", icon: "📥", name: "Inside", meaning: "offer / keep inside", position: "right" },
  ],
  腐: [
    { glyph: "广", icon: "🏛️", name: "Shelter", meaning: "house / ferment", position: "wrap-tl" },
    { glyph: "府", icon: "🫘", name: "Store / Curd", meaning: "fermented / curd", position: "inner-br" },
  ],
  蕎: [
    { glyph: "艹", icon: "🌿", name: "Plant / Grass", meaning: "plant / grain", position: "top" },
    { glyph: "喬", icon: "🌾", name: "Tall / Buckwheat", meaning: "buckwheat", position: "bottom" },
  ],
  抹: [
    { glyph: "扌", icon: "✋", name: "Hand", meaning: "rub / whisk", position: "left" },
    { glyph: "末", icon: "🍵", name: "Fine Powder", meaning: "powder / matcha", position: "right" },
  ],
  露: [
    { glyph: "雨", icon: "🌧️", name: "Rain / Weather", meaning: "moisture / mist", position: "top" },
    { glyph: "路", icon: "💧", name: "Path / Drops", meaning: "dew / open air", position: "bottom" },
  ],
  清: [
    { glyph: "氵", icon: "💧", name: "Water", meaning: "water / liquid", position: "left" },
    { glyph: "青", icon: "✨", name: "Pure / Clear", meaning: "clear / refined", position: "right" },
  ],
  焼: [
    { glyph: "火", icon: "🔥", name: "Fire", meaning: "fire / heat", position: "left" },
    { glyph: "尭", icon: "♨️", name: "High Heat", meaning: "roast / distill", position: "right" },
  ],
  酎: [
    { glyph: "酉", icon: "🍶", name: "Ferment / Wine", meaning: "alcohol / brew", position: "left" },
    { glyph: "寸", icon: "🥃", name: "Measure", meaning: "distilled liquor", position: "right" },
  ],
  // People, Speech, Mind & Daily Actions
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
    { glyph: "口", icon: "👄", name: "Mouth / Vessel", meaning: "fit / match", jaMeaning: "schedule / fit", zhMeaning: "contract / match", position: "bottom" },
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
    { glyph: "兌", icon: "😊", name: "Exchange / Joy", meaning: "explain / fiction", jaMeaning: "novel / theory", zhMeaning: "novel / speak", position: "right" },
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
    { glyph: "心", icon: "❤️", name: "Heart", meaning: "heart / love", jaMeaning: "romance / lover", zhMeaning: "love / spouse", position: "bottom" },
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
    { glyph: "青", icon: "🌿", name: "Blue / Fresh", meaning: "feeling / complaint", jaMeaning: "complaint / feeling", zhMeaning: "hardship / emotion", position: "right" },
  ],
  是: [
    { glyph: "日", icon: "☀️", name: "Sun", meaning: "sun / clear", position: "top" },
    { glyph: "疋", icon: "👣", name: "Foot / Straight", meaning: "upright / right", position: "bottom" },
  ],
  書: [
    { glyph: "聿", icon: "🖌️", name: "Brush", meaning: "writing brush", position: "top" },
    { glyph: "日", icon: "📜", name: "Tablet / Say", meaning: "book / document", position: "bottom" },
  ],
  // L-shaped bottom-left wraps (辶 -> wrap-bl + inner-tr)
  道: [
    { glyph: "辶", icon: "🛤️", name: "Path / Walk", meaning: "road / travel", position: "wrap-bl" },
    { glyph: "首", icon: "🧭", name: "Head / Lead", meaning: "way / art", jaMeaning: "tool / martial art", zhMeaning: "prop / way", position: "inner-tr" },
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
    { glyph: "知", icon: "😵", name: "Know / Mind", meaning: "dulled / foolish", jaMeaning: "groper / pervert", zhMeaning: "infatuated man", position: "inner-br" },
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
    { glyph: "日", icon: "☀️", name: "Sun / Gap", meaning: "interval / space", jaMeaning: "human / interval", zhMeaning: "mortal world / space", position: "center" },
  ],
  開: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / doors", position: "surround" },
    { glyph: "开", icon: "🔓", name: "Unbolt", meaning: "open / unlatch", position: "center" },
  ],
  関: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / barrier", position: "surround" },
    { glyph: "关", icon: "🔗", name: "Bolt / Link", meaning: "connect / barrier", position: "center" },
  ],
  聞: [
    { glyph: "門", icon: "🚪", name: "Gate", meaning: "gate / doorway", position: "surround" },
    { glyph: "耳", icon: "👂", name: "Ear", meaning: "hear / news", jaMeaning: "newspaper / hear", zhMeaning: "news / hear", position: "center" },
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
    { glyph: "寺", icon: "🛕", name: "Temple", meaning: "hour / watch", jaMeaning: "clock / hour", zhMeaning: "timepiece / hour", position: "right" },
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
    { glyph: "余", icon: "🍵", name: "Tea Plant", meaning: "tea / reckless", jaMeaning: "tea / absurd", zhMeaning: "tea / brew", position: "bottom" },
  ],
  薬: [
    { glyph: "艹", icon: "🌿", name: "Plant / Herb", meaning: "medicinal herb", position: "top" },
    { glyph: "楽", icon: "💊", name: "Ease / Cure", meaning: "medicine / substance", jaMeaning: "medicine / drug", zhMeaning: "medicine / anesthetic", position: "bottom" },
  ],
  // Objects, food & culture
  紙: [
    { glyph: "糸", icon: "🧵", name: "Thread / Fiber", meaning: "fiber / silk", position: "left" },
    { glyph: "氏", icon: "📜", name: "Flat / Sheet", meaning: "paper", jaMeaning: "paper / letter", zhMeaning: "paper / sheet", position: "right" },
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
    { glyph: "官", icon: "🏛️", name: "Official Hall", meaning: "inn / hall", jaMeaning: "traditional inn", zhMeaning: "hotel / hall", position: "right" },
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
    { glyph: "女", icon: "👩", name: "Woman", meaning: "woman / kin", jaMeaning: "daughter / young woman", zhMeaning: "mother / woman", position: "left" },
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
  海: [
    { glyph: "氵", icon: "💧", name: "Water (水)", meaning: "water", position: "left" },
    { glyph: "毎", icon: "🌊", name: "Every", meaning: "vast / every", position: "right" },
  ],
  湯: [
    { glyph: "氵", icon: "💧", name: "Water (水)", meaning: "water", position: "left" },
    { glyph: "昜", icon: "☀️", name: "Sun / Heat", meaning: "hot water", jaMeaning: "hot bathwater", zhMeaning: "hot soup / broth", position: "right" },
  ],
  熱: [
    { glyph: "埶", icon: "🌡️", name: "Heat", meaning: "warmth", position: "top" },
    { glyph: "灬", icon: "🔥", name: "Fire (火)", meaning: "fire / flames", position: "bottom" },
  ],
  新: [
    { glyph: "亲", icon: "🌲", name: "Hazel / Wood", meaning: "standing wood", position: "left" },
    { glyph: "斤", icon: "🪓", name: "Axe", meaning: "axe / newly cut", position: "right" },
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

/** Radical parts for every character in `kanji`. */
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
      const displayGlyph = def.alt && !ch.includes(def.glyph) ? `${def.alt}/${def.glyph}` : def.glyph;
      parts.push({
        charIndex: i,
        glyph: displayGlyph,
        icon: def.icon,
        name: def.name,
        meaning: def.meaning,
        ...(def.jaMeaning ? { jaMeaning: def.jaMeaning } : {}),
        ...(def.zhMeaning ? { zhMeaning: def.zhMeaning } : {}),
        position: "whole",
      });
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