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
  radical?: { charIndex: number; glyph: string; icon: string; name: string; position: "left" | "top" | "whole"; breakdown: string; };
}

export const wordPool: PoolWord[] = [
  {
    "id": 1,
    "kanji": "手紙",
    "jp_reading": "tegami",
    "zh_pinyin": "shǒuzhǐ",
    "meaning_en": "JP: letter; ZH: toilet paper",
    "relation": "false_friend",
    "fun_fact": "In ancient China, shouzhi referred to scrap paper for drafting notes, which later degraded to mean toilet paper, while Japan preserved the epistolary association.",
    "clues": [
      "She folded the handwritten _____ and placed it into an envelope.",
      "He reached for a fresh roll of _____ in the bathroom."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "手",
      "icon": "✋",
      "name": "Hand",
      "position": "whole",
      "breakdown": "手 contains 手 (Hand)"
    }
  },
  {
    "id": 2,
    "kanji": "大家",
    "jp_reading": "ōya",
    "zh_pinyin": "dàjiā",
    "meaning_en": "JP: landlord; ZH: everyone or master/expert",
    "relation": "false_friend",
    "fun_fact": "In Japanese, oya literally denotes the master of the house (rented property), whereas in Chinese dajia evolved into the pronoun for everybody.",
    "clues": [
      "Our _____ came by the apartment to repair the leaking pipe.",
      "Since _____ agreed on the plan, the meeting ended early."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "家 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 3,
    "kanji": "汽車",
    "jp_reading": "kisha",
    "zh_pinyin": "qìchē",
    "meaning_en": "JP: steam train; ZH: automobile/car",
    "relation": "false_friend",
    "fun_fact": "Both derive from steam-powered origins, but Japanese kept kisha strictly for steam locomotives while Chinese adapted qiche for standard motor cars.",
    "clues": [
      "Passengers waited on the platform for the historic steam _____ to depart.",
      "She parked her new _____ inside the garage before the rain started."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "汽 contains 氵 (Water)"
    }
  },
  {
    "id": 4,
    "kanji": "勉強",
    "jp_reading": "benkyō",
    "zh_pinyin": "miǎnqiǎng",
    "meaning_en": "JP: study or discount; ZH: reluctant or force oneself",
    "relation": "false_friend",
    "fun_fact": "The classical Chinese root means forcing oneself against hardship; Japanese applied this idea of exertion to academic studying and commercial price cuts.",
    "clues": [
      "He stayed up late at the library to _____ for final exams.",
      "She felt too tired to go out, so she had to _____ herself to attend."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "力",
      "icon": "💪",
      "name": "Power / Effort",
      "position": "left",
      "breakdown": "勉 contains 力 (Power / Effort)"
    }
  },
  {
    "id": 5,
    "kanji": "娘",
    "jp_reading": "musume",
    "zh_pinyin": "niáng",
    "meaning_en": "JP: daughter or young woman; ZH: mother or mature woman",
    "relation": "false_friend",
    "fun_fact": "In Japanese, musume refers down a generation to girls or daughters, whereas in Chinese, niang shifted upward in rank to mean mother or woman.",
    "clues": [
      "Their youngest _____ just graduated from high school this spring.",
      "Every Sunday morning, he calls his _____ to check on her health."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "娘 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 6,
    "kanji": "愛人",
    "jp_reading": "aijin",
    "zh_pinyin": "àiren",
    "meaning_en": "JP: mistress/lover; ZH: spouse or husband/wife",
    "relation": "false_friend",
    "fun_fact": "Introducing your airen in Tokyo implies an illicit extramarital lover, while introducing your airen in Beijing refers to your legitimate spouse.",
    "clues": [
      "The tabloid exposed the politician’s secret _____ in a downtown hotel.",
      "She introduced her _____ to her coworkers at the wedding reception."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "愛 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 7,
    "kanji": "先生",
    "jp_reading": "sensei",
    "zh_pinyin": "xiānsheng",
    "meaning_en": "JP: teacher, doctor, or master; ZH: mister, sir, or gentleman",
    "relation": "half_friend",
    "fun_fact": "Both mean born earlier; Japanese retained it as an honorific for professionals, while Chinese broadened it into the universal title for Mr.",
    "clues": [
      "Patients lined up early to be examined by the clinic’s senior _____.",
      "The hotel concierge greeted the arriving guest politely as _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "儿",
      "icon": "🧒",
      "name": "Person / Legs",
      "position": "whole",
      "breakdown": "先 contains 儿 (Person / Legs)"
    }
  },
  {
    "id": 8,
    "kanji": "老婆",
    "jp_reading": "rōba",
    "zh_pinyin": "lǎopo",
    "meaning_en": "JP: elderly woman; ZH: wife",
    "relation": "false_friend",
    "fun_fact": "Calling your young wife roba in Japanese directly translates to calling her an old crone.",
    "clues": [
      "A kind _____ offered directions to the lost travelers in the village.",
      "He bought flowers on his way home to surprise his _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "婆 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 9,
    "kanji": "放心",
    "jp_reading": "hōshin",
    "zh_pinyin": "fàngxīn",
    "meaning_en": "JP: absent-mindedness/daze; ZH: feel relieved/at ease",
    "relation": "false_friend",
    "fun_fact": "Chinese treats letting go of the heart as relaxing worry, whereas Japanese treats it as the soul vacating the body in a trance.",
    "clues": [
      "Staring blankly at the wall, he sat in a state of complete _____.",
      "Once the doctor confirmed the test was clear, she could finally _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "心 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 10,
    "kanji": "新聞",
    "jp_reading": "shinbun",
    "zh_pinyin": "xīnwén",
    "meaning_en": "JP: newspaper; ZH: news/broadcast",
    "relation": "half_friend",
    "fun_fact": "Literally newly heard things; Chinese kept the abstract concept of current events, whereas Meiji Japan applied it specifically to the printed medium.",
    "clues": [
      "He sipped his coffee while reading the morning _____ at the table.",
      "Millions tuned in to the evening broadcast for breaking _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "新",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "新 carries the core character meaning"
    }
  },
  {
    "id": 11,
    "kanji": "大丈夫",
    "jp_reading": "daijōbu",
    "zh_pinyin": "dàzhàngfu",
    "meaning_en": "JP: all right/safe; ZH: manly hero/true man",
    "relation": "false_friend",
    "fun_fact": "In classical China, a dazhangfu was a towering, virtuous gentleman; in Japan, his unyielding reliability shifted into meaning safe or OK.",
    "clues": [
      "Don’t worry about the heavy rain—the roof is sturdy and everything is _____.",
      "The novel praised him as a courageous _____ who stood by his principles."
    ],
    "radical": {
      "charIndex": 2,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "夫 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 12,
    "kanji": "邪魔",
    "jp_reading": "jama",
    "zh_pinyin": "xiémó",
    "meaning_en": "JP: nuisance/obstacle; ZH: evil demon/devil",
    "relation": "half_friend",
    "fun_fact": "Originating as a Buddhist term for evil spirits distracting monks, Japanese everyday usage demoted it to simply being in the way.",
    "clues": [
      "Leaving muddy boots in the narrow hallway became a real _____ for guests.",
      "Legends warned travelers not to summon an evil _____ in the forest."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "鬼",
      "icon": "👹",
      "name": "Spirit / Demon",
      "position": "left",
      "breakdown": "魔 contains 鬼 (Spirit / Demon)"
    }
  },
  {
    "id": 13,
    "kanji": "湯",
    "jp_reading": "yu",
    "zh_pinyin": "tāng",
    "meaning_en": "JP: hot bath water; ZH: soup/broth",
    "relation": "false_friend",
    "fun_fact": "In ancient China, tang originally signified hot boiling water (surviving in Japanese baths), before shifting in modern Chinese exclusively to edible broth.",
    "clues": [
      "After skiing all afternoon, they soaked in the steaming _____.",
      "She ladled hot chicken _____ into ceramic bowls for dinner."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "湯 contains 氵 (Water)"
    }
  },
  {
    "id": 14,
    "kanji": "走",
    "jp_reading": "hashiru",
    "zh_pinyin": "zǒu",
    "meaning_en": "JP: run; ZH: walk",
    "relation": "false_friend",
    "fun_fact": "Classical Chinese used zou for sprinting and bu for walking; Japanese preserved the ancient fast running meaning, while modern Chinese shifted it to walking.",
    "clues": [
      "Athletes train every morning to _____ faster around the track.",
      "Instead of taking the bus, they decided to _____ slowly through the park."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "走",
      "icon": "🏃",
      "name": "Run / Move",
      "position": "left",
      "breakdown": "走 contains 走 (Run / Move)"
    }
  },
  {
    "id": 15,
    "kanji": "告訴",
    "jp_reading": "kokuso",
    "zh_pinyin": "gàosu",
    "meaning_en": "JP: legal accusation/indictment; ZH: tell/inform",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kokuso is exclusively a formal legal criminal complaint, while in Chinese, gaosu is a mundane verb for simply telling someone something.",
    "clues": [
      "The prosecutor filed a formal _____ against the company for fraud.",
      "Please remember to _____ him that the meeting moved to noon."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "告 contains 口 (Mouth)"
    }
  },
  {
    "id": 16,
    "kanji": "暗算",
    "jp_reading": "anzan",
    "zh_pinyin": "ànsuàn",
    "meaning_en": "JP: mental arithmetic; ZH: plot against/assassinate",
    "relation": "false_friend",
    "fun_fact": "Literally calculating in the dark; in Japan it means computing numbers in your head, while in China it means plotting covert betrayal.",
    "clues": [
      "Without using a calculator, she solved the _____ in seconds.",
      "The villain tried to _____ his rival behind closed doors."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "日",
      "icon": "☀️",
      "name": "Sun / Time",
      "position": "left",
      "breakdown": "暗 contains 日 (Sun / Time)"
    }
  },
  {
    "id": 17,
    "kanji": "工作",
    "jp_reading": "kōsaku",
    "zh_pinyin": "gōngzuò",
    "meaning_en": "JP: crafting, engineering, or covert operation; ZH: work/job",
    "relation": "half_friend",
    "fun_fact": "In Chinese, gongzuo is the standard word for ordinary employment, whereas in Japanese, kosaku denotes manual handicraft or intelligence scheming.",
    "clues": [
      "Students used glue and cardboard for their afternoon _____ project.",
      "She loves her new _____ at the design studio downtown."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "作 contains 亻 (Person)"
    }
  },
  {
    "id": 18,
    "kanji": "高校",
    "jp_reading": "kōkō",
    "zh_pinyin": "gāoxiào",
    "meaning_en": "JP: senior high school; ZH: university/higher education institute",
    "relation": "false_friend",
    "fun_fact": "In Japan, koko abbreviates kotogakko (high school), while in China, gaoxiao abbreviates gaodeng xuexiao (colleges and universities).",
    "clues": [
      "Teenagers wear uniforms while attending classes at the local _____.",
      "Thousands of freshmen enrolled at the state _____ this fall."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "校 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 19,
    "kanji": "非常",
    "jp_reading": "hijō",
    "zh_pinyin": "fēicháng",
    "meaning_en": "JP: emergency/extraordinary; ZH: very/extremely",
    "relation": "half_friend",
    "fun_fact": "Literally not ordinary; Chinese developed it into a common intensifying adverb, while Japanese preserved the noun sense of a critical crisis.",
    "clues": [
      "In case of a fire or earthquake, use the marked _____ exit.",
      "The mountain view at sunrise was _____ beautiful."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "非",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "非 carries the core character meaning"
    }
  },
  {
    "id": 20,
    "kanji": "床",
    "jp_reading": "yuka",
    "zh_pinyin": "chuáng",
    "meaning_en": "JP: floor; ZH: bed",
    "relation": "false_friend",
    "fun_fact": "Ancient living quarters blurred sitting mats and sleeping platforms; Japanese came to designate the floorboards, while Chinese designated the raised bed.",
    "clues": [
      "Please sweep the dust off the wooden _____ before guests arrive.",
      "Exhausted from the flight, he lay down on the soft _____ to sleep."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "广",
      "icon": "🏛️",
      "name": "Building",
      "position": "top",
      "breakdown": "床 contains 广 (Building)"
    }
  },
  {
    "id": 21,
    "kanji": "麻雀",
    "jp_reading": "mājan",
    "zh_pinyin": "máquè",
    "meaning_en": "JP: the tile game mahjong; ZH: sparrow bird",
    "relation": "false_friend",
    "fun_fact": "The Chinese word for the bird sparrow gave mahjong its name due to the clacking tile sounds resembling chirping, but Japanese uses it solely for the game.",
    "clues": [
      "Four friends gathered around the table to shuffle tiles for _____.",
      "A tiny brown _____ hopped onto the windowsill looking for crumbs."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "麻",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "麻 carries the core character meaning"
    }
  },
  {
    "id": 22,
    "kanji": "用心",
    "jp_reading": "yōjin",
    "zh_pinyin": "yòngxīn",
    "meaning_en": "JP: precaution/carefulness; ZH: motive/attentive intention",
    "relation": "half_friend",
    "fun_fact": "In Japanese, yojin means exercising defensive caution against risks, whereas in Chinese, yongxin means dedicating heart and intellect toward an endeavor.",
    "clues": [
      "Lock the doors at night and exercise _____ when walking alone.",
      "She listened with genuine _____ to every detail of the lecture."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "心 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 23,
    "kanji": "天井",
    "jp_reading": "tenjō",
    "zh_pinyin": "tiānjǐng",
    "meaning_en": "JP: indoor ceiling; ZH: open-air courtyard/skylight well",
    "relation": "false_friend",
    "fun_fact": "Literally heaven's well; in traditional Chinese architecture it is an interior open courtyard, while in Japanese architecture it became the overhead ceiling.",
    "clues": [
      "A crystal chandelier hung from the center of the living room _____.",
      "Sunlight poured down through the open _____ into the traditional house."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "天",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "天 carries the core character meaning"
    }
  },
  {
    "id": 24,
    "kanji": "怪我",
    "jp_reading": "kega",
    "zh_pinyin": "guàiwǒ",
    "meaning_en": "JP: bodily injury/wound; ZH: blame me",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kega (injury) is an ateji phonetic spelling whose characters literally read blame me in Mandarin Chinese.",
    "clues": [
      "The soccer player limped off the field with a painful leg _____.",
      "When the vase broke, he sighed and told everyone to _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "忄",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "left",
      "breakdown": "怪 contains 忄 (Heart / Mind)"
    }
  },
  {
    "id": 25,
    "kanji": "泥棒",
    "jp_reading": "dorobō",
    "zh_pinyin": "níbàng",
    "meaning_en": "JP: thief/burglar; ZH: mud stick",
    "relation": "false_friend",
    "fun_fact": "A Japanese kanji compound for burglar derived from mud-smeared faces that reads as nonsensical mud club to a Chinese reader.",
    "clues": [
      "A masked _____ climbed through the window and stole the jewelry.",
      "Kids poked the puddle with a long _____ after the storm."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "泥 contains 氵 (Water)"
    }
  },
  {
    "id": 26,
    "kanji": "都合",
    "jp_reading": "tsugō",
    "zh_pinyin": "dōuhé",
    "meaning_en": "JP: schedule convenience/circumstances; ZH: sum total",
    "relation": "false_friend",
    "fun_fact": "In Chinese, douhe historically meant summing amounts, whereas Japanese shifted it to signify how neatly circumstances align for one's schedule.",
    "clues": [
      "Let’s pick a meeting time that suits everyone’s _____.",
      "Adding up all the receipts gave them the exact _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "合 contains 人 (Person)"
    }
  },
  {
    "id": 27,
    "kanji": "無茶",
    "jp_reading": "mucha",
    "zh_pinyin": "wúchá",
    "meaning_en": "JP: reckless/absurd; ZH: no tea",
    "relation": "false_friend",
    "fun_fact": "Literally lacking tea; Japanese coined this ateji to describe thoughtless behavior, evoking a host serving guests without proper refreshments.",
    "clues": [
      "Driving at that speed in heavy fog is completely _____.",
      "The café ran out of leaves, leaving customers with _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "無 contains 灬 (Fire)"
    }
  },
  {
    "id": 28,
    "kanji": "真面目",
    "jp_reading": "majime",
    "zh_pinyin": "zhēnjiànmù",
    "meaning_en": "JP: serious/earnest; ZH: true face/original appearance",
    "relation": "half_friend",
    "fun_fact": "Derived from seeing one's true facial expression; Chinese keeps it as authentic reality, while Japanese evolved it into personal diligence.",
    "clues": [
      "Unlike his playful brother, he takes his studies very _____.",
      "The investigation finally revealed the scandal’s _____."
    ],
    "radical": {
      "charIndex": 2,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "目 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 29,
    "kanji": "迷惑",
    "jp_reading": "meiwaku",
    "zh_pinyin": "míhuò",
    "meaning_en": "JP: trouble/nuisance; ZH: bewildered/confused",
    "relation": "false_friend",
    "fun_fact": "Originally meaning spiritually lost or deceived, in Japanese it migrated to mean causing inconvenience or annoyance to others around you.",
    "clues": [
      "Playing loud music after midnight causes terrible _____ to neighbors.",
      "The complex riddle left everyone in the room completely _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "迷 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 30,
    "kanji": "階段",
    "jp_reading": "kaidan",
    "zh_pinyin": "jiēduàn",
    "meaning_en": "JP: staircase/steps; ZH: phase/stage",
    "relation": "false_friend",
    "fun_fact": "Both relate to graduated steps; Chinese primarily uses it figuratively for temporal milestones, while Japanese uses it literally for physical stairs.",
    "clues": [
      "She climbed two flights of wooden _____ to reach the attic.",
      "The project has now entered its final testing _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "階",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "階 carries the core character meaning"
    }
  },
  {
    "id": 31,
    "kanji": "切手",
    "jp_reading": "kitte",
    "zh_pinyin": "qiēshǒu",
    "meaning_en": "JP: postage stamp; ZH: cut hand",
    "relation": "false_friend",
    "fun_fact": "Short for kirite-tegata (cut redemption ticket), it looks alarmed to a Chinese reader as severed hand.",
    "clues": [
      "Don’t forget to stick a _____ on the envelope before mailing it.",
      "He slipped with the kitchen knife and nearly suffered a _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "刀",
      "icon": "⚔️",
      "name": "Blade / Cut",
      "position": "left",
      "breakdown": "切 contains 刀 (Blade / Cut)"
    }
  },
  {
    "id": 32,
    "kanji": "看病",
    "jp_reading": "kanbyō",
    "zh_pinyin": "kànbìng",
    "meaning_en": "JP: nursing the sick; ZH: examining patients as a doctor",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kanbyo is the act of a caregiver looking after an invalid; in Chinese, kanbing describes the medical consultation of a physician.",
    "clues": [
      "She took a week off work to stay home and do _____ for her sick father.",
      "A long line of patients waited outside the clinic for _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "看 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 33,
    "kanji": "遠慮",
    "jp_reading": "enryo",
    "zh_pinyin": "yuǎnlǜ",
    "meaning_en": "JP: restraint/hesitation; ZH: long-term forethought",
    "relation": "false_friend",
    "fun_fact": "Originating from Confucius' adage that one without far-sighted thought faces near-term worry, Japanese turned it into polite social reservation.",
    "clues": [
      "Out of polite _____, she declined the last piece of cake.",
      "Good leaders plan with _____ for future generations."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "遠 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 34,
    "kanji": "無理",
    "jp_reading": "muri",
    "zh_pinyin": "wúlǐ",
    "meaning_en": "JP: impossible or overdoing it; ZH: unreasonable or baseless",
    "relation": "half_friend",
    "fun_fact": "Both convey acting contrary to reason; Japanese extended it to encompass physical impossibility or overtaxing one's physical limits.",
    "clues": [
      "Finishing a thousand-page book in one hour is physically _____.",
      "Making such an _____ demand angered everyone at the table."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "無 contains 灬 (Fire)"
    }
  },
  {
    "id": 35,
    "kanji": "合同",
    "jp_reading": "gōdō",
    "zh_pinyin": "hétong",
    "meaning_en": "JP: joint/combined union; ZH: legal contract",
    "relation": "false_friend",
    "fun_fact": "In Japanese, godo signifies combining forces or joint operations, while in Chinese, hetong is the universal legal term for a binding agreement.",
    "clues": [
      "The two universities launched a _____ research program.",
      "Both companies signed a binding _____ before starting work."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "合 contains 人 (Person)"
    }
  },
  {
    "id": 36,
    "kanji": "風邪",
    "jp_reading": "kaze",
    "zh_pinyin": "fēngxié",
    "meaning_en": "JP: common cold; ZH: pathogenic wind/evil wind",
    "relation": "half_friend",
    "fun_fact": "Traditional Chinese medicine diagnoses cold ailments as evil wind invading the body; Japan adopted the diagnosis as the common word for a cold.",
    "clues": [
      "Bundle up warmly so you don’t catch a _____ in this chilly weather.",
      "Ancient texts blamed sudden chills on an invading _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "風",
      "icon": "🌬️",
      "name": "Wind",
      "position": "whole",
      "breakdown": "風 contains 風 (Wind)"
    }
  },
  {
    "id": 37,
    "kanji": "人形",
    "jp_reading": "ningyō",
    "zh_pinyin": "rénxíng",
    "meaning_en": "JP: doll or puppet; ZH: human figure/shape",
    "relation": "half_friend",
    "fun_fact": "While Chinese uses renxing descriptively for humanoid silhouettes, Japanese uses ningyo specifically for toys, puppets, and miniature figures.",
    "clues": [
      "She arranged her collection of porcelain _____ on the bedroom shelf.",
      "In the fog, they spotted the faint outline of a _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "人 contains 人 (Person)"
    }
  },
  {
    "id": 38,
    "kanji": "皮肉",
    "jp_reading": "hiniku",
    "zh_pinyin": "píròu",
    "meaning_en": "JP: irony/sarcasm; ZH: superficial skin and flesh",
    "relation": "false_friend",
    "fun_fact": "Derived from Zen teaching that skin and flesh represent superficial exterior understanding, Japanese morphed it into stinging satirical wit.",
    "clues": [
      "His remark sounded polite, though everyone caught the sharp _____.",
      "The thorn scratched through the outer layer of _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "月",
      "icon": "🌙",
      "name": "Moon / Body",
      "position": "left",
      "breakdown": "肉 contains 月 (Moon / Body)"
    }
  },
  {
    "id": 39,
    "kanji": "是非",
    "jp_reading": "zehi",
    "zh_pinyin": "shìfēi",
    "meaning_en": "JP: by all means/certainly; ZH: right versus wrong or dispute",
    "relation": "false_friend",
    "fun_fact": "Literally right and wrong; Chinese retains ethical appraisal, whereas Japanese idiomatically transformed it into an enthusiastic insistence.",
    "clues": [
      "If you ever visit Kyoto, you should _____ stop by that garden.",
      "Gossiping about others’ _____ only creates unnecessary drama."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "是",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "是 carries the core character meaning"
    }
  },
  {
    "id": 40,
    "kanji": "経理",
    "jp_reading": "keiri",
    "zh_pinyin": "jīnglǐ",
    "meaning_en": "JP: accounting/bookkeeping; ZH: company manager/director",
    "relation": "false_friend",
    "fun_fact": "In China, jingli is the corporate title for an executive manager, while in Japan, keiri is the internal department balancing financial ledgers.",
    "clues": [
      "The _____ department audited every expense report before tax season.",
      "She was promoted to general _____ of the regional branch."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "経 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 41,
    "kanji": "心中",
    "jp_reading": "shinjū",
    "zh_pinyin": "xīnzhōng",
    "meaning_en": "JP: double suicide or lovers' pact; ZH: deep inside one's heart",
    "relation": "false_friend",
    "fun_fact": "Literally in the heart; in Edo Japan, lovers proved pure inner devotion by pledging mutual suicide pacts, forever changing the Japanese meaning.",
    "clues": [
      "The tragic play ended with the star-crossed lovers’ _____.",
      "She kept her secret hope hidden deep in her _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "心 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 42,
    "kanji": "八百屋",
    "jp_reading": "yaoya",
    "zh_pinyin": "bābǎiwū",
    "meaning_en": "JP: greengrocer; ZH: eight hundred shops",
    "relation": "false_friend",
    "fun_fact": "Yaoya comes from yaoyorozu (innumerable myriad goods), symbolizing a market vendor with hundreds of fresh fruits and vegetables.",
    "clues": [
      "We bought fresh carrots and spinach from the neighborhood _____.",
      "The bustling avenue was lined with nearly _____ along its length."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "八",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "八 carries the core character meaning"
    }
  },
  {
    "id": 43,
    "kanji": "人間",
    "jp_reading": "ningen",
    "zh_pinyin": "rénjiān",
    "meaning_en": "JP: human being; ZH: mortal human world",
    "relation": "half_friend",
    "fun_fact": "In classical Chinese literature, renjian designates the terrestrial realm of mortals rather than an individual person, which is Japanese ningen.",
    "clues": [
      "Every _____ deserves dignity, respect, and basic rights.",
      "Myths describe deities descending into the mortal _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "人 contains 人 (Person)"
    }
  },
  {
    "id": 44,
    "kanji": "得意",
    "jp_reading": "tokui",
    "zh_pinyin": "déyì",
    "meaning_en": "JP: one's specialty or customer; ZH: proud or self-satisfied",
    "relation": "half_friend",
    "fun_fact": "Both stem from attaining one's satisfaction; Japanese further expanded tokui to mean regular commercial patrons who favor your business.",
    "clues": [
      "Baking intricate pastries has always been her greatest _____.",
      "After winning the championship, he smiled with _____ pride."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "意 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 45,
    "kanji": "約束",
    "jp_reading": "yakusoku",
    "zh_pinyin": "yuēshù",
    "meaning_en": "JP: promise or appointment; ZH: restrain/restrict",
    "relation": "half_friend",
    "fun_fact": "In Chinese, yueshu means to restrict or bind behavior, whereas in Japanese, yakusoku highlights the mutual promise binding both parties.",
    "clues": [
      "She kept her _____ to meet her friend at the station at six.",
      "Strict rules _____ employees from sharing confidential files."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "約 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 46,
    "kanji": "案内",
    "jp_reading": "annai",
    "zh_pinyin": "ànnèi",
    "meaning_en": "JP: guidance/tour or invitation; ZH: inside the judicial case",
    "relation": "false_friend",
    "fun_fact": "Originally referring to knowing the inner details of an affair, Japanese turned annai into the standard word for guiding tourists and visitors.",
    "clues": [
      "A friendly volunteer offered us a guided _____ of the museum.",
      "Detectives reviewed all evidence gathered from _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "案 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 47,
    "kanji": "注意",
    "jp_reading": "chūi",
    "zh_pinyin": "zhùyì",
    "meaning_en": "JP: warning, caution, or reprimand; ZH: pay attention to",
    "relation": "half_friend",
    "fun_fact": "While both mean focusing conscious intention, Japanese frequently uses chui as a stern disciplinary scolding or hazard warning.",
    "clues": [
      "The lifeguard blew his whistle to issue a stern _____ to swimmers.",
      "Drivers must pay close _____ to icy patches on the bridge."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "注 contains 氵 (Water)"
    }
  },
  {
    "id": 48,
    "kanji": "趣味",
    "jp_reading": "shumi",
    "zh_pinyin": "qùwèi",
    "meaning_en": "JP: personal hobby; ZH: interesting flavor or amusement",
    "relation": "half_friend",
    "fun_fact": "In Chinese, quwei expresses delightfulness or zest, while Japanese turned it into the standard category for personal leisure hobbies.",
    "clues": [
      "Collecting vintage postcards is his favorite weekend _____.",
      "Her witty stories added great _____ to the dinner conversation."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "走",
      "icon": "🏃",
      "name": "Run / Move",
      "position": "left",
      "breakdown": "趣 contains 走 (Run / Move)"
    }
  },
  {
    "id": 49,
    "kanji": "格好",
    "jp_reading": "kakkō",
    "zh_pinyin": "géhǎo",
    "meaning_en": "JP: personal appearance/shape; ZH: standard good",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kakko describes one's outward style or posture, forming phrases like kakkoii (stylish), which makes little sense directly in Chinese.",
    "clues": [
      "He dressed up in a sharp suit to make a neat _____.",
      "Inspectors approved the batch because its quality was _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "格 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 50,
    "kanji": "結構",
    "jp_reading": "kekkō",
    "zh_pinyin": "jiégòu",
    "meaning_en": "JP: fine/splendid or quite; ZH: physical/abstract structure",
    "relation": "half_friend",
    "fun_fact": "Originally describing the well-balanced construction of an architectural edifice, Japanese evolved it into an expression of satisfactory perfection.",
    "clues": [
      "Thank you for offering more dessert, but I’ve had _____ enough.",
      "Engineers inspected the steel _____ supporting the bridge."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "結 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 51,
    "kanji": "世界",
    "jp_reading": "sekai",
    "zh_pinyin": "shìjiè",
    "meaning_en": "world/universe",
    "relation": "true_friend",
    "fun_fact": "A Buddhist loanword combining time (shi/se) and spatial boundaries (jie/kai), universally shared between both modern languages.",
    "clues": [
      "Astronauts looked down at the blue _____ from orbit.",
      "Astronauts looked down at the blue _____ from orbit."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "世",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "世 carries the core character meaning"
    }
  },
  {
    "id": 52,
    "kanji": "学校",
    "jp_reading": "gakkō",
    "zh_pinyin": "xuéxiào",
    "meaning_en": "school",
    "relation": "true_friend",
    "fun_fact": "Shared classical term used continuously across the Sinosphere to denote educational institutions.",
    "clues": [
      "Students carried backpacks as they walked into the _____ building.",
      "Students carried backpacks as they walked into the _____ building."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "学 contains 子 (Child)"
    }
  },
  {
    "id": 53,
    "kanji": "電話",
    "jp_reading": "denwa",
    "zh_pinyin": "diànhuà",
    "meaning_en": "telephone",
    "relation": "true_friend",
    "fun_fact": "Coined in Japan during the Meiji era as a kanji neologism for telephone, it was subsequently re-imported into modern Chinese.",
    "clues": [
      "She picked up the ringing _____ to answer her mother’s call.",
      "She picked up the ringing _____ to answer her mother’s call."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "雨",
      "icon": "🌧️",
      "name": "Weather / Sky",
      "position": "top",
      "breakdown": "電 contains 雨 (Weather / Sky)"
    }
  },
  {
    "id": 54,
    "kanji": "時間",
    "jp_reading": "jikan",
    "zh_pinyin": "shíjiān",
    "meaning_en": "time/interval",
    "relation": "true_friend",
    "fun_fact": "Used identically in both languages to represent temporal duration and hours.",
    "clues": [
      "Check the clock so we don’t run out of _____ before the train leaves.",
      "Check the clock so we don’t run out of _____ before the train leaves."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "日",
      "icon": "☀️",
      "name": "Sun / Time",
      "position": "left",
      "breakdown": "時 contains 日 (Sun / Time)"
    }
  },
  {
    "id": 55,
    "kanji": "文化",
    "jp_reading": "bunka",
    "zh_pinyin": "wénhuà",
    "meaning_en": "culture/civilization",
    "relation": "true_friend",
    "fun_fact": "Originally meaning transforming people through literature and virtue, it became the established Sino-Japanese translation for Western culture.",
    "clues": [
      "Museums preserve the art, language, and _____ of ancient civilizations.",
      "Museums preserve the art, language, and _____ of ancient civilizations."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "文",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "文 carries the core character meaning"
    }
  },
  {
    "id": 56,
    "kanji": "経済",
    "jp_reading": "keizai",
    "zh_pinyin": "jīngjì",
    "meaning_en": "economy/economics",
    "relation": "true_friend",
    "fun_fact": "Truncated from the classical Chinese idiom keisei saimin (governing the state and relieving the people's suffering) to translate political economy.",
    "clues": [
      "Rising inflation and job growth are major indicators of a nation’s _____.",
      "Rising inflation and job growth are major indicators of a nation’s _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "経 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 57,
    "kanji": "社会",
    "jp_reading": "shakai",
    "zh_pinyin": "shèhuì",
    "meaning_en": "society",
    "relation": "true_friend",
    "fun_fact": "Originally communal altar assemblies in ancient China; inverted and repurposed in Meiji Japan to translate society, then re-adopted into Chinese.",
    "clues": [
      "Laws and schools help maintain order throughout modern _____.",
      "Laws and schools help maintain order throughout modern _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "社 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 58,
    "kanji": "科学",
    "jp_reading": "kagaku",
    "zh_pinyin": "kēxué",
    "meaning_en": "science",
    "relation": "true_friend",
    "fun_fact": "Coined by Japanese scholar Nishi Amane in 1874 to express specialized discipline-based study, becoming standard across East Asia.",
    "clues": [
      "Advances in _____ led to new vaccines and space exploration.",
      "Advances in _____ led to new vaccines and space exploration."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "学 contains 子 (Child)"
    }
  },
  {
    "id": 59,
    "kanji": "歴史",
    "jp_reading": "rekishi",
    "zh_pinyin": "lìshǐ",
    "meaning_en": "history",
    "relation": "true_friend",
    "fun_fact": "Both characters date back millennia in Chinese texts to document passed calendars and chroniclers, remaining identical in meaning.",
    "clues": [
      "Ancient ruins offer clues about the _____ of early empires.",
      "Ancient ruins offer clues about the _____ of early empires."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "歴",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "歴 carries the core character meaning"
    }
  },
  {
    "id": 60,
    "kanji": "音楽",
    "jp_reading": "ongaku",
    "zh_pinyin": "yīnyuè",
    "meaning_en": "music",
    "relation": "true_friend",
    "fun_fact": "Literally organized tone and joyous harmony; found in ancient texts like the Book of Rites and shared without semantic drift.",
    "clues": [
      "The orchestra rehearsed classical _____ for tonight’s concert.",
      "The orchestra rehearsed classical _____ for tonight’s concert."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "楽 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 61,
    "kanji": "旅行",
    "jp_reading": "ryokō",
    "zh_pinyin": "lǚxíng",
    "meaning_en": "travel/journey",
    "relation": "true_friend",
    "fun_fact": "Used across East Asia to represent travel, combining military dispatch encampment (lu) with journeying forward (xing).",
    "clues": [
      "They packed their suitcases for a two-week _____ across Europe.",
      "They packed their suitcases for a two-week _____ across Europe."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "旅",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "旅 carries the core character meaning"
    }
  },
  {
    "id": 62,
    "kanji": "運動",
    "jp_reading": "undō",
    "zh_pinyin": "yùndòng",
    "meaning_en": "physical exercise or campaign",
    "relation": "true_friend",
    "fun_fact": "Both languages use this term identically for both physical athletic sports and socio-political grassroots movements.",
    "clues": [
      "Doctors recommend thirty minutes of daily _____ to stay healthy.",
      "Doctors recommend thirty minutes of daily _____ to stay healthy."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "運 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 63,
    "kanji": "病院",
    "jp_reading": "byōin",
    "zh_pinyin": "bìngyuàn",
    "meaning_en": "hospital",
    "relation": "true_friend",
    "fun_fact": "A compound combining sickness and institutional hall, shared universally across Chinese and Japanese medical systems.",
    "clues": [
      "Ambulances rushed the injured patients to the nearest _____.",
      "Ambulances rushed the injured patients to the nearest _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "疒",
      "icon": "🏥",
      "name": "Sickness",
      "position": "top",
      "breakdown": "病 contains 疒 (Sickness)"
    }
  },
  {
    "id": 64,
    "kanji": "警察",
    "jp_reading": "keisatsu",
    "zh_pinyin": "jǐngchá",
    "meaning_en": "police",
    "relation": "true_friend",
    "fun_fact": "A Meiji Japanese administrative coinage derived from watchful observation that was adopted wholesale into modern Chinese law enforcement.",
    "clues": [
      "Officers from the local _____ patrolled the neighborhood after dark.",
      "Officers from the local _____ patrolled the neighborhood after dark."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "警 contains 言 (Speech)"
    }
  },
  {
    "id": 65,
    "kanji": "銀行",
    "jp_reading": "ginkō",
    "zh_pinyin": "yínháng",
    "meaning_en": "bank/financial institution",
    "relation": "true_friend",
    "fun_fact": "Formed in Japan combining silver (gin) with mercantile guild (ko/hang), becoming the standard banking term throughout the Sinosphere.",
    "clues": [
      "She visited the _____ to deposit her paycheck into savings.",
      "She visited the _____ to deposit her paycheck into savings."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "钅",
      "icon": "🪙",
      "name": "Metal",
      "position": "left",
      "breakdown": "銀 contains 钅 (Metal)"
    }
  },
  {
    "id": 66,
    "kanji": "平和",
    "jp_reading": "heiwa",
    "zh_pinyin": "pínghé",
    "meaning_en": "peace/harmony",
    "relation": "true_friend",
    "fun_fact": "In Chinese, both heping and pinghe are used, with pinghe emphasizing tranquil mildness, whereas Japanese standardized heiwa for geopolitical peace.",
    "clues": [
      "After years of conflict, both nations signed a treaty for lasting _____.",
      "After years of conflict, both nations signed a treaty for lasting _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "平",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "平 carries the core character meaning"
    }
  },
  {
    "id": 67,
    "kanji": "自然",
    "jp_reading": "shizen",
    "zh_pinyin": "zìrán",
    "meaning_en": "nature/natural",
    "relation": "true_friend",
    "fun_fact": "Originally a philosophical Daoist term meaning of its own accord, it was adapted to translate the Western physical concept of nature.",
    "clues": [
      "Hiking through untouched forests lets you appreciate raw _____.",
      "Hiking through untouched forests lets you appreciate raw _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "然 contains 灬 (Fire)"
    }
  },
  {
    "id": 68,
    "kanji": "態度",
    "jp_reading": "taido",
    "zh_pinyin": "tàidu",
    "meaning_en": "attitude/bearing",
    "relation": "true_friend",
    "fun_fact": "Both languages use this word to evaluate both physical body demeanor and psychological posture toward circumstances.",
    "clues": [
      "Maintaining a positive _____ helps teams overcome tough setbacks.",
      "Maintaining a positive _____ helps teams overcome tough setbacks."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "態 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 69,
    "kanji": "成功",
    "jp_reading": "seikō",
    "zh_pinyin": "chénggōng",
    "meaning_en": "success/achievement",
    "relation": "true_friend",
    "fun_fact": "A perfectly identical compound dating back to antiquity meaning achieving accomplishment.",
    "clues": [
      "Years of hard work finally led to the startup’s _____.",
      "Years of hard work finally led to the startup’s _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "力",
      "icon": "💪",
      "name": "Power / Effort",
      "position": "left",
      "breakdown": "功 contains 力 (Power / Effort)"
    }
  },
  {
    "id": 70,
    "kanji": "簡単",
    "jp_reading": "kantan",
    "zh_pinyin": "jiǎndān",
    "meaning_en": "simple/uncomplicated",
    "relation": "true_friend",
    "fun_fact": "Combining bamboo tally strip (jian) and single slip (dan), signifying brevity and ease across both cultures.",
    "clues": [
      "The instructions were so _____ that even a beginner finished quickly.",
      "The instructions were so _____ that even a beginner finished quickly."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "竹",
      "icon": "🎋",
      "name": "Bamboo",
      "position": "top",
      "breakdown": "簡 contains 竹 (Bamboo)"
    }
  },
  {
    "id": 71,
    "kanji": "留守",
    "jp_reading": "rusu",
    "zh_pinyin": "liúshǒu",
    "meaning_en": "JP: away from home / absent; ZH: stay behind to guard",
    "relation": "false_friend",
    "fun_fact": "In classical Chinese, liushou meant remaining behind to defend a post while the master was away, but in Japanese, the meaning inverted to focus on the person being away.",
    "clues": [
      "Nobody answered the doorbell because everyone was _____ for the weekend.",
      "Two soldiers were ordered to _____ and guard the supply camp."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "留",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "留 carries the core character meaning"
    }
  },
  {
    "id": 72,
    "kanji": "餅",
    "jp_reading": "mochi",
    "zh_pinyin": "bǐng",
    "meaning_en": "JP: pounded glutinous rice cake; ZH: wheat flatbread / pancake",
    "relation": "false_friend",
    "fun_fact": "In China, bing denotes flat wheat-flour foods like scallion pancakes, whereas in Japan, mochi refers exclusively to dense pounded glutinous rice cakes.",
    "clues": [
      "Families pounded steamed sticky rice into chewy _____ for New Year.",
      "Street vendors flipped crispy scallion _____ on a hot griddle."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "飠",
      "icon": "🍜",
      "name": "Food",
      "position": "left",
      "breakdown": "餅 contains 飠 (Food)"
    }
  },
  {
    "id": 73,
    "kanji": "結束",
    "jp_reading": "kessoku",
    "zh_pinyin": "jiéshù",
    "meaning_en": "JP: solidarity / banding together; ZH: conclude / finish",
    "relation": "false_friend",
    "fun_fact": "Literally tying a bundle; Japanese took it metaphorically as people uniting firmly together, while Chinese used the binding of a bundle to denote bringing an affair to a close.",
    "clues": [
      "The teammates showed strong _____ by standing up for one another.",
      "The audience applauded once the speech came to its _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "結 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 74,
    "kanji": "挨拶",
    "jp_reading": "aisatsu",
    "zh_pinyin": "áizā",
    "meaning_en": "JP: greeting / polite salutation; ZH: suffer beating / endure scolding",
    "relation": "false_friend",
    "fun_fact": "Originating as a Zen dialogue term testing a disciple's enlightenment, it became daily pleasant greetings in Japan, whereas the individual characters in Chinese mean to endure physical abuse.",
    "clues": [
      "Neighbors exchanged a cheerful morning _____ across the fence.",
      "He expected a harsh _____ from his boss for arriving late."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "扌",
      "icon": "✋",
      "name": "Hand",
      "position": "left",
      "breakdown": "挨 contains 扌 (Hand)"
    }
  },
  {
    "id": 75,
    "kanji": "人参",
    "jp_reading": "ninjin",
    "zh_pinyin": "rénshēn",
    "meaning_en": "JP: orange carrot; ZH: ginseng root",
    "relation": "false_friend",
    "fun_fact": "When carrots were introduced to Japan, their root resembled medicinal ginseng, so the name stuck to carrots, requiring modern Japanese to call true ginseng otane-ninjin or korai-ninjin.",
    "clues": [
      "She chopped bright orange _____ to simmer in the beef stew.",
      "The herbalist brewed a tonic from aged mountain _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "人 contains 人 (Person)"
    }
  },
  {
    "id": 76,
    "kanji": "大根",
    "jp_reading": "daikon",
    "zh_pinyin": "dàgēn",
    "meaning_en": "JP: giant white radish; ZH: big root",
    "relation": "false_friend",
    "fun_fact": "Literally big root; in Japanese it is the staple winter vegetable Raphanus sativus, while in Chinese it is simply an adjective-noun description of any thick plant root.",
    "clues": [
      "Grated white _____ is often served alongside grilled fish.",
      "The old oak tree’s thick _____ cracked the stone sidewalk."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "大",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "大 carries the core character meaning"
    }
  },
  {
    "id": 77,
    "kanji": "汽水",
    "jp_reading": "kisui",
    "zh_pinyin": "qìshuǐ",
    "meaning_en": "JP: brackish water; ZH: carbonated soft drink / soda",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kisui is a technical ecological term for the mix of fresh and sea water where rivers meet the sea, whereas in Chinese it is the everyday word for soda.",
    "clues": [
      "Eels thrive in the _____ where freshwater rivers meet the salty sea.",
      "She ordered an ice-cold lemon _____ with her burger."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "汽 contains 氵 (Water)"
    }
  },
  {
    "id": 78,
    "kanji": "金玉",
    "jp_reading": "kintama",
    "zh_pinyin": "jīnyù",
    "meaning_en": "JP: testicles; ZH: gold and jade / treasured gems",
    "relation": "false_friend",
    "fun_fact": "In Chinese, jinyu signifies supreme elegance, wealth, and moral purity, while in colloquial Japanese, kintama bluntly refers to male anatomy.",
    "clues": [
      "A stray soccer ball struck him squarely in the _____.",
      "The royal treasury displayed priceless ornaments of _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "金",
      "icon": "🪙",
      "name": "Metal / Gold",
      "position": "whole",
      "breakdown": "金 contains 金 (Metal / Gold)"
    }
  },
  {
    "id": 79,
    "kanji": "無法",
    "jp_reading": "muhō",
    "zh_pinyin": "wúfǎ",
    "meaning_en": "JP: outrageous / lawless; ZH: unable to / no way",
    "relation": "false_friend",
    "fun_fact": "In Japanese, muho denotes brazen unlawful conduct, whereas in Chinese, wufa is a mundane grammatical modal verb meaning to have no way of doing something.",
    "clues": [
      "The outlaw’s _____ behavior shocked the entire town.",
      "Due to heavy fog, flights were _____ to take off on time."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "無 contains 灬 (Fire)"
    }
  },
  {
    "id": 80,
    "kanji": "油断",
    "jp_reading": "yudan",
    "zh_pinyin": "yóuduàn",
    "meaning_en": "JP: carelessness / letting guard down; ZH: oil cut off / interruption of oil",
    "relation": "false_friend",
    "fun_fact": "Japanese legend traces yudan to Buddhist monks letting the oil lamp dry out during meditation, making it synonymous with fatal negligence, whereas Chinese reads it literally.",
    "clues": [
      "One moment of _____ cost the chess champion the entire match.",
      "A sudden _____ forced the factory generators to shut down."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "油 contains 氵 (Water)"
    }
  },
  {
    "id": 81,
    "kanji": "丈夫",
    "jp_reading": "jōbu",
    "zh_pinyin": "zhàngfu",
    "meaning_en": "JP: sturdy / robust / durable; ZH: husband",
    "relation": "false_friend",
    "fun_fact": "In ancient China, zhangfu was an adult man; in Chinese it evolved into the spouse term husband, while Japanese retained the physical association of male strength to mean durable or healthy.",
    "clues": [
      "This canvas backpack is so _____ that it lasts for decades.",
      "She introduced her _____ to her former college classmates."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "夫 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 82,
    "kanji": "痴漢",
    "jp_reading": "chikan",
    "zh_pinyin": "chīhàn",
    "meaning_en": "JP: commuter train groper / molester; ZH: foolish man / lovestruck fool",
    "relation": "false_friend",
    "fun_fact": "In Chinese literature, chihan is an affectionate or pitying term for an obsessed romantic, but in modern Japanese law and society, chikan denotes a public sexual harasser.",
    "clues": [
      "Transit police arrested a _____ on the crowded morning subway.",
      "Poets wrote of a _____ hopelessly enchanted by the moon."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "疒",
      "icon": "🏥",
      "name": "Sickness",
      "position": "top",
      "breakdown": "痴 contains 疒 (Sickness)"
    }
  },
  {
    "id": 83,
    "kanji": "焼餅",
    "jp_reading": "yakimochi",
    "zh_pinyin": "shāobǐng",
    "meaning_en": "JP: romantic jealousy; ZH: baked sesame flatbread",
    "relation": "false_friend",
    "fun_fact": "In Japan, yakimochi is a pun on yaku (to burn / be jealous) and toasted rice cake, leading to idioms like yakimochi o yaku (to be jealous), which sounds like baking bread in Chinese.",
    "clues": [
      "He felt a pang of _____ seeing his partner laugh with an old flame.",
      "They bought warm sesame _____ from the bakery stall."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "火",
      "icon": "🔥",
      "name": "Fire",
      "position": "left",
      "breakdown": "焼 contains 火 (Fire)"
    }
  },
  {
    "id": 84,
    "kanji": "風船",
    "jp_reading": "fūsen",
    "zh_pinyin": "fēngchuán",
    "meaning_en": "JP: rubber toy balloon; ZH: sailboat / wind boat",
    "relation": "false_friend",
    "fun_fact": "Literally wind boat; in Edo Japan it originally referred to hot air aerostats before shrinking to ordinary rubber balloons, whereas in Chinese it historically meant wind-driven watercraft.",
    "clues": [
      "A colorful helium _____ floated up toward the ceiling.",
      "Sailors hoisted the canvas sail to launch the wooden _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "風",
      "icon": "🌬️",
      "name": "Wind",
      "position": "whole",
      "breakdown": "風 contains 風 (Wind)"
    }
  },
  {
    "id": 85,
    "kanji": "喧嘩",
    "jp_reading": "kenka",
    "zh_pinyin": "xuānhuá",
    "meaning_en": "JP: physical brawl or heated quarrel; ZH: loud hubbub / clamor",
    "relation": "false_friend",
    "fun_fact": "In Chinese, xuanhua describes an auditory disturbance such as an unruly crowd talking loudly, while in Japanese, kenka escalated into actual violent fighting or serious verbal disputes.",
    "clues": [
      "The two rivals got into a loud _____ outside the tavern.",
      "The _____ of the crowded marketplace echoed down the street."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "喧 contains 口 (Mouth)"
    }
  },
  {
    "id": 86,
    "kanji": "機嫌",
    "jp_reading": "kigen",
    "zh_pinyin": "jīxián",
    "meaning_en": "JP: mood / temper / state of mind; ZH: suspicion / animosity",
    "relation": "false_friend",
    "fun_fact": "Originating from avoiding Buddhist transgressions that arouse public dislike, Japanese shifted the word into asking about another's daily wellness or emotional state.",
    "clues": [
      "She woke up in a cheerful _____ after receiving good news.",
      "To avoid _____, the committee recused anyone with ties to the bidder."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "機 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 87,
    "kanji": "苦情",
    "jp_reading": "kujō",
    "zh_pinyin": "kǔqíng",
    "meaning_en": "JP: consumer complaint / objection; ZH: hard plight / bitter circumstances",
    "relation": "false_friend",
    "fun_fact": "In Chinese, kuqing evokes deep personal sorrow and tragic life difficulties, whereas Japanese business uses kujo for formal customer grievances and product complaints.",
    "clues": [
      "The customer called support to file a formal _____ about the late delivery.",
      "Villagers shared stories of their _____ during the harsh drought."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "艹",
      "icon": "🌿",
      "name": "Plant / Herb",
      "position": "top",
      "breakdown": "苦 contains 艹 (Plant / Herb)"
    }
  },
  {
    "id": 88,
    "kanji": "清楚",
    "jp_reading": "seiso",
    "zh_pinyin": "qīngchǔ",
    "meaning_en": "JP: modest / neat / graceful; ZH: clear / distinct",
    "relation": "false_friend",
    "fun_fact": "In Chinese, qingchu describes legibility or clarity of perception, while in Japanese, seiso describes a woman's pure, refined, and understated personal aesthetic.",
    "clues": [
      "Her neat blouse and modest manner gave her a _____ appearance.",
      "Write your address in _____ handwriting so the mail carrier can read it."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "清 contains 氵 (Water)"
    }
  },
  {
    "id": 89,
    "kanji": "出頭",
    "jp_reading": "shuttō",
    "zh_pinyin": "chūtóu",
    "meaning_en": "JP: surrendering to police / appearing in court; ZH: stand out / make good in life",
    "relation": "false_friend",
    "fun_fact": "In Chinese, chutou means rising above the crowd and finding success, whereas in Japanese, shutto almost exclusively means turning oneself into authorities or showing up under legal summons.",
    "clues": [
      "After seeing the warrant, the suspect agreed to _____ at the station.",
      "Through years of persistence, she managed to _____ in her field."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "出",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "出 carries the core character meaning"
    }
  },
  {
    "id": 90,
    "kanji": "仲間",
    "jp_reading": "nakama",
    "zh_pinyin": "zhòngjiān",
    "meaning_en": "JP: comrade / teammate / clique; ZH: in the middle of / among",
    "relation": "false_friend",
    "fun_fact": "In Chinese, zhongjian indicates spatial position in between objects, whereas in Japanese, nakama grew out of Edo trade guilds into close personal companionship.",
    "clues": [
      "He celebrated the victory alongside every loyal _____ on his squad.",
      "A small wooden table stood right in the _____ of the two chairs."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "仲 contains 亻 (Person)"
    }
  },
  {
    "id": 91,
    "kanji": "写真",
    "jp_reading": "shashin",
    "zh_pinyin": "xiězhēn",
    "meaning_en": "JP: photograph; ZH: portrait / realistic depiction / glamour photo shoot",
    "relation": "half_friend",
    "fun_fact": "Literally copying reality; in ancient China it meant painting lifelike human portraits, which Japan adopted to name camera photography in the 19th century.",
    "clues": [
      "She framed a black-and-white _____ of her grandparents on the desk.",
      "The artist painted a lifelike _____ capturing the subject’s gaze."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "写",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "写 carries the core character meaning"
    }
  },
  {
    "id": 92,
    "kanji": "荷物",
    "jp_reading": "nimotsu",
    "zh_pinyin": "hèwù",
    "meaning_en": "JP: baggage / luggage / package; ZH: commercial freight / payload",
    "relation": "half_friend",
    "fun_fact": "In Japanese, nimotsu covers personal everyday suitcases and mail parcels, whereas Chinese hewu leans toward commercial cargo transport.",
    "clues": [
      "Travelers checked their heavy _____ at the airline counter.",
      "Freight trains hauled tons of commercial _____ across the border."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "荷",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "荷 carries the core character meaning"
    }
  },
  {
    "id": 93,
    "kanji": "家族",
    "jp_reading": "kazoku",
    "zh_pinyin": "jiāzú",
    "meaning_en": "JP: immediate household family; ZH: extended clan / lineage",
    "relation": "half_friend",
    "fun_fact": "In Japanese, kazoku usually specifies the nuclear family living under one roof, whereas Chinese jiazu evokes multi-generational lineage clans and ancestral heritage.",
    "clues": [
      "All four members of the immediate _____ ate dinner together.",
      "Genealogists traced the noble _____ back twelve generations."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "家 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 94,
    "kanji": "親友",
    "jp_reading": "shinyū",
    "zh_pinyin": "qīnyǒu",
    "meaning_en": "JP: best friend / bosom buddy; ZH: relatives and friends collectively",
    "relation": "half_friend",
    "fun_fact": "In Chinese, qinyou is a collective compound blending qinqi (relatives) and pengyou (friends), while in Japanese, shinyu is reserved for one's closest personal confidant.",
    "clues": [
      "She confided her biggest secret to her childhood _____.",
      "Cards were mailed out to invite all _____ to the banquet."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "親",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "親 carries the core character meaning"
    }
  },
  {
    "id": 95,
    "kanji": "演出",
    "jp_reading": "enshutsu",
    "zh_pinyin": "yǎnchū",
    "meaning_en": "JP: stage or film directing; ZH: theatrical performance / show",
    "relation": "half_friend",
    "fun_fact": "In Chinese, yanchu is the physical act of performing on stage, while Japanese enshutsu specifically highlights the directorial vision behind a production.",
    "clues": [
      "The theater praised his brilliant _____ of the classic play.",
      "Tickets sold out for tonight’s live stage _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "演 contains 氵 (Water)"
    }
  },
  {
    "id": 96,
    "kanji": "発表",
    "jp_reading": "happyō",
    "zh_pinyin": "fābiǎo",
    "meaning_en": "JP: academic or public presentation; ZH: publish / air opinions",
    "relation": "half_friend",
    "fun_fact": "While both mean making something known outward, Japanese students and researchers constantly do happyo in the sense of oral presentations.",
    "clues": [
      "Each student gave a ten-minute slide _____ in front of the class.",
      "The scientist decided to _____ her findings in an academic journal."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "発",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "発 carries the core character meaning"
    }
  },
  {
    "id": 97,
    "kanji": "差別",
    "jp_reading": "sabetsu",
    "zh_pinyin": "chābié",
    "meaning_en": "JP: social discrimination / prejudice; ZH: variance / disparity",
    "relation": "half_friend",
    "fun_fact": "In Chinese, chabie neutrally describes factual differences between two quantities, whereas Japanese sabetsu carry a heavy connotation of unfair social bias.",
    "clues": [
      "Laws were passed to end unfair _____ in housing and hiring.",
      "There is a noticeable _____ in temperature between day and night."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "刀",
      "icon": "⚔️",
      "name": "Blade / Cut",
      "position": "left",
      "breakdown": "別 contains 刀 (Blade / Cut)"
    }
  },
  {
    "id": 98,
    "kanji": "道具",
    "jp_reading": "dōgu",
    "zh_pinyin": "dàojù",
    "meaning_en": "JP: household tool / implement; ZH: stage prop / theatrical accessory",
    "relation": "half_friend",
    "fun_fact": "Originally Buddhist utensils assisting enlightenment, Chinese narrowed daoju down to theatrical stage props, while Japanese expanded dogu to all physical hand tools.",
    "clues": [
      "A carpenter keeps hammers, saws, and every _____ neatly on the wall.",
      "Stagehands arranged every _____ on set before the curtain rose."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "道 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 99,
    "kanji": "夢中",
    "jp_reading": "muchū",
    "zh_pinyin": "mèngzhōng",
    "meaning_en": "JP: engrossed / head over heels; ZH: inside a dream",
    "relation": "half_friend",
    "fun_fact": "Literally inside a dream; Chinese uses it literally for dreams during sleep, while Japanese developed it into waking obsession with a hobby or passion.",
    "clues": [
      "He was so _____ in his video game that he didn’t hear the phone.",
      "In her _____, she was flying effortlessly above the clouds."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "夢",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "夢 carries the core character meaning"
    }
  },
  {
    "id": 100,
    "kanji": "浮気",
    "jp_reading": "uwaki",
    "zh_pinyin": "fúqì",
    "meaning_en": "JP: extramarital affair / cheating; ZH: superficial floating air / frivolity",
    "relation": "half_friend",
    "fun_fact": "Originating as an adjective for an unsteady, drifting mind, Japanese focused uwaki specifically onto romantic infidelity.",
    "clues": [
      "Their marriage ended after she discovered his secret _____.",
      "Critics dismissed the trend as hollow, passing _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "浮 contains 氵 (Water)"
    }
  },
  {
    "id": 101,
    "kanji": "覚悟",
    "jp_reading": "kakugo",
    "zh_pinyin": "juéwù",
    "meaning_en": "JP: mental preparedness for the worst; ZH: philosophical awareness / awakening",
    "relation": "half_friend",
    "fun_fact": "In Buddhist terminology, both meant achieving spiritual awakening, but modern Japanese hardened kakugo into bracing oneself for sacrifice or danger.",
    "clues": [
      "Climbing the icy peak requires firm _____ for extreme danger.",
      "Meditation brought the monk a sudden moment of spiritual _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "忄",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "left",
      "breakdown": "悟 contains 忄 (Heart / Mind)"
    }
  },
  {
    "id": 102,
    "kanji": "交代",
    "jp_reading": "kōtai",
    "zh_pinyin": "jiāodài",
    "meaning_en": "JP: shift relief / substitution; ZH: handover / explain / confess",
    "relation": "half_friend",
    "fun_fact": "While both stem from alternating roles, Chinese jiaodai often carries the imperative of answering to superiors or confessing errors.",
    "clues": [
      "Night-shift nurses arrived at seven to _____ with the day staff.",
      "The manager asked him to _____ the project details before leaving."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "交",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "交 carries the core character meaning"
    }
  },
  {
    "id": 103,
    "kanji": "宿題",
    "jp_reading": "shukudai",
    "zh_pinyin": "xiùtí",
    "meaning_en": "JP: school homework; ZH: long-pending question / historical unresolved issue",
    "relation": "half_friend",
    "fun_fact": "Literally an old topic staying overnight; Chinese diplomats use it for long-standing territorial disputes, while Japanese schoolkids dread it as nightly homework.",
    "clues": [
      "Kids finished their math _____ before turning on the television.",
      "Border disputes remained an unresolved _____ between the two states."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "宿 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 104,
    "kanji": "講義",
    "jp_reading": "kōgi",
    "zh_pinyin": "jiǎngyì",
    "meaning_en": "JP: university classroom lecture; ZH: printed lecture notes / study brochure",
    "relation": "half_friend",
    "fun_fact": "In Japan, kogi is the verbal lecture delivered by a professor, while Chinese historically designated the printed pamphlet or handout summarizing the course.",
    "clues": [
      "Over two hundred students attended the professor’s morning _____.",
      "Students highlighted key formulas in their printed _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "講 contains 言 (Speech)"
    }
  },
  {
    "id": 105,
    "kanji": "映画",
    "jp_reading": "eiga",
    "zh_pinyin": "yìnghuà",
    "meaning_en": "JP: motion picture / film; ZH: reflected picture (archaic for cinema)",
    "relation": "half_friend",
    "fun_fact": "Japan popularized eiga as moving pictures projected with light, which was used in early Republican China before being largely superseded by dianying (electric shadow).",
    "clues": [
      "They bought popcorn before watching the new action _____.",
      "Early posters advertised the silent _____ at the downtown theater."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "日",
      "icon": "☀️",
      "name": "Sun / Time",
      "position": "left",
      "breakdown": "映 contains 日 (Sun / Time)"
    }
  },
  {
    "id": 106,
    "kanji": "外人",
    "jp_reading": "gaijin",
    "zh_pinyin": "wàirén",
    "meaning_en": "JP: foreign national; ZH: stranger / someone outside the inner circle",
    "relation": "half_friend",
    "fun_fact": "In Chinese, wairen is anyone unrelated or outside a private group, while Japanese gaijin became the standard colloquial term for a non-Japanese foreigner.",
    "clues": [
      "Tourists asking for directions are easy to spot as a _____.",
      "Family secrets were never discussed in front of an _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "人 contains 人 (Person)"
    }
  },
  {
    "id": 107,
    "kanji": "算数",
    "jp_reading": "sansū",
    "zh_pinyin": "suànshù",
    "meaning_en": "JP: elementary school mathematics; ZH: count / hold valid / elementary arithmetic",
    "relation": "half_friend",
    "fun_fact": "Japanese elementary schools partition mathematics into sansu for young children and sugaku for secondary school, while Chinese also uses suanshu idiomatically for keeping one's word.",
    "clues": [
      "Second-graders practiced addition and subtraction in _____ class.",
      "A verbal promise only counts if you make your word _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "竹",
      "icon": "🎋",
      "name": "Bamboo",
      "position": "top",
      "breakdown": "算 contains 竹 (Bamboo)"
    }
  },
  {
    "id": 108,
    "kanji": "郵便",
    "jp_reading": "yūbin",
    "zh_pinyin": "yóubiàn",
    "meaning_en": "JP: postal mail service; ZH: convenient mail delivery",
    "relation": "half_friend",
    "fun_fact": "Coined during the early Meiji postal modernization led by Maejima Hisoka, combining ancient relay courier stations (yu) with convenience (bin).",
    "clues": [
      "Drop the stamped postcard into the red _____ box on the corner.",
      "Express _____ ensured the documents arrived the next morning."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "便 contains 亻 (Person)"
    }
  },
  {
    "id": 109,
    "kanji": "不審",
    "jp_reading": "fushin",
    "zh_pinyin": "bùshěn",
    "meaning_en": "JP: suspicious / fishy; ZH: not prudent / without careful examination",
    "relation": "half_friend",
    "fun_fact": "In Japanese, fushinsha refers to a suspicious person lurking around, while in Chinese, bushen retains its literal root of lacking careful deliberation.",
    "clues": [
      "Guards stopped a _____ stranger loitering near the back gate.",
      "Signing the contract without reading it was rather _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "不",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "不 carries the core character meaning"
    }
  },
  {
    "id": 110,
    "kanji": "乞食",
    "jp_reading": "kojiki",
    "zh_pinyin": "qǐshí",
    "meaning_en": "JP: street beggar; ZH: Buddhist monastic alms begging",
    "relation": "half_friend",
    "fun_fact": "A holy Buddhist practice of wandering monks seeking food offerings that degraded in colloquial Japanese into a derogatory term for an impoverished beggar.",
    "clues": [
      "A ragged _____ sat beside the bridge asking passersby for spare change.",
      "Monks walked silently through town with bowls for daily _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "食",
      "icon": "🍜",
      "name": "Food",
      "position": "whole",
      "breakdown": "食 contains 食 (Food)"
    }
  },
  {
    "id": 111,
    "kanji": "反省",
    "jp_reading": "hansei",
    "zh_pinyin": "fǎnxǐng",
    "meaning_en": "self-reflection / introspection",
    "relation": "true_friend",
    "fun_fact": "Tracing back to Confucius' disciple Zengzi examining himself three times daily, both cultures value hansei deeply in education and ethics.",
    "clues": [
      "Quiet _____ helps you learn from mistakes and improve next time.",
      "Quiet _____ helps you learn from mistakes and improve next time."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "省 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 112,
    "kanji": "看板",
    "jp_reading": "kanban",
    "zh_pinyin": "kànbǎn",
    "meaning_en": "signboard / billboard",
    "relation": "true_friend",
    "fun_fact": "Literally look board; it went from traditional shop signs to worldwide fame through the Toyota Just-In-Time manufacturing system named Kanban.",
    "clues": [
      "A brightly lit _____ above the shop entrance announced the bakery.",
      "A brightly lit _____ above the shop entrance announced the bakery."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "看 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 113,
    "kanji": "雑談",
    "jp_reading": "zatsudan",
    "zh_pinyin": "zádán",
    "meaning_en": "idle chat / small talk",
    "relation": "true_friend",
    "fun_fact": "Combining miscellaneous and conversation, both cultures use it to describe friendly, low-stakes chatting before business meetings.",
    "clues": [
      "Coworkers enjoyed five minutes of friendly _____ by the coffee machine.",
      "Coworkers enjoyed five minutes of friendly _____ by the coffee machine."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "談 contains 言 (Speech)"
    }
  },
  {
    "id": 114,
    "kanji": "昆虫",
    "jp_reading": "konchū",
    "zh_pinyin": "kūnchóng",
    "meaning_en": "insect",
    "relation": "true_friend",
    "fun_fact": "Standard scientific classification shared seamlessly across both writing systems to represent all hexapods.",
    "clues": [
      "Beetles, butterflies, and ants are all six-legged _____.",
      "Beetles, butterflies, and ants are all six-legged _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "昆",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "昆 carries the core character meaning"
    }
  },
  {
    "id": 115,
    "kanji": "植物",
    "jp_reading": "shokubutsu",
    "zh_pinyin": "zhíwù",
    "meaning_en": "plant / flora",
    "relation": "true_friend",
    "fun_fact": "Literally planted things; adopted as an East Asian botanical translation for vegetation and flora during 19th-century educational standardization.",
    "clues": [
      "Water and sunlight help every green _____ grow in the garden.",
      "Water and sunlight help every green _____ grow in the garden."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "植",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "植 carries the core character meaning"
    }
  },
  {
    "id": 116,
    "kanji": "動物",
    "jp_reading": "dōbutsu",
    "zh_pinyin": "dòngwù",
    "meaning_en": "animal / fauna",
    "relation": "true_friend",
    "fun_fact": "Literally moving things; the universal companion to botanical shokubutsu/zhiwu across all Sino-character educational curricula.",
    "clues": [
      "Lions, elephants, and dolphins are fascinating wild _____.",
      "Lions, elephants, and dolphins are fascinating wild _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "力",
      "icon": "💪",
      "name": "Power / Effort",
      "position": "left",
      "breakdown": "動 contains 力 (Power / Effort)"
    }
  },
  {
    "id": 117,
    "kanji": "宇宙",
    "jp_reading": "uchū",
    "zh_pinyin": "yǔzhòu",
    "meaning_en": "universe / cosmos / outer space",
    "relation": "true_friend",
    "fun_fact": "Dating back to the Huainanzi, where yu defined all spatial dimensions and zhou defined all temporal dimensions from past to present.",
    "clues": [
      "Billions of galaxies stretch across the vast observable _____.",
      "Billions of galaxies stretch across the vast observable _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "宇",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "宇 carries the core character meaning"
    }
  },
  {
    "id": 118,
    "kanji": "太陽",
    "jp_reading": "taiyō",
    "zh_pinyin": "tàiyáng",
    "meaning_en": "sun",
    "relation": "true_friend",
    "fun_fact": "In Daoist cosmology, taiyang represents the supreme manifestation of Yang energy, becoming the universal word for the central star of our solar system.",
    "clues": [
      "At noon, the bright _____ shone directly overhead in a clear sky.",
      "At noon, the bright _____ shone directly overhead in a clear sky."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "太",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "太 carries the core character meaning"
    }
  },
  {
    "id": 119,
    "kanji": "地震",
    "jp_reading": "jishin",
    "zh_pinyin": "dìzhèn",
    "meaning_en": "earthquake",
    "relation": "true_friend",
    "fun_fact": "Literally earth tremor; centuries of shared seismic geography in the Pacific Rim made this term identically vital to both nations.",
    "clues": [
      "Shelves rattled and chandeliers swayed during the sudden _____.",
      "Shelves rattled and chandeliers swayed during the sudden _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "土",
      "icon": "🌍",
      "name": "Earth / Ground",
      "position": "left",
      "breakdown": "地 contains 土 (Earth / Ground)"
    }
  },
  {
    "id": 120,
    "kanji": "台風",
    "jp_reading": "taifū",
    "zh_pinyin": "táifēng",
    "meaning_en": "typhoon / tropical cyclone",
    "relation": "true_friend",
    "fun_fact": "Its etymology represents a fascinating circular borrowing among Cantonese tai-fung, Arabic tufan, and English typhoon, standardized into identical kanji.",
    "clues": [
      "Coastal residents boarded up windows ahead of the approaching _____.",
      "Coastal residents boarded up windows ahead of the approaching _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "風",
      "icon": "🌬️",
      "name": "Wind",
      "position": "whole",
      "breakdown": "風 contains 風 (Wind)"
    }
  },
  {
    "id": 121,
    "kanji": "法律",
    "jp_reading": "hōritsu",
    "zh_pinyin": "fǎlǜ",
    "meaning_en": "law / statutes",
    "relation": "true_friend",
    "fun_fact": "Coupling religious and moral standards with penal codes, this legal binomial dates back to the Qin and Tang dynastic legal codes.",
    "clues": [
      "Citizens must obey the _____ passed by parliament and enforced by courts.",
      "Citizens must obey the _____ passed by parliament and enforced by courts."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "法 contains 氵 (Water)"
    }
  },
  {
    "id": 122,
    "kanji": "政治",
    "jp_reading": "seiji",
    "zh_pinyin": "zhèngzhì",
    "meaning_en": "politics / governance",
    "relation": "true_friend",
    "fun_fact": "Combining righteous order (zheng) with river management and administrative governance (zhi), deeply rooted in Confucian political philosophy.",
    "clues": [
      "Debates over taxes and healthcare dominate national _____.",
      "Debates over taxes and healthcare dominate national _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "治 contains 氵 (Water)"
    }
  },
  {
    "id": 123,
    "kanji": "哲学",
    "jp_reading": "tetsugaku",
    "zh_pinyin": "zhéxué",
    "meaning_en": "philosophy",
    "relation": "true_friend",
    "fun_fact": "Coined in 1874 by Nishi Amane using the character tetsu (wise) to translate Western philosophy, later imported into modern Chinese academies.",
    "clues": [
      "Students in _____ read Plato and Kant to explore ethics and truth.",
      "Students in _____ read Plato and Kant to explore ethics and truth."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "学 contains 子 (Child)"
    }
  },
  {
    "id": 124,
    "kanji": "心理",
    "jp_reading": "shinri",
    "zh_pinyin": "xīnlǐ",
    "meaning_en": "mental state / psychology",
    "relation": "true_friend",
    "fun_fact": "Combining heart-mind and inner pattern; universally applied to academic psychology (shinrigaku / xinlixue) and everyday mental states.",
    "clues": [
      "Sports coaches study athlete _____ to build confidence under pressure.",
      "Sports coaches study athlete _____ to build confidence under pressure."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "心 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 125,
    "kanji": "文学",
    "jp_reading": "bungaku",
    "zh_pinyin": "wénxué",
    "meaning_en": "literature",
    "relation": "true_friend",
    "fun_fact": "Originally referring to learning the Confucian classics in the Analects, it was modernized to translate the European concept of belles-lettres and literature.",
    "clues": [
      "Novels, poetry, and classic plays form a nation’s rich _____.",
      "Novels, poetry, and classic plays form a nation’s rich _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "学 contains 子 (Child)"
    }
  },
  {
    "id": 126,
    "kanji": "美術",
    "jp_reading": "bijutsu",
    "zh_pinyin": "měishù",
    "meaning_en": "fine arts / visual arts",
    "relation": "true_friend",
    "fun_fact": "Coined by Japanese translators preparing for the 1873 Vienna World's Fair to translate the German word Bildende Kunst, then embraced across China.",
    "clues": [
      "The gallery exhibited oil paintings and sculptures of classical _____.",
      "The gallery exhibited oil paintings and sculptures of classical _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "美",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "美 carries the core character meaning"
    }
  },
  {
    "id": 127,
    "kanji": "漫画",
    "jp_reading": "manga",
    "zh_pinyin": "mànhuà",
    "meaning_en": "manga / comic / caricature",
    "relation": "true_friend",
    "fun_fact": "Used by Hokusai in 1814 for whimsical brush sketches, it was popularized in China by Feng Zikai in 1925, cementing the pan-Asian word for comics.",
    "clues": [
      "Fans lined up at the bookstore for the latest volume of the hit _____.",
      "Fans lined up at the bookstore for the latest volume of the hit _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "漫",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "漫 carries the core character meaning"
    }
  },
  {
    "id": 128,
    "kanji": "祖父",
    "jp_reading": "sofu",
    "zh_pinyin": "zǔfù",
    "meaning_en": "paternal grandfather",
    "relation": "true_friend",
    "fun_fact": "Classical kinship term preserved formally in official family registries and polite discourse across both civilizations.",
    "clues": [
      "My father’s father—my _____—taught me how to play chess.",
      "My father’s father—my _____—taught me how to play chess."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "祖 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 129,
    "kanji": "祖母",
    "jp_reading": "sobo",
    "zh_pinyin": "zǔmǔ",
    "meaning_en": "paternal grandmother",
    "relation": "true_friend",
    "fun_fact": "The formal complement to sofu/zufu, standard in legal documents and ancestry books throughout East Asia.",
    "clues": [
      "My father’s mother—my _____—baked warm pies every holiday.",
      "My father’s mother—my _____—baked warm pies every holiday."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "祖 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 130,
    "kanji": "兄弟",
    "jp_reading": "kyōdai",
    "zh_pinyin": "xiōngdì",
    "meaning_en": "brothers / male siblings",
    "relation": "true_friend",
    "fun_fact": "Combining elder brother (xiong) and younger brother (di); Japanese colloquially broadens it to all siblings regardless of gender.",
    "clues": [
      "Growing up, the two _____ shared bunk beds in the same room.",
      "Growing up, the two _____ shared bunk beds in the same room."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "儿",
      "icon": "🧒",
      "name": "Person / Legs",
      "position": "whole",
      "breakdown": "兄 contains 儿 (Person / Legs)"
    }
  },
  {
    "id": 131,
    "kanji": "姉妹",
    "jp_reading": "shimai",
    "zh_pinyin": "jiěmèi",
    "meaning_en": "sisters / female siblings",
    "relation": "true_friend",
    "fun_fact": "Combining elder sister (jie) and younger sister (mei), used identically for biological sisters, sister cities, and affiliated institutions.",
    "clues": [
      "The two _____ borrowed each other’s dresses all through high school.",
      "The two _____ borrowed each other’s dresses all through high school."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "姉 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 132,
    "kanji": "夫婦",
    "jp_reading": "fūfu",
    "zh_pinyin": "fūfù",
    "meaning_en": "married couple / husband and wife",
    "relation": "true_friend",
    "fun_fact": "An ancient binomial pairing man/husband with woman/wife, recognized identically across thousand-year-old literary traditions.",
    "clues": [
      "The newlywed _____ cut their wedding cake in front of guests.",
      "The newlywed _____ cut their wedding cake in front of guests."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "夫 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 133,
    "kanji": "朋友",
    "jp_reading": "hōyū",
    "zh_pinyin": "péngyou",
    "meaning_en": "friend / companion",
    "relation": "true_friend",
    "fun_fact": "The primary Chinese word for friend, read as hoyu in formal literary Japanese to convey close mutual alliance.",
    "clues": [
      "True _____ stand by each other through both good times and bad.",
      "True _____ stand by each other through both good times and bad."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "朋",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "朋 carries the core character meaning"
    }
  },
  {
    "id": 134,
    "kanji": "同僚",
    "jp_reading": "dōryō",
    "zh_pinyin": "tóngliáo",
    "meaning_en": "colleague / coworker",
    "relation": "true_friend",
    "fun_fact": "Originally meaning peers holding identical bureaucratic rank in ancient imperial courts, it smoothly transitioned to modern corporate coworkers.",
    "clues": [
      "She grabbed lunch with a _____ from the accounting department.",
      "She grabbed lunch with a _____ from the accounting department."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "同",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "同 carries the core character meaning"
    }
  },
  {
    "id": 135,
    "kanji": "作文",
    "jp_reading": "sakubun",
    "zh_pinyin": "zuòwén",
    "meaning_en": "written essay / composition",
    "relation": "true_friend",
    "fun_fact": "Every primary school student in both Japan and China writes sakubun / zuowen as their foundational creative writing exercises.",
    "clues": [
      "Every student wrote a two-page _____ about their summer vacation.",
      "Every student wrote a two-page _____ about their summer vacation."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "作 contains 亻 (Person)"
    }
  },
  {
    "id": 136,
    "kanji": "交通",
    "jp_reading": "kōtsū",
    "zh_pinyin": "jiāotōng",
    "meaning_en": "traffic / transportation",
    "relation": "true_friend",
    "fun_fact": "Originally describing mutual intercourse and travel between regions, it became the standard administrative term for vehicular transit networks.",
    "clues": [
      "Heavy morning _____ delayed commuters along the highway.",
      "Heavy morning _____ delayed commuters along the highway."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "通 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 137,
    "kanji": "事故",
    "jp_reading": "jiko",
    "zh_pinyin": "shìgù",
    "meaning_en": "incident / accident",
    "relation": "true_friend",
    "fun_fact": "Combining incident (shi) and unforeseen cause (gu), standard in journalism for unexpected road crashes and mechanical failures.",
    "clues": [
      "Emergency crews cleared the highway after a two-car _____.",
      "Emergency crews cleared the highway after a two-car _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "事",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "事 carries the core character meaning"
    }
  },
  {
    "id": 138,
    "kanji": "記念",
    "jp_reading": "kinen",
    "zh_pinyin": "jìniàn",
    "meaning_en": "commemoration / souvenir / memorial",
    "relation": "true_friend",
    "fun_fact": "Used identically for commemorative anniversaries (kinenbi / jinianri) and physical souvenir stamps across both languages.",
    "clues": [
      "They bought a small keychain as a _____ of their trip to Kyoto.",
      "They bought a small keychain as a _____ of their trip to Kyoto."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "記 contains 言 (Speech)"
    }
  },
  {
    "id": 139,
    "kanji": "失敗",
    "jp_reading": "shippai",
    "zh_pinyin": "shībài",
    "meaning_en": "failure / mistake / setback",
    "relation": "true_friend",
    "fun_fact": "Direct opposite of seiko/chenggong (success), shared in identical form and philosophical meaning across both cultures.",
    "clues": [
      "Even after an early _____, the inventor kept refining the prototype.",
      "Even after an early _____, the inventor kept refining the prototype."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "失",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "失 carries the core character meaning"
    }
  },
  {
    "id": 140,
    "kanji": "経験",
    "jp_reading": "keiken",
    "zh_pinyin": "jīngyàn",
    "meaning_en": "personal experience / empirical background",
    "relation": "true_friend",
    "fun_fact": "Coined in East Asian educational philosophy to translate empirical observation, universally required on modern resumes in both nations.",
    "clues": [
      "Years of hands-on _____ made her the most qualified candidate.",
      "Years of hands-on _____ made her the most qualified candidate."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "経 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 141,
    "kanji": "工夫",
    "jp_reading": "kufū",
    "zh_pinyin": "gōngfu",
    "meaning_en": "JP: clever design / scheme / brainstorming; ZH: kung fu / effort / spare time",
    "relation": "false_friend",
    "fun_fact": "In Chinese, gongfu famously became synonymous with martial arts discipline and dedicated time, whereas in Japanese, kufu shifted toward creative problem solving and inventive design.",
    "clues": [
      "With a bit of clever _____, they fit all the luggage into the trunk.",
      "Mastering traditional _____ requires years of disciplined training."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "夫 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 142,
    "kanji": "勝手",
    "jp_reading": "katte",
    "zh_pinyin": "shèngshǒu",
    "meaning_en": "JP: selfish / arbitrary / household kitchen; ZH: skilled player / victorious hand",
    "relation": "false_friend",
    "fun_fact": "Originally designating the archer's bow-string hand or the domestic kitchen wing, Japanese katte came to express self-serving convenience, unlike Chinese victorious hand.",
    "clues": [
      "Using someone’s laptop without asking is completely _____.",
      "The veteran card shark played a brilliant _____ to win the pot."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "力",
      "icon": "💪",
      "name": "Power / Effort",
      "position": "left",
      "breakdown": "勝 contains 力 (Power / Effort)"
    }
  },
  {
    "id": 143,
    "kanji": "方便",
    "jp_reading": "hōben",
    "zh_pinyin": "fāngbiàn",
    "meaning_en": "JP: expedient means / white lie; ZH: convenient / handy",
    "relation": "false_friend",
    "fun_fact": "A Buddhist doctrine of adapting teachings to listeners' capacities; modern Chinese made it the everyday word for convenience, while Japanese famously gave us uso mo hoben (a lie can be an expedient means).",
    "clues": [
      "Sometimes a gentle white lie serves as a kind _____.",
      "Living right next to the subway station is super _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "便 contains 亻 (Person)"
    }
  },
  {
    "id": 144,
    "kanji": "我慢",
    "jp_reading": "gaman",
    "zh_pinyin": "wǒmàn",
    "meaning_en": "JP: endurance / patience / restraint; ZH: egoistic pride / Buddhist arrogance",
    "relation": "false_friend",
    "fun_fact": "In classical Buddhist theology, woman represented the sin of clinging stubbornly to one's ego; in Japan, that obstinate pride transformed into the cardinal virtue of silent perseverance.",
    "clues": [
      "Despite the freezing wind, hikers showed remarkable _____ without complaining.",
      "The monk warned against letting _____ blind the mind."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "我",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "我 carries the core character meaning"
    }
  },
  {
    "id": 145,
    "kanji": "達者",
    "jp_reading": "tassha",
    "zh_pinyin": "dázhě",
    "meaning_en": "JP: healthy / robust / proficient; ZH: enlightened wise person / open-minded scholar",
    "relation": "false_friend",
    "fun_fact": "In classical Chinese literature, dazhe denoted an insightful philosopher who understood heaven's fate, but in Japan, it grounded into being physically spry or dexterous at a craft.",
    "clues": [
      "At ninety years old, her grandfather is still active and _____.",
      "Ancient scrolls praised the _____ for his serene wisdom."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "達 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 146,
    "kanji": "素人",
    "jp_reading": "shirōto",
    "zh_pinyin": "sùrén",
    "meaning_en": "JP: amateur / novice; ZH: ordinary person / vegetarian",
    "relation": "false_friend",
    "fun_fact": "Contrasted with kuroto (expert), shiroto literally means white person, representing an unpainted clean canvas in Japanese arts, while in Chinese suren means an unranked civilian or herbivore.",
    "clues": [
      "Even a complete _____ can bake this bread on the first try.",
      "The restaurant served a light meal tailored for a _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "素 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 147,
    "kanji": "玄人",
    "jp_reading": "kurōto",
    "zh_pinyin": "xuánrén",
    "meaning_en": "JP: expert / professional / veteran; ZH: mysterious recluse / Daoist practitioner",
    "relation": "false_friend",
    "fun_fact": "Derived from xuan (profound dark mystery); Chinese applied it to Daoist spiritual hermits, while Japanese theater applied it to master guild professionals wearing seasoned black garments.",
    "clues": [
      "Only a seasoned _____ could spot that tiny flaw in the woodwork.",
      "Legends spoke of a _____ meditating inside a mountain cave."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "人 contains 人 (Person)"
    }
  },
  {
    "id": 148,
    "kanji": "玄関",
    "jp_reading": "genkan",
    "zh_pinyin": "xuánguān",
    "meaning_en": "JP: front entrance foyer / vestibule; ZH: critical pass / Daoist gateway to the mystical",
    "relation": "false_friend",
    "fun_fact": "Originally the gate of entry into Zen Buddhist enlightenment, in Japanese domestic architecture it became the indispensable sunken entryway for removing shoes.",
    "clues": [
      "Guests unlaced their boots in the tiled _____ before stepping inside.",
      "General’s troops defended the narrow mountain _____ against invasion."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "門",
      "icon": "🚪",
      "name": "Gate / Door",
      "position": "top",
      "breakdown": "関 contains 門 (Gate / Door)"
    }
  },
  {
    "id": 149,
    "kanji": "部屋",
    "jp_reading": "heya",
    "zh_pinyin": "bùwū",
    "meaning_en": "JP: living room / chamber; ZH: ministerial departmental bureau",
    "relation": "false_friend",
    "fun_fact": "Combining part/section (he) and roof/house (ya); in ancient Japan it was a partitioned subordinate quarters, evolving into the standard word for any private room or sumo stable.",
    "clues": [
      "She decorated her private _____ with posters and bookshelves.",
      "Officials met inside the ministerial _____ to draft the policy."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "部",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "部 carries the core character meaning"
    }
  },
  {
    "id": 150,
    "kanji": "台所",
    "jp_reading": "daidokoro",
    "zh_pinyin": "táisuǒ",
    "meaning_en": "JP: food kitchen / household finances; ZH: outdoor elevated platform site",
    "relation": "false_friend",
    "fun_fact": "Originating from the imperial pedestal platform where court banquets were prepared, Japanese kept daidokoro for the cooking kitchen, while Chinese reads it as a generic platform place.",
    "clues": [
      "The aroma of simmering curry drifted out from the _____.",
      "Spectators climbed onto the raised wooden _____ to watch the parade."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "台",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "台 carries the core character meaning"
    }
  },
  {
    "id": 151,
    "kanji": "時計",
    "jp_reading": "tokei",
    "zh_pinyin": "shíjì",
    "meaning_en": "JP: clock / wristwatch; ZH: chronograph instrument / time plan",
    "relation": "false_friend",
    "fun_fact": "An irregular phonetic ateji reading in Japanese evolving from ancient water clepsydras (toki-hakari), now meaning any physical watch, whereas modern Chinese uses zhongbiao.",
    "clues": [
      "He glanced at the _____ on his wrist to see if he was late.",
      "Scientists calibrated the precision _____ to measure milliseconds."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "日",
      "icon": "☀️",
      "name": "Sun / Time",
      "position": "left",
      "breakdown": "時 contains 日 (Sun / Time)"
    }
  },
  {
    "id": 152,
    "kanji": "踏切",
    "jp_reading": "fumikiri",
    "zh_pinyin": "tàqiē",
    "meaning_en": "JP: railroad grade crossing; ZH: step firmly and cut",
    "relation": "false_friend",
    "fun_fact": "Formed by compounding fumikiri (stepping across a line), this compound is an everyday transit sight across Japan that looks completely nonsensical to Chinese commuters.",
    "clues": [
      "Cars stopped behind the lowered gates at the railroad _____.",
      "The martial artist demonstrated how to _____ and strike cleanly."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "刀",
      "icon": "⚔️",
      "name": "Blade / Cut",
      "position": "left",
      "breakdown": "切 contains 刀 (Blade / Cut)"
    }
  },
  {
    "id": 153,
    "kanji": "注文",
    "jp_reading": "chūmon",
    "zh_pinyin": "zhùwén",
    "meaning_en": "JP: commercial order / restaurant order; ZH: explanatory text commentary / annotation",
    "relation": "false_friend",
    "fun_fact": "Literally pouring words into text; in China it means written glosses and scholia, whereas Japanese merchants used it for itemized request orders.",
    "clues": [
      "The waiter wrote down our food _____ on a small notepad.",
      "Scholars read the ancient text alongside its detailed _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "注 contains 氵 (Water)"
    }
  },
  {
    "id": 154,
    "kanji": "返事",
    "jp_reading": "henji",
    "zh_pinyin": "fǎnshì",
    "meaning_en": "JP: answer / spoken or written reply; ZH: handling an affair back / recurring event",
    "relation": "false_friend",
    "fun_fact": "Literally returning a matter; in Japanese it became the standard universal response when one's name is called, while Chinese uses huida or fankui.",
    "clues": [
      "When the teacher called attendance, every student gave a clear _____.",
      "The committee spent weeks _____ the complex complaint."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "返 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 155,
    "kanji": "試合",
    "jp_reading": "shiai",
    "zh_pinyin": "shìhé",
    "meaning_en": "JP: sporting athletic tournament / bout; ZH: trial fitting / test combination",
    "relation": "false_friend",
    "fun_fact": "Evolving from martial arts duels where warriors tested each other's blades (shiahi), it became the primary Japanese word for sports matches, whereas Chinese uses bisai.",
    "clues": [
      "Thousands of fans cheered during the championship soccer _____.",
      "The tailor pinned the jacket sleeve for a quick _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "試 contains 言 (Speech)"
    }
  },
  {
    "id": 156,
    "kanji": "勘定",
    "jp_reading": "kanjō",
    "zh_pinyin": "kāndìng",
    "meaning_en": "JP: restaurant check / dining bill; ZH: investigate and verify",
    "relation": "false_friend",
    "fun_fact": "In Chinese, kanding meant auditing geographical boundaries or documents, while in Edo Japan, kanjo became synonymous with calculating debts and asking for the bill.",
    "clues": [
      "After finishing dessert, we waved to the waiter to bring the _____.",
      "Surveyors visited the valley to _____ and verify the land boundary."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "定 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 157,
    "kanji": "御免",
    "jp_reading": "gomen",
    "zh_pinyin": "yùmiǎn",
    "meaning_en": "JP: excuse me / pardon; ZH: imperial pardon / imperial exemption",
    "relation": "false_friend",
    "fun_fact": "Historically an official release or exemption granted by the Shogun or Emperor; Japanese everyday speech colloquialized it into gomen nasai (I'm sorry).",
    "clues": [
      "He squeezed past the crowded train door while saying a polite _____.",
      "The emperor issued an official _____ releasing the prisoner."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "儿",
      "icon": "🧒",
      "name": "Person / Legs",
      "position": "whole",
      "breakdown": "免 contains 儿 (Person / Legs)"
    }
  },
  {
    "id": 158,
    "kanji": "粗品",
    "jp_reading": "soshina",
    "zh_pinyin": "cūpǐn",
    "meaning_en": "JP: humble complimentary gift; ZH: shoddy / low-grade goods",
    "relation": "false_friend",
    "fun_fact": "Japanese etiquette demands referring to one's own gift with extreme humility as coarse goods (soshina), which would sound insultingly literal to a Chinese recipient.",
    "clues": [
      "The shopkeeper handed out a wrapped towel as a humble _____.",
      "Inspectors rejected the shipment of _____ from the factory."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "米",
      "icon": "🌾",
      "name": "Grain / Rice",
      "position": "left",
      "breakdown": "粗 contains 米 (Grain / Rice)"
    }
  },
  {
    "id": 159,
    "kanji": "謹慎",
    "jp_reading": "kinshin",
    "zh_pinyin": "jǐnshèn",
    "meaning_en": "JP: disciplinary home confinement / suspension; ZH: prudent / circumspect / cautious",
    "relation": "false_friend",
    "fun_fact": "Confucian texts taught jinshen as keeping internal ethical vigilance, but Japanese feudal law and modern schools converted it into punitive disciplinary grounding.",
    "clues": [
      "After breaking the school rule, the student was placed under home _____.",
      "A _____ driver always checks mirrors twice before changing lanes."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "謹 contains 言 (Speech)"
    }
  },
  {
    "id": 160,
    "kanji": "手当",
    "jp_reading": "teate",
    "zh_pinyin": "shǒudāng",
    "meaning_en": "JP: medical care / financial salary allowance; ZH: prepare in advance / pawn pledge",
    "relation": "false_friend",
    "fun_fact": "Derived from placing healing hands upon a wound, Japanese expanded teate to both first aid and employee monetary allowances, unfamiliar in modern Chinese.",
    "clues": [
      "The medic applied quick _____ to bandage the hiker’s scraped knee.",
      "Employees receive a monthly commuting _____ on their paycheck."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "手",
      "icon": "✋",
      "name": "Hand",
      "position": "whole",
      "breakdown": "手 contains 手 (Hand)"
    }
  },
  {
    "id": 161,
    "kanji": "意地",
    "jp_reading": "iji",
    "zh_pinyin": "yìdì",
    "meaning_en": "JP: stubborn pride / spiteful disposition; ZH: mental inclination / mental ground",
    "relation": "false_friend",
    "fun_fact": "Originally the Buddhist foundation of consciousness; Japanese shifted iji into obstinate willpower and stubbornness, as seen in ijippari.",
    "clues": [
      "Out of sheer _____, he refused to apologize even when proven wrong.",
      "Meditation calms the restless _____ and brings inner stillness."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "意 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 162,
    "kanji": "風俗",
    "jp_reading": "fūzoku",
    "zh_pinyin": "fēngsú",
    "meaning_en": "JP: adult sex-industry / social customs; ZH: folkloric customs / social mores",
    "relation": "false_friend",
    "fun_fact": "In Chinese, fengsu is a strictly sociological academic term for local ethnic traditions, whereas in contemporary Japan, fuzoku commonly designates commercial adult entertainment businesses.",
    "clues": [
      "Neon signs lined the nightlife district known for adult _____.",
      "Anthropologists studied the ancient village’s unique _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "風",
      "icon": "🌬️",
      "name": "Wind",
      "position": "whole",
      "breakdown": "風 contains 風 (Wind)"
    }
  },
  {
    "id": 163,
    "kanji": "急須",
    "jp_reading": "kyūsu",
    "zh_pinyin": "jíxū",
    "meaning_en": "JP: traditional small ceramic teapot; ZH: urgent requirement / pressing need",
    "relation": "false_friend",
    "fun_fact": "Borrowed phonetically into Japan from a Southern Chinese dialect term for quick-boiling wine pots, kyusu became the standard side-handled Japanese green tea pot.",
    "clues": [
      "She poured steaming green tea from a small side-handled _____.",
      "Clean drinking water became an urgent _____ after the storm."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "急 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 164,
    "kanji": "電車",
    "jp_reading": "densha",
    "zh_pinyin": "diànchē",
    "meaning_en": "JP: commuter train / electric railway; ZH: electric street tram / trolleybus",
    "relation": "false_friend",
    "fun_fact": "In Japan, densha is the universal word for all electric passenger trains, whereas in China, dianche refers specifically to road-bound streetcars or electric trolleybuses.",
    "clues": [
      "Commuters packed onto the morning _____ heading toward Tokyo Station.",
      "Passengers boarded the electric street _____ running along the avenue."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "雨",
      "icon": "🌧️",
      "name": "Weather / Sky",
      "position": "top",
      "breakdown": "電 contains 雨 (Weather / Sky)"
    }
  },
  {
    "id": 165,
    "kanji": "麻薬",
    "jp_reading": "mayaku",
    "zh_pinyin": "máyào",
    "meaning_en": "JP: illicit narcotics; ZH: surgical anesthetic / numbing agent",
    "relation": "false_friend",
    "fun_fact": "In Chinese medical practice, mayao numbs nerves for surgery, but in Japanese legal enforcement, mayaku designates strictly banned recreational narcotics.",
    "clues": [
      "Customs officers seized a hidden shipment of illegal _____.",
      "The surgeon administered a local _____ before stitching the wound."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "艹",
      "icon": "🌿",
      "name": "Plant / Herb",
      "position": "top",
      "breakdown": "薬 contains 艹 (Plant / Herb)"
    }
  },
  {
    "id": 166,
    "kanji": "料理",
    "jp_reading": "ryōri",
    "zh_pinyin": "liàolǐ",
    "meaning_en": "JP: prepared cuisine / dishes; ZH: manage / take care of",
    "relation": "half_friend",
    "fun_fact": "In ancient Chinese it meant arranging and managing affairs, a meaning preserved in Taiwan/China, while Japanese specialized it almost entirely into culinary food preparation.",
    "clues": [
      "She spent all afternoon preparing traditional Japanese _____ for guests.",
      "While her parents were away, she stayed home to _____ household chores."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "米",
      "icon": "🌾",
      "name": "Grain / Rice",
      "position": "left",
      "breakdown": "料 contains 米 (Grain / Rice)"
    }
  },
  {
    "id": 167,
    "kanji": "喫茶",
    "jp_reading": "kissa",
    "zh_pinyin": "qīchá",
    "meaning_en": "JP: coffee shop / cafe; ZH: drinking tea",
    "relation": "half_friend",
    "fun_fact": "Literally consuming tea; Chinese retains it as a literary verb for tea-drinking, while Japanese standardized kissaten into the vintage retro coffee shop institution.",
    "clues": [
      "They met for iced coffee and toast at a retro neighborhood _____.",
      "Scholars gathered in the garden pavilion for quiet _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "喫 contains 口 (Mouth)"
    }
  },
  {
    "id": 168,
    "kanji": "煙草",
    "jp_reading": "tabako",
    "zh_pinyin": "yāncǎo",
    "meaning_en": "JP: commercial cigarettes / tobacco; ZH: raw agricultural tobacco leaf",
    "relation": "half_friend",
    "fun_fact": "The kanji smoke herb was coined to phonetically transcribe Portuguese tabaco into Japanese, while Chinese uses yancao primarily for the unprocessed botanical leaf.",
    "clues": [
      "He stepped outside to the designated smoking area to light a _____.",
      "Farmers harvested and dried the broad green leaves of _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "火",
      "icon": "🔥",
      "name": "Fire",
      "position": "left",
      "breakdown": "煙 contains 火 (Fire)"
    }
  },
  {
    "id": 169,
    "kanji": "俳優",
    "jp_reading": "haiyū",
    "zh_pinyin": "páiyōu",
    "meaning_en": "JP: professional dramatic actor; ZH: ancient court entertainer / musical jester",
    "relation": "half_friend",
    "fun_fact": "In dynastic China, paiyou were imperial entertainers providing comical musical theater; Meiji Japan resurrected the term to dignifiedly translate modern dramatic stage actors.",
    "clues": [
      "The lead _____ won an award for his dramatic performance on stage.",
      "In ancient courts, a royal _____ entertained guests with music and wit."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "俳 contains 亻 (Person)"
    }
  },
  {
    "id": 170,
    "kanji": "監督",
    "jp_reading": "kantoku",
    "zh_pinyin": "jiāndū",
    "meaning_en": "JP: sports head coach / film director; ZH: administrative supervisor / overseer",
    "relation": "half_friend",
    "fun_fact": "In Chinese, jiandu is an oversight official inspecting compliance, while Japanese athletes and movie crews look up to the kantoku as their creative director or manager.",
    "clues": [
      "The film’s _____ yelled “Cut!” after the final emotional scene.",
      "A government _____ inspected the factory for safety compliance."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "監",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "監 carries the core character meaning"
    }
  },
  {
    "id": 171,
    "kanji": "試験",
    "jp_reading": "shiken",
    "zh_pinyin": "shìyàn",
    "meaning_en": "JP: school examination / test; ZH: laboratory experiment / test run",
    "relation": "half_friend",
    "fun_fact": "In Chinese, shiyan predominantly refers to scientific experimentation (for which Japanese uses jikken), whereas Japanese uses shiken for high-stakes school tests.",
    "clues": [
      "Students sharpened their pencils before the final math _____.",
      "Chemists ran a controlled laboratory _____ to test the reaction."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "試 contains 言 (Speech)"
    }
  },
  {
    "id": 172,
    "kanji": "質問",
    "jp_reading": "shitsumon",
    "zh_pinyin": "zhìwèn",
    "meaning_en": "JP: classroom inquiry / question; ZH: aggressive interrogation / grilling",
    "relation": "half_friend",
    "fun_fact": "Asking a shitsumon in a Japanese classroom is routine and polite, but in Chinese, zhiwen implies confronting an accused person with accusatory questioning.",
    "clues": [
      "Raise your hand if you have a _____ about today’s homework.",
      "Detectives subjected the suspect to hours of intense _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "貝",
      "icon": "💰",
      "name": "Value / Wealth",
      "position": "left",
      "breakdown": "質 contains 貝 (Value / Wealth)"
    }
  },
  {
    "id": 173,
    "kanji": "相談",
    "jp_reading": "sōdan",
    "zh_pinyin": "xiāngtán",
    "meaning_en": "JP: seeking advice / consultation; ZH: mutually conversing / talking",
    "relation": "half_friend",
    "fun_fact": "While Chinese xiangtan means two people simply talking amicably, Japanese sodan is an institutional cultural pillar of Japanese corporate consensus building (Ho-Ren-So).",
    "clues": [
      "Before changing careers, she had a long _____ with her mentor.",
      "Old friends sat by the fireplace _____ late into the night."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "相 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 174,
    "kanji": "辞書",
    "jp_reading": "jisho",
    "zh_pinyin": "císhū",
    "meaning_en": "JP: language dictionary; ZH: comprehensive lexicographical reference books",
    "relation": "half_friend",
    "fun_fact": "In Japanese, jisho is the primary everyday word for any pocket or desk language dictionary, whereas Chinese more commonly uses cidian or zidian.",
    "clues": [
      "Whenever he encounters an unfamiliar kanji, he looks it up in a _____.",
      "The library’s reference section houses multi-volume _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辞",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "辞 carries the core character meaning"
    }
  },
  {
    "id": 175,
    "kanji": "万年筆",
    "jp_reading": "mannenhitsu",
    "zh_pinyin": "wànniánbǐ",
    "meaning_en": "JP: fountain pen; ZH: ten-thousand-year writing brush (fountain pen)",
    "relation": "half_friend",
    "fun_fact": "A picturesque Meiji Japanese coinage describing a pen whose continuous ink supply makes it write for ten thousand years, subsequently recognized in China.",
    "clues": [
      "She signed the official letter with a gold-nibbed _____.",
      "Calligraphers admired the finely crafted _____ on the desk."
    ],
    "radical": {
      "charIndex": 2,
      "glyph": "竹",
      "icon": "🎋",
      "name": "Bamboo",
      "position": "top",
      "breakdown": "筆 contains 竹 (Bamboo)"
    }
  },
  {
    "id": 176,
    "kanji": "駅",
    "jp_reading": "eki",
    "zh_pinyin": "yì",
    "meaning_en": "JP: railway station; ZH: historical imperial courier relay post",
    "relation": "half_friend",
    "fun_fact": "In ancient China and Japan, eki/yi were horse stations for government dispatches; modern Japan preserved eki for train stops, while Chinese transitioned to chezhan.",
    "clues": [
      "Thousands of commuters rush through Shinjuku _____ every morning.",
      "Imperial messengers changed horses at each highway _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "駅",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "駅 carries the core character meaning"
    }
  },
  {
    "id": 177,
    "kanji": "無事",
    "jp_reading": "buji",
    "zh_pinyin": "wúshì",
    "meaning_en": "JP: safe and sound / peaceable outcome; ZH: free of business / idle / without trouble",
    "relation": "half_friend",
    "fun_fact": "Both mean without incident; Japanese frequently uses buji as a relieved sigh that someone arrived safely without harm, while Chinese often means having nothing to do.",
    "clues": [
      "We were relieved to hear everyone landed _____ after the turbulent flight.",
      "With no chores left on Sunday afternoon, he felt completely _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "無 contains 灬 (Fire)"
    }
  },
  {
    "id": 178,
    "kanji": "左右",
    "jp_reading": "sayū",
    "zh_pinyin": "zuǒyòu",
    "meaning_en": "JP: control / influence / left and right; ZH: approximately / left and right",
    "relation": "half_friend",
    "fun_fact": "Both express the spatial directions left and right, but Chinese uses zuoyou as a ubiquitous numerical approximation adverb (about/around), while Japanese uses sayu suru as to dominate or sway.",
    "clues": [
      "Weather conditions heavily _____ whether outdoor concerts proceed.",
      "The package weighs two kilograms, give or take a little _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "左",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "左 carries the core character meaning"
    }
  },
  {
    "id": 179,
    "kanji": "必死",
    "jp_reading": "hisshi",
    "zh_pinyin": "bìsǐ",
    "meaning_en": "JP: frantic / desperate exertion; ZH: certain death / mortal doom",
    "relation": "half_friend",
    "fun_fact": "Literally certain death; Chinese retains the fatal literal consequence, whereas Japanese idiomatically shifted it to trying with all one's might as if facing death.",
    "clues": [
      "The goalkeeper made a _____ dive to block the last-second penalty kick.",
      "Trapped without supplies, the garrison faced _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "必",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "必 carries the core character meaning"
    }
  },
  {
    "id": 180,
    "kanji": "念頭",
    "jp_reading": "nentō",
    "zh_pinyin": "niàntóu",
    "meaning_en": "JP: conscious awareness / mind; ZH: fleeting impulse / stray thought",
    "relation": "half_friend",
    "fun_fact": "In Chinese, niantou describes a spontaneous notion or whim, whereas Japanese nento ni oku means solemnly keeping a strategic concept firmly fixed in mind.",
    "clues": [
      "Keep your long-term goals firmly in _____ when making decisions.",
      "A sudden _____ popped into her head while walking home."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "念 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 181,
    "kanji": "鉛筆",
    "jp_reading": "enpitsu",
    "zh_pinyin": "qiānbǐ",
    "meaning_en": "graphite pencil",
    "relation": "true_friend",
    "fun_fact": "Literally lead brush; adopted during the early modern era across East Asia based on the misconception that graphite was a form of lead.",
    "clues": [
      "Sketch artists prefer a soft graphite _____ for shading drawings.",
      "Sketch artists prefer a soft graphite _____ for shading drawings."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "钅",
      "icon": "🪙",
      "name": "Metal",
      "position": "left",
      "breakdown": "鉛 contains 钅 (Metal)"
    }
  },
  {
    "id": 182,
    "kanji": "雑誌",
    "jp_reading": "zasshi",
    "zh_pinyin": "zázhì",
    "meaning_en": "periodical magazine",
    "relation": "true_friend",
    "fun_fact": "Originally meaning miscellaneous anecdotal records in imperial dynastic libraries, it was adapted in the 19th century to denote periodical print magazines.",
    "clues": [
      "She picked up a glossy fashion _____ at the airport newsstand.",
      "She picked up a glossy fashion _____ at the airport newsstand."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "雑",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "雑 carries the core character meaning"
    }
  },
  {
    "id": 183,
    "kanji": "小説",
    "jp_reading": "shōsetsu",
    "zh_pinyin": "xiǎoshuō",
    "meaning_en": "prose novel / literary fiction",
    "relation": "true_friend",
    "fun_fact": "Found in the ancient Zhuangzi meaning petty trivial talk; revived in modern East Asia to translate the substantial Western literary genre of the novel.",
    "clues": [
      "He stayed up all night reading the final chapters of a mystery _____.",
      "He stayed up all night reading the final chapters of a mystery _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "説 contains 言 (Speech)"
    }
  },
  {
    "id": 184,
    "kanji": "詩人",
    "jp_reading": "shijin",
    "zh_pinyin": "shīrén",
    "meaning_en": "poet",
    "relation": "true_friend",
    "fun_fact": "An esteemed shared literary title dating back over two millennia, applied with equal reverence to classical bards like Li Bai and modern poets.",
    "clues": [
      "The _____ recited verses about autumn leaves and moonlight.",
      "The _____ recited verses about autumn leaves and moonlight."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "言",
      "icon": "💬",
      "name": "Speech",
      "position": "left",
      "breakdown": "詩 contains 言 (Speech)"
    }
  },
  {
    "id": 185,
    "kanji": "画家",
    "jp_reading": "gaka",
    "zh_pinyin": "huàjiā",
    "meaning_en": "painter / visual artist",
    "relation": "true_friend",
    "fun_fact": "Combining painting (hua/ga) with expert master (jia/ka), shared identically across both civilizations to celebrate fine artists.",
    "clues": [
      "The _____ mixed oil colors on a wooden palette in his studio.",
      "The _____ mixed oil colors on a wooden palette in his studio."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "宀",
      "icon": "🏠",
      "name": "Roof / House",
      "position": "top",
      "breakdown": "家 contains 宀 (Roof / House)"
    }
  },
  {
    "id": 186,
    "kanji": "歌手",
    "jp_reading": "kashu",
    "zh_pinyin": "gēshǒu",
    "meaning_en": "vocal singer",
    "relation": "true_friend",
    "fun_fact": "Utilizing the professional agent suffix hand (shu/te), this term serves as the standard word for modern vocalists and pop stars across East Asia.",
    "clues": [
      "The pop _____ sang an encore to a cheering stadium crowd.",
      "The pop _____ sang an encore to a cheering stadium crowd."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "手",
      "icon": "✋",
      "name": "Hand",
      "position": "whole",
      "breakdown": "手 contains 手 (Hand)"
    }
  },
  {
    "id": 187,
    "kanji": "選手",
    "jp_reading": "senshu",
    "zh_pinyin": "xuǎnshǒu",
    "meaning_en": "competitive athlete / sporting player",
    "relation": "true_friend",
    "fun_fact": "Literally selected hand; designated across both languages for team members selected to represent a school, club, or Olympic nation.",
    "clues": [
      "Olympic _____ marched into the stadium behind their national flags.",
      "Olympic _____ marched into the stadium behind their national flags."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "選 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 188,
    "kanji": "練習",
    "jp_reading": "renshū",
    "zh_pinyin": "liànxí",
    "meaning_en": "practice / drill / rehearsal",
    "relation": "true_friend",
    "fun_fact": "Combining drilling silk (lian) with repetitive practicing (xi), shared without difference in sports, musical arts, and academic exercises.",
    "clues": [
      "Daily piano _____ helped her master the difficult concerto.",
      "Daily piano _____ helped her master the difficult concerto."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "練 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 189,
    "kanji": "予習",
    "jp_reading": "yoshū",
    "zh_pinyin": "yùxí",
    "meaning_en": "previewing upcoming lessons / lesson pre-study",
    "relation": "true_friend",
    "fun_fact": "The pedagogical pairing of pre-studying before a lecture, practiced with rigorous discipline in schools throughout both countries.",
    "clues": [
      "Reading the chapter tonight as _____ makes tomorrow’s lecture easier.",
      "Reading the chapter tonight as _____ makes tomorrow’s lecture easier."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "予",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "予 carries the core character meaning"
    }
  },
  {
    "id": 190,
    "kanji": "復習",
    "jp_reading": "fukushū",
    "zh_pinyin": "fùxí",
    "meaning_en": "reviewing past lessons / revision",
    "relation": "true_friend",
    "fun_fact": "The complementary counterpart to yoshu/yuxi, encouraging students across East Asia to review classroom notes to consolidate memory.",
    "clues": [
      "Doing ten minutes of _____ after class locks vocabulary into memory.",
      "Doing ten minutes of _____ after class locks vocabulary into memory."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "復",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "復 carries the core character meaning"
    }
  },
  {
    "id": 191,
    "kanji": "連絡",
    "jp_reading": "renraku",
    "zh_pinyin": "liánluò",
    "meaning_en": "contact / communication liaison",
    "relation": "true_friend",
    "fun_fact": "Combining connecting and twine; ubiquitous in East Asian business culture for keeping colleagues continuously informed of developments.",
    "clues": [
      "Please stay in _____ and message us once your flight lands.",
      "Please stay in _____ and message us once your flight lands."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "連",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "連 carries the core character meaning"
    }
  },
  {
    "id": 192,
    "kanji": "集合",
    "jp_reading": "shūgō",
    "zh_pinyin": "jíhé",
    "meaning_en": "assembly gathering / mathematical set",
    "relation": "true_friend",
    "fun_fact": "Used identically for groups of people gathering at a rendezvous point as well as mathematical set theory in classrooms.",
    "clues": [
      "All tour participants will _____ in front of the hotel lobby at eight.",
      "All tour participants will _____ in front of the hotel lobby at eight."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "合 contains 人 (Person)"
    }
  },
  {
    "id": 193,
    "kanji": "解散",
    "jp_reading": "kaisan",
    "zh_pinyin": "jiǎisàn",
    "meaning_en": "dismissal / disbanding / dissolution",
    "relation": "true_friend",
    "fun_fact": "Used universally for adjourning a crowd after an event, ending a military formation, or formally dissolving a legislative parliament.",
    "clues": [
      "Once the coach blew the final whistle, the team was free to _____.",
      "Once the coach blew the final whistle, the team was free to _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "解",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "解 carries the core character meaning"
    }
  },
  {
    "id": 194,
    "kanji": "予約",
    "jp_reading": "yoyaku",
    "zh_pinyin": "yùyuē",
    "meaning_en": "advance booking / reservation",
    "relation": "true_friend",
    "fun_fact": "Combining beforehand (yo/yu) and covenant agreement (yaku/yue), essential for reserving hotel rooms and restaurant tables in both nations.",
    "clues": [
      "We made a dinner _____ for four people at seven o’clock.",
      "We made a dinner _____ for four people at seven o’clock."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "約 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 195,
    "kanji": "食事",
    "jp_reading": "shokuji",
    "zh_pinyin": "shíshì",
    "meaning_en": "taking a meal / dining",
    "relation": "true_friend",
    "fun_fact": "Literally food matter; used politely across both languages to elevate the act of eating into formal dining.",
    "clues": [
      "The family gathered around the table to enjoy a warm _____.",
      "The family gathered around the table to enjoy a warm _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "食",
      "icon": "🍜",
      "name": "Food",
      "position": "whole",
      "breakdown": "食 contains 食 (Food)"
    }
  },
  {
    "id": 196,
    "kanji": "乾杯",
    "jp_reading": "kanpai",
    "zh_pinyin": "gānbēi",
    "meaning_en": "cheers / toast / bottoms up",
    "relation": "true_friend",
    "fun_fact": "Literally dry the cup; while Japanese kanpai is a general friendly cheers without requiring emptying the glass, Chinese ganbei literally challenges you to drain the entire cup.",
    "clues": [
      "Everyone raised their glasses and shouted “_____!” to celebrate.",
      "Everyone raised their glasses and shouted “_____!” to celebrate."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "乾",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "乾 carries the core character meaning"
    }
  },
  {
    "id": 197,
    "kanji": "砂糖",
    "jp_reading": "satō",
    "zh_pinyin": "shātáng",
    "meaning_en": "granulated sugar",
    "relation": "true_friend",
    "fun_fact": "Literally sand sugar, reflecting the granular crystallization process that revolutionized sweet confectionery across early modern East Asia.",
    "clues": [
      "She stirred a spoonful of white _____ into her hot tea.",
      "She stirred a spoonful of white _____ into her hot tea."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "砂",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "砂 carries the core character meaning"
    }
  },
  {
    "id": 198,
    "kanji": "醤油",
    "jp_reading": "shōyu",
    "zh_pinyin": "jiàngyóu",
    "meaning_en": "soy sauce",
    "relation": "true_friend",
    "fun_fact": "Literally ferment oil; the quintessential culinary liquid seasoning of East Asia, shared identically in character composition and kitchen pride.",
    "clues": [
      "Dip the sushi lightly into the small dish of salty _____.",
      "Dip the sushi lightly into the small dish of salty _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "油 contains 氵 (Water)"
    }
  },
  {
    "id": 199,
    "kanji": "地図",
    "jp_reading": "chizu",
    "zh_pinyin": "dìtú",
    "meaning_en": "geographic map / atlas",
    "relation": "true_friend",
    "fun_fact": "Literally diagram of the earth; standard cartographic term uniting Chinese and Japanese navigation for centuries.",
    "clues": [
      "Hikers unfolded a paper _____ to find the trail back to camp.",
      "Hikers unfolded a paper _____ to find the trail back to camp."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "土",
      "icon": "🌍",
      "name": "Earth / Ground",
      "position": "left",
      "breakdown": "地 contains 土 (Earth / Ground)"
    }
  },
  {
    "id": 200,
    "kanji": "空港",
    "jp_reading": "kūkō",
    "zh_pinyin": "kōnggǎng",
    "meaning_en": "aviation airport",
    "relation": "true_friend",
    "fun_fact": "Literally air harbor, poeticizing aviation runways as maritime ports for aircraft, shared harmoniously across both modern languages.",
    "clues": [
      "Passengers cleared security at the _____ two hours before boarding.",
      "Passengers cleared security at the _____ two hours before boarding."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "港 contains 氵 (Water)"
    }
  },
  {
    "id": 201,
    "kanji": "水着",
    "jp_reading": "mizugi",
    "zh_pinyin": "shuǐzhe",
    "meaning_en": "JP: swimming suit; ZH: touching water / water adhering",
    "relation": "false_friend",
    "fun_fact": "Formed in Japanese as water wear, it serves as the everyday word for swimwear, whereas in Chinese it reads as a verb-particle combination for contact with water.",
    "clues": [
      "Pack your _____ and towel before heading to the beach.",
      "Drops of _____ clung to the glass windowpane after the shower."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "水",
      "icon": "💧",
      "name": "Water",
      "position": "whole",
      "breakdown": "水 contains 水 (Water)"
    }
  },
  {
    "id": 202,
    "kanji": "湯気",
    "jp_reading": "yuge",
    "zh_pinyin": "tāngqì",
    "meaning_en": "JP: water steam / vapor; ZH: aroma or steam of hot soup",
    "relation": "false_friend",
    "fun_fact": "Since yu retained its archaic meaning of hot bath water in Japan, yuge means rising steam, whereas Chinese tangqi refers specifically to boiling soup vapor.",
    "clues": [
      "Clouds of white _____ rose from the hot spring water in winter.",
      "Rich savory _____ drifted up from the simmering pot of broth."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "湯 contains 氵 (Water)"
    }
  },
  {
    "id": 203,
    "kanji": "鳥居",
    "jp_reading": "torii",
    "zh_pinyin": "niǎojū",
    "meaning_en": "JP: Shinto shrine gateway; ZH: bird dwelling / avian perch",
    "relation": "false_friend",
    "fun_fact": "Literally bird dwelling, these iconic vermilion Shinto gates mark the boundary to sacred grounds, while Chinese reads them purely as bird perches.",
    "clues": [
      "Visitors walked beneath the tall vermilion _____ entering the shrine.",
      "Sparrows nested peacefully in the quiet forest _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "鳥",
      "icon": "🐦",
      "name": "Bird",
      "position": "left",
      "breakdown": "鳥 contains 鳥 (Bird)"
    }
  },
  {
    "id": 204,
    "kanji": "為替",
    "jp_reading": "kawase",
    "zh_pinyin": "wèitì",
    "meaning_en": "JP: money exchange / postal money order; ZH: for the sake of replacing",
    "relation": "false_friend",
    "fun_fact": "Derived from the classical Japanese verb kawasu (to exchange), it is the backbone of Japanese foreign exchange banking, looking completely cryptic in Chinese.",
    "clues": [
      "Check today’s foreign _____ rate before converting dollars to yen.",
      "He volunteered to step in _____ his sick coworker."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "為",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "為 carries the core character meaning"
    }
  },
  {
    "id": 205,
    "kanji": "着物",
    "jp_reading": "kimono",
    "zh_pinyin": "zhewù",
    "meaning_en": "JP: traditional kimono robe; ZH: touching objects / adhering matter",
    "relation": "false_friend",
    "fun_fact": "Originally meaning simply things to wear in Japanese, it became the globally recognized robe, whereas in Chinese it means articles adhering to surfaces.",
    "clues": [
      "She wore a silk _____ tied with an ornate sash for New Year.",
      "Dust particles easily _____ to a statically charged screen."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "目",
      "icon": "👁️",
      "name": "Eye / Sight",
      "position": "left",
      "breakdown": "着 contains 目 (Eye / Sight)"
    }
  },
  {
    "id": 206,
    "kanji": "襖",
    "jp_reading": "fusuma",
    "zh_pinyin": "ǎo",
    "meaning_en": "JP: opaque sliding room partition; ZH: lined winter jacket / padded coat",
    "relation": "false_friend",
    "fun_fact": "In Chinese, ao is a warm padded winter coat, but Japanese interior architecture appropriated the character for paper-covered sliding partition doors.",
    "clues": [
      "Slide open the painted paper _____ to connect the two tatami rooms.",
      "She buttoned up her thick padded _____ before stepping into the snow."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "襖",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "襖 carries the core character meaning"
    }
  },
  {
    "id": 207,
    "kanji": "羊羹",
    "jp_reading": "yōkan",
    "zh_pinyin": "yánggēng",
    "meaning_en": "JP: sweet jellied red bean paste confection; ZH: hot lamb soup / mutton broth",
    "relation": "false_friend",
    "fun_fact": "Originally a savory Chinese lamb broth that solidified into gelatin when cooled, Zen Buddhist monks in vegetarian Japan adapted it into sweet bean jelly.",
    "clues": [
      "Slices of sweet jellied red-bean _____ were served with bitter green tea.",
      "A steaming bowl of spiced _____ warmed them up on a freezing night."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "羊",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "羊 carries the core character meaning"
    }
  },
  {
    "id": 208,
    "kanji": "銭湯",
    "jp_reading": "sentō",
    "zh_pinyin": "qiántāng",
    "meaning_en": "JP: communal public bathhouse; ZH: coin soup",
    "relation": "false_friend",
    "fun_fact": "Combining fee/coin (sen) and hot bath (to), it is Japan's traditional paid public bath, sounding humorously like broth boiled with money to Chinese speakers.",
    "clues": [
      "Locals brought towels and soap to soak at the neighborhood _____.",
      "The prank sounded as absurd as boiling a pot of _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "钅",
      "icon": "🪙",
      "name": "Metal",
      "position": "left",
      "breakdown": "銭 contains 钅 (Metal)"
    }
  },
  {
    "id": 209,
    "kanji": "漬物",
    "jp_reading": "tsukemono",
    "zh_pinyin": "zèwù",
    "meaning_en": "JP: pickled preserved vegetables; ZH: soaked things / steepings",
    "relation": "false_friend",
    "fun_fact": "Combining soaking/pickling (tsuke) with things (mono), this ubiquitous Japanese side dish is read literally by Chinese readers as soaked objects.",
    "clues": [
      "Crunchy salted _____ are served alongside almost every bowl of rice.",
      "Herbs left _____ in the jar infused the vinegar with flavor."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "漬 contains 氵 (Water)"
    }
  },
  {
    "id": 210,
    "kanji": "佃煮",
    "jp_reading": "tsukudani",
    "zh_pinyin": "tiànzhǔ",
    "meaning_en": "JP: seafood or seaweed simmered in soy sauce; ZH: tenant farmer boiling",
    "relation": "false_friend",
    "fun_fact": "Originated on Tsukuda Island in Edo by preserving small fish in sweet soy sauce; to Chinese readers, the characters suggest tenant farmers cooking.",
    "clues": [
      "Sweet-salty simmered _____ makes a classic savory bento topping.",
      "Historical records described _____ preparing meals in the field."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "佃",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "佃 carries the core character meaning"
    }
  },
  {
    "id": 211,
    "kanji": "質屋",
    "jp_reading": "shichiya",
    "zh_pinyin": "zhìwū",
    "meaning_en": "JP: pawnbroker shop; ZH: pawn room / hostage quarters",
    "relation": "false_friend",
    "fun_fact": "Using the kanji for pledge/hostage (shichi/zhi), Japanese combines it with shop (ya) for pawnshops, whereas modern Chinese uses dangpu.",
    "clues": [
      "He brought an antique watch to the _____ to get a quick cash loan.",
      "Envoys were housed inside the guarded _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "貝",
      "icon": "💰",
      "name": "Value / Wealth",
      "position": "left",
      "breakdown": "質 contains 貝 (Value / Wealth)"
    }
  },
  {
    "id": 212,
    "kanji": "寄付",
    "jp_reading": "kifu",
    "zh_pinyin": "jìfù",
    "meaning_en": "JP: charitable monetary donation; ZH: send on deposit / mail to care of",
    "relation": "false_friend",
    "fun_fact": "In Japanese, kifu is the standard term for contributing funds to charity, while in Chinese postal context, jifu historically meant sending items on deposit.",
    "clues": [
      "Generous alumni made a large _____ to fund student scholarships.",
      "Please _____ the parcel to the front desk if nobody is home."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "寄",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "寄 carries the core character meaning"
    }
  },
  {
    "id": 213,
    "kanji": "悪寒",
    "jp_reading": "okan",
    "zh_pinyin": "èhán",
    "meaning_en": "JP: fever chills / ague; ZH: aversion to cold temperatures",
    "relation": "false_friend",
    "fun_fact": "In Japanese medicine, okan refers to the uncontrollable shivering that precedes a high fever, whereas Chinese ehan describes disliking cold climates.",
    "clues": [
      "Sudden shivering _____ warned him that a high fever was coming on.",
      "Tropical birds suffer from an acute _____ during winter frosts."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "心",
      "icon": "❤️",
      "name": "Heart / Mind",
      "position": "whole",
      "breakdown": "悪 contains 心 (Heart / Mind)"
    }
  },
  {
    "id": 214,
    "kanji": "泥水",
    "jp_reading": "doromizu",
    "zh_pinyin": "níshuǐ",
    "meaning_en": "JP: demimonde / red-light district life; ZH: muddy water / plastering mortar",
    "relation": "false_friend",
    "fun_fact": "Beyond literal muddy water, Japanese literature idiomatically calls working in the pleasure quarters living in the mud-water world (doromizu-kagyō).",
    "clues": [
      "Novels depicted the bittersweet lives of performers in the _____.",
      "Heavy rain turned the unpaved country lane into thick _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "泥 contains 氵 (Water)"
    }
  },
  {
    "id": 215,
    "kanji": "有為",
    "jp_reading": "yūi",
    "zh_pinyin": "yǒuwéi",
    "meaning_en": "JP: promising talent / capable; ZH: action-oriented / having great promise",
    "relation": "half_friend",
    "fun_fact": "Both derive from Buddhist active worldly karma, developing into secular descriptions of promising youth with bright futures.",
    "clues": [
      "Mentors praised her as a _____ young engineer with a bright future.",
      "Mentors praised her as a _____ young engineer with a bright future."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "有",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "有 carries the core character meaning"
    }
  },
  {
    "id": 216,
    "kanji": "算盤",
    "jp_reading": "soroban",
    "zh_pinyin": "suànpán",
    "meaning_en": "JP: Japanese abacus; ZH: Chinese abacus / calculating scheme",
    "relation": "half_friend",
    "fun_fact": "Imported from Ming China, Japan modified the beads from a 2:5 configuration to a 1:4 design, keeping the classical name intact.",
    "clues": [
      "Shopkeepers clicked wooden beads on an _____ to tally prices.",
      "Shopkeepers clicked wooden beads on an _____ to tally prices."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "竹",
      "icon": "🎋",
      "name": "Bamboo",
      "position": "top",
      "breakdown": "算 contains 竹 (Bamboo)"
    }
  },
  {
    "id": 217,
    "kanji": "空手",
    "jp_reading": "karate",
    "zh_pinyin": "kōngshǒu",
    "meaning_en": "JP: martial art of karate; ZH: empty-handed",
    "relation": "half_friend",
    "fun_fact": "Originally written as Chinese hand in Okinawa, the first character was changed in 1930s Japan to empty hand, aligning with Chinese kongshou.",
    "clues": [
      "Students practiced high kicks and blocks in their _____ dojo.",
      "He showed up at the front door completely _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "手",
      "icon": "✋",
      "name": "Hand",
      "position": "whole",
      "breakdown": "手 contains 手 (Hand)"
    }
  },
  {
    "id": 218,
    "kanji": "芸者",
    "jp_reading": "geisha",
    "zh_pinyin": "yìzhě",
    "meaning_en": "JP: traditional geisha entertainer; ZH: professional artist / artisan",
    "relation": "half_friend",
    "fun_fact": "Literally practitioner of arts; Chinese applies it widely to theatrical performers and artisans, while Japanese made it a globally recognized icon.",
    "clues": [
      "Guests admired the traditional dance and shamisen music of the _____.",
      "The museum honored the master _____ for decades of fine craftsmanship."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "艹",
      "icon": "🌿",
      "name": "Plant / Herb",
      "position": "top",
      "breakdown": "芸 contains 艹 (Plant / Herb)"
    }
  },
  {
    "id": 219,
    "kanji": "忍者",
    "jp_reading": "ninja",
    "zh_pinyin": "rěnzhě",
    "meaning_en": "JP: covert shinobi assassin / scout; ZH: person who exercises patient endurance",
    "relation": "half_friend",
    "fun_fact": "In Chinese, renzhe is an ethically self-controlled person who endures hardship, while Japanese shinobi/ninja emphasized covert stealth.",
    "clues": [
      "Legends tell of a stealthy _____ scaling castle walls under moonlight.",
      "Proverbs praise a patient _____ who stays calm under provocation."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "忍",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "忍 carries the core character meaning"
    }
  },
  {
    "id": 220,
    "kanji": "侍",
    "jp_reading": "samurai",
    "zh_pinyin": "shì",
    "meaning_en": "JP: samurai warrior; ZH: wait upon / attendant servant",
    "relation": "half_friend",
    "fun_fact": "Derived from the classical Japanese verb saburau (to serve closely), turning royal bodyguards into warrior nobles, while Chinese kept the serving verb.",
    "clues": [
      "Armored _____ swore loyalty to their feudal lord in battle.",
      "Palace attendants stood ready to _____ the royal family."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "侍 contains 亻 (Person)"
    }
  },
  {
    "id": 221,
    "kanji": "将軍",
    "jp_reading": "shōgun",
    "zh_pinyin": "jiāngjūn",
    "meaning_en": "JP: hereditary military dictator; ZH: military general / chess check",
    "relation": "half_friend",
    "fun_fact": "In Chinese, jiangjun is any general rank officer or chess check, whereas in Japanese history, Shogun specifically designated the supreme military ruler.",
    "clues": [
      "For centuries, the _____ ruled Japan from Edo Castle.",
      "The _____ moved his knight forward to put the king in check."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "車",
      "icon": "🚗",
      "name": "Vehicle",
      "position": "left",
      "breakdown": "軍 contains 車 (Vehicle)"
    }
  },
  {
    "id": 222,
    "kanji": "浪人",
    "jp_reading": "rōnin",
    "zh_pinyin": "làngrén",
    "meaning_en": "JP: masterless samurai / university exam repeater; ZH: drifter / vagabond",
    "relation": "half_friend",
    "fun_fact": "Literally wave man; originally displaced wandering peasants in China, later masterless samurai, and now students studying another year for college entry.",
    "clues": [
      "After his lord’s fall, the masterless _____ wandered the countryside.",
      "A carefree _____ traveled from town to town with only a backpack."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "浪 contains 氵 (Water)"
    }
  },
  {
    "id": 223,
    "kanji": "鳥肌",
    "jp_reading": "torihada",
    "zh_pinyin": "niǎojī",
    "meaning_en": "JP: goosebumps; ZH: chicken/bird skin flesh",
    "relation": "half_friend",
    "fun_fact": "Both languages associate goosebumps with plucked fowl, though Chinese more commonly says chicken skin (jipi) while Japanese prefers bird skin (torihada).",
    "clues": [
      "The spooky ghost story gave everyone _____ on their arms.",
      "The spooky ghost story gave everyone _____ on their arms."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "鳥",
      "icon": "🐦",
      "name": "Bird",
      "position": "left",
      "breakdown": "鳥 contains 鳥 (Bird)"
    }
  },
  {
    "id": 224,
    "kanji": "紅葉",
    "jp_reading": "kōyō",
    "zh_pinyin": "hóngyè",
    "meaning_en": "JP: autumn colored leaves; ZH: red maple leaves",
    "relation": "half_friend",
    "fun_fact": "Read as kōyō or momiji in Japanese to encompass all deciduous autumn color changes, whereas Chinese hongye focuses explicitly on red maple foliage.",
    "clues": [
      "Tourists hiked Kyoto’s hills in November to admire the _____.",
      "Crimson _____ drifted down onto the stone garden path."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "艹",
      "icon": "🌿",
      "name": "Plant / Herb",
      "position": "top",
      "breakdown": "葉 contains 艹 (Plant / Herb)"
    }
  },
  {
    "id": 225,
    "kanji": "浴衣",
    "jp_reading": "yukata",
    "zh_pinyin": "yùyī",
    "meaning_en": "JP: light cotton summer kimono; ZH: terrycloth bathrobe",
    "relation": "half_friend",
    "fun_fact": "Originating as an aristocrat's steam-bath undergarment, yukata evolved into festival wear in Japan, while Chinese uses yuyi for modern bathrobes.",
    "clues": [
      "Festival-goers wore colorful cotton _____ while watching fireworks.",
      "She wrapped herself in a plush towel _____ after stepping out of the tub."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "衣",
      "icon": "👘",
      "name": "Clothing",
      "position": "left",
      "breakdown": "衣 contains 衣 (Clothing)"
    }
  },
  {
    "id": 226,
    "kanji": "下駄",
    "jp_reading": "geta",
    "zh_pinyin": "xiàtuó",
    "meaning_en": "JP: elevated wooden thong clogs; ZH: lower wooden footwear teeth",
    "relation": "half_friend",
    "fun_fact": "The wooden clogs invented in ancient southern China to traverse muddy roads survived continuously in Japanese geta footwear.",
    "clues": [
      "The clack-clack of wooden _____ echoed along the stone pavement.",
      "The clack-clack of wooden _____ echoed along the stone pavement."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "下",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "下 carries the core character meaning"
    }
  },
  {
    "id": 227,
    "kanji": "畳",
    "jp_reading": "tatami",
    "zh_pinyin": "dié",
    "meaning_en": "JP: rush-covered woven straw flooring mat; ZH: fold up / stack in layers",
    "relation": "half_friend",
    "fun_fact": "Derived from the Japanese verb tatamu (to fold up portable mats), while Chinese preserves the original verbal meaning of folding and stacking.",
    "clues": [
      "Take off your slippers before stepping onto the woven _____ mat.",
      "She neatly _____ the freshly washed laundry into a stack."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "畳",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "畳 carries the core character meaning"
    }
  },
  {
    "id": 228,
    "kanji": "障子",
    "jp_reading": "shōji",
    "zh_pinyin": "zhàngzi",
    "meaning_en": "JP: translucent paper-paned sliding screen lattice; ZH: obstacle screen / protective partition",
    "relation": "half_friend",
    "fun_fact": "In ancient China, zhangzi shielded people from cold drafts, which Japan refined into delicate wooden latticework pasted with translucent washi paper.",
    "clues": [
      "Soft morning sunlight filtered through the paper-latticed _____.",
      "Workers placed a wooden _____ to block the cold draft."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "子 contains 子 (Child)"
    }
  },
  {
    "id": 229,
    "kanji": "暖簾",
    "jp_reading": "noren",
    "zh_pinyin": "nuǎnjiān",
    "meaning_en": "JP: commercial split-doorway fabric curtain; ZH: thermal hanging curtain",
    "relation": "half_friend",
    "fun_fact": "Originally thermal doorway drapes in Zen temples, noren became shopkeeper branding banners in Japan, symbolizing corporate reputation.",
    "clues": [
      "Part the split fabric _____ at the doorway to enter the ramen shop.",
      "Hang a heavy insulated _____ across the door to keep heat inside."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "日",
      "icon": "☀️",
      "name": "Sun / Time",
      "position": "left",
      "breakdown": "暖 contains 日 (Sun / Time)"
    }
  },
  {
    "id": 230,
    "kanji": "提灯",
    "jp_reading": "chōchin",
    "zh_pinyin": "tíbiǎo",
    "meaning_en": "JP: collapsible paper-ribbed lantern; ZH: carrying a lantern",
    "relation": "half_friend",
    "fun_fact": "Literally carrying a lamp; in Japanese it represents the distinct bamboo-ribbed collapsible cylindrical paper lantern hung outside taverns.",
    "clues": [
      "Red paper _____ swayed gently outside the izakaya entrance.",
      "Watchmen walked the dark alleyways _____ to light the path."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "扌",
      "icon": "✋",
      "name": "Hand",
      "position": "left",
      "breakdown": "提 contains 扌 (Hand)"
    }
  },
  {
    "id": 231,
    "kanji": "煎餅",
    "jp_reading": "senbei",
    "zh_pinyin": "jiānbing",
    "meaning_en": "JP: hard toasted rice cracker; ZH: pan-fried thin savory wheat crepe",
    "relation": "half_friend",
    "fun_fact": "While Northern Chinese jianbing is a soft rolled breakfast crepe, Japanese senbei evolved into hard, savory baked or grilled rice crackers.",
    "clues": [
      "Crunchy soy-glazed _____ crackers make a classic tea-time snack.",
      "Street vendors folded egg and scallions inside a hot _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "灬",
      "icon": "🔥",
      "name": "Fire",
      "position": "whole",
      "breakdown": "煎 contains 灬 (Fire)"
    }
  },
  {
    "id": 232,
    "kanji": "刺身",
    "jp_reading": "sashimi",
    "zh_pinyin": "cìshēn",
    "meaning_en": "JP: sliced fresh raw fish; ZH: tattooing or piercing the human flesh",
    "relation": "half_friend",
    "fun_fact": "Literally pierced flesh; Edo culinary masters coined sashimi to avoid cutting the fish's body (kirimi), while in Chinese it evokes skin tattooing.",
    "clues": [
      "Slices of fresh raw tuna _____ were arranged neatly over ice.",
      "Ancient warriors practiced ritual _____ on their arms."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "刺",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "刺 carries the core character meaning"
    }
  },
  {
    "id": 233,
    "kanji": "味噌",
    "jp_reading": "miso",
    "zh_pinyin": "wèicēng",
    "meaning_en": "JP: fermented soybean seasoning paste; ZH: flavored miso paste",
    "relation": "half_friend",
    "fun_fact": "Derived from early Chinese fermented seasonings (jiang), Japan standardized miso into an indispensable soup paste and savory cooking foundation.",
    "clues": [
      "Whisk a spoonful of fermented _____ paste into the simmering dashi.",
      "Whisk a spoonful of fermented _____ paste into the simmering dashi."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "味 contains 口 (Mouth)"
    }
  },
  {
    "id": 234,
    "kanji": "居酒屋",
    "jp_reading": "izakaya",
    "zh_pinyin": "jūjiǔwū",
    "meaning_en": "JP: casual dining tavern; ZH: stay-and-drink house",
    "relation": "half_friend",
    "fun_fact": "In Edo Japan, customers would stay at the sake shop (i-zake) to drink directly on premise, creating the modern izakaya culture.",
    "clues": [
      "Coworkers stopped by a lively _____ after work for skewers and drinks.",
      "Coworkers stopped by a lively _____ after work for skewers and drinks."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "酒 contains 氵 (Water)"
    }
  },
  {
    "id": 235,
    "kanji": "屋台",
    "jp_reading": "yatai",
    "zh_pinyin": "wūtái",
    "meaning_en": "JP: mobile street food pushcart / festival float; ZH: roof terrace platform",
    "relation": "half_friend",
    "fun_fact": "In Japan, yatai famous in Fukuoka are open-air wheeled street stalls serving ramen and skewers, while Chinese reads it as a roof pavilion.",
    "clues": [
      "Steam rose from bowls of ramen at the street-side _____.",
      "Neighbors set up chairs on the open rooftop _____ to watch the sunset."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "屋",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "屋 carries the core character meaning"
    }
  },
  {
    "id": 236,
    "kanji": "旅館",
    "jp_reading": "ryokan",
    "zh_pinyin": "lǚguǎn",
    "meaning_en": "JP: traditional tatami-matted inn; ZH: standard hotel or guesthouse",
    "relation": "half_friend",
    "fun_fact": "While Chinese lvguan is an umbrella word for modern hotels, Japanese ryokan strictly implies traditional hot springs, futons, and kaiseki dining.",
    "clues": [
      "Guests slept on soft futons in a traditional hot-spring _____.",
      "Travelers booked a clean room at a downtown _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "飠",
      "icon": "🍜",
      "name": "Food",
      "position": "left",
      "breakdown": "館 contains 飠 (Food)"
    }
  },
  {
    "id": 237,
    "kanji": "料亭",
    "jp_reading": "ryōtei",
    "zh_pinyin": "liàotíng",
    "meaning_en": "JP: exclusive high-end traditional restaurant; ZH: dining pavilion",
    "relation": "half_friend",
    "fun_fact": "In Japan, ryotei are discreet, high-class establishments hosting top politicians and corporate executives, far more formal than Chinese dining pavilions.",
    "clues": [
      "Executives hosted a private kaiseki dinner at an exclusive _____.",
      "Guests rested inside the lakeside garden _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "米",
      "icon": "🌾",
      "name": "Grain / Rice",
      "position": "left",
      "breakdown": "料 contains 米 (Grain / Rice)"
    }
  },
  {
    "id": 238,
    "kanji": "供養",
    "jp_reading": "kuyō",
    "zh_pinyin": "gōngyǎng",
    "meaning_en": "JP: memorial ritual for dead spirits or objects; ZH: provide food support to parents or monks",
    "relation": "half_friend",
    "fun_fact": "In Chinese, gongyang means dutifully feeding elders or monks, whereas Japanese kuyō includes memorializing expired household needles and broken dolls.",
    "clues": [
      "Temples hold an annual _____ ceremony to honor departed spirits.",
      "Filial children work hard to _____ their aging parents."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "供 contains 亻 (Person)"
    }
  },
  {
    "id": 239,
    "kanji": "市役所",
    "jp_reading": "shiyakusho",
    "zh_pinyin": "shìyìsuǒ",
    "meaning_en": "JP: municipal city hall; ZH: city administrative station",
    "relation": "half_friend",
    "fun_fact": "Using yaku (public service duties), Japan standardized shiyakusho for municipal civic offices, while modern China uses shizhengfu.",
    "clues": [
      "Residents visited _____ to register their new home address.",
      "Residents visited _____ to register their new home address."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "市",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "市 carries the core character meaning"
    }
  },
  {
    "id": 240,
    "kanji": "裁判所",
    "jp_reading": "saibansho",
    "zh_pinyin": "cáipànsuǒ",
    "meaning_en": "JP: court of law; ZH: tribunal / sports adjudication desk",
    "relation": "half_friend",
    "fun_fact": "In Japan, saibansho is the constitutional court of justice, whereas Chinese reserves fayuan for legal courts and caipansuo for arbitration or sports judging.",
    "clues": [
      "Both lawyers presented their evidence before the _____.",
      "Athletes checked the match schedule at the _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "刀",
      "icon": "⚔️",
      "name": "Blade / Cut",
      "position": "left",
      "breakdown": "判 contains 刀 (Blade / Cut)"
    }
  },
  {
    "id": 241,
    "kanji": "裁判",
    "jp_reading": "saiban",
    "zh_pinyin": "cáipàn",
    "meaning_en": "JP: judicial trial / legal litigation; ZH: athletic sports referee / umpire",
    "relation": "half_friend",
    "fun_fact": "In Japan, saiban is an official trial before a judge, while in China, caipan is the sports referee blowing a whistle on the pitch.",
    "clues": [
      "The high-profile _____ lasted three weeks before the verdict.",
      "The _____ blew his whistle to signal an offside foul."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "刀",
      "icon": "⚔️",
      "name": "Blade / Cut",
      "position": "left",
      "breakdown": "判 contains 刀 (Blade / Cut)"
    }
  },
  {
    "id": 242,
    "kanji": "大統領",
    "jp_reading": "daitōryō",
    "zh_pinyin": "dàtǒnglǐng",
    "meaning_en": "JP: head of state president; ZH: historical supreme military commander",
    "relation": "half_friend",
    "fun_fact": "Early Japanese diplomats coined daitōryō for American presidents; modern Chinese adapted zongtong for heads of state, leaving datongling historical.",
    "clues": [
      "Voters elected a new _____ to serve a four-year term in office.",
      "Chronicles recorded the _____ commanding the northern frontier."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "大",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "大 carries the core character meaning"
    }
  },
  {
    "id": 243,
    "kanji": "株",
    "jp_reading": "kabu",
    "zh_pinyin": "zhū",
    "meaning_en": "JP: corporate financial stock share / tree stump; ZH: plant stalk / tree stump",
    "relation": "half_friend",
    "fun_fact": "Originated from merchant guilds sharing stump equity in Edo markets, kabu became the Japanese word for corporate equities and stocks.",
    "clues": [
      "Investors checked the daily price of tech company _____.",
      "A woodpecker tapped loudly on the hollow tree _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "株 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 244,
    "kanji": "株式",
    "jp_reading": "kabushiki",
    "zh_pinyin": "zhūshì",
    "meaning_en": "JP: joint-stock company equity shares; ZH: stump-type system",
    "relation": "half_friend",
    "fun_fact": "Coined in Meiji Japan to establish modern corporate shareholder law (kabushiki kaisha), while Chinese adopted the translation gupiao.",
    "clues": [
      "Founders issued _____ shares to raise capital for the new corporation.",
      "Founders issued _____ shares to raise capital for the new corporation."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "株 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 245,
    "kanji": "借金",
    "jp_reading": "shakkin",
    "zh_pinyin": "jièjīn",
    "meaning_en": "JP: monetary debt / borrowed loan; ZH: borrowed cash funds",
    "relation": "half_friend",
    "fun_fact": "Both mean borrowing money, but Japanese shakkin serves as a heavy everyday noun for being in debt or owing financial obligations.",
    "clues": [
      "It took five years of budgeting to pay off his student _____.",
      "It took five years of budgeting to pay off his student _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "借 contains 亻 (Person)"
    }
  },
  {
    "id": 246,
    "kanji": "給与",
    "jp_reading": "kyūyo",
    "zh_pinyin": "jǐyǔ",
    "meaning_en": "JP: employee monthly salary / paycheck; ZH: bestow / grant to someone",
    "relation": "half_friend",
    "fun_fact": "In Chinese, jiyu is a formal verb for giving or granting, while Japanese labor law uses kyūyo as the legal term for employee wages.",
    "clues": [
      "Employees receive their monthly _____ via direct bank deposit.",
      "The foundation decided to _____ grants to young researchers."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "給",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "給 carries the core character meaning"
    }
  },
  {
    "id": 247,
    "kanji": "残業",
    "jp_reading": "zangyō",
    "zh_pinyin": "cányè",
    "meaning_en": "JP: working overtime at work; ZH: leftover business / residual work",
    "relation": "half_friend",
    "fun_fact": "In Japan, zangyo is the institutionalized culture of staying late at the office, while Chinese uses jiaban for overtime shifts.",
    "clues": [
      "During tax season, accountants often work two hours of _____.",
      "During tax season, accountants often work two hours of _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "業 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 248,
    "kanji": "出張",
    "jp_reading": "shucchō",
    "zh_pinyin": "chūzhāng",
    "meaning_en": "JP: corporate business trip; ZH: open outward / spread out display",
    "relation": "half_friend",
    "fun_fact": "Derived from pitching military field tents forward, Japanese shucho is an everyday business trip, whereas Chinese uses chuchai.",
    "clues": [
      "She flew to Osaka on a three-day _____ to meet clients.",
      "She flew to Osaka on a three-day _____ to meet clients."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "弓",
      "icon": "🏹",
      "name": "Bow / Lineage",
      "position": "left",
      "breakdown": "張 contains 弓 (Bow / Lineage)"
    }
  },
  {
    "id": 249,
    "kanji": "組合",
    "jp_reading": "kumiai",
    "zh_pinyin": "zǔhé",
    "meaning_en": "JP: trade union / cooperative society; ZH: combine / permutation combination",
    "relation": "half_friend",
    "fun_fact": "In Chinese, zuhe is a mathematical combination or musical group, whereas Japanese kumiai specifically denotes labor unions and agricultural co-ops.",
    "clues": [
      "Factory workers formed a labor _____ to negotiate better wages.",
      "Students calculated every possible _____ in probability class."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "糸",
      "icon": "🧵",
      "name": "Thread / Tie",
      "position": "left",
      "breakdown": "組 contains 糸 (Thread / Tie)"
    }
  },
  {
    "id": 250,
    "kanji": "会社",
    "jp_reading": "kaisha",
    "zh_pinyin": "huìshè",
    "meaning_en": "JP: business corporation / company; ZH: historical civic association / club",
    "relation": "half_friend",
    "fun_fact": "Inverting Chinese shehui (society), Japanese scholars created kaisha to denote commercial joint-stock business corporations.",
    "clues": [
      "Over five hundred engineers work at that software _____.",
      "Merchants formed a local _____ to support community festivals."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "人",
      "icon": "🧍",
      "name": "Person",
      "position": "whole",
      "breakdown": "会 contains 人 (Person)"
    }
  },
  {
    "id": 251,
    "kanji": "社長",
    "jp_reading": "shachō",
    "zh_pinyin": "shèzhǎng",
    "meaning_en": "JP: company president / corporate CEO; ZH: director of an agency / society head",
    "relation": "half_friend",
    "fun_fact": "In China, shezhang directs newspaper publishing agencies or communal organizations, while in Japan, shacho is the ultimate executive boss of any firm.",
    "clues": [
      "The _____ delivered a keynote speech to all company employees.",
      "The _____ approved the newspaper’s front-page editorial."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "社 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 252,
    "kanji": "部長",
    "jp_reading": "buchō",
    "zh_pinyin": "bùzhǎng",
    "meaning_en": "JP: department division head; ZH: national government cabinet minister",
    "relation": "half_friend",
    "fun_fact": "Calling someone bucho in a Tokyo office addresses a middle department manager, while in Beijing, buzhang addresses a top government minister.",
    "clues": [
      "Our sales _____ signed off on the quarterly budget report.",
      "The _____ of Education announced new national school reforms."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "部",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "部 carries the core character meaning"
    }
  },
  {
    "id": 253,
    "kanji": "面接",
    "jp_reading": "mensetsu",
    "zh_pinyin": "miànjiē",
    "meaning_en": "JP: job or school admissions interview; ZH: meet face-to-face / receive in person",
    "relation": "half_friend",
    "fun_fact": "While Chinese mianjie simply means meeting someone directly in person, Japanese mensetsu is the formal gauntlet of school and job interviews.",
    "clues": [
      "He wore his best tie for tomorrow morning’s job _____.",
      "The ambassador arrived at the palace for a formal _____ with the leader."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "扌",
      "icon": "✋",
      "name": "Hand",
      "position": "left",
      "breakdown": "接 contains 扌 (Hand)"
    }
  },
  {
    "id": 254,
    "kanji": "茶道",
    "jp_reading": "sadō",
    "zh_pinyin": "chádào",
    "meaning_en": "tea ceremony / way of tea",
    "relation": "true_friend",
    "fun_fact": "The philosophical pursuit of spiritual harmony through tea preparation, celebrated across centuries of East Asian cultural aesthetics.",
    "clues": [
      "Guests knelt quietly on tatami mats during the traditional _____.",
      "Guests knelt quietly on tatami mats during the traditional _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "茶 contains 口 (Mouth)"
    }
  },
  {
    "id": 255,
    "kanji": "華道",
    "jp_reading": "kadō",
    "zh_pinyin": "huádào",
    "meaning_en": "traditional flower arrangement / ikebana",
    "relation": "true_friend",
    "fun_fact": "Literally the way of flowers, both languages recognize it as an elevated discipline of balance, form, and natural appreciation.",
    "clues": [
      "She arranged pine branches and lilies in a ceramic vase for _____.",
      "She arranged pine branches and lilies in a ceramic vase for _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "艹",
      "icon": "🌿",
      "name": "Plant / Herb",
      "position": "top",
      "breakdown": "華 contains 艹 (Plant / Herb)"
    }
  },
  {
    "id": 256,
    "kanji": "柔道",
    "jp_reading": "jūdō",
    "zh_pinyin": "róudào",
    "meaning_en": "judo martial art",
    "relation": "true_friend",
    "fun_fact": "Founded by Kano Jigoro based on the principle of softness overcoming hard force (ju yoku go o seisu), shared worldwide.",
    "clues": [
      "Black-belt competitors scored points with clean throws in _____.",
      "Black-belt competitors scored points with clean throws in _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "辶",
      "icon": "🛤️",
      "name": "Path / Movement",
      "position": "left",
      "breakdown": "道 contains 辶 (Path / Movement)"
    }
  },
  {
    "id": 257,
    "kanji": "剣道",
    "jp_reading": "kendō",
    "zh_pinyin": "jiàndào",
    "meaning_en": "kendo / way of the sword",
    "relation": "true_friend",
    "fun_fact": "The classical martial path of swordsmanship, codified with bamboo shinai swords and protective bōgu armor.",
    "clues": [
      "Masked practitioners shouted loudly while sparring with bamboo swords in _____.",
      "Masked practitioners shouted loudly while sparring with bamboo swords in _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "钅",
      "icon": "🪙",
      "name": "Metal",
      "position": "left",
      "breakdown": "剣 contains 钅 (Metal)"
    }
  },
  {
    "id": 258,
    "kanji": "歌舞伎",
    "jp_reading": "kabuki",
    "zh_pinyin": "gēwǔjì",
    "meaning_en": "kabuki theatrical drama",
    "relation": "true_friend",
    "fun_fact": "Originally meaning out-of-the-ordinary (kabuku), it was assigned elegant kanji for singing (ka), dancing (bu), and acting skill (ki).",
    "clues": [
      "Actors in bold red-and-white face paint performed classical _____.",
      "Actors in bold red-and-white face paint performed classical _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "歌",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "歌 carries the core character meaning"
    }
  },
  {
    "id": 259,
    "kanji": "幕府",
    "jp_reading": "bakufu",
    "zh_pinyin": "mùfǔ",
    "meaning_en": "shogunate / tent government",
    "relation": "true_friend",
    "fun_fact": "Originally the field headquarters of Chinese commanding generals in battle, it became the established title of Japan's warrior governments.",
    "clues": [
      "For over 260 years, the Tokugawa _____ governed Japan from Edo.",
      "For over 260 years, the Tokugawa _____ governed Japan from Edo."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "广",
      "icon": "🏛️",
      "name": "Building",
      "position": "top",
      "breakdown": "府 contains 广 (Building)"
    }
  },
  {
    "id": 260,
    "kanji": "金魚",
    "jp_reading": "kingyo",
    "zh_pinyin": "jīnyú",
    "meaning_en": "goldfish",
    "relation": "true_friend",
    "fun_fact": "Bred from wild carp in Song Dynasty China and transported to Japan in 1502, sparking centuries of summer festival scooping games.",
    "clues": [
      "Children scooped bright orange _____ using paper nets at the summer festival.",
      "Children scooped bright orange _____ using paper nets at the summer festival."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "金",
      "icon": "🪙",
      "name": "Metal / Gold",
      "position": "whole",
      "breakdown": "金 contains 金 (Metal / Gold)"
    }
  },
  {
    "id": 261,
    "kanji": "鯉",
    "jp_reading": "koi",
    "zh_pinyin": "lǐ",
    "meaning_en": "carp fish",
    "relation": "true_friend",
    "fun_fact": "A symbol of perseverance across East Asia, celebrated for swimming up waterfalls to transform into mighty dragons.",
    "clues": [
      "Colorful _____ swam lazily beneath the wooden garden bridge.",
      "Colorful _____ swam lazily beneath the wooden garden bridge."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "魚",
      "icon": "🐟",
      "name": "Fish",
      "position": "left",
      "breakdown": "鯉 contains 魚 (Fish)"
    }
  },
  {
    "id": 262,
    "kanji": "桜",
    "jp_reading": "sakura",
    "zh_pinyin": "yīng",
    "meaning_en": "cherry blossom / cherry tree",
    "relation": "true_friend",
    "fun_fact": "The national floral emblem of spring in Japan, appreciated throughout East Asian classical literature for transient beauty.",
    "clues": [
      "Families spread picnic blankets under blooming pink _____ trees in April.",
      "Families spread picnic blankets under blooming pink _____ trees in April."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "桜 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 263,
    "kanji": "盆栽",
    "jp_reading": "bonsai",
    "zh_pinyin": "pénzāi",
    "meaning_en": "bonsai / potted dwarf tree",
    "relation": "true_friend",
    "fun_fact": "Originating from Chinese penjing tray plantings over a thousand years ago, it was perfected in Japan into the global art of miniature trees.",
    "clues": [
      "He spent twenty years shaping a tiny pine tree in a shallow _____ pot.",
      "He spent twenty years shaping a tiny pine tree in a shallow _____ pot."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "盆",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "盆 carries the core character meaning"
    }
  },
  {
    "id": 264,
    "kanji": "庭園",
    "jp_reading": "teien",
    "zh_pinyin": "tíngyuán",
    "meaning_en": "landscaped garden / park",
    "relation": "true_friend",
    "fun_fact": "Shared universally across both cultures to describe sophisticated landscaped courtyards integrating rocks, water, and flora.",
    "clues": [
      "Raked gravel, moss, and stone lanterns decorated the peaceful _____.",
      "Raked gravel, moss, and stone lanterns decorated the peaceful _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "广",
      "icon": "🏛️",
      "name": "Building",
      "position": "top",
      "breakdown": "庭 contains 广 (Building)"
    }
  },
  {
    "id": 265,
    "kanji": "温泉",
    "jp_reading": "onsen",
    "zh_pinyin": "wēnquán",
    "meaning_en": "natural geothermal hot spring",
    "relation": "true_friend",
    "fun_fact": "Literally warm spring; celebrated across East Asia's volcanic geology as therapeutic destinations for health and relaxation.",
    "clues": [
      "After skiing in the snow, nothing beats soaking in a steaming _____.",
      "After skiing in the snow, nothing beats soaking in a steaming _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "温 contains 氵 (Water)"
    }
  },
  {
    "id": 266,
    "kanji": "団扇",
    "jp_reading": "uchiwa",
    "zh_pinyin": "tuánshàn",
    "meaning_en": "non-folding round paper fan",
    "relation": "true_friend",
    "fun_fact": "Ancient round hand-fans symbolizing completeness and unity, carried during summer evening festivals in both nations.",
    "clues": [
      "She cooled herself with a round, non-folding paper _____ at the fireworks.",
      "She cooled herself with a round, non-folding paper _____ at the fireworks."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "団",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "団 carries the core character meaning"
    }
  },
  {
    "id": 267,
    "kanji": "扇子",
    "jp_reading": "sensu",
    "zh_pinyin": "shànzi",
    "meaning_en": "folding paper fan",
    "relation": "true_friend",
    "fun_fact": "Invented in Japan during the Heian period as folding slats, it was subsequently gifted to the Chinese imperial court and adopted broadly.",
    "clues": [
      "He snapped open his folding bamboo _____ on a humid summer afternoon.",
      "He snapped open his folding bamboo _____ on a humid summer afternoon."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "子 contains 子 (Child)"
    }
  },
  {
    "id": 268,
    "kanji": "折紙",
    "jp_reading": "origami",
    "zh_pinyin": "zhézhǐ",
    "meaning_en": "origami / paper folding craft",
    "relation": "true_friend",
    "fun_fact": "Combining folding (ori/zhe) and paper (kami/zhi), this delicate art form bridges childhood games and high-tech aerospace folding design.",
    "clues": [
      "Kids folded colorful squares of paper into cranes during _____ class.",
      "Kids folded colorful squares of paper into cranes during _____ class."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "扌",
      "icon": "✋",
      "name": "Hand",
      "position": "left",
      "breakdown": "折 contains 扌 (Hand)"
    }
  },
  {
    "id": 269,
    "kanji": "漆器",
    "jp_reading": "shikki",
    "zh_pinyin": "qīqì",
    "meaning_en": "lacquerware vessel",
    "relation": "true_friend",
    "fun_fact": "The revered East Asian craft of coating wooden bowls with purified Toxicodendron vernicifluum tree resin for water-resistant sheen.",
    "clues": [
      "Miso soup was served in glossy red-and-black wooden _____ bowls.",
      "Miso soup was served in glossy red-and-black wooden _____ bowls."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "器 contains 口 (Mouth)"
    }
  },
  {
    "id": 270,
    "kanji": "陶器",
    "jp_reading": "tōki",
    "zh_pinyin": "táoqì",
    "meaning_en": "earthenware pottery / ceramics",
    "relation": "true_friend",
    "fun_fact": "Low to medium-fire clay ware fired in kilns, representing millennia of continuous shared ceramic culture.",
    "clues": [
      "The artisan shaped wet clay on a spinning wheel to craft _____.",
      "The artisan shaped wet clay on a spinning wheel to craft _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "器 contains 口 (Mouth)"
    }
  },
  {
    "id": 271,
    "kanji": "磁器",
    "jp_reading": "jiki",
    "zh_pinyin": "cíqì",
    "meaning_en": "fine porcelain",
    "relation": "true_friend",
    "fun_fact": "High-fired vitrified translucent ceramic ware made with kaolin clay, prized along global trade routes as china.",
    "clues": [
      "Collectors admired the delicate blue-and-white translucent _____.",
      "Collectors admired the delicate blue-and-white translucent _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "器 contains 口 (Mouth)"
    }
  },
  {
    "id": 272,
    "kanji": "蚊帳",
    "jp_reading": "kaya",
    "zh_pinyin": "wénzhàng",
    "meaning_en": "mosquito bed net",
    "relation": "true_friend",
    "fun_fact": "Literally mosquito curtain; hung over family sleeping beds in hot summer nights throughout ancient East Asian villages.",
    "clues": [
      "They hung a fine mesh _____ around the bed on humid summer nights.",
      "They hung a fine mesh _____ around the bed on humid summer nights."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "蚊",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "蚊 carries the core character meaning"
    }
  },
  {
    "id": 273,
    "kanji": "団子",
    "jp_reading": "dango",
    "zh_pinyin": "tuánzǐ",
    "meaning_en": "round dough dumpling / sweet rice ball",
    "relation": "true_friend",
    "fun_fact": "A shared character compound describing small round spherical dumplings, immortalized in the Japanese proverb hana yori dango.",
    "clues": [
      "Three sweet chewy _____ rice balls were skewered on a bamboo stick.",
      "Three sweet chewy _____ rice balls were skewered on a bamboo stick."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "子 contains 子 (Child)"
    }
  },
  {
    "id": 274,
    "kanji": "寿司",
    "jp_reading": "sushi",
    "zh_pinyin": "shòusī",
    "meaning_en": "sushi vinegar-seasoned rice dish",
    "relation": "true_friend",
    "fun_fact": "Written with auspicious characters wishing long life (su-shi), this world-famous dish traces back to Southeast Asian fermented fish narezushi.",
    "clues": [
      "Fresh slices of salmon rested atop bite-sized vinegared rice _____.",
      "Fresh slices of salmon rested atop bite-sized vinegared rice _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "寿",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "寿 carries the core character meaning"
    }
  },
  {
    "id": 275,
    "kanji": "納豆",
    "jp_reading": "nattō",
    "zh_pinyin": "nàdòu",
    "meaning_en": "fermented sticky soybeans",
    "relation": "true_friend",
    "fun_fact": "Literally temple kitchen beans, recognized across both cultures for its pungent probiotic stringiness and exceptional nutrient density.",
    "clues": [
      "She stirred sticky fermented _____ with mustard and soy sauce over rice.",
      "She stirred sticky fermented _____ with mustard and soy sauce over rice."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "納",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "納 carries the core character meaning"
    }
  },
  {
    "id": 276,
    "kanji": "豆腐",
    "jp_reading": "tōfu",
    "zh_pinyin": "dòufu",
    "meaning_en": "tofu / soybean curd",
    "relation": "true_friend",
    "fun_fact": "Invented during the Han Dynasty in China and introduced to Japan during the Nara period, it remains an indispensable East Asian staple.",
    "clues": [
      "Soft white cubes of _____ simmered gently in the vegetable hotpot.",
      "Soft white cubes of _____ simmered gently in the vegetable hotpot."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "豆",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "豆 carries the core character meaning"
    }
  },
  {
    "id": 277,
    "kanji": "蕎麦",
    "jp_reading": "soba",
    "zh_pinyin": "qiáomài",
    "meaning_en": "buckwheat / soba noodles",
    "relation": "true_friend",
    "fun_fact": "Both writing systems use these characters for Fagopyrum esculentum, famous in Tokyo as slender noodles slurped for longevity.",
    "clues": [
      "Chilled buckwheat _____ noodles are dipped into savory tsuyu broth.",
      "Chilled buckwheat _____ noodles are dipped into savory tsuyu broth."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "蕎",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "蕎 carries the core character meaning"
    }
  },
  {
    "id": 278,
    "kanji": "烏冬",
    "jp_reading": "udon",
    "zh_pinyin": "wūdōng",
    "meaning_en": "udon wheat noodles",
    "relation": "true_friend",
    "fun_fact": "Thick wheat flour noodles eaten in hot savory broth, whose kanji spelling is shared across Chinese and Japanese menus.",
    "clues": [
      "Thick, chewy white _____ noodles arrived in a steaming bowl of broth.",
      "Thick, chewy white _____ noodles arrived in a steaming bowl of broth."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "烏",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "烏 carries the core character meaning"
    }
  },
  {
    "id": 279,
    "kanji": "抹茶",
    "jp_reading": "matcha",
    "zh_pinyin": "mòchá",
    "meaning_en": "finely ground green tea powder",
    "relation": "true_friend",
    "fun_fact": "The Song Dynasty method of grinding steamed green tea leaves on stone mills, famously preserved through the Japanese tea ceremony.",
    "clues": [
      "She whisked bright green _____ powder with hot water using a bamboo whisk.",
      "She whisked bright green _____ powder with hot water using a bamboo whisk."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "口",
      "icon": "👄",
      "name": "Mouth",
      "position": "left",
      "breakdown": "茶 contains 口 (Mouth)"
    }
  },
  {
    "id": 280,
    "kanji": "玉露",
    "jp_reading": "gyokuro",
    "zh_pinyin": "yùlù",
    "meaning_en": "gyokuro shaded green tea / jade dew",
    "relation": "true_friend",
    "fun_fact": "Literally jade dew; celebrated as the highest grade of shaded green tea in Japan, echoing classical poetic Chinese terminology.",
    "clues": [
      "Tea connoisseurs brewed shaded _____ leaves at a low temperature for umami.",
      "Tea connoisseurs brewed shaded _____ leaves at a low temperature for umami."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "雨",
      "icon": "🌧️",
      "name": "Weather / Sky",
      "position": "top",
      "breakdown": "露 contains 雨 (Weather / Sky)"
    }
  },
  {
    "id": 281,
    "kanji": "清酒",
    "jp_reading": "seishu",
    "zh_pinyin": "qīngjiǔ",
    "meaning_en": "clear refined sake wine",
    "relation": "true_friend",
    "fun_fact": "Contrasted with cloudy nigorizake, this classical compound designates clarified, filtered rice wine brewed to perfection.",
    "clues": [
      "They poured chilled, crystal-clear _____ into small ceramic cups.",
      "They poured chilled, crystal-clear _____ into small ceramic cups."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "氵",
      "icon": "💧",
      "name": "Water",
      "position": "left",
      "breakdown": "清 contains 氵 (Water)"
    }
  },
  {
    "id": 282,
    "kanji": "焼酎",
    "jp_reading": "shōchū",
    "zh_pinyin": "shāozhǒu",
    "meaning_en": "distilled spirit liquor",
    "relation": "true_friend",
    "fun_fact": "Combining burning distillation (shō/shāo) with liquor (chū/zhǒu), representing clear, potent distilled spirits.",
    "clues": [
      "He ordered a glass of distilled sweet-potato _____ on the rocks.",
      "He ordered a glass of distilled sweet-potato _____ on the rocks."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "火",
      "icon": "🔥",
      "name": "Fire",
      "position": "left",
      "breakdown": "焼 contains 火 (Fire)"
    }
  },
  {
    "id": 283,
    "kanji": "露天",
    "jp_reading": "roten",
    "zh_pinyin": "lùtiān",
    "meaning_en": "open-air / outdoor",
    "relation": "true_friend",
    "fun_fact": "Literally dew heaven; used identically for outdoor markets (roten) and open-air hot spring baths (rotenburo).",
    "clues": [
      "Guests soaked in an _____ hot-spring bath while gazing at the stars.",
      "Guests soaked in an _____ hot-spring bath while gazing at the stars."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "雨",
      "icon": "🌧️",
      "name": "Weather / Sky",
      "position": "top",
      "breakdown": "露 contains 雨 (Weather / Sky)"
    }
  },
  {
    "id": 284,
    "kanji": "神社",
    "jp_reading": "jinja",
    "zh_pinyin": "shénshè",
    "meaning_en": "sacred shrine",
    "relation": "true_friend",
    "fun_fact": "Combining kami/spirit (shin/shén) with communal gathering place (sha/shè), designating sacred grounds in both languages.",
    "clues": [
      "Visitors clapped twice and bowed before the wooden _____.",
      "Visitors clapped twice and bowed before the wooden _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "神 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 285,
    "kanji": "寺院",
    "jp_reading": "jiin",
    "zh_pinyin": "sìyuàn",
    "meaning_en": "Buddhist temple monastery",
    "relation": "true_friend",
    "fun_fact": "A formal ecclesiastical compound combining temple (ji/sì) and institutional precinct (in/yuàn), identical across both realms.",
    "clues": [
      "The tolling of a bronze bell echoed across the quiet Buddhist _____.",
      "The tolling of a bronze bell echoed across the quiet Buddhist _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "寺",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "寺 carries the core character meaning"
    }
  },
  {
    "id": 286,
    "kanji": "僧侶",
    "jp_reading": "sōryo",
    "zh_pinyin": "sēnglǚ",
    "meaning_en": "Buddhist clergy / monk",
    "relation": "true_friend",
    "fun_fact": "Combining sangha monk (sō) with collective companions (ryo), used with identical religious solemnity in both societies.",
    "clues": [
      "Robed _____ chanted sutras in unison at dawn inside the monastery.",
      "Robed _____ chanted sutras in unison at dawn inside the monastery."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "亻",
      "icon": "🧍",
      "name": "Person",
      "position": "left",
      "breakdown": "僧 contains 亻 (Person)"
    }
  },
  {
    "id": 287,
    "kanji": "菩薩",
    "jp_reading": "bosatsu",
    "zh_pinyin": "púsà",
    "meaning_en": "Bodhisattva",
    "relation": "true_friend",
    "fun_fact": "Sanskrit Bodhisattva transliterated into shared characters, representing compassionate beings striving for universal salvation.",
    "clues": [
      "Statues of the compassionate _____ stood along the temple path.",
      "Statues of the compassionate _____ stood along the temple path."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "菩",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "菩 carries the core character meaning"
    }
  },
  {
    "id": 288,
    "kanji": "観音",
    "jp_reading": "kannon",
    "zh_pinyin": "guānyīn",
    "meaning_en": "Guanyin / Goddess of Mercy",
    "relation": "true_friend",
    "fun_fact": "Abbreviated from Guanshiyin (Perceiver of the World's Cries), worshipped universally as the embodiment of infinite mercy.",
    "clues": [
      "Pilgrims prayed to _____, the Bodhisattva of Mercy, for protection.",
      "Pilgrims prayed to _____, the Bodhisattva of Mercy, for protection."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "観",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "観 carries the core character meaning"
    }
  },
  {
    "id": 289,
    "kanji": "閻魔",
    "jp_reading": "enma",
    "zh_pinyin": "yánmó",
    "meaning_en": "King Yama / ruler of the underworld",
    "relation": "true_friend",
    "fun_fact": "Sanskrit Yama phonetically rendered into characters, ruling the Buddhist afterlife courts with an unforgiving mirror.",
    "clues": [
      "Folktales warn that _____ judges every soul’s deeds in the afterlife.",
      "Folktales warn that _____ judges every soul’s deeds in the afterlife."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "鬼",
      "icon": "👹",
      "name": "Spirit / Demon",
      "position": "left",
      "breakdown": "魔 contains 鬼 (Spirit / Demon)"
    }
  },
  {
    "id": 290,
    "kanji": "極楽",
    "jp_reading": "gokuraku",
    "zh_pinyin": "jílè",
    "meaning_en": "Western Pure Land / paradise / supreme joy",
    "relation": "true_friend",
    "fun_fact": "Translating Sanskrit Sukhavati as utmost bliss, this realm of Amitabha Buddha provides salvation in East Asian Pure Land Buddhism.",
    "clues": [
      "Paintings depict _____ as a peaceful lotus paradise free of sorrow.",
      "Paintings depict _____ as a peaceful lotus paradise free of sorrow."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "木",
      "icon": "🌳",
      "name": "Wood / Tree",
      "position": "left",
      "breakdown": "楽 contains 木 (Wood / Tree)"
    }
  },
  {
    "id": 291,
    "kanji": "地獄",
    "jp_reading": "jigoku",
    "zh_pinyin": "dìyù",
    "meaning_en": "hell / subterranean underworld",
    "relation": "true_friend",
    "fun_fact": "Literally earth prison; translating Sanskrit Naraka as the fiery punitive underworld realm of karmic retribution.",
    "clues": [
      "Myths describe _____ as a fiery underworld of karmic punishment.",
      "Myths describe _____ as a fiery underworld of karmic punishment."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "土",
      "icon": "🌍",
      "name": "Earth / Ground",
      "position": "left",
      "breakdown": "地 contains 土 (Earth / Ground)"
    }
  },
  {
    "id": 292,
    "kanji": "輪廻",
    "jp_reading": "rinne",
    "zh_pinyin": "lúnhuí",
    "meaning_en": "samsara / cycle of reincarnation",
    "relation": "true_friend",
    "fun_fact": "Literally turning wheel; depicting the eternal cyclic transmigration of souls across the six realms of existence.",
    "clues": [
      "Buddhism teaches that souls pass through an endless cycle of _____.",
      "Buddhism teaches that souls pass through an endless cycle of _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "車",
      "icon": "🚗",
      "name": "Vehicle",
      "position": "left",
      "breakdown": "輪 contains 車 (Vehicle)"
    }
  },
  {
    "id": 293,
    "kanji": "涅槃",
    "jp_reading": "nehan",
    "zh_pinyin": "nièpán",
    "meaning_en": "nirvana / spiritual liberation",
    "relation": "true_friend",
    "fun_fact": "The classical phonetic transcription of Sanskrit Nirvana, signifying the ultimate quenching of all worldly suffering and illusion.",
    "clues": [
      "Meditation aims to free the mind from desire and attain _____.",
      "Meditation aims to free the mind from desire and attain _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "涅",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "涅 carries the core character meaning"
    }
  },
  {
    "id": 294,
    "kanji": "墓地",
    "jp_reading": "bochi",
    "zh_pinyin": "mùdì",
    "meaning_en": "cemetery / graveyard grounds",
    "relation": "true_friend",
    "fun_fact": "Used identically to designate memorial grave plots where ancestors are venerated during annual remembrance festivals.",
    "clues": [
      "Families brought fresh flowers and incense to clean stones at the _____.",
      "Families brought fresh flowers and incense to clean stones at the _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "土",
      "icon": "🌍",
      "name": "Earth / Ground",
      "position": "left",
      "breakdown": "墓 contains 土 (Earth / Ground)"
    }
  },
  {
    "id": 295,
    "kanji": "遺言",
    "jp_reading": "yuigon",
    "zh_pinyin": "yíyán",
    "meaning_en": "last will and testament / final words",
    "relation": "true_friend",
    "fun_fact": "Literally bequeathed words; carries full legal status as a testamentary document and emotional resonance as dying wishes.",
    "clues": [
      "The lawyer read the late millionaire’s _____ aloud to the heirs.",
      "The lawyer read the late millionaire’s _____ aloud to the heirs."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "遺",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "遺 carries the core character meaning"
    }
  },
  {
    "id": 296,
    "kanji": "遺産",
    "jp_reading": "isan",
    "zh_pinyin": "yíchǎn",
    "meaning_en": "inheritance / legacy / estate",
    "relation": "true_friend",
    "fun_fact": "Applied identically to financial property inherited from deceased family as well as UNESCO World Heritage sites (sekai isan).",
    "clues": [
      "The ancient temple complex was named a UNESCO World Heritage _____.",
      "The ancient temple complex was named a UNESCO World Heritage _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "遺",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "遺 carries the core character meaning"
    }
  },
  {
    "id": 297,
    "kanji": "祖先",
    "jp_reading": "sosen",
    "zh_pinyin": "zǔxiān",
    "meaning_en": "ancestors / forebears",
    "relation": "true_friend",
    "fun_fact": "Deeply respected in East Asian filial piety, honoring preceding generations through seasonal offerings and prayers.",
    "clues": [
      "During the autumn festival, families honor their departed _____.",
      "During the autumn festival, families honor their departed _____."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "示",
      "icon": "⛩️",
      "name": "Sacred / Ritual",
      "position": "left",
      "breakdown": "祖 contains 示 (Sacred / Ritual)"
    }
  },
  {
    "id": 298,
    "kanji": "子孫",
    "jp_reading": "shison",
    "zh_pinyin": "zǐsūn",
    "meaning_en": "descendants / posterity / offspring",
    "relation": "true_friend",
    "fun_fact": "Combining children (shi/zǐ) and grandchildren (son/sūn), representing unbroken familial lineage into the future.",
    "clues": [
      "She hoped her _____ would cherish the family heirlooms for generations.",
      "She hoped her _____ would cherish the family heirlooms for generations."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "子",
      "icon": "👶",
      "name": "Child",
      "position": "left",
      "breakdown": "子 contains 子 (Child)"
    }
  },
  {
    "id": 299,
    "kanji": "親戚",
    "jp_reading": "shinseki",
    "zh_pinyin": "qīnqi",
    "meaning_en": "relatives / extended kinfolk",
    "relation": "true_friend",
    "fun_fact": "The universal social term across both cultures for aunts, uncles, cousins, and in-laws who gather during New Year holidays.",
    "clues": [
      "Aunts, uncles, and cousins—all the extended _____—gathered for New Year.",
      "Aunts, uncles, and cousins—all the extended _____—gathered for New Year."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "親",
      "icon": "🔍",
      "name": "Root Form",
      "position": "whole",
      "breakdown": "親 carries the core character meaning"
    }
  },
  {
    "id": 300,
    "kanji": "伯父",
    "jp_reading": "oji",
    "zh_pinyin": "bófù",
    "meaning_en": "uncle / parent's elder brother",
    "relation": "true_friend",
    "fun_fact": "Specifically designates the elder brother of one's father or mother according to classical Confucian kinship taxonomy.",
    "clues": [
      "My father’s older brother—my _____—took us fishing every summer.",
      "My father’s older brother—my _____—took us fishing every summer."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "父 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 301,
    "kanji": "伯母",
    "jp_reading": "oba",
    "zh_pinyin": "bómǔ",
    "meaning_en": "aunt / parent's elder sister",
    "relation": "true_friend",
    "fun_fact": "The precise female counterpart to oji/bofu, designating one's parent's older sister in legal and family documentation.",
    "clues": [
      "My father’s older sister—my _____—sent birthday gifts every year.",
      "My father’s older sister—my _____—sent birthday gifts every year."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "母 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 302,
    "kanji": "叔父",
    "jp_reading": "oji",
    "zh_pinyin": "shūfù",
    "meaning_en": "uncle / parent's younger brother",
    "relation": "true_friend",
    "fun_fact": "Contrasts with bofu by specifically denoting the younger brother of one's mother or father.",
    "clues": [
      "My mother’s younger brother—my _____—taught me to ride a bike.",
      "My mother’s younger brother—my _____—taught me to ride a bike."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "父 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 303,
    "kanji": "叔母",
    "jp_reading": "oba",
    "zh_pinyin": "shūmǔ",
    "meaning_en": "aunt / parent's younger sister",
    "relation": "true_friend",
    "fun_fact": "Distinguishes the younger sister of one's mother or father from elder aunts in traditional family tree records.",
    "clues": [
      "My mother’s younger sister—my _____—baked cookies whenever we visited.",
      "My mother’s younger sister—my _____—baked cookies whenever we visited."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "母 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 304,
    "kanji": "従兄弟",
    "jp_reading": "itoko",
    "zh_pinyin": "cóngxiōngdì",
    "meaning_en": "male cousins",
    "relation": "true_friend",
    "fun_fact": "Combines filial collateral branch (cóng) with elder and younger brothers to specify male cousins.",
    "clues": [
      "My uncle’s two sons are my favorite male _____.",
      "My uncle’s two sons are my favorite male _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "儿",
      "icon": "🧒",
      "name": "Person / Legs",
      "position": "whole",
      "breakdown": "兄 contains 儿 (Person / Legs)"
    }
  },
  {
    "id": 305,
    "kanji": "従姉妹",
    "jp_reading": "itoko",
    "zh_pinyin": "cóngjiěmèi",
    "meaning_en": "female cousins",
    "relation": "true_friend",
    "fun_fact": "The parallel female compound used for daughters of one's aunts and uncles across both family systems.",
    "clues": [
      "My aunt’s two daughters are my closest female _____.",
      "My aunt’s two daughters are my closest female _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "女",
      "icon": "👩",
      "name": "Woman / Family",
      "position": "left",
      "breakdown": "姉 contains 女 (Woman / Family)"
    }
  },
  {
    "id": 306,
    "kanji": "義父",
    "jp_reading": "gifu",
    "zh_pinyin": "yìfù",
    "meaning_en": "father-in-law / adoptive father",
    "relation": "true_friend",
    "fun_fact": "Using the righteousness/duty character (gi/yì), indicating kinship established through legal marriage or adoption rather than blood.",
    "clues": [
      "After the wedding, he became close friends with his _____.",
      "After the wedding, he became close friends with his _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "父 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 307,
    "kanji": "義母",
    "jp_reading": "gibo",
    "zh_pinyin": "yìmǔ",
    "meaning_en": "mother-in-law / adoptive mother",
    "relation": "true_friend",
    "fun_fact": "The maternal parallel for legally recognized mothers through matrimony or official adoption procedures.",
    "clues": [
      "She shared family recipes with her supportive _____.",
      "She shared family recipes with her supportive _____."
    ],
    "radical": {
      "charIndex": 1,
      "glyph": "父",
      "icon": "👨",
      "name": "Father / Elder",
      "position": "top",
      "breakdown": "母 contains 父 (Father / Elder)"
    }
  },
  {
    "id": 308,
    "kanji": "養子",
    "jp_reading": "yōshi",
    "zh_pinyin": "yǎngxǐ",
    "meaning_en": "adopted child / foster son",
    "relation": "true_friend",
    "fun_fact": "Practiced widely in Japanese merchant families (muko-yoshi) and Chinese lineages to preserve house names and businesses.",
    "clues": [
      "The couple welcomed their newly _____ into the family home.",
      "The couple welcomed their newly _____ into the family home."
    ],
    "radical": {
      "charIndex": 0,
      "glyph": "飠",
      "icon": "🍜",
      "name": "Food",
      "position": "left",
      "breakdown": "養 contains 飠 (Food)"
    }
  }
];
