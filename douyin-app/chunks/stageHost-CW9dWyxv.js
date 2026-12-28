var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import * as THREE from "../vendor/three/build/three.module.js";
const OFFICIAL_RANKS = [
  {
    id: 1,
    grade: "从九品",
    title: "巡检",
    fullTitle: "从九品·巡检",
    sleeveMain: "#527366",
    sleeveDark: "#31473e",
    sleeveTrim: "#8ea89c",
    sleeveAccent: "#b8ccc2",
    vessel: "clay",
    reactionDelay: 0.55,
    pressSpeed: 19,
    feintChance: 0,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "normal",
    linesIdle: ["同僚客气，先请！", "卑职新来，请多关照"],
    linesYield: ["哎呀使不得！", "岂敢高过兄台"],
    linesFeint: ["再来半分！"],
    linesWin: ["痛快！好酒量！", "兄台好礼数"],
    linesLoseHigh: ["咦？兄台这是何意", "杯子压太高啦"],
    linesLoseLow: ["哎哟扑了个空！", "兄台手滑太猛啦"]
  },
  {
    id: 2,
    grade: "正九品",
    title: "主簿",
    fullTitle: "正九品·主簿",
    sleeveMain: "#467a5c",
    sleeveDark: "#274a36",
    sleeveTrim: "#8ac09e",
    sleeveAccent: "#c4e0cd",
    vessel: "clay",
    reactionDelay: 0.52,
    pressSpeed: 21,
    feintChance: 0,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "normal",
    linesIdle: ["记账的也懂礼数", "慢点压，莫急"],
    linesYield: ["使不得使不得！", "账房不能居上"],
    linesFeint: ["还差一点！"],
    linesWin: ["记上一笔佳话！", "不错不错"],
    linesLoseHigh: ["这杯我记账上了", "比我还高？"],
    linesLoseLow: ["这都钻哪去了？", "够不着呀！"]
  },
  {
    id: 3,
    grade: "从八品",
    title: "县丞",
    fullTitle: "从八品·县丞",
    sleeveMain: "#367565",
    sleeveDark: "#1c473c",
    sleeveTrim: "#79bdac",
    sleeveAccent: "#bde3d9",
    vessel: "clay",
    reactionDelay: 0.49,
    pressSpeed: 23,
    feintChance: 0,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "normal",
    linesIdle: ["县衙薄酒，将就喝", "看准了再压"],
    linesYield: ["贤弟过谦了！", "让我再低一寸"],
    linesFeint: ["再压一点点！"],
    linesWin: ["果然是个人才！", "清爽！"],
    linesLoseHigh: ["连县丞都敢压？", "礼数欠佳啊"],
    linesLoseLow: ["桌底下有银子？", "空了空了！"]
  },
  {
    id: 4,
    grade: "正八品",
    title: "教谕",
    fullTitle: "正八品·教谕",
    sleeveMain: "#2d6a56",
    sleeveDark: "#173e31",
    sleeveTrim: "#6fb39a",
    sleeveAccent: "#e2c57e",
    vessel: "celadon",
    reactionDelay: 0.47,
    pressSpeed: 25,
    feintChance: 0,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "slow",
    linesIdle: ["酒席亦讲孔孟礼", "莫慌，稳住气息"],
    linesYield: ["斯文人哪敢居上", "你低我也低"],
    linesFeint: ["且慢，礼未至！"],
    linesWin: ["深得礼仪三昧！", "可造之材"],
    linesLoseHigh: ["有辱斯文啊！", "尊卑有序懂否"],
    linesLoseLow: ["过犹不及也！", "太过谦卑反失态"]
  },
  {
    id: 5,
    grade: "从七品",
    title: "经历",
    fullTitle: "从七品·经历",
    sleeveMain: "#336b7a",
    sleeveDark: "#1b3e47",
    sleeveTrim: "#80b5c4",
    sleeveAccent: "#d9c68a",
    vessel: "celadon",
    reactionDelay: 0.44,
    pressSpeed: 27,
    feintChance: 0.08,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "normal",
    linesIdle: ["公事繁多，痛饮一杯", "今日不醉不归"],
    linesYield: ["哎哟，别让啦", "本官不能输阵"],
    linesFeint: ["嘿，没完呢！"],
    linesWin: ["够意思！干了！", "好身手！"],
    linesLoseHigh: ["胆子见长嘛", "竟然高过我？"],
    linesLoseLow: ["捞月亮去了？", "挥空啦！"]
  },
  {
    id: 6,
    grade: "正七品",
    title: "知县",
    fullTitle: "正七品·知县",
    sleeveMain: "#2d5c88",
    sleeveDark: "#163552",
    sleeveTrim: "#8fb9e0",
    sleeveAccent: "#e8c468",
    vessel: "porcelain",
    reactionDelay: 0.42,
    pressSpeed: 29,
    feintChance: 0.14,
    fakeHumbleChance: 0,
    wobbleAmp: 0,
    tempo: "normal",
    linesIdle: ["今夜无礼讲，放开喝", "贤弟请吧"],
    linesYield: ["使不得，贤弟过谦", "岂敢岂敢！"],
    linesFeint: ["且慢，再低半分！"],
    linesWin: ["哦？颇懂门道嘛", "来年考评加分！"],
    linesLoseHigh: ["好大的胆子！", "竟敢高过父母官？"],
    linesLoseLow: ["人呢？钻桌底了？", "这也太低了些"]
  },
  {
    id: 7,
    grade: "从六品",
    title: "通判",
    fullTitle: "从六品·通判",
    sleeveMain: "#31548a",
    sleeveDark: "#192e4f",
    sleeveTrim: "#9ab4db",
    sleeveAccent: "#e8c876",
    vessel: "porcelain",
    reactionDelay: 0.39,
    pressSpeed: 31,
    feintChance: 0.18,
    fakeHumbleChance: 0.1,
    wobbleAmp: 0,
    tempo: "fast",
    linesIdle: ["速战速决，本官赶差", "跟上我的节拍"],
    linesYield: ["慢着慢着！", "这杯我必须低"],
    linesFeint: ["虚晃一枪，看招！"],
    linesWin: ["干脆利落！", "不错，跟得紧"],
    linesLoseHigh: ["连我这关都过不了", "没看准呢"],
    linesLoseLow: ["慌什么？过头了！", "白白洒了好酒"]
  },
  {
    id: 8,
    grade: "正六品",
    title: "主事",
    fullTitle: "正六品·主事",
    sleeveMain: "#334685",
    sleeveDark: "#1a264d",
    sleeveTrim: "#a8b8e6",
    sleeveAccent: "#f0ce6e",
    vessel: "porcelain",
    reactionDelay: 0.37,
    pressSpeed: 33,
    feintChance: 0.22,
    fakeHumbleChance: 0.14,
    wobbleAmp: 0.45,
    tempo: "normal",
    linesIdle: ["京官酒局，讲究火候", "手稍微有点晃…"],
    linesYield: ["不敢当不敢当", "还是我低些"],
    linesFeint: ["以为停了？嘿！"],
    linesWin: ["京城混得开啊", "有两下子！"],
    linesLoseHigh: ["规矩忘了不成？", "来年述职再聊"],
    linesLoseLow: ["怎么趴地上去了", "扑空可不好看"]
  },
  {
    id: 9,
    grade: "从五品",
    title: "同知",
    fullTitle: "从五品·同知",
    sleeveMain: "#9c363e",
    sleeveDark: "#591b20",
    sleeveTrim: "#e09fa4",
    sleeveAccent: "#f0cc6c",
    vessel: "jade",
    reactionDelay: 0.34,
    pressSpeed: 35,
    feintChance: 0.26,
    fakeHumbleChance: 0.18,
    wobbleAmp: 0.55,
    tempo: "normal",
    linesIdle: ["绯袍饮酒，步步惊心", "切莫急躁"],
    linesYield: ["好说好说！", "再让一分！"],
    linesFeint: ["老夫再低三寸！"],
    linesWin: ["确实稳重！", "好一个后生！"],
    linesLoseHigh: ["放肆！高过五品？", "好不晓事！"],
    linesLoseLow: ["太低反显谄媚了", "够不到啦！"]
  },
  {
    id: 10,
    grade: "正五品",
    title: "郎中",
    fullTitle: "正五品·郎中",
    sleeveMain: "#a62d36",
    sleeveDark: "#61161b",
    sleeveTrim: "#e3b286",
    sleeveAccent: "#f5d06a",
    vessel: "jade",
    reactionDelay: 0.32,
    pressSpeed: 37,
    feintChance: 0.3,
    fakeHumbleChance: 0.22,
    wobbleAmp: 0.65,
    tempo: "slow",
    linesIdle: ["急什么…慢慢喝…", "看你沉得住气否"],
    linesYield: ["岂敢受你此礼", "老夫还撑得住"],
    linesFeint: ["且慢，还没到底！"],
    linesWin: ["心性极佳！", "配得上这杯羊脂玉"],
    linesLoseHigh: ["哼，到底还是嫩了", "高半分也是失礼"],
    linesLoseLow: ["一惊一乍，扑空了", "白瞎这壶女儿红"]
  },
  {
    id: 11,
    grade: "从四品",
    title: "知府",
    fullTitle: "从四品·知府",
    sleeveMain: "#b82d26",
    sleeveDark: "#6b1612",
    sleeveTrim: "#d8dce3",
    sleeveAccent: "#f5cc64",
    vessel: "bronze",
    reactionDelay: 0.29,
    pressSpeed: 39,
    feintChance: 0.34,
    fakeHumbleChance: 0.26,
    wobbleAmp: 0.72,
    tempo: "fast",
    linesIdle: ["一府之长，雷厉风行", "手速可得跟上！"],
    linesYield: ["哇，这小子厉害", "本府绝不输面子"],
    linesFeint: ["看好了，再降！"],
    linesWin: ["不愧是栋梁之才！", "好酒！"],
    linesLoseHigh: ["目无尊长！", "本府记下你了！"],
    linesLoseLow: ["吓得杯子掉了？", "差得远呢！"]
  },
  {
    id: 12,
    grade: "正四品",
    title: "少卿",
    fullTitle: "正四品·少卿",
    sleeveMain: "#bf2620",
    sleeveDark: "#6e120e",
    sleeveTrim: "#f2c864",
    sleeveAccent: "#ffe294",
    vessel: "bronze",
    reactionDelay: 0.27,
    pressSpeed: 41,
    feintChance: 0.36,
    fakeHumbleChance: 0.28,
    wobbleAmp: 0.8,
    tempo: "normal",
    linesIdle: ["朝堂酒席，如履薄冰", "屏息凝神吧"],
    linesYield: ["绝妙的压杯！", "老夫也拼了"],
    linesFeint: ["嘿嘿，没猜到吧！"],
    linesWin: ["妙哉妙哉！", "好一手分寸！"],
    linesLoseHigh: ["公堂之上见分晓", "敢压少卿一头？"],
    linesLoseLow: ["过低则失体统", "扑了个大空！"]
  },
  {
    id: 13,
    grade: "从三品",
    title: "盐运使",
    fullTitle: "从三品·盐运使",
    sleeveMain: "#633380",
    sleeveDark: "#361947",
    sleeveTrim: "#d8dbe6",
    sleeveAccent: "#f2cd6d",
    vessel: "enamel",
    reactionDelay: 0.24,
    pressSpeed: 43,
    feintChance: 0.4,
    fakeHumbleChance: 0.3,
    wobbleAmp: 0.88,
    tempo: "slow",
    linesIdle: ["银子多，规矩更多", "喝这杯得看准时机"],
    linesYield: ["哎呦好险好险", "看我再压三分"],
    linesFeint: ["盐商都不敢这么押！"],
    linesWin: ["这手艺值万两银子", "痛快痛快！"],
    linesLoseHigh: ["你这是砸场子呢？", "礼数不到位啊"],
    linesLoseLow: ["想捞盐引去了？", "挥空咯！"]
  },
  {
    id: 14,
    grade: "正三品",
    title: "侍郎",
    fullTitle: "正三品·侍郎",
    sleeveMain: "#5a247a",
    sleeveDark: "#2f1042",
    sleeveTrim: "#f2c864",
    sleeveAccent: "#ffe28f",
    vessel: "enamel",
    reactionDelay: 0.22,
    pressSpeed: 45,
    feintChance: 0.42,
    fakeHumbleChance: 0.32,
    wobbleAmp: 0.92,
    tempo: "fast",
    linesIdle: ["紫袍玉带，不容差池", "跟紧本侍郎！"],
    linesYield: ["真能熬啊你", "岂能教你占先！"],
    linesFeint: ["还差最后一下！"],
    linesWin: ["不错，荐你入阁！", "好定力！"],
    linesLoseHigh: ["侍郎面前岂容僭越", "明日递折子吧"],
    linesLoseLow: ["手抖过头了！", "失仪失仪！"]
  },
  {
    id: 15,
    grade: "从二品",
    title: "巡抚",
    fullTitle: "从二品·巡抚",
    sleeveMain: "#8f1d32",
    sleeveDark: "#4f0c18",
    sleeveTrim: "#f5cc64",
    sleeveAccent: "#ffe399",
    vessel: "jade",
    reactionDelay: 0.2,
    pressSpeed: 47,
    feintChance: 0.44,
    fakeHumbleChance: 0.34,
    wobbleAmp: 0.96,
    tempo: "fast",
    linesIdle: ["封疆大吏，杀伐果断", "快跟上！"],
    linesYield: ["好胆色！", "看谁压得更低！"],
    linesFeint: ["军中突袭，看杯！"],
    linesWin: ["虎父无犬子！", "佩服佩服！"],
    linesLoseHigh: ["敢在我辖区撒野？", "拖出去醒酒！"],
    linesLoseLow: ["杯子挖地道去了？", "空了！"]
  },
  {
    id: 16,
    grade: "正二品",
    title: "尚书",
    fullTitle: "正二品·尚书",
    sleeveMain: "#7d1424",
    sleeveDark: "#420811",
    sleeveTrim: "#ffcf5c",
    sleeveAccent: "#fff0ad",
    vessel: "enamel",
    reactionDelay: 0.18,
    pressSpeed: 49,
    feintChance: 0.46,
    fakeHumbleChance: 0.36,
    wobbleAmp: 1,
    tempo: "slow",
    linesIdle: ["老夫阅人无数…", "别以为稳了…"],
    linesYield: ["小狐狸挺难缠！", "绝妙！我也压！"],
    linesFeint: ["岂敢岂敢，再低！"],
    linesWin: ["堪当大任！", "老夫服气！"],
    linesLoseHigh: ["还嫩了三十年！", "无礼至极！"],
    linesLoseLow: ["太急躁了年轻人", "扑空丢人现眼！"]
  },
  {
    id: 17,
    grade: "从一品",
    title: "少师",
    fullTitle: "从一品·少师",
    sleeveMain: "#2e2b3d",
    sleeveDark: "#161421",
    sleeveTrim: "#f5c85b",
    sleeveAccent: "#ffe8a3",
    vessel: "dragon",
    reactionDelay: 0.17,
    pressSpeed: 51,
    feintChance: 0.48,
    fakeHumbleChance: 0.38,
    wobbleAmp: 1.05,
    tempo: "normal",
    linesIdle: ["两朝元老，微醺而已", "试你几分深浅"],
    linesYield: ["居然逼退老夫", "再来再来！"],
    linesFeint: ["老夫还能再弯腰！"],
    linesWin: ["国之柱石也！", "精妙绝伦！"],
    linesLoseHigh: ["荒唐！欺师灭祖？", "罚俸三年！"],
    linesLoseLow: ["礼过则谄啊！", "够不到咯！"]
  },
  {
    id: 18,
    grade: "正一品",
    title: "宰相",
    fullTitle: "正一品·宰相",
    sleeveMain: "#1e2130",
    sleeveDark: "#0d0f18",
    sleeveTrim: "#ffd159",
    sleeveAccent: "#fff2b3",
    vessel: "dragon",
    reactionDelay: 0.16,
    pressSpeed: 53,
    feintChance: 0.5,
    fakeHumbleChance: 0.4,
    wobbleAmp: 1.1,
    tempo: "slow",
    linesIdle: ["一人之下，万人之上", "这一杯关乎前程"],
    linesYield: ["果然是个老狐狸", "好！陪你到底！"],
    linesFeint: ["且慢，相府再让！"],
    linesWin: ["后生可畏，荐于圣上", "绝世酒才！"],
    linesLoseHigh: ["你这乌纱不想要了？", "好个大胆狂徒！"],
    linesLoseLow: ["相爷都够不着你！", "钻桌底算怎么回事"]
  },
  {
    id: 19,
    grade: "至尊",
    title: "圣上",
    fullTitle: "至尊·圣上",
    sleeveMain: "#d9a416",
    sleeveDark: "#8a6006",
    sleeveTrim: "#fff2a6",
    sleeveAccent: "#c4241f",
    vessel: "dragon",
    reactionDelay: 0.15,
    pressSpeed: 56,
    feintChance: 0.52,
    fakeHumbleChance: 0.42,
    wobbleAmp: 1.1,
    tempo: "fast",
    linesIdle: ["伴君如伴虎，敬朕吧", "莫让朕失望！"],
    linesYield: ["爱卿好胆识！", "朕竟被逼低了？"],
    linesFeint: ["朕赐你个惊喜！"],
    linesWin: ["平身！封赏！", "天下第一酒臣！"],
    linesLoseHigh: ["大胆！推出午门！", "竟敢高过天子！"],
    linesLoseLow: ["护驾！爱卿钻地了？", "滑稽！退下吧！"]
  }
];
const ENDLESS_BOSSES = [
  {
    grade: "太上",
    title: "太上皇",
    fullTitle: "太上·太上皇",
    sleeveMain: "#c98818",
    sleeveDark: "#754906",
    sleeveTrim: "#fff0ad",
    sleeveAccent: "#a81f24",
    vessel: "dragon",
    reactionDelay: 0.145,
    pressSpeed: 58,
    feintChance: 0.54,
    fakeHumbleChance: 0.42,
    wobbleAmp: 1.12,
    tempo: "slow",
    linesIdle: ["朕退位了，酒可没退", "陪老头子喝到地老"],
    linesYield: ["好小子真能压", "不服老！再低！"],
    linesFeint: ["哎哟闪着腰还要压！"],
    linesWin: ["比当今那小子强！", "痛快！"],
    linesLoseHigh: ["连太上皇都敢欺？", "打入冷宫喝白水！"],
    linesLoseLow: ["都挖进龙脉了！", "挥空啦！"]
  },
  {
    grade: "仙界",
    title: "凌霄玉帝",
    fullTitle: "仙界·凌霄玉帝",
    sleeveMain: "#e0b83a",
    sleeveDark: "#876912",
    sleeveTrim: "#ffffff",
    sleeveAccent: "#69b8ff",
    vessel: "dragon",
    reactionDelay: 0.14,
    pressSpeed: 60,
    feintChance: 0.56,
    fakeHumbleChance: 0.44,
    wobbleAmp: 1.15,
    tempo: "fast",
    linesIdle: ["喝穿九幽，惊动凌霄", "接朕一杯琼浆"],
    linesYield: ["天庭都得敬你三分", "再降三丈！"],
    linesFeint: ["瑶池法术，再低！"],
    linesWin: ["封你为敬酒真君！", "仙酿管够！"],
    linesLoseHigh: ["天条不容僭越！", "罚你下凡醒酒！"],
    linesLoseLow: ["掉回人间去了！", "空也！"]
  },
  {
    grade: "酒仙",
    title: "混沌酒仙",
    fullTitle: "无尽·混沌酒仙",
    sleeveMain: "#6952ad",
    sleeveDark: "#362666",
    sleeveTrim: "#ffe078",
    sleeveAccent: "#7ce5ff",
    vessel: "dragon",
    reactionDelay: 0.14,
    pressSpeed: 62,
    feintChance: 0.58,
    fakeHumbleChance: 0.45,
    wobbleAmp: 1.18,
    tempo: "normal",
    linesIdle: ["古来圣贤皆寂寞", "惟有低杯留其名！"],
    linesYield: ["逢敌手矣！哈哈！", "乾坤都跟着压低！"],
    linesFeint: ["醉里乾坤，突降！"],
    linesWin: ["千杯不醉万丈深！", "绝代酒神！"],
    linesLoseHigh: ["道心未稳啊", "杯高一寸差千里"],
    linesLoseLow: ["压穿混沌了！", "哈哈哈扑空啦！"]
  }
];
const EMPEROR_RANK = OFFICIAL_RANKS[18];
function getBossRank(round) {
  if (round <= OFFICIAL_RANKS.length) {
    return OFFICIAL_RANKS[Math.max(0, round - 1)];
  }
  const idx = (round - OFFICIAL_RANKS.length - 1) % ENDLESS_BOSSES.length;
  const tpl = ENDLESS_BOSSES[idx];
  const cycle = Math.floor((round - OFFICIAL_RANKS.length - 1) / ENDLESS_BOSSES.length) + 1;
  return {
    ...tpl,
    id: round,
    fullTitle: cycle > 1 ? `${tpl.grade}·${tpl.title}${cycle}重` : tpl.fullTitle
  };
}
const PLAYER_RANKS = [
  { minWins: 0, grade: "白身", title: "秀才", sleeveMain: "#62857a", sleeveDark: "#3b544c", sleeveTrim: "#cbd6d0", vessel: "clay" },
  { minWins: 2, grade: "九品", title: "巡检", sleeveMain: "#3d825f", sleeveDark: "#204d36", sleeveTrim: "#9fd4b6", vessel: "celadon" },
  { minWins: 5, grade: "七品", title: "知县", sleeveMain: "#306d8f", sleeveDark: "#193f54", sleeveTrim: "#98cceb", vessel: "porcelain" },
  { minWins: 9, grade: "五品", title: "郎中", sleeveMain: "#a6333c", sleeveDark: "#5e181e", sleeveTrim: "#f0b6ba", vessel: "jade" },
  { minWins: 13, grade: "三品", title: "侍郎", sleeveMain: "#6b3291", sleeveDark: "#391752", sleeveTrim: "#f5ce6b", vessel: "enamel" },
  { minWins: 17, grade: "一品", title: "重臣", sleeveMain: "#24293d", sleeveDark: "#111420", sleeveTrim: "#ffd866", vessel: "dragon" }
];
function getPlayerRank(wins) {
  let result = PLAYER_RANKS[0];
  for (const r of PLAYER_RANKS) {
    if (wins >= r.minWins) result = r;
  }
  return result;
}
function getDyGlobal() {
  const w = window;
  return w.dy ?? null;
}
const BUILD_PLATFORM = "douyin";
class PlatformAdapter {
  constructor() {
    __publicField(this, "id", BUILD_PLATFORM);
    __publicField(this, "memoryStore", /* @__PURE__ */ new Map());
    __publicField(this, "storageReady", false);
    __publicField(this, "dyArchiveLoaded", false);
    __publicField(this, "dyArchiveTimer", null);
    __publicField(this, "dyLastVibrateAt", 0);
    __publicField(this, "preparedPosterPath", null);
    __publicField(this, "preparedPosterSource", null);
  }
  get isXhs() {
    return BUILD_PLATFORM === "xhs";
  }
  get isDouyin() {
    return BUILD_PLATFORM === "douyin";
  }
  get isWeb() {
    return BUILD_PLATFORM === "web";
  }
  getPlatformName() {
    return "抖音小游戏";
  }
  /** 启动时预热异步平台存储（如小红书 9.46+ Storage API） */
  async preloadStorageKeys(keys) {
    if (this.storageReady) return;
    this.storageReady = true;
    {
      const dyApi = getDyGlobal();
      if (!dyApi || typeof dyApi.loadArchive !== "function") return;
      try {
        const res = await dyApi.loadArchive();
        if (res && res.ok) {
          this.dyArchiveLoaded = true;
          if (res.exist && typeof res.archive === "string") {
            const parsed = JSON.parse(res.archive);
            if (parsed && typeof parsed === "object") {
              for (const k of Object.keys(parsed)) {
                const v = parsed[k];
                if (typeof v === "string") this.memoryStore.set(k, v);
              }
            }
          }
        }
      } catch {
      }
      return;
    }
  }
  storageGet(key) {
    if (this.memoryStore.has(key)) {
      return this.memoryStore.get(key) ?? null;
    }
    return null;
  }
  storageSet(key, value) {
    this.memoryStore.set(key, value);
    {
      if (!this.dyArchiveLoaded || this.dyArchiveTimer !== null) return;
      this.dyArchiveTimer = window.setTimeout(() => {
        this.dyArchiveTimer = null;
        const dyApi = getDyGlobal();
        if (!dyApi || typeof dyApi.saveArchive !== "function") return;
        const snap = {};
        this.memoryStore.forEach((val, k) => {
          snap[k] = val;
        });
        dyApi.saveArchive(JSON.stringify(snap)).catch(() => {
        });
      }, 3e3);
      return;
    }
  }
  vibrate(pattern) {
    {
      const now = performance.now();
      if (now - this.dyLastVibrateAt < 70) return;
      this.dyLastVibrateAt = now;
      const dyApi = getDyGlobal();
      if (dyApi && typeof dyApi.vibrateShort === "function") {
        try {
          dyApi.vibrateShort({});
        } catch {
        }
      }
      return;
    }
  }
  /**
   * 分享/复制挑战信息
   * 小红书容器禁用剪贴板写 API，返回 manual 模式由 UI 展示可选中文本
   */
  async shareChallenge(seedText) {
    return "manual";
  }
  /**
   * 预写海报临时文件（非保存手势阶段提前执行）
   * 小红书 JS-MEDIA-001 安全规则要求 saveImageToPhotosAlbum 必须在 click/tap 回调同步顶层直调，
   * 不能置于 await writeTempFile 之后；因此提前异步准备 filePath，失败则保存时回退直传 dataUrl。
   */
  preparePosterTempFile(dataUrl) {
    this.preparedPosterPath = null;
    this.preparedPosterSource = dataUrl;
    return;
  }
  /**
   * 绑定战绩海报保存按钮
   * 小红书：必须在 button.addEventListener('click', ...) 同步顶层直调 saveImageToPhotosAlbum（绝不使用 a[download]）
   * Web：触发浏览器下载
   */
  bindSavePosterButton(button, getDataUrl, filename, onStatus) {
    button.addEventListener("click", () => {
      onStatus("请长按海报图片保存");
    });
  }
  getDailySeedFromUrl() {
    return null;
  }
}
const platform = new PlatformAdapter();
const ACHIEVEMENTS = [
  { id: "first_toast", stamp: "初饮", name: "初入官场", desc: "完成首次敬酒碰杯", rarity: "common" },
  { id: "under_table", stamp: "钻桌", name: "桌底寻鞋", desc: "下潜至八仙桌底（40cm+）", rarity: "common" },
  { id: "rookie_freeze", stamp: "呆若", name: "愣头青", desc: "一动不动输给从九品巡检", rarity: "common" },
  { id: "high_miss", stamp: "失仪", name: "案上失仪", desc: "因「大不敬」惨遭散席", rarity: "common" },
  { id: "low_miss", stamp: "扑空", name: "捞月落空", desc: "压太低挥空导致散席", rarity: "common" },
  { id: "perfect_3", stamp: "巧手", name: "丹书铁券", desc: "攒满 3 次绝妙获得免罪金牌", rarity: "rare" },
  { id: "pardon_used", stamp: "免死", name: "逢凶化吉", desc: "触发免罪金牌逃过散席", rarity: "rare" },
  { id: "inspector_win", stamp: "钦差", name: "钦差赏识", desc: "成功接住「钦差巡宴」连升两级", rarity: "rare" },
  { id: "emperor_disguise", stamp: "识驾", name: "识破圣驾", desc: "在「微服私访」中稳稳接杯", rarity: "rare" },
  { id: "cellar_reach", stamp: "地窖", name: "地窖酒仙", desc: "深度突破 120cm 进入酒楼地窖", rarity: "rare" },
  { id: "beat_emperor", stamp: "伴君", name: "午门幸存者", desc: "与「至尊·圣上」碰杯成功", rarity: "epic" },
  { id: "underworld_reach", stamp: "九幽", name: "阎王座上宾", desc: "喝穿 650cm 抵达九幽阎王殿", rarity: "epic" }
];
const ACHIEVEMENTS_STORAGE_KEY = "guan_kanpai_achievements_v1";
function loadUnlockedAchievements() {
  try {
    const raw = platform.storageGet(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return /* @__PURE__ */ new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : /* @__PURE__ */ new Set();
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function saveUnlockedAchievements(set) {
  try {
    platform.storageSet(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
  }
}
function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}
function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}
function drawSharedFeedback2D(ctx, state, W, H, playerX, playerY, accentColor, outlineColor) {
  if (state.clinkRing > 0.01) {
    const prog = 1 - state.clinkRing;
    const r = 18 + prog * Math.min(W, H) * 0.36;
    ctx.save();
    ctx.globalAlpha = state.clinkRing * 0.85;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(1.5, state.clinkRing * 7);
    ctx.beginPath();
    ctx.arc(W * 0.5, (playerY + H * 0.5) * 0.5, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  if (state.pressSpeedNorm > 0.08 && state.phase !== "title") {
    const count = 4;
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.globalAlpha = Math.min(0.7, state.pressSpeedNorm * 0.75);
    for (let i = 0; i < count; i++) {
      const lx = playerX - 28 + i * 18 + Math.sin(state.time * 12 + i) * 2;
      const travel = (state.time * 160 + i * 17) % 34;
      const ly = playerY - 46 + travel;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly - 10 - state.pressSpeedNorm * 14);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (state.pressRipple > 0.02 && state.phase !== "title") {
    const rx = state.pressX * W;
    const ry = state.pressY * H;
    const radius = 16 + state.pressRipple * 54;
    ctx.save();
    ctx.globalAlpha = (1 - state.pressRipple) * 0.65;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, ry, Math.max(6, radius * 0.52), 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.globalAlpha = (1 - state.pressRipple) * 0.22;
    ctx.fill();
    ctx.restore();
  }
  if (state.showFirstHint) {
    const bob = Math.sin(state.time * 5.2) * 8;
    const ax = playerX;
    const ay = playerY + 56 + bob;
    ctx.save();
    ctx.strokeStyle = outlineColor || accentColor;
    ctx.fillStyle = accentColor;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(ax, playerY + 34);
    ctx.lineTo(ax, ay + 12);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(ax - 9, ay + 8);
    ctx.lineTo(ax + 9, ay + 8);
    ctx.lineTo(ax, ay + 20);
    ctx.closePath();
    ctx.fill();
    if (outlineColor) ctx.stroke();
    const label = "按住 / 下拉压杯";
    ctx.font = '900 12px "PingFang SC", sans-serif';
    const tw = ctx.measureText(label).width + 18;
    ctx.fillStyle = "rgba(20, 12, 8, 0.82)";
    roundRectPath(ctx, ax - tw / 2, ay + 26, tw, 24, 12);
    ctx.fill();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = "#fff5d4";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, ax, ay + 38);
    ctx.restore();
  }
}
function drawFloatingDust(ctx, W, H, time, color, count = 20) {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const px = ((i * 73.1 + Math.sin(time * 0.4 + i) * 26) % W + W) % W;
    const py = ((i * 97.7 - time * (9 + i % 4 * 3)) % H + H) % H;
    const a = 0.16 + 0.25 * (0.5 + 0.5 * Math.sin(time * 1.9 + i * 1.3));
    const r = 1.2 + i % 3 * 0.9;
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
const THEME_LIST = [
  { id: "ink", label: "工笔水墨", shortLabel: "水墨", desc: "宣纸印章 · 祥云金箔" },
  { id: "banquet3d", label: "3D夜宴", shortLabel: "3D夜宴", desc: "暖调潮玩 · 纵深穿桌" },
  { id: "pixel", label: "国潮像素", shortLabel: "像素", desc: "32位街机 · 霓虹金带" },
  { id: "toy", label: "TOY拼贴", shortLabel: "TOY风", desc: "新粗野主义 · 复古窗口" }
];
function getPalette(theme) {
  if (theme === "banquet3d") {
    return {
      cardBg: "rgba(42, 20, 14, 0.88)",
      cardBorder: "#e2b557",
      cardText: "#fff3d4",
      mutedText: "#dec090",
      accent: "#b83226",
      accentText: "#fff6e0",
      gold: "#f5cc64",
      pillBg: "rgba(30, 14, 10, 0.78)",
      pillActiveBg: "#f5cc64",
      pillActiveText: "#2b120d",
      pillText: "#f5e0b8",
      titleColor: "#ffe18f",
      shadow: false
    };
  }
  if (theme === "pixel") {
    return {
      cardBg: "rgba(26, 20, 50, 0.90)",
      cardBorder: "#6fffe9",
      cardText: "#ffffff",
      mutedText: "#9ef2e8",
      accent: "#ff3b6b",
      accentText: "#ffffff",
      gold: "#ffe45e",
      pillBg: "rgba(20, 16, 40, 0.84)",
      pillActiveBg: "#ffe45e",
      pillActiveText: "#1a1432",
      pillText: "#ffffff",
      titleColor: "#ffe45e",
      shadow: false
    };
  }
  if (theme === "toy") {
    return {
      cardBg: "#fffdf5",
      cardBorder: "#151515",
      cardText: "#151515",
      mutedText: "#443d32",
      accent: "#ff5a36",
      accentText: "#151515",
      gold: "#ffbe0b",
      pillBg: "#fffdf5",
      pillActiveBg: "#ffbe0b",
      pillActiveText: "#151515",
      pillText: "#151515",
      titleColor: "#151515",
      shadow: true
    };
  }
  return {
    cardBg: "rgba(248, 238, 214, 0.92)",
    cardBorder: "#9e6f32",
    cardText: "#3b2214",
    mutedText: "#6b4d32",
    accent: "#9c281e",
    accentText: "#fff5df",
    gold: "#d89f2e",
    pillBg: "rgba(246, 236, 212, 0.86)",
    pillActiveBg: "#9c281e",
    pillActiveText: "#fff5df",
    pillText: "#4e301d",
    titleColor: "#8c2218",
    shadow: false
  };
}
function drawBox(ctx, x, y, w, h, r, fill, border, lw, hardShadow) {
  if (hardShadow) {
    ctx.fillStyle = "#151515";
    roundRectPath(ctx, x + 3, y + 3, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = fill;
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fill();
  if (border && lw > 0) {
    ctx.strokeStyle = border;
    ctx.lineWidth = lw;
    roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, Math.max(0, r - 0.5));
    ctx.stroke();
  }
}
function drawTextFit(ctx, text, cx, cy, maxW, fontSize, fontFamily, weight = "700", minSize = 10) {
  const safeText = String(text).replace(/<[^>]*>/g, "");
  let sz = fontSize;
  ctx.font = `${weight} ${sz}px ${fontFamily}`;
  while (sz > minSize && ctx.measureText(safeText).width > maxW) {
    sz -= 1;
    ctx.font = `${weight} ${sz}px ${fontFamily}`;
  }
  ctx.fillText(safeText, cx, cy);
}
class CanvasHud {
  constructor(host) {
    __publicField(this, "host");
    __publicField(this, "hitRects", []);
    __publicField(this, "feedClinks", 0);
    __publicField(this, "feedBanner", "轻点酒杯，比大人低半寸");
    __publicField(this, "feedBannerTimer", 0);
    this.host = host;
  }
  addHit(id, x, y, w, h, payload) {
    this.hitRects.push({ id, x, y, w, h, payload });
  }
  hitTest(x, y) {
    for (let i = this.hitRects.length - 1; i >= 0; i--) {
      const r = this.hitRects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return r;
      }
    }
    return null;
  }
  drawFeed(state) {
    const ctx = this.host.hudCtx;
    const W = this.host.width;
    const H = this.host.height;
    const p = getPalette(state.theme);
    const ff = this.host.fontFamily;
    const safe = this.host.getSafeRect("feed");
    ctx.clearRect(0, 0, W, H);
    this.hitRects = [];
    const topY = safe.top + 8;
    const barBand = this.host.getCenteredBand("feed", topY, topY + 34, 6);
    this.drawThemeBar(ctx, p, ff, barBand.cx, topY, Math.min(barBand.width, 300), 32);
    const titleY = topY + 62;
    const titleBand = this.host.getCenteredBand("feed", titleY - 24, titleY + 64, 6);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = state.theme === "toy" ? "#151515" : "rgba(0,0,0,0.28)";
    drawTextFit(ctx, "敬大人", titleBand.cx + 1, titleY + 2, titleBand.width, 38, ff, "900", 22);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, "敬大人", titleBand.cx, titleY, titleBand.width, 38, ff, "900", 22);
    const subY = titleY + 34;
    ctx.fillStyle = state.theme === "ink" || state.theme === "toy" ? p.mutedText : "#f7e5be";
    drawTextFit(
      ctx,
      `${state.bossRank.fullTitle}  ·  已敬 ${this.feedClinks} 盏`,
      titleBand.cx,
      subY,
      titleBand.width,
      14,
      ff,
      "700",
      11
    );
    const pillW = Math.min(titleBand.width - 10, 240);
    const pillY = subY + 18;
    drawBox(ctx, titleBand.cx - pillW / 2, pillY, pillW, 28, 14, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, this.feedBanner, titleBand.cx, pillY + 14, pillW - 18, 12.5, ff, "700", 10);
    const entryH = 48;
    const entryY = Math.min(safe.bottom - entryH - 8, H * 0.78);
    const entryBand = this.host.getCenteredBand("feed", entryY, entryY + entryH, 8);
    const entryW = Math.min(entryBand.width - 8, 210);
    const entryX = entryBand.cx - entryW / 2;
    drawBox(ctx, entryX, entryY, entryW, entryH, 24, p.accent, p.gold, 2.5, p.shadow);
    if (state.theme !== "toy") {
      ctx.strokeStyle = p.gold;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1;
      roundRectPath(ctx, entryX + 4, entryY + 4, entryW - 8, entryH - 8, 20);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, "入席敬酒 · 赴御宴", entryBand.cx, entryY + entryH / 2, entryW - 24, 17, ff, "900", 13);
    this.addHit("enter-detail", entryX, entryY, entryW, entryH);
    const playTop = pillY + 38;
    const playBot = entryY - 12;
    if (playBot > playTop + 60) {
      this.addHit("feed-clink", 16, playTop, W - 32, playBot - playTop);
    }
    this.host.markHudTextureUpdated();
  }
  drawDetail(state) {
    const ctx = this.host.hudCtx;
    const W = this.host.width;
    const H = this.host.height;
    const p = getPalette(state.theme);
    const ff = this.host.fontFamily;
    const safe = this.host.getSafeRect("detail");
    ctx.clearRect(0, 0, W, H);
    this.hitRects = [];
    if (this.host.activeModal !== "none") {
      if (this.host.activeModal === "result" && this.host.lastSummary) {
        this.drawResultModal(ctx, p, ff, W, H, safe, this.host.lastSummary);
      } else if (this.host.activeModal === "ach") {
        this.drawAchModal(ctx, p, ff, W, H, safe);
      } else if (this.host.activeModal === "ranks") {
        this.drawRanksModal(ctx, p, ff, W, H, safe);
      } else if (this.host.activeModal === "help") {
        this.drawHelpModal(ctx, p, ff, W, H, safe);
      }
      this.host.markHudTextureUpdated();
      return;
    }
    if (state.phase === "title") {
      this.drawLobby(ctx, state, p, ff, W, H, safe);
    } else {
      this.drawInGameHud(ctx, state, p, ff, W, H, safe);
    }
    this.host.markHudTextureUpdated();
  }
  drawThemeBar(ctx, p, ff, cx, y, totalW, h) {
    const gap = 4;
    const itemW = (totalW - gap * (THEME_LIST.length - 1)) / THEME_LIST.length;
    const startX = cx - totalW / 2;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < THEME_LIST.length; i++) {
      const t = THEME_LIST[i];
      const bx = startX + i * (itemW + gap);
      const active = this.host.getTheme() === t.id;
      drawBox(
        ctx,
        bx,
        y,
        itemW,
        h,
        h / 2,
        active ? p.pillActiveBg : p.pillBg,
        active ? p.gold : p.cardBorder,
        active ? 2 : 1.2,
        p.shadow && active
      );
      ctx.fillStyle = active ? p.pillActiveText : p.pillText;
      drawTextFit(ctx, t.shortLabel, bx + itemW / 2, y + h / 2, itemW - 8, 12, ff, "800", 10);
      this.addHit("theme", bx, y - 4, itemW, h + 8, t.id);
    }
  }
  drawLobby(ctx, state, p, ff, W, H, safe) {
    const topY = safe.top + 6;
    const ctrlW = safe.right - safe.left;
    const muteW = 54;
    const themeW = Math.min(240, ctrlW - muteW - 10);
    this.drawThemeBar(ctx, p, ff, safe.left + themeW / 2, topY, themeW, 30);
    const mX = safe.right - muteW;
    const soundOn = this.host.sound.isEnabled();
    drawBox(ctx, mX, topY, muteW, 30, 15, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    drawTextFit(ctx, soundOn ? "音ON" : "静音", mX + muteW / 2, topY + 15, muteW - 8, 11.5, ff, "800", 9);
    this.addHit("sound", mX - 4, topY - 4, muteW + 8, 38);
    const profY = topY + 42;
    const best = this.host.engine.getBestDepth("career");
    const lr = state.lobbyBestRank;
    drawBox(ctx, safe.left, profY, 174, 48, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    drawBox(ctx, safe.left + 8, profY + 8, 32, 32, 6, p.accent, p.gold, 1.5, false);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, lr.grade.slice(0, 1), safe.left + 24, profY + 24, 26, 16, ff, "900", 12);
    ctx.textAlign = "left";
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, `${lr.grade} · ${lr.title}`, safe.left + 48, profY + 17, 118, 14, ff, "900", 11);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `最高纪录 ${best.toFixed(1)}cm`, safe.left + 48, profY + 35, 118, 11, ff, "700", 9);
    ctx.textAlign = "center";
    const titleTop = profY + 68;
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, "古代官场敬酒反应手游", W / 2, titleTop, ctrlW, 12, ff, "700", 10);
    ctx.fillStyle = state.theme === "toy" ? "#151515" : "rgba(0,0,0,0.22)";
    drawTextFit(ctx, "敬大人", W / 2 + 1, titleTop + 38, ctrlW, 48, ff, "900", 28);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, "敬大人", W / 2, titleTop + 36, ctrlW, 48, ff, "900", 28);
    const tagW = 192;
    drawBox(ctx, W / 2 - tagW / 2, titleTop + 68, tagW, 24, 12, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, "九品十八阶 · 伴君如伴虎", W / 2, titleTop + 80, tagW - 14, 11.5, ff, "700", 9);
    const dockW = 62;
    const dockH = 54;
    const dockX = safe.right - dockW;
    const unlockedCount = this.host.engine.getUnlockedIds().size;
    const dockItems = [
      { id: "openAch", seal: "印", label: `${unlockedCount}/${ACHIEVEMENTS.length}` },
      { id: "openRanks", seal: "阶", label: "官阶谱" },
      { id: "openHelp", seal: "礼", label: "玩法" }
    ];
    let dockY = Math.max(titleTop + 106, H * 0.44);
    for (let i = 0; i < dockItems.length; i++) {
      const it = dockItems[i];
      drawBox(ctx, dockX, dockY, dockW, dockH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
      drawBox(ctx, dockX + 18, dockY + 7, 26, 24, 6, p.accent, p.gold, 1.2, false);
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, it.seal, dockX + 31, dockY + 19, 22, 13, ff, "900", 10);
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, it.label, dockX + dockW / 2, dockY + 42, dockW - 8, 10.5, ff, "800", 9);
      this.addHit(it.id, dockX - 4, dockY - 2, dockW + 8, dockH + 4);
      dockY += dockH + 10;
    }
    const hintY = safe.bottom - 14;
    ctx.fillStyle = state.theme === "ink" || state.theme === "toy" ? p.mutedText : "#ead2a4";
    drawTextFit(ctx, "支持「长按屏幕」或「向下拖拽」压低酒杯", W / 2, hintY, ctrlW, 11.5, ff, "700", 9);
    const gridBot = hintY - 18;
    const gridH = 92;
    const gridY = gridBot - gridH;
    const playW = Math.min(200, (ctrlW - 10) * 0.56);
    const subW = ctrlW - 10 - playW;
    const miniH = (gridH - 8) / 2;
    drawBox(ctx, safe.left, gridY, subW, miniH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, "每日御宴", safe.left + subW / 2, gridY + 15, subW - 12, 13.5, ff, "900", 10);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, this.host.engine.getDailySeed(), safe.left + subW / 2, gridY + 31, subW - 12, 10, ff, "700", 8);
    this.addHit("start-daily", safe.left, gridY, subW, miniH);
    const duelY = gridY + miniH + 8;
    drawBox(ctx, safe.left, duelY, subW, miniH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, "双人同屏", safe.left + subW / 2, duelY + 15, subW - 12, 13.5, ff, "900", 10);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, "酒桌面对面", safe.left + subW / 2, duelY + 31, subW - 12, 10, ff, "700", 8);
    this.addHit("start-duel", safe.left, duelY, subW, miniH);
    const playX = safe.left + subW + 10;
    drawBox(ctx, playX, gridY, playW, gridH, 18, p.accent, p.gold, 2.5, p.shadow);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, "入席敬酒", playX + playW / 2, gridY + 35, playW - 18, 22, ff, "900", 16);
    ctx.fillStyle = p.gold;
    drawTextFit(ctx, "仕途无尽 · 开始", playX + playW / 2, gridY + 64, playW - 18, 12, ff, "800", 10);
    this.addHit("start-career", playX, gridY, playW, gridH);
  }
  drawInGameHud(ctx, state, p, ff, W, H, safe) {
    const topY = safe.top + 6;
    const ctrlW = safe.right - safe.left;
    const rightCtrlW = 98;
    const themeW = Math.min(220, ctrlW - rightCtrlW - 8);
    this.drawThemeBar(ctx, p, ff, safe.left + themeW / 2, topY, themeW, 28);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const homeX = safe.right - rightCtrlW;
    drawBox(ctx, homeX, topY, 46, 28, 14, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "大厅", homeX + 23, topY + 14, 38, 11.5, ff, "800", 9);
    this.addHit("home", homeX - 2, topY - 4, 50, 36);
    const soundX = homeX + 52;
    drawBox(ctx, soundX, topY, 46, 28, 14, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, this.host.sound.isEnabled() ? "音ON" : "静音", soundX + 23, topY + 14, 38, 10.5, ff, "800", 8);
    this.addHit("sound", soundX - 2, topY - 4, 50, 36);
    if (state.mode === "duel") {
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(0, H * 0.45);
      ctx.lineTo(W, H * 0.45);
      ctx.stroke();
      ctx.setLineDash([]);
      const dY = topY + 38;
      drawBox(ctx, safe.left, dY, 112, 26, 13, p.cardBg, p.cardBorder, 1.2, false);
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, `上席 · ${state.duelP2Wins}胜`, safe.left + 56, dY + 13, 98, 12, ff, "800", 9);
      drawBox(ctx, safe.right - 122, dY, 122, 26, 13, p.cardBg, p.cardBorder, 1.2, false);
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, "长按上半屏压杯", safe.right - 61, dY + 13, 110, 11, ff, "700", 9);
    }
    const rowY = topY + (state.mode === "duel" ? 74 : 42);
    ctx.textAlign = "left";
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `${state.cameraDepthCm.toFixed(1)} cm`, safe.left, rowY + 16, 140, 28, ff, "900", 20);
    ctx.fillStyle = state.theme === "ink" || state.theme === "toy" ? p.mutedText : "#f2ddba";
    drawTextFit(ctx, state.zone.name, safe.left, rowY + 40, 120, 13, ff, "800", 10);
    drawBox(ctx, safe.left, rowY + 52, 102, 22, 11, p.gold, p.cardBorder, 1.2, false);
    ctx.textAlign = "center";
    ctx.fillStyle = "#2b120d";
    drawTextFit(ctx, `容差 ${state.toleranceCm.toFixed(1)}cm`, safe.left + 51, rowY + 63, 90, 11, ff, "900", 9);
    let dotX = safe.left + 8;
    const dotY = rowY + 86;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < state.pardonCharge ? p.gold : "rgba(255,255,255,0.22)";
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(dotX + i * 14, dotY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.textAlign = "left";
    ctx.fillStyle = state.theme === "ink" || state.theme === "toy" ? p.cardText : "#fff2cf";
    drawTextFit(
      ctx,
      state.hasPardon ? "金牌护体!" : `绝妙${state.pardonCharge}/3`,
      dotX + 44,
      dotY,
      90,
      11,
      ff,
      "800",
      9
    );
    const badgeW = Math.min(136, ctrlW * 0.39);
    const badgeX = safe.right - badgeW;
    drawBox(ctx, badgeX, rowY, badgeW, 28, 14, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = "center";
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, state.visualBossRank.fullTitle, badgeX + badgeW / 2, rowY + 14, badgeW - 14, 12.5, ff, "800", 10);
    const bubW = Math.min(156, ctrlW * 0.45);
    const bubX = safe.right - bubW;
    drawBox(ctx, bubX, rowY + 34, bubW, 34, 12, "#fffdf5", p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = "#362115";
    drawTextFit(ctx, state.bossSpeech, bubX + bubW / 2, rowY + 51, bubW - 14, 12, ff, "800", 9);
    if (state.eventKind !== "none" && state.eventRevealed) {
      const evText = state.eventKind === "emperor_disguise" ? "奇遇：微服私访圣驾亲临！" : "奇遇：钦差巡宴 连升两级！";
      const evW = Math.min(ctrlW - 20, 236);
      drawBox(ctx, W / 2 - evW / 2, rowY + 98, evW, 28, 14, p.accent, p.gold, 2, false);
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, evText, W / 2, rowY + 112, evW - 16, 12, ff, "900", 10);
    }
    if (state.chantText) {
      const cy = H * 0.34;
      const sc = 1 + state.chantPulse * 0.22;
      ctx.save();
      ctx.translate(W / 2, cy);
      ctx.scale(sc, sc);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(0,0,0,0.34)";
      drawTextFit(ctx, state.chantText, 2, 3, ctrlW - 20, 52, ff, "900", 26);
      ctx.fillStyle = state.phase === "pardon" ? "#ffe066" : state.phase === "success" ? "#ffe57f" : p.gold;
      drawTextFit(ctx, state.chantText, 0, 0, ctrlW - 20, 52, ff, "900", 26);
      ctx.restore();
    }
    const footY = safe.bottom - 14;
    ctx.textAlign = "center";
    ctx.fillStyle = state.theme === "ink" || state.theme === "toy" ? p.mutedText : "#f2deb6";
    drawTextFit(
      ctx,
      `己方：${state.playerRank.grade}·${state.playerRank.title}（已胜 ${state.wins} 轮）`,
      W / 2,
      footY,
      ctrlW,
      11.5,
      ff,
      "700",
      9
    );
    const padH = 48;
    const padY = footY - padH - 12;
    const padW = Math.min(ctrlW, 332);
    const padX = W / 2 - padW / 2;
    drawBox(ctx, padX, padY, padW, padH, 24, "rgba(34, 16, 10, 0.88)", p.gold, 2, p.shadow);
    const fillPct = state.isHoldingP1 ? Math.max(0.22, state.pressSpeedNorm) : 0.08;
    const fillW = (padW - 8) * fillPct;
    ctx.fillStyle = state.inZone ? "#ffd859" : state.isHoldingP1 ? "#e09b3d" : "rgba(240, 196, 94, 0.45)";
    roundRectPath(ctx, padX + 4, padY + 4, fillW, padH - 8, 20);
    ctx.fill();
    ctx.fillStyle = "#fff6df";
    const padLabel = state.inPerfectZone ? "绝妙位置！稳住！" : state.inZone ? "好位置！保持！" : state.isHoldingP1 ? "正在压低酒杯…" : "按住 或 下拉 压低酒杯";
    drawTextFit(ctx, padLabel, W / 2, padY + padH / 2, padW - 28, 15, ff, "900", 12);
    this.addHit("press-pad", padX, padY, padW, padH);
  }
  drawResultModal(ctx, p, ff, W, H, safe, summary) {
    ctx.fillStyle = "rgba(14, 8, 6, 0.62)";
    ctx.fillRect(0, 0, W, H);
    const cardW = Math.min(safe.right - safe.left - 8, 326);
    const cardH = Math.min(safe.bottom - safe.top - 24, 490);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;
    drawBox(ctx, cardX, cardY, cardW, cardH, 20, p.cardBg, p.cardBorder, 3, p.shadow);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const title = summary.mode === "duel" ? summary.duelWinner === "p1" ? "下席胜出！" : "上席胜出！" : summary.reason === "high" ? "礼失 · 案上失仪" : "礼过 · 挥空散席";
    ctx.fillStyle = "#d13d2e";
    drawTextFit(ctx, title, cx, cardY + 38, cardW - 28, 22, ff, "900", 16);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, summary.endTitle, cx, cardY + 72, cardW - 28, 18, ff, "900", 14);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `“${summary.bossLine}”`, cx, cardY + 102, cardW - 30, 12.5, ff, "700", 10);
    const statY = cardY + 124;
    drawBox(ctx, cardX + 18, statY, cardW - 36, 98, 14, "rgba(0,0,0,0.06)", p.cardBorder, 1.2, false);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `${summary.depthCm.toFixed(1)} cm`, cx, statY + 30, cardW - 56, 30, ff, "900", 22);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, `连敬 ${summary.wins} 位大人 · 最高见 ${summary.maxRank.fullTitle}`, cx, statY + 62, cardW - 52, 12.5, ff, "800", 10);
    ctx.fillStyle = summary.isNewBest ? "#d13d2e" : p.mutedText;
    drawTextFit(
      ctx,
      `${summary.isNewBest ? "新纪录! " : ""}历史最佳 ${summary.bestDepthCm.toFixed(1)}cm · ${summary.zone.name}`,
      cx,
      statY + 84,
      cardW - 52,
      11.5,
      ff,
      "800",
      9
    );
    if (summary.newlyUnlocked.length > 0) {
      const names = summary.newlyUnlocked.slice(0, 2).map((a) => `【${a.name}】`).join(" ");
      ctx.fillStyle = p.gold;
      drawTextFit(ctx, `解锁印鉴：${names}`, cx, statY + 118, cardW - 32, 12, ff, "800", 10);
    }
    const btnW = cardW - 44;
    const btnX = cx - btnW / 2;
    let by = cardY + cardH - 178;
    drawBox(ctx, btnX, by, btnW, 48, 24, p.accent, p.gold, 2.5, p.shadow);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, "再赴御宴（再来一局）", cx, by + 24, btnW - 24, 16, ff, "900", 12);
    this.addHit("retry", btnX, by, btnW, 48);
    by += 58;
    const halfW = (btnW - 10) / 2;
    drawBox(ctx, btnX, by, halfW, 42, 21, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "返回大厅", btnX + halfW / 2, by + 21, halfW - 12, 14, ff, "800", 11);
    this.addHit("result-home", btnX, by, halfW, 42);
    drawBox(ctx, btnX + halfW + 10, by, halfW, 42, 21, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "换画风", btnX + halfW + 10 + halfW / 2, by + 21, halfW - 12, 14, ff, "800", 11);
    this.addHit("cycle-theme", btnX + halfW + 10, by, halfW, 42);
    by += 52;
    drawBox(ctx, btnX, by, btnW, 38, 19, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, "查看印鉴图鉴", cx, by + 19, btnW - 20, 12.5, ff, "800", 10);
    this.addHit("openAch", btnX, by, btnW, 38);
  }
  drawAchModal(ctx, p, ff, W, H, safe) {
    ctx.fillStyle = "rgba(14, 8, 6, 0.68)";
    ctx.fillRect(0, 0, W, H);
    const unlocked = this.host.engine.getUnlockedIds();
    const cardW = Math.min(safe.right - safe.left - 4, 344);
    const cardH = Math.min(safe.bottom - safe.top - 16, 560);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;
    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `印鉴图鉴（${unlocked.size}/${ACHIEVEMENTS.length}）`, cardX + 16, cardY + 28, cardW - 100, 17, ff, "900", 13);
    drawBox(ctx, cardX + cardW - 68, cardY + 12, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = "center";
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "关闭", cardX + cardW - 41, cardY + 28, 44, 13, ff, "800", 10);
    this.addHit("close-modal", cardX + cardW - 72, cardY + 8, 62, 40);
    const cols = 2;
    const gap = 8;
    const itemW = (cardW - 28 - gap) / cols;
    const rows = 6;
    const gridTop = cardY + 54;
    const itemH = Math.min(72, (cardH - 70 - gap * (rows - 1)) / rows);
    for (let i = 0; i < ACHIEVEMENTS.length; i++) {
      const a = ACHIEVEMENTS[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const ix = cardX + 14 + col * (itemW + gap);
      const iy = gridTop + row * (itemH + gap);
      const got = unlocked.has(a.id);
      drawBox(ctx, ix, iy, itemW, itemH, 10, got ? "rgba(240, 196, 94, 0.20)" : "rgba(0,0,0,0.06)", got ? p.gold : p.cardBorder, 1.2, false);
      drawBox(ctx, ix + 6, iy + 8, 32, 32, 6, got ? p.accent : "rgba(120,110,100,0.35)", got ? p.gold : "transparent", 1, false);
      ctx.textAlign = "center";
      ctx.fillStyle = got ? p.accentText : p.mutedText;
      drawTextFit(ctx, a.stamp, ix + 22, iy + 24, 28, 11, ff, "900", 9);
      ctx.textAlign = "left";
      ctx.fillStyle = got ? p.cardText : p.mutedText;
      drawTextFit(ctx, a.name, ix + 44, iy + 20, itemW - 50, 12.5, ff, "900", 9);
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, a.desc, ix + 8, iy + itemH - 14, itemW - 16, 9.5, ff, "700", 8);
    }
  }
  drawRanksModal(ctx, p, ff, W, H, safe) {
    ctx.fillStyle = "rgba(14, 8, 6, 0.68)";
    ctx.fillRect(0, 0, W, H);
    const cardW = Math.min(safe.right - safe.left - 4, 340);
    const cardH = Math.min(safe.bottom - safe.top - 16, 540);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;
    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, "九品十八阶 · 官阶谱", cardX + 16, cardY + 28, cardW - 100, 16, ff, "900", 12);
    drawBox(ctx, cardX + cardW - 68, cardY + 12, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = "center";
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "关闭", cardX + cardW - 41, cardY + 28, 44, 13, ff, "800", 10);
    this.addHit("close-modal", cardX + cardW - 72, cardY + 8, 62, 40);
    const perPage = 7;
    const totalPages = Math.ceil(OFFICIAL_RANKS.length / perPage);
    const page = Math.max(0, Math.min(totalPages - 1, this.host.rankPage));
    const slice = OFFICIAL_RANKS.slice(page * perPage, page * perPage + perPage);
    const rowTop = cardY + 58;
    const rowH = (cardH - 122) / perPage;
    for (let i = 0; i < slice.length; i++) {
      const r = slice[i];
      const ry = rowTop + i * rowH;
      drawBox(ctx, cardX + 14, ry + 3, cardW - 28, rowH - 6, 10, "rgba(0,0,0,0.05)", p.cardBorder, 1, false);
      drawBox(ctx, cardX + 22, ry + (rowH - 22) / 2, 16, 22, 4, r.sleeveMain, r.sleeveTrim, 1.5, false);
      ctx.textAlign = "left";
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, `${r.id}. ${r.fullTitle}`, cardX + 46, ry + rowH / 2, 150, 13.5, ff, "800", 10);
      ctx.textAlign = "right";
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, `压速 ${r.pressSpeed} · 假动作 ${Math.round(r.feintChance * 100)}%`, cardX + cardW - 22, ry + rowH / 2, 130, 10.5, ff, "700", 9);
    }
    const fy = cardY + cardH - 50;
    drawBox(ctx, cardX + 16, fy, 74, 34, 17, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = "center";
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "上一页", cardX + 53, fy + 17, 60, 12.5, ff, "800", 10);
    this.addHit("rank-prev", cardX + 12, fy - 4, 82, 42);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `${page + 1} / ${totalPages}`, cx, fy + 17, 70, 12.5, ff, "800", 10);
    drawBox(ctx, cardX + cardW - 90, fy, 74, 34, 17, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "下一页", cardX + cardW - 53, fy + 17, 60, 12.5, ff, "800", 10);
    this.addHit("rank-next", cardX + cardW - 94, fy - 4, 82, 42);
  }
  drawHelpModal(ctx, p, ff, W, H, safe) {
    ctx.fillStyle = "rgba(14, 8, 6, 0.68)";
    ctx.fillRect(0, 0, W, H);
    const cardW = Math.min(safe.right - safe.left - 8, 326);
    const cardH = 330;
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;
    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, "古代酒桌礼仪", cardX + 18, cardY + 30, cardW - 100, 18, ff, "900", 14);
    drawBox(ctx, cardX + cardW - 68, cardY + 14, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = "center";
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, "关闭", cardX + cardW - 41, cardY + 30, 44, 13, ff, "800", 10);
    this.addHit("close-modal", cardX + cardW - 72, cardY + 10, 62, 40);
    const steps = [
      ["1", "按住或向下拖动屏幕压低你的酒杯，松手微微回弹。"],
      ["2", "听到「敬・大・人！」三拍落定瞬间，杯沿必须低于上官且落在金色容差带内。"],
      ["3", "贴近杯底可得「绝妙」，攒满 3 次自动获赐【免罪金牌】抵消一次失误！"],
      ["4", "顶部随时可热切换 水墨 / 真3D夜宴 / 像素 / TOY风 四套画风。"]
    ];
    let sy = cardY + 78;
    for (const [num, desc] of steps) {
      drawBox(ctx, cardX + 18, sy - 12, 24, 24, 12, p.accent, p.gold, 1, false);
      ctx.textAlign = "center";
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, num, cardX + 30, sy, 20, 13, ff, "900", 10);
      ctx.textAlign = "left";
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, desc.slice(0, 17), cardX + 52, sy - 6, cardW - 68, 12.5, ff, "700", 10);
      if (desc.length > 17) {
        drawTextFit(ctx, desc.slice(17), cardX + 52, sy + 12, cardW - 68, 12.5, ff, "700", 10);
      }
      sy += 60;
    }
  }
}
const DEPTH_ZONES = [
  {
    id: "table",
    name: "宴桌之上",
    minCm: 0,
    maxCm: 40,
    endTitle: "【案上失仪者】",
    bgTop: "#2d160e",
    bgMid: "#452214",
    bgBot: "#29130b",
    accent: "#f0b94b",
    lanternColor: "#e84a27",
    desc: "红木八仙桌，灯笼暖酒香"
  },
  {
    id: "under_table",
    name: "八仙桌底",
    minCm: 40,
    maxCm: 120,
    endTitle: "【桌底潜行客】",
    bgTop: "#20100a",
    bgMid: "#301a11",
    bgBot: "#1b0d08",
    accent: "#d99a3e",
    lanternColor: "#c93c22",
    desc: "穿过雕花桌板，脚边官靴林立"
  },
  {
    id: "cellar",
    name: "酒楼地窖",
    minCm: 120,
    maxCm: 240,
    endTitle: "【地窖偷香仙】",
    bgTop: "#1c1816",
    bgMid: "#2e2621",
    bgBot: "#171210",
    accent: "#c97e42",
    lanternColor: "#d97625",
    desc: "红布泥封女儿红，满屋陈酿香"
  },
  {
    id: "sewer",
    name: "地下暗渠",
    minCm: 240,
    maxCm: 400,
    endTitle: "【暗渠摸鱼臣】",
    bgTop: "#121d21",
    bgMid: "#1c2f36",
    bgBot: "#0d1518",
    accent: "#5ca9b8",
    lanternColor: "#d98836",
    desc: "青石砖拱火把摇曳，暗流潺潺"
  },
  {
    id: "tomb",
    name: "秦陵地宫",
    minCm: 400,
    maxCm: 650,
    endTitle: "【喝穿地宫之臣】",
    bgTop: "#1c1914",
    bgMid: "#2d2820",
    bgBot: "#14120e",
    accent: "#b89f68",
    lanternColor: "#56c496",
    desc: "长明幽灯照陶俑，古陵敬千杯"
  },
  {
    id: "underworld",
    name: "九幽阎王殿",
    minCm: 650,
    maxCm: 99999,
    endTitle: "【九幽敬酒第一人】",
    bgTop: "#1a0c12",
    bgMid: "#2d111a",
    bgBot: "#10060a",
    accent: "#f05c6e",
    lanternColor: "#ff3b5c",
    desc: "一路喝穿地府，阎王也要让半分"
  }
];
function getDepthZone(depthCm) {
  for (let i = DEPTH_ZONES.length - 1; i >= 0; i--) {
    if (depthCm >= DEPTH_ZONES[i].minCm) return DEPTH_ZONES[i];
  }
  return DEPTH_ZONES[0];
}
class SeededRng {
  constructor(seedStr) {
    __publicField(this, "state");
    if (seedStr) {
      this.state = hashString(seedStr);
    } else {
      this.state = (Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0;
    }
  }
  next() {
    this.state = this.state + 1831565813 >>> 0;
    let t = Math.imul(this.state ^ this.state >>> 15, 1 | this.state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  range(min, max) {
    return min + this.next() * (max - min);
  }
  pick(items) {
    return items[Math.floor(this.next() * items.length) % items.length];
  }
}
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function getTodaySeed() {
  const d = /* @__PURE__ */ new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function getInitialDailySeed() {
  return platform.getDailySeedFromUrl() || getTodaySeed();
}
const BEST_CAREER_KEY = "guan_kanpai_best_career_v1";
const BEST_DAILY_PREFIX = "guan_kanpai_best_daily_v1_";
const TEASE_LINES = [
  "先压一压气势…",
  "莫拘束，来，试试",
  "这杯我先低半分",
  "急什么，喝着聊",
  "且看你沉得住否"
];
const CUE_LINES = [
  "来了！准备敬杯！",
  "满饮此杯，请！",
  "好！接稳了！"
];
class GameEngine {
  constructor(sound, cb) {
    __publicField(this, "sound");
    __publicField(this, "cb");
    __publicField(this, "mode", "career");
    __publicField(this, "theme", "ink");
    __publicField(this, "phase", "title");
    __publicField(this, "time", 0);
    __publicField(this, "phaseTimer", 0);
    __publicField(this, "round", 1);
    __publicField(this, "wins", 0);
    __publicField(this, "maxRank", getBossRank(1));
    __publicField(this, "dailySeed", getInitialDailySeed());
    __publicField(this, "dailySeedOverride", null);
    __publicField(this, "rng", new SeededRng());
    // 内存缓存最佳纪录（避免每帧同步读写 localStorage 造成卡顿）
    __publicField(this, "cachedCareerBest", 0);
    __publicField(this, "cachedDailyBest", 0);
    // 物理位置与平滑速度（cm，向下为正）
    __publicField(this, "cameraDepthCm", 1);
    __publicField(this, "cameraVel", 0);
    __publicField(this, "playerDepthCm", 1);
    __publicField(this, "playerVisualBounceCm", 0);
    __publicField(this, "playerBounceVel", 0);
    __publicField(this, "bossDepthCm", 1);
    __publicField(this, "bossVel", 0);
    __publicField(this, "bossWobbleCm", 0);
    __publicField(this, "toleranceCm", 10.5);
    // 转场与触控反馈
    __publicField(this, "bossEnterProgress", 1);
    __publicField(this, "bossExitProgress", 0);
    __publicField(this, "pressSpeedNorm", 0);
    __publicField(this, "pressX", 0.5);
    __publicField(this, "pressY", 0.72);
    __publicField(this, "pressRipple", 0);
    __publicField(this, "clinkRing", 0);
    __publicField(this, "prevInZone", false);
    __publicField(this, "prevInPerfect", false);
    __publicField(this, "hasEverMoved", false);
    __publicField(this, "lastZoneId", "table");
    // 输入与长按/拖拽分离
    __publicField(this, "isHoldingP1", false);
    __publicField(this, "isHoldingP2", false);
    __publicField(this, "holdTimeP1", 0);
    __publicField(this, "holdTimeP2", 0);
    __publicField(this, "dragActiveTimer", 0);
    __publicField(this, "movedThisRoundP1", false);
    // 表现状态
    __publicField(this, "playerTilt", 0);
    __publicField(this, "bossTilt", 0);
    __publicField(this, "liquidSloshPlayer", 0);
    __publicField(this, "liquidSloshBoss", 0);
    __publicField(this, "shakeIntensity", 0);
    __publicField(this, "flashAlpha", 0);
    __publicField(this, "flashColor", "#ffe680");
    __publicField(this, "particles", []);
    // 上官 AI 与试探拉扯状态
    __publicField(this, "bossRank", getBossRank(1));
    __publicField(this, "visualBossRank", getBossRank(1));
    __publicField(this, "eventKind", "none");
    __publicField(this, "eventRevealed", false);
    __publicField(this, "bossSpeech", "同僚客气，先请！");
    __publicField(this, "chantText", "");
    __publicField(this, "chantPulse", 0);
    __publicField(this, "bossBelowTimer", 0);
    __publicField(this, "bossTargetDepth", 1);
    __publicField(this, "bossYieldCooldown", 0);
    __publicField(this, "chant1PushDone", false);
    __publicField(this, "chant2PushDone", false);
    __publicField(this, "bossFakeHumbleActive", false);
    __publicField(this, "bossFeintPlanned", false);
    __publicField(this, "bossFeintDone", false);
    __publicField(this, "bossFeintTimer", 0);
    __publicField(this, "teasePullTimer", 0);
    __publicField(this, "teasePullsLeft", 0);
    __publicField(this, "chantDuration1", 0.85);
    __publicField(this, "chantDuration2", 0.85);
    __publicField(this, "chantDuration3", 0.62);
    __publicField(this, "bossWobblePhase", 0);
    // 判定与奖励
    __publicField(this, "judgeGrade", null);
    __publicField(this, "lastDiffCm", 0);
    __publicField(this, "pardonCharge", 0);
    __publicField(this, "hasPardon", false);
    __publicField(this, "pardonFlash", 0);
    // 双人模式
    __publicField(this, "duelP1Wins", 0);
    __publicField(this, "duelP2Wins", 0);
    __publicField(this, "duelBestOf", 3);
    __publicField(this, "duelToleranceCm", 12);
    __publicField(this, "duelMessage", "");
    // 成就
    __publicField(this, "unlocked", loadUnlockedAchievements());
    __publicField(this, "sessionNewUnlocked", []);
    this.sound = sound;
    this.cb = cb;
    this.reloadBestCaches();
  }
  reloadBestCaches() {
    const cVal = Number(platform.storageGet(BEST_CAREER_KEY) || "0");
    this.cachedCareerBest = Number.isFinite(cVal) ? cVal : 0;
    const dVal = Number(platform.storageGet(`${BEST_DAILY_PREFIX}${this.dailySeed}`) || "0");
    this.cachedDailyBest = Number.isFinite(dVal) ? dVal : 0;
    this.unlocked = loadUnlockedAchievements();
  }
  setTheme(theme) {
    this.theme = theme;
    this.cb.onStateChange(this.getRenderState());
  }
  getTheme() {
    return this.theme;
  }
  getMode() {
    return this.mode;
  }
  getPhase() {
    return this.phase;
  }
  getDailySeed() {
    return this.dailySeed;
  }
  setDailySeedOverride(seed) {
    const cleaned = seed ? seed.trim().slice(0, 32) : "";
    this.dailySeedOverride = cleaned || null;
    if (this.dailySeedOverride) {
      this.dailySeed = this.dailySeedOverride;
      this.reloadBestCaches();
    }
  }
  getBestDepth(mode = "career") {
    return mode === "daily" ? this.cachedDailyBest : this.cachedCareerBest;
  }
  getLobbyBestRank() {
    const approxWins = Math.min(18, Math.floor(this.cachedCareerBest / 18));
    return getPlayerRank(approxWins);
  }
  saveBestDepth(mode, depthCm) {
    const prev = this.getBestDepth(mode);
    const rounded = Math.round(depthCm * 10) / 10;
    if (rounded > prev) {
      if (mode === "daily") this.cachedDailyBest = rounded;
      else this.cachedCareerBest = rounded;
      const key = mode === "daily" ? `${BEST_DAILY_PREFIX}${this.dailySeed}` : BEST_CAREER_KEY;
      platform.storageSet(key, String(rounded));
      return true;
    }
    return false;
  }
  getUnlockedIds() {
    return new Set(this.unlocked);
  }
  unlock(id) {
    if (this.unlocked.has(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;
    this.unlocked.add(id);
    this.sessionNewUnlocked.push(def);
    saveUnlockedAchievements(this.unlocked);
  }
  startGame(mode) {
    this.sound.unlock();
    this.sound.playClick();
    this.mode = mode;
    if (mode === "daily") {
      this.dailySeed = this.dailySeedOverride || getInitialDailySeed() || getTodaySeed();
      this.reloadBestCaches();
      this.rng = new SeededRng(`daily:${this.dailySeed}`);
    } else {
      this.rng = new SeededRng();
    }
    this.round = 1;
    this.wins = 0;
    this.cameraDepthCm = 1;
    this.cameraVel = 0;
    this.playerDepthCm = 1;
    this.playerVisualBounceCm = 0;
    this.playerBounceVel = 0;
    this.bossDepthCm = 1;
    this.bossVel = 0;
    this.bossWobbleCm = 0;
    this.toleranceCm = 10.5;
    this.pardonCharge = 0;
    this.hasPardon = false;
    this.pardonFlash = 0;
    this.duelP1Wins = 0;
    this.duelP2Wins = 0;
    this.duelToleranceCm = 12;
    this.duelMessage = "";
    this.sessionNewUnlocked = [];
    this.particles = [];
    this.isHoldingP1 = false;
    this.isHoldingP2 = false;
    this.holdTimeP1 = 0;
    this.holdTimeP2 = 0;
    this.dragActiveTimer = 0;
    this.pressSpeedNorm = 0;
    this.pressRipple = 0;
    this.clinkRing = 0;
    this.hasEverMoved = false;
    this.maxRank = getBossRank(1);
    this.bossExitProgress = 0;
    this.setupRound(true);
    this.cb.onStateChange(this.getRenderState());
  }
  returnToTitle() {
    this.phase = "title";
    this.isHoldingP1 = false;
    this.isHoldingP2 = false;
    this.holdTimeP1 = 0;
    this.holdTimeP2 = 0;
    this.dragActiveTimer = 0;
    this.pressSpeedNorm = 0;
    this.chantText = "";
    this.playerDepthCm = 1;
    this.bossDepthCm = 1;
    this.cameraDepthCm = 1;
    this.bossVel = 0;
    this.cameraVel = 0;
    this.bossWobbleCm = 0;
    this.bossEnterProgress = 1;
    this.bossExitProgress = 0;
    this.bossRank = getBossRank(6);
    this.visualBossRank = this.bossRank;
    this.eventKind = "none";
    this.eventRevealed = false;
    this.bossSpeech = "使不得，贤弟过谦了";
    this.judgeGrade = null;
    this.toleranceCm = 9.3;
    this.lastZoneId = "table";
    this.sound.setSceneZone("table");
    this.cb.onStateChange(this.getRenderState());
  }
  setPointerPos(nx, ny) {
    this.pressX = Math.max(0.05, Math.min(0.95, nx));
    this.pressY = Math.max(0.05, Math.min(0.95, ny));
  }
  setHoldingP1(down) {
    if (this.phase === "title" || this.phase === "gameover" || this.phase === "duel_over") {
      this.isHoldingP1 = false;
      this.holdTimeP1 = 0;
      return;
    }
    if (down) {
      this.sound.unlock();
      if (!this.isHoldingP1) {
        this.isHoldingP1 = true;
        this.holdTimeP1 = 0;
        this.pressRipple = 0.01;
        this.sound.playPressDown();
      }
    } else {
      if (this.isHoldingP1) {
        this.liquidSloshPlayer += 0.65;
        this.playerBounceVel = -12;
        this.sound.playRelease();
      }
      this.isHoldingP1 = false;
      this.holdTimeP1 = 0;
    }
  }
  /** 跟手下拉微调（与长按加速分离，不叠加双重加速；向上滑忽略） */
  applyDragDelta(dyPx, stageHeightPx) {
    if (dyPx <= 0 || stageHeightPx <= 1) return;
    if (this.phase !== "ready" && this.phase !== "tease" && this.phase !== "cue" && this.phase !== "chant1" && this.phase !== "chant2" && this.phase !== "chant3") return;
    const cmDelta = Math.min(1.6, dyPx / stageHeightPx * 20);
    this.playerDepthCm += cmDelta;
    this.dragActiveTimer = 0.095;
    this.pressSpeedNorm = Math.min(1, cmDelta / 1.1);
    this.movedThisRoundP1 = true;
    this.hasEverMoved = true;
    this.liquidSloshPlayer = Math.min(1.3, this.liquidSloshPlayer + cmDelta * 0.22);
  }
  setHoldingP2(down) {
    if (this.mode !== "duel") return;
    if (down) {
      this.sound.unlock();
      if (!this.isHoldingP2) {
        this.isHoldingP2 = true;
        this.holdTimeP2 = 0;
        this.sound.playPressDown();
      }
    } else {
      if (this.isHoldingP2) {
        this.liquidSloshBoss += 0.65;
        this.sound.playRelease();
      }
      this.isHoldingP2 = false;
      this.holdTimeP2 = 0;
    }
  }
  setupRound(isFirst = false) {
    this.phase = "ready";
    this.phaseTimer = this.mode === "duel" ? 0.65 : isFirst ? 0.78 : 0.54;
    this.chantText = "";
    this.chantPulse = 0;
    this.judgeGrade = null;
    this.movedThisRoundP1 = false;
    this.bossBelowTimer = 0;
    this.bossYieldCooldown = 0;
    this.chant1PushDone = false;
    this.chant2PushDone = false;
    this.bossFeintDone = false;
    this.bossFeintTimer = 0;
    this.eventKind = "none";
    this.eventRevealed = false;
    this.pardonFlash = 0;
    this.prevInZone = false;
    this.prevInPerfect = false;
    this.bossVel = 0;
    this.bossEnterProgress = 0;
    this.bossExitProgress = 0;
    if (this.mode === "duel") {
      const base = Math.max(this.playerDepthCm, this.bossDepthCm);
      this.playerDepthCm = base;
      this.bossDepthCm = base;
      this.bossTargetDepth = base;
      this.bossWobbleCm = 0;
      this.duelToleranceCm = Math.max(6, 12 - (this.round - 1) * 1.4);
      this.toleranceCm = this.duelToleranceCm;
      this.bossRank = getBossRank(6);
      this.visualBossRank = this.bossRank;
      this.bossSpeech = "双方就位，待起杯！";
      this.chantDuration1 = this.rng.range(0.76, 0.92);
      this.chantDuration2 = this.rng.range(0.78, 0.98);
      this.chantDuration3 = 0.62;
      return;
    }
    const baseDepth = Math.max(1, this.playerDepthCm);
    this.bossDepthCm = Math.max(1, baseDepth - (isFirst ? 0 : 0.9));
    this.bossTargetDepth = Math.max(1, baseDepth - 0.1);
    this.bossWobbleCm = 0;
    this.bossRank = getBossRank(this.round);
    this.visualBossRank = this.bossRank;
    if (this.bossRank.id > this.maxRank.id) this.maxRank = this.bossRank;
    let tol = Math.max(5.2, 10.5 - this.wins * 0.3);
    if (this.round >= 3 && this.round <= 15) {
      const roll = this.rng.next();
      if (this.round <= 12 && roll < 0.085) {
        this.eventKind = "emperor_disguise";
        this.visualBossRank = getBossRank(1);
        this.bossRank = EMPEROR_RANK;
        this.bossSpeech = "卑职只是个小巡检…请！";
      } else if (roll < 0.19) {
        this.eventKind = "inspector";
        tol = Math.max(4.6, tol * 0.82);
        this.bossSpeech = "钦差巡宴！接稳连升两级！";
      }
    }
    this.toleranceCm = Math.round(tol * 10) / 10;
    if (this.eventKind === "none") {
      this.bossSpeech = this.rng.pick(this.bossRank.linesIdle);
    }
    this.teasePullsLeft = isFirst ? 1 : this.rng.next() < 0.65 ? 2 : 1;
    this.teasePullTimer = this.rng.range(0.55, 0.95);
    const tempo = this.bossRank.tempo;
    const jitter1 = this.rng.range(0.88, 1.15);
    const jitter2 = this.rng.range(0.88, 1.16);
    if (tempo === "fast") {
      this.chantDuration1 = 0.68 * jitter1;
      this.chantDuration2 = 0.72 * jitter2;
      this.chantDuration3 = 0.56;
    } else if (tempo === "slow") {
      this.chantDuration1 = 0.88 * jitter1;
      this.chantDuration2 = 1.24 * jitter2;
      this.chantDuration3 = 0.62;
    } else {
      this.chantDuration1 = 0.82 * jitter1;
      this.chantDuration2 = 0.88 * jitter2;
      this.chantDuration3 = 0.6;
    }
    this.bossFakeHumbleActive = this.rng.next() < this.bossRank.fakeHumbleChance;
    this.bossFeintPlanned = this.rng.next() < this.bossRank.feintChance;
    this.bossFeintTimer = this.rng.range(0.28, 0.62);
  }
  update(rawDt) {
    const dt = Math.min(0.05, Math.max(1e-3, rawDt));
    this.time += dt;
    if (this.dragActiveTimer > 0) this.dragActiveTimer = Math.max(0, this.dragActiveTimer - dt);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 26);
    this.flashAlpha = Math.max(0, this.flashAlpha - dt * 3.4);
    this.liquidSloshPlayer *= Math.pow(0.06, dt);
    this.liquidSloshBoss *= Math.pow(0.06, dt);
    this.chantPulse = Math.max(0, this.chantPulse - dt * 3.6);
    if (this.pardonFlash > 0) this.pardonFlash = Math.max(0, this.pardonFlash - dt * 0.7);
    if (this.clinkRing > 0) this.clinkRing = Math.max(0, this.clinkRing - dt * 1.35);
    if (this.isHoldingP1) {
      this.pressRipple = (this.pressRipple + dt * 1.55) % 1;
    } else {
      this.pressRipple = Math.max(0, this.pressRipple - dt * 3.5);
    }
    const bounceAcc = -this.playerVisualBounceCm * 140 - this.playerBounceVel * 18;
    this.playerBounceVel += bounceAcc * dt;
    this.playerVisualBounceCm += this.playerBounceVel * dt;
    if (this.phase !== "success") {
      this.playerTilt *= Math.pow(0.02, dt);
      this.bossTilt *= Math.pow(0.02, dt);
    }
    if (this.bossEnterProgress < 1) {
      this.bossEnterProgress = Math.min(1, this.bossEnterProgress + dt / 0.48);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.kind === "drop" || pt.kind === "spark" || pt.kind === "gold") {
        pt.vy += 1.45 * dt;
      }
    }
    const zone = getDepthZone(this.playerDepthCm);
    if (zone.id !== this.lastZoneId) {
      this.lastZoneId = zone.id;
      this.sound.setSceneZone(zone.id);
    }
    if (this.phase === "title") {
      this.bossWobbleCm = Math.sin(this.time * 1.2) * 0.35;
      this.playerDepthCm = 5.2 + Math.sin(this.time * 0.95) * 0.9;
      this.bossDepthCm = 1.2 + Math.sin(this.time * 1.15 + 0.8) * 0.3;
      this.cameraDepthCm = 2;
      this.pressSpeedNorm = 0;
      this.cb.onStateChange(this.getRenderState());
      return;
    }
    if (this.phase === "success") {
      this.phaseTimer -= dt;
      this.pressSpeedNorm *= Math.pow(0.02, dt);
      const t = Math.max(0, 1 - this.phaseTimer / 1.15);
      const bump = Math.sin(Math.min(1, t * 2.2) * Math.PI);
      this.playerTilt = bump * 0.25;
      this.bossTilt = -bump * 0.22;
      if (this.phaseTimer < 0.28) {
        this.bossExitProgress = 1 - this.phaseTimer / 0.28;
      }
      if (this.phaseTimer <= 0) {
        if (this.mode === "duel") {
          if (this.duelP1Wins >= 2 || this.duelP2Wins >= 2) this.finishDuel();
          else {
            this.round++;
            this.setupRound();
          }
        } else {
          this.setupRound();
        }
      }
      this.smoothCamera(dt);
      this.cb.onStateChange(this.getRenderState());
      return;
    }
    if (this.phase === "pardon") {
      this.phaseTimer -= dt;
      this.pressSpeedNorm *= Math.pow(0.02, dt);
      if (this.phaseTimer <= 0) {
        this.playerDepthCm = this.bossDepthCm + this.toleranceCm * 0.5;
        this.round++;
        this.setupRound();
      }
      this.smoothCamera(dt);
      this.cb.onStateChange(this.getRenderState());
      return;
    }
    if (this.phase === "gameover" || this.phase === "duel_over") {
      this.pressSpeedNorm = 0;
      this.cb.onStateChange(this.getRenderState());
      return;
    }
    if (this.isHoldingP1 && this.dragActiveTimer <= 0) {
      this.holdTimeP1 += dt;
      const vel = 4.6 + Math.min(22, 16 * Math.pow(this.holdTimeP1, 1.25));
      this.playerDepthCm += vel * dt;
      this.pressSpeedNorm = Math.min(1, vel / 26);
      this.movedThisRoundP1 = true;
      this.hasEverMoved = true;
      this.liquidSloshPlayer = Math.min(1.35, this.liquidSloshPlayer + dt * 2.8);
      this.sound.playHoldTick(vel);
      if (this.rng.next() < 0.24) this.spawnDrop(0.3, 0.54);
    } else if (!this.isHoldingP1 && this.dragActiveTimer <= 0) {
      this.pressSpeedNorm *= Math.pow(0.015, dt);
    }
    if (this.mode === "duel" && this.isHoldingP2) {
      this.holdTimeP2 += dt;
      const vel = 4.6 + Math.min(22, 16 * Math.pow(this.holdTimeP2, 1.25));
      this.bossDepthCm += vel * dt;
      this.liquidSloshBoss = Math.min(1.35, this.liquidSloshBoss + dt * 2.8);
      this.sound.playHoldTick(vel);
      if (this.rng.next() < 0.24) this.spawnDrop(0.7, 0.54);
    }
    if (this.mode !== "duel") {
      this.updateBossAI(dt);
      const effBoss = this.bossDepthCm + this.bossWobbleCm;
      const diff = this.playerDepthCm - effBoss;
      const inZone = diff > 0.1 && diff <= this.toleranceCm;
      const inPerfect = inZone && diff <= Math.min(2.3, this.toleranceCm * 0.28);
      if (inZone && !this.prevInZone) this.sound.playEnterZone(inPerfect);
      else if (inPerfect && !this.prevInPerfect) this.sound.playEnterZone(true);
      this.prevInZone = inZone;
      this.prevInPerfect = inPerfect;
    }
    this.phaseTimer -= dt;
    if (this.phaseTimer <= 0) {
      if (this.phase === "ready") {
        this.phase = "tease";
        this.phaseTimer = this.mode === "duel" ? this.rng.range(1.2, 2.2) : this.round === 1 ? this.rng.range(1.8, 2.6) : this.rng.range(1.9, 3.6);
        this.chantText = "";
        if (this.mode !== "duel" && this.eventKind === "none") {
          this.bossSpeech = this.rng.pick(TEASE_LINES);
        }
      } else if (this.phase === "tease") {
        this.phase = "cue";
        this.phaseTimer = 0.36;
        this.chantText = "起杯!";
        this.chantPulse = 0.7;
        this.sound.playCue();
        if (this.mode !== "duel") {
          this.bossSpeech = this.rng.pick(CUE_LINES);
        }
      } else if (this.phase === "cue") {
        this.phase = "chant1";
        this.phaseTimer = this.chantDuration1;
        this.chantText = "敬";
        this.chantPulse = 1;
        this.sound.playDrum(1);
      } else if (this.phase === "chant1") {
        this.phase = "chant2";
        this.phaseTimer = this.chantDuration2;
        this.chantText = this.bossRank.tempo === "slow" ? "大——" : "大";
        this.chantPulse = 1;
        this.sound.playDrum(2);
        if (this.eventKind === "emperor_disguise" && !this.eventRevealed) {
          this.eventRevealed = true;
          this.visualBossRank = EMPEROR_RANK;
          this.bossSpeech = "朕微服私访，岂敢敷衍！";
          this.flashAlpha = 0.22;
          this.flashColor = "#ffd84d";
          this.shakeIntensity = 7;
          this.sound.playFeint();
          this.spawnBurst(0.66, 0.52, "#ffd84d", 18, "gold");
        }
        if (this.bossFakeHumbleActive && this.mode !== "duel") {
          this.bossFakeHumbleActive = false;
          this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2.2, 3.8));
          this.bossSpeech = "岂敢岂敢，还是老夫低些！";
          this.sound.playFeint();
        }
      } else if (this.phase === "chant2") {
        this.phase = "chant3";
        this.phaseTimer = this.chantDuration3;
        this.chantText = "人！";
        this.chantPulse = 1.25;
        this.sound.playDrum(3);
      } else if (this.phase === "chant3") {
        this.evaluateRound();
      }
    }
    this.smoothCamera(dt);
    this.cb.onStateChange(this.getRenderState());
  }
  /** 弹簧阻尼上官 AI + 试探期随机慢压拉扯 */
  updateBossAI(dt) {
    const wobAmp = this.playerDepthCm > 120 ? Math.max(this.bossRank.wobbleAmp, 0.55) : this.bossRank.wobbleAmp;
    if (wobAmp > 0) {
      this.bossWobblePhase += dt * (2.2 + Math.min(1.4, this.round * 0.08));
      this.bossWobbleCm = Math.sin(this.bossWobblePhase) * wobAmp;
    } else {
      this.bossWobbleCm = 0;
    }
    const locked = this.phase === "chant3" && this.phaseTimer < 0.34;
    if (locked) {
      this.bossVel *= Math.pow(4e-3, dt);
      return;
    }
    if (this.bossYieldCooldown > 0) {
      this.bossYieldCooldown = Math.max(0, this.bossYieldCooldown - dt);
    }
    if (this.phase === "tease" && this.teasePullsLeft > 0) {
      this.teasePullTimer -= dt;
      if (this.teasePullTimer <= 0) {
        this.teasePullsLeft--;
        this.teasePullTimer = this.rng.range(0.75, 1.35);
        const pullCm = this.rng.range(2.4, 5.8);
        this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm - 1.5)) + pullCm;
        this.bossSpeech = this.rng.pick(TEASE_LINES);
      }
    }
    const allowYield = !(this.bossFakeHumbleActive && (this.phase === "ready" || this.phase === "tease" || this.phase === "cue" || this.phase === "chant1"));
    if (allowYield) {
      const playerBelow = this.playerDepthCm - this.bossDepthCm;
      if (playerBelow > 0.55) {
        this.bossBelowTimer += dt;
        if (this.bossYieldCooldown <= 0 && this.bossBelowTimer >= this.bossRank.reactionDelay) {
          this.bossTargetDepth = Math.max(this.bossTargetDepth, this.playerDepthCm + this.rng.range(1.8, 3.5));
          this.bossYieldCooldown = Math.max(0.22, this.bossRank.reactionDelay * 0.85);
          this.bossBelowTimer = 0;
          this.bossSpeech = this.rng.pick(this.bossRank.linesYield);
        }
      } else {
        this.bossBelowTimer = Math.max(0, this.bossBelowTimer - dt * 0.5);
      }
      if (this.phase === "chant1" && !this.chant1PushDone && this.phaseTimer < this.chantDuration1 * 0.85) {
        this.chant1PushDone = true;
        this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2.2, 4.2));
        this.bossSpeech = this.rng.pick(this.bossRank.linesYield);
      }
      if (this.phase === "chant2" && !this.chant2PushDone && this.phaseTimer < this.chantDuration2 * 0.65) {
        this.chant2PushDone = true;
        const playerDiff = this.playerDepthCm - (this.bossDepthCm + this.bossWobbleCm);
        const nearOrInZone = playerDiff > -1.2 && playerDiff <= this.toleranceCm;
        const pushChance = Math.max(0.6, 0.55 + this.bossRank.id * 0.025);
        if (nearOrInZone || this.rng.next() < pushChance) {
          this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2, 4.4));
          this.bossSpeech = this.rng.pick(this.bossRank.linesYield);
        }
      }
      if (this.bossFeintPlanned && !this.bossFeintDone && this.phase === "chant2") {
        this.bossFeintTimer -= dt;
        if (this.bossFeintTimer <= 0) {
          this.bossFeintDone = true;
          this.bossTargetDepth = Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(3.8, 6);
          this.bossSpeech = this.rng.pick(this.bossRank.linesFeint);
          this.sound.playFeint();
          this.shakeIntensity = 3.2;
        }
      }
    }
    const diff = this.bossTargetDepth - this.bossDepthCm;
    if (Math.abs(diff) > 0.02 || Math.abs(this.bossVel) > 0.04) {
      const isTease = this.phase === "tease";
      const stiffness = this.bossFeintDone ? 52 : isTease ? 16 : 34;
      const damping = this.bossFeintDone ? 10 : isTease ? 7.2 : 8.8;
      const acc = diff * stiffness - this.bossVel * damping;
      this.bossVel += acc * dt;
      const maxSpd = isTease ? 13 : Math.min(34, this.bossRank.pressSpeed * (this.bossFeintDone ? 1.05 : 0.82));
      this.bossVel = Math.max(-maxSpd * 0.35, Math.min(maxSpd, this.bossVel));
      this.bossDepthCm += this.bossVel * dt;
      if (Math.abs(this.bossVel) > 1.5) {
        this.liquidSloshBoss = Math.min(1.25, this.liquidSloshBoss + dt * 1.9);
      }
    }
  }
  evaluateRound() {
    this.isHoldingP1 = false;
    this.isHoldingP2 = false;
    this.holdTimeP1 = 0;
    this.holdTimeP2 = 0;
    this.dragActiveTimer = 0;
    if (this.mode === "duel") {
      this.evaluateDuelRound();
      return;
    }
    const effBoss = this.bossDepthCm + this.bossWobbleCm;
    const diff = this.playerDepthCm - effBoss;
    this.lastDiffCm = Math.round(diff * 10) / 10;
    if (diff > 0.1 && diff <= this.toleranceCm) {
      const isPerfect = diff <= Math.min(2.3, this.toleranceCm * 0.28);
      const isClose = diff >= this.toleranceCm * 0.8;
      this.judgeGrade = isPerfect ? "perfect" : isClose ? "close" : "good";
      this.wins++;
      this.sound.playClink(isPerfect);
      this.shakeIntensity = isPerfect ? 7 : 4;
      this.flashAlpha = isPerfect ? 0.15 : 0.08;
      this.flashColor = "#ffd859";
      this.clinkRing = 1;
      this.spawnBurst(0.5, 0.52, isPerfect ? "#ffd84d" : "#fff0a6", isPerfect ? 26 : 16, "gold");
      this.unlock("first_toast");
      if (this.playerDepthCm >= 40) this.unlock("under_table");
      if (this.playerDepthCm >= 120) this.unlock("cellar_reach");
      if (this.playerDepthCm >= 650) this.unlock("underworld_reach");
      if (this.bossRank.id === 19 && this.eventKind !== "emperor_disguise") this.unlock("beat_emperor");
      if (this.eventKind === "emperor_disguise") {
        this.unlock("emperor_disguise");
        this.playerDepthCm += 25;
        this.bossSpeech = "好胆识！赏深二十五寸！";
        this.round++;
      } else if (this.eventKind === "inspector") {
        this.unlock("inspector_win");
        this.round += 2;
        this.bossSpeech = "钦差大悦，破格连升两级！";
      } else {
        this.round++;
        this.bossSpeech = this.rng.pick(this.bossRank.linesWin);
      }
      if (isPerfect && !this.hasPardon) {
        this.pardonCharge++;
        if (this.pardonCharge >= 3) {
          this.pardonCharge = 0;
          this.hasPardon = true;
          this.unlock("perfect_3");
          this.sound.playPromote();
          this.chantText = "赐免罪金牌!";
        } else {
          this.chantText = "绝妙！";
        }
      } else {
        this.chantText = isPerfect ? "绝妙！" : isClose ? "好险！" : "锵！";
        if (this.wins % 2 === 0) this.sound.playPromote();
      }
      this.chantPulse = 1.35;
      this.phase = "success";
      this.phaseTimer = 1.15;
      return;
    }
    const isHigh = diff <= 0.1;
    if (this.hasPardon) {
      this.hasPardon = false;
      this.pardonFlash = 1;
      this.unlock("pardon_used");
      this.sound.playPardon();
      this.shakeIntensity = 7;
      this.flashAlpha = 0.2;
      this.flashColor = "#ffd24d";
      this.clinkRing = 1;
      this.chantText = "免罪金牌!";
      this.chantPulse = 1.4;
      this.bossSpeech = "罚酒三杯，下不为例！";
      this.spawnBurst(0.5, 0.45, "#ffd859", 28, "gold");
      this.phase = "pardon";
      this.phaseTimer = 1.6;
      return;
    }
    this.judgeGrade = isHigh ? "high" : "low";
    this.chantText = isHigh ? "大不敬！" : "落空！";
    this.chantPulse = 1.45;
    this.shakeIntensity = 12;
    this.flashAlpha = 0.24;
    this.flashColor = isHigh ? "#e0392d" : "#5889a8";
    if (isHigh) {
      this.sound.playFailHigh();
      this.unlock("high_miss");
      if (this.round === 1 && !this.movedThisRoundP1) this.unlock("rookie_freeze");
    } else {
      this.sound.playFailLow();
      this.unlock("low_miss");
    }
    const line = this.rng.pick(isHigh ? this.bossRank.linesLoseHigh : this.bossRank.linesLoseLow);
    this.bossSpeech = line;
    this.phase = "gameover";
    this.cb.onStateChange(this.getRenderState());
    const snapshotUrl = this.cb.captureSnapshot();
    const zone = getDepthZone(this.playerDepthCm);
    const isNewBest = this.saveBestDepth(this.mode, this.playerDepthCm);
    const endTitle = this.getSpecialEndTitle(zone.endTitle, isHigh);
    const summary = {
      mode: this.mode,
      depthCm: Math.round(this.playerDepthCm * 10) / 10,
      wins: this.wins,
      maxRank: this.maxRank,
      zone,
      endTitle,
      reason: isHigh ? "high" : "low",
      diffCm: Math.round(Math.abs(diff) * 10) / 10,
      bossLine: line,
      isNewBest,
      bestDepthCm: this.getBestDepth(this.mode),
      dailySeed: this.dailySeed,
      newlyUnlocked: [...this.sessionNewUnlocked],
      snapshotUrl
    };
    window.setTimeout(() => {
      if (this.phase === "gameover") this.cb.onEnd(summary);
    }, 520);
  }
  getSpecialEndTitle(zoneTitle, isHigh) {
    if (this.bossRank.id === 19 && isHigh) return "【推出午门者】";
    if (this.round === 1 && !this.movedThisRoundP1 && isHigh) return "【初席愣头青】";
    if (this.playerDepthCm >= 40 && this.playerDepthCm < 120 && !isHigh) return "【桌底寻鞋客】";
    return zoneTitle;
  }
  evaluateDuelRound() {
    const gap = this.playerDepthCm - this.bossDepthCm;
    const absGap = Math.abs(gap);
    this.lastDiffCm = Math.round(absGap * 10) / 10;
    if (absGap < 0.35) {
      this.judgeGrade = "draw";
      this.chantText = "平手!";
      this.duelMessage = "分毫不差，再来一回合！";
      this.sound.playClink(false);
    } else if (absGap <= this.duelToleranceCm) {
      if (gap > 0) {
        this.duelP1Wins++;
        this.judgeGrade = "p1win";
        this.chantText = "下席胜!";
        this.duelMessage = `下席低 ${this.lastDiffCm}cm，礼数绝佳！`;
      } else {
        this.duelP2Wins++;
        this.judgeGrade = "p2win";
        this.chantText = "上席胜!";
        this.duelMessage = `上席低 ${this.lastDiffCm}cm，压制成功！`;
      }
      this.clinkRing = 1;
      this.sound.playClink(true);
      this.spawnBurst(0.5, 0.5, "#ffd84d", 22, "gold");
    } else {
      if (gap > 0) {
        this.duelP2Wins++;
        this.judgeGrade = "p2win";
        this.chantText = "下席落空!";
        this.duelMessage = `下席钻桌底 ${this.lastDiffCm}cm，上席赢！`;
      } else {
        this.duelP1Wins++;
        this.judgeGrade = "p1win";
        this.chantText = "上席落空!";
        this.duelMessage = `上席钻桌底 ${this.lastDiffCm}cm，下席赢！`;
      }
      this.sound.playFailLow();
    }
    this.chantPulse = 1.3;
    this.shakeIntensity = 6;
    this.phase = "success";
    this.phaseTimer = 1.45;
  }
  finishDuel() {
    this.phase = "duel_over";
    const p1Win = this.duelP1Wins > this.duelP2Wins;
    this.chantText = p1Win ? "下席称尊!" : "上席称尊!";
    this.sound.playPromote();
    this.cb.onStateChange(this.getRenderState());
    const snapshotUrl = this.cb.captureSnapshot();
    const zone = getDepthZone(Math.max(this.playerDepthCm, this.bossDepthCm));
    const summary = {
      mode: "duel",
      depthCm: Math.round(Math.max(this.playerDepthCm, this.bossDepthCm) * 10) / 10,
      wins: Math.max(this.duelP1Wins, this.duelP2Wins),
      maxRank: this.bossRank,
      zone,
      endTitle: p1Win ? "【下席酒桌霸主】" : "【上席酒桌霸主】",
      reason: "high",
      diffCm: this.lastDiffCm,
      bossLine: `${p1Win ? "下席" : "上席"}以 ${this.duelP1Wins} : ${this.duelP2Wins} 赢得本局！`,
      isNewBest: false,
      bestDepthCm: this.cachedCareerBest,
      dailySeed: this.dailySeed,
      newlyUnlocked: [],
      snapshotUrl,
      duelWinner: p1Win ? "p1" : "p2",
      duelScore: `${this.duelP1Wins} : ${this.duelP2Wins}`
    };
    this.cb.onEnd(summary);
  }
  smoothCamera(dt) {
    const target = Math.max(1, (this.playerDepthCm + this.bossDepthCm) * 0.5 - 1.5);
    const omega = 5.4;
    const x = omega * dt;
    const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = this.cameraDepthCm - target;
    const temp = (this.cameraVel + omega * change) * dt;
    this.cameraVel = (this.cameraVel - omega * temp) * exp;
    this.cameraDepthCm = target + (change + temp) * exp;
  }
  spawnDrop(nx, ny) {
    if (this.particles.length > 52) return;
    this.particles.push({
      x: nx + (Math.random() - 0.5) * 0.08,
      y: ny,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.22 - Math.random() * 0.16,
      life: 0.45,
      maxLife: 0.45,
      size: 2.5 + Math.random() * 2.5,
      color: "#ffdf75",
      kind: "drop"
    });
  }
  spawnBurst(nx, ny, color, count, kind) {
    for (let i = 0; i < count; i++) {
      const ang = Math.PI * 2 * i / count + (Math.random() - 0.5) * 0.4;
      const spd = 0.22 + Math.random() * 0.5;
      this.particles.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.16,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
        size: 3 + Math.random() * 4.5,
        color,
        kind
      });
    }
  }
  getRenderState() {
    const effBoss = this.bossDepthCm + this.bossWobbleCm;
    const diff = this.playerDepthCm - effBoss;
    const inZone = diff > 0.1 && diff <= this.toleranceCm;
    const inPerfectZone = inZone && diff <= Math.min(2.3, this.toleranceCm * 0.28);
    const tooLow = diff > this.toleranceCm;
    const isTeasing = this.phase === "tease" || this.phase === "cue";
    const showFirstHint = this.mode !== "duel" && this.round === 1 && !this.hasEverMoved && (this.phase === "ready" || this.phase === "tease" || this.phase === "cue" || this.phase === "chant1");
    return {
      mode: this.mode,
      phase: this.phase,
      theme: this.theme,
      time: this.time,
      round: this.round,
      wins: this.wins,
      cameraDepthCm: this.cameraDepthCm,
      playerDepthCm: this.playerDepthCm,
      playerVisualBounceCm: this.playerVisualBounceCm,
      bossDepthCm: this.bossDepthCm,
      bossWobbleCm: this.bossWobbleCm,
      toleranceCm: this.toleranceCm,
      bossEnterProgress: this.bossEnterProgress,
      bossExitProgress: this.bossExitProgress,
      pressSpeedNorm: this.pressSpeedNorm,
      pressX: this.pressX,
      pressY: this.pressY,
      pressRipple: this.pressRipple,
      clinkRing: this.clinkRing,
      isHoldingP1: this.isHoldingP1,
      isHoldingP2: this.isHoldingP2,
      inZone,
      inPerfectZone,
      tooLow,
      isTeasing,
      showFirstHint,
      playerTilt: this.playerTilt,
      bossTilt: this.bossTilt,
      liquidSloshPlayer: this.liquidSloshPlayer,
      liquidSloshBoss: this.liquidSloshBoss,
      shakeIntensity: this.shakeIntensity,
      flashAlpha: this.flashAlpha,
      flashColor: this.flashColor,
      playerRank: getPlayerRank(this.wins),
      lobbyBestRank: this.getLobbyBestRank(),
      bossRank: this.bossRank,
      visualBossRank: this.visualBossRank,
      eventKind: this.eventKind,
      eventRevealed: this.eventRevealed,
      bossSpeech: this.bossSpeech,
      chantText: this.chantText,
      chantPulse: this.chantPulse,
      zone: getDepthZone(this.playerDepthCm),
      judgeGrade: this.judgeGrade,
      lastDiffCm: this.lastDiffCm,
      pardonCharge: this.pardonCharge,
      hasPardon: this.hasPardon,
      pardonFlash: this.pardonFlash,
      duelP1Wins: this.duelP1Wins,
      duelP2Wins: this.duelP2Wins,
      duelBestOf: this.duelBestOf,
      duelToleranceCm: this.duelToleranceCm,
      duelMessage: this.duelMessage,
      particles: this.particles
    };
  }
}
const CM_TO_WORLD = 0.088;
class Banquet3DRenderer {
  constructor(container, externalRenderer) {
    __publicField(this, "theme", "banquet3d");
    __publicField(this, "renderer", null);
    __publicField(this, "ownsRenderer", true);
    __publicField(this, "contextLost", false);
    __publicField(this, "fallbackCanvas", null);
    __publicField(this, "scene");
    __publicField(this, "camera");
    __publicField(this, "playerGroup");
    __publicField(this, "bossGroup");
    __publicField(this, "playerSleeveMat");
    __publicField(this, "playerTrimMat");
    __publicField(this, "playerCupMat");
    __publicField(this, "bossSleeveMat");
    __publicField(this, "bossTrimMat");
    __publicField(this, "bossCupMat");
    __publicField(this, "bossJueExtras");
    __publicField(this, "tmpColor", new THREE.Color());
    __publicField(this, "targetBandMesh");
    __publicField(this, "targetBandEdgeTop");
    __publicField(this, "targetBandEdgeBot");
    __publicField(this, "targetBandPerf");
    __publicField(this, "targetBandMat");
    __publicField(this, "clinkRingMesh");
    __publicField(this, "lanterns", []);
    __publicField(this, "lanternGlowLight");
    __publicField(this, "sparkMeshes", []);
    __publicField(this, "lastBossVessel", "jade");
    __publicField(this, "width", 390);
    __publicField(this, "height", 844);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#2c170f");
    this.scene.fog = new THREE.Fog("#2c170f", 9, 26);
    this.camera = new THREE.PerspectiveCamera(44, 9 / 16, 0.1, 120);
    this.camera.position.set(0, 0.55, 8.2);
    if (externalRenderer) {
      this.renderer = externalRenderer;
      this.ownsRenderer = false;
    } else {
      try {
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance"
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.22;
        renderer.domElement.className = "stage-canvas";
        renderer.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          this.contextLost = true;
        });
        renderer.domElement.addEventListener("webglcontextrestored", () => {
          this.contextLost = false;
        });
        if (container) container.appendChild(renderer.domElement);
        this.renderer = renderer;
      } catch {
        const c = document.createElement("canvas");
        c.className = "stage-canvas";
        if (container) container.appendChild(c);
        this.fallbackCanvas = c;
      }
    }
    this.scene.add(new THREE.HemisphereLight("#ffebd0", "#4f2814", 1.25));
    const key = new THREE.DirectionalLight("#fff2d4", 1.65);
    key.position.set(3, 7, 6);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight("#ff9a52", 0.85);
    rim.position.set(-5, 2, -4);
    this.scene.add(rim);
    this.lanternGlowLight = new THREE.PointLight("#ffaa4a", 18, 18);
    this.lanternGlowLight.position.set(0, 2.2, -1.6);
    this.scene.add(this.lanternGlowLight);
    this.playerSleeveMat = new THREE.MeshStandardMaterial({ color: "#3d825f", roughness: 0.72 });
    this.playerTrimMat = new THREE.MeshStandardMaterial({ color: "#b5dcc2", roughness: 0.35, metalness: 0.28 });
    this.playerCupMat = new THREE.MeshStandardMaterial({
      color: "#a3d4c7",
      roughness: 0.18,
      metalness: 0.15,
      transparent: true,
      opacity: 0.94
    });
    this.bossSleeveMat = new THREE.MeshStandardMaterial({ color: "#a82a2a", roughness: 0.68 });
    this.bossTrimMat = new THREE.MeshStandardMaterial({ color: "#f5c754", roughness: 0.26, metalness: 0.72 });
    this.bossCupMat = new THREE.MeshStandardMaterial({
      color: "#f7f2e3",
      roughness: 0.2,
      metalness: 0.22
    });
    this.playerGroup = this.buildHandAndCup(false);
    this.playerGroup.position.set(-1.12, 0, 0.45);
    this.scene.add(this.playerGroup);
    this.bossJueExtras = new THREE.Group();
    this.bossGroup = this.buildHandAndCup(true);
    this.bossGroup.position.set(1.12, 0, 0.45);
    this.scene.add(this.bossGroup);
    this.targetBandMat = new THREE.MeshBasicMaterial({
      color: "#ffd966",
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.targetBandMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), this.targetBandMat);
    this.targetBandMesh.position.set(-0.62, 0, 0.35);
    this.scene.add(this.targetBandMesh);
    this.targetBandPerf = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.16),
      new THREE.MeshBasicMaterial({ color: "#ffe86e", transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })
    );
    this.targetBandPerf.position.z = 0.37;
    this.scene.add(this.targetBandPerf);
    const edgeMat = new THREE.MeshBasicMaterial({ color: "#ffe985" });
    this.targetBandEdgeTop = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.045), edgeMat);
    this.targetBandEdgeBot = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.045), edgeMat);
    this.targetBandEdgeTop.position.z = 0.38;
    this.targetBandEdgeBot.position.z = 0.38;
    this.scene.add(this.targetBandEdgeTop, this.targetBandEdgeBot);
    this.clinkRingMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.58, 32),
      new THREE.MeshBasicMaterial({ color: "#ffe266", transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    this.scene.add(this.clinkRingMesh);
    this.buildWorld();
    const sparkGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: "#ffe066", transparent: true }));
      m.visible = false;
      this.scene.add(m);
      this.sparkMeshes.push(m);
    }
  }
  buildHandAndCup(isBoss) {
    const g = new THREE.Group();
    const dir = isBoss ? 1 : -1;
    const sleeveMat = isBoss ? this.bossSleeveMat : this.playerSleeveMat;
    const trimMat = isBoss ? this.bossTrimMat : this.playerTrimMat;
    const cupMat = isBoss ? this.bossCupMat : this.playerCupMat;
    const skinMat = new THREE.MeshStandardMaterial({ color: "#f2c7a4", roughness: 0.62 });
    const innerMat = new THREE.MeshStandardMaterial({ color: "#f7f2e6", roughness: 0.8 });
    const sleeveGeo = new THREE.CylinderGeometry(0.58, 0.44, 3.2, 22);
    sleeveGeo.rotateZ(Math.PI / 2);
    const sleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeve.position.set(dir * 2.45, -0.18, 0);
    g.add(sleeve);
    const drape = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.96, 0.72), sleeveMat);
    drape.position.set(dir * 2.25, -0.78, -0.02);
    g.add(drape);
    const trimGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.24, 22);
    trimGeo.rotateZ(Math.PI / 2);
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.set(dir * 0.96, -0.14, 0);
    g.add(trim);
    const innerGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.16, 18);
    innerGeo.rotateZ(Math.PI / 2);
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.set(dir * 0.82, -0.14, 0);
    g.add(inner);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 14), skinMat);
    hand.scale.set(1.25, 0.85, 0.9);
    hand.position.set(dir * 0.56, -0.16, 0.08);
    g.add(hand);
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 6, 10), skinMat);
    thumb.rotation.z = dir * 0.55;
    thumb.position.set(dir * 0.34, 0.04, 0.28);
    g.add(thumb);
    const pts = [
      new THREE.Vector2(0.01, -0.42),
      new THREE.Vector2(0.28, -0.42),
      new THREE.Vector2(0.24, -0.28),
      new THREE.Vector2(0.46, 0.08),
      new THREE.Vector2(0.54, 0.48),
      new THREE.Vector2(0.48, 0.48),
      new THREE.Vector2(0.42, 0.1),
      new THREE.Vector2(0.01, -0.24)
    ];
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 32), cupMat));
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.36, 0.24, 24),
      new THREE.MeshStandardMaterial({ color: "#f0a92e", roughness: 0.12, emissive: "#b56d0f", emissiveIntensity: 0.28 })
    );
    liquid.position.y = 0.24;
    g.add(liquid);
    if (isBoss) {
      const goldMat = new THREE.MeshStandardMaterial({ color: "#f7cc54", roughness: 0.22, metalness: 0.82 });
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 10, 28), goldMat);
      belt.rotation.x = Math.PI / 2;
      belt.position.y = 0.06;
      this.bossJueExtras.add(belt);
      for (const [lx, lz] of [[-0.26, 0.16], [0.26, 0.16], [0, -0.28]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.025, 0.62, 10), goldMat);
        leg.position.set(lx, -0.66, lz);
        leg.rotation.z = -lx * 0.42;
        this.bossJueExtras.add(leg);
      }
      for (const px of [-0.15, 0.15]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.38, 10), goldMat);
        post.position.set(px, 0.62, 0.02);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), goldMat);
        cap.position.set(px, 0.82, 0.02);
        this.bossJueExtras.add(post, cap);
      }
      g.add(this.bossJueExtras);
    }
    return g;
  }
  buildWorld() {
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 92), new THREE.MeshStandardMaterial({ color: "#3b1e13", roughness: 0.9 }));
    backWall.position.set(0, -34, -4.6);
    this.scene.add(backWall);
    const winMat = new THREE.MeshBasicMaterial({ color: "#d4954a", transparent: true, opacity: 0.28 });
    for (const wx of [-2.4, 2.4]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), winMat);
      win.position.set(wx, 1, -4.45);
      this.scene.add(win);
    }
    const pillarMat = new THREE.MeshStandardMaterial({ color: "#5c2618", roughness: 0.65 });
    for (const px of [-3.3, 3.3]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 88, 14), pillarMat);
      p.position.set(px, -33, -3.2);
      this.scene.add(p);
    }
    const woodMat = new THREE.MeshStandardMaterial({ color: "#783b21", roughness: 0.48 });
    const darkWood = new THREE.MeshStandardMaterial({ color: "#452010", roughness: 0.62 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.34, 2.6), woodMat);
    tableTop.position.set(0, -3.62, -2.1);
    this.scene.add(tableTop);
    const runner = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.04, 2.64),
      new THREE.MeshStandardMaterial({ color: "#9e261f", roughness: 0.72 })
    );
    runner.position.set(0, -3.43, -2.1);
    this.scene.add(runner);
    for (const tx of [-2.9, 2.9]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.4, 0.32), darkWood);
      leg.position.set(tx, -5.9, -2.4);
      this.scene.add(leg);
    }
    const potMat = new THREE.MeshStandardMaterial({ color: "#f2f5f7", roughness: 0.22, metalness: 0.12 });
    const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), potMat);
    potBody.position.set(1.55, -3.15, -2.2);
    const potNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.36, 12), potMat);
    potNeck.position.set(1.55, -2.78, -2.2);
    this.scene.add(potBody, potNeck);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 0.08, 18), potMat);
    dish.position.set(-0.25, -3.4, -2);
    const nutMat = new THREE.MeshStandardMaterial({ color: "#cf8238", roughness: 0.68 });
    for (let i = 0; i < 5; i++) {
      const nut = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), nutMat);
      nut.position.set(-0.39 + i * 0.08, -3.31, -2 + i % 2 * 0.1);
      this.scene.add(nut);
    }
    this.scene.add(dish);
    const lanternPositions = [
      [-1.55, 2.35, -3.2, "#ff6830"],
      [1.55, 2.35, -3.2, "#ff6830"],
      [-0.78, 1.85, -3.9, "#ff8e38"],
      [0.78, 1.85, -3.9, "#ff8e38"],
      [-2.2, -12, -2.8, "#e89535"],
      [2.2, -16, -2.8, "#e89535"],
      [-2.3, -26, -2.8, "#5eb8d4"],
      [2.3, -31, -2.8, "#5eb8d4"],
      [-2.2, -41, -2.8, "#54c99b"],
      [2.2, -47, -2.8, "#54c99b"],
      [-2.1, -60, -2.6, "#ff3f63"],
      [2.1, -66, -2.6, "#ff3f63"]
    ];
    for (const [lx, ly, lz, color] of lanternPositions) {
      const lg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), new THREE.MeshBasicMaterial({ color }));
      body.scale.set(1, 1.25, 1);
      const capMat = new THREE.MeshStandardMaterial({ color: "#d49d35", metalness: 0.7 });
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.1, 12), capMat);
      top.position.y = 0.56;
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 12), capMat);
      bot.position.y = -0.56;
      lg.add(body, top, bot);
      lg.position.set(lx, ly, lz);
      this.scene.add(lg);
      this.lanterns.push(lg);
    }
    const jarMat = new THREE.MeshStandardMaterial({ color: "#5c3b27", roughness: 0.75 });
    const sealMat = new THREE.MeshStandardMaterial({ color: "#bf2e24", roughness: 0.6 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -2.2 : 2.2;
      const y = -7.5 - i * 2.4;
      const jar = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), jarMat);
      jar.scale.set(1, 1.2, 1);
      jar.position.set(side, y, -2.2);
      const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.16, 12), sealMat);
      seal.position.set(side, y + 0.64, -2.2);
      this.scene.add(jar, seal);
    }
  }
  resize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    if (this.renderer && this.ownsRenderer) {
      this.renderer.setSize(this.width, this.height, false);
      this.renderer.domElement.style.width = `${this.width}px`;
      this.renderer.domElement.style.height = `${this.height}px`;
    } else if (!this.renderer && this.fallbackCanvas) {
      this.fallbackCanvas.width = this.width;
      this.fallbackCanvas.height = this.height;
    }
  }
  render(state) {
    if (!this.renderer || this.contextLost) {
      if (this.fallbackCanvas) {
        const g = this.fallbackCanvas.getContext("2d");
        if (g) {
          g.fillStyle = "#2d160e";
          g.fillRect(0, 0, this.width, this.height);
          g.fillStyle = "#ffd866";
          g.font = "bold 16px sans-serif";
          g.textAlign = "center";
          g.fillText("当前设备不支持 WebGL 3D，请切换水墨/像素/TOY风格", this.width / 2, this.height / 2);
        }
      }
      return;
    }
    const isLobby = state.phase === "title";
    this.tmpColor.set(state.zone.bgMid);
    this.scene.background.lerp(this.tmpColor, 0.08);
    this.scene.fog.color.lerp(this.tmpColor, 0.08);
    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    this.playerSleeveMat.color.set(pRank.sleeveMain);
    this.playerTrimMat.color.set(pRank.sleeveTrim);
    const br = state.visualBossRank;
    this.bossSleeveMat.color.set(br.sleeveMain);
    this.bossTrimMat.color.set(br.sleeveTrim);
    if (br.vessel !== this.lastBossVessel) {
      this.lastBossVessel = br.vessel;
      const vesselCol = {
        clay: "#b88d65",
        celadon: "#96cfc1",
        porcelain: "#f2f4f0",
        jade: "#f7f2e3",
        bronze: "#947e54",
        enamel: "#3a7c99",
        dragon: "#f5c63d"
      };
      this.bossCupMat.color.set(vesselCol[br.vessel]);
    }
    this.bossJueExtras.visible = br.vessel === "jade" || br.vessel === "bronze" || br.vessel === "enamel" || br.vessel === "dragon";
    const pY = -(state.playerDepthCm + state.playerVisualBounceCm) * CM_TO_WORLD;
    const bY = -(state.bossDepthCm + state.bossWobbleCm) * CM_TO_WORLD;
    const camY = -state.cameraDepthCm * CM_TO_WORLD;
    const cupSpread = this.camera.aspect < 0.6 ? 1.06 : 1.24;
    this.playerGroup.position.set(isLobby ? -cupSpread * 0.96 : -cupSpread, pY, 0.45);
    this.playerGroup.rotation.z = -state.playerTilt;
    const enterT = easeOutCubic(state.bossEnterProgress);
    const exitT = state.bossExitProgress;
    const bxOffset = (1 - enterT) * 3 + exitT * 2.4;
    this.bossGroup.position.set((isLobby ? cupSpread * 0.96 : cupSpread) + bxOffset, bY, 0.45);
    this.bossGroup.rotation.z = -state.bossTilt;
    const baseZ = Math.max(8.2, 4.9 / Math.max(0.42, this.camera.aspect));
    const sx = state.shakeIntensity > 0.2 ? (Math.random() - 0.5) * state.shakeIntensity * 0.012 : 0;
    const sy = state.shakeIntensity > 0.2 ? (Math.random() - 0.5) * state.shakeIntensity * 0.012 : 0;
    const lobbySwayX = isLobby ? Math.sin(state.time * 0.55) * 0.48 : 0;
    this.camera.position.set(lobbySwayX + sx, camY + (isLobby ? 0.85 : 0.35) + sy, isLobby ? baseZ + 0.5 : baseZ);
    this.camera.lookAt(0, camY - (isLobby ? 0.42 : 0.12), 0);
    this.lanternGlowLight.position.set(0, camY + 2.2, -1.6);
    this.lanternGlowLight.color.set(state.zone.lanternColor);
    this.targetBandMesh.visible = !isLobby;
    this.targetBandEdgeTop.visible = !isLobby;
    this.targetBandEdgeBot.visible = !isLobby;
    this.targetBandPerf.visible = !isLobby && state.mode !== "duel";
    if (!isLobby) {
      if (state.mode === "duel") {
        const topY = Math.max(pY, bY);
        const botY = Math.min(pY, bY);
        const h = Math.max(0.08, topY - botY);
        const ok = h <= state.duelToleranceCm * CM_TO_WORLD;
        this.targetBandMesh.scale.set(1.2, h, 1);
        this.targetBandMesh.position.set(0, (topY + botY) * 0.5, 0.35);
        this.targetBandMat.color.set(ok ? "#ffd859" : "#ff5e4d");
        this.targetBandEdgeTop.position.set(0, topY, 0.38);
        this.targetBandEdgeBot.position.set(0, botY, 0.38);
      } else {
        const bandH = Math.max(0.28, state.toleranceCm * CM_TO_WORLD);
        const topY = bY - 0.02;
        const botY = topY - bandH;
        const perfH = Math.min(bandH * 0.35, Math.min(2.3, state.toleranceCm * 0.28) * CM_TO_WORLD);
        this.targetBandMesh.scale.set(1, bandH, 1);
        this.targetBandMesh.position.set(-0.62, (topY + botY) * 0.5, 0.35);
        this.targetBandPerf.scale.set(1, Math.max(0.08, perfH) / 0.16, 1);
        this.targetBandPerf.position.set(-0.62, topY - perfH * 0.5, 0.37);
        this.targetBandPerf.material.opacity = state.inPerfectZone ? 0.78 : 0.26;
        if (state.inZone) {
          this.targetBandMat.color.set("#ffe04d");
          this.targetBandMat.opacity = 0.5;
        } else if (state.tooLow) {
          this.targetBandMat.color.set("#e85c4a");
          this.targetBandMat.opacity = 0.28;
        } else {
          this.targetBandMat.color.set("#fff3c4");
          this.targetBandMat.opacity = 0.28;
        }
        this.targetBandEdgeTop.position.set(-0.62, topY, 0.38);
        this.targetBandEdgeBot.position.set(-0.62, botY, 0.38);
      }
    }
    if (state.clinkRing > 0.02) {
      const s = 0.6 + (1 - state.clinkRing) * 3.8;
      this.clinkRingMesh.visible = true;
      this.clinkRingMesh.position.set(0, (pY + bY) * 0.5, 0.3);
      this.clinkRingMesh.scale.setScalar(s);
      this.clinkRingMesh.material.opacity = state.clinkRing * 0.8;
    } else {
      this.clinkRingMesh.visible = false;
    }
    this.lanterns.forEach((lg, i) => {
      lg.rotation.z = Math.sin(state.time * 1.4 + i) * 0.055;
    });
    for (let i = 0; i < this.sparkMeshes.length; i++) {
      const mesh = this.sparkMeshes[i];
      const pt = state.particles[i];
      if (!pt) {
        mesh.visible = false;
        continue;
      }
      mesh.visible = true;
      mesh.position.set((pt.x - 0.5) * 4.5, camY + (0.5 - pt.y) * 7.2, 0.5);
      mesh.rotation.x = pt.life * 7;
      mesh.rotation.y = pt.life * 5;
      mesh.scale.setScalar(pt.life / pt.maxLife * 1.2 + 0.3);
      mesh.material.color.set(pt.color);
      mesh.material.opacity = Math.max(0, pt.life / pt.maxLife);
    }
    if (this.ownsRenderer) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.22;
      this.renderer.render(this.scene, this.camera);
    }
  }
  captureSnapshot() {
    try {
      if (this.renderer) return this.renderer.domElement.toDataURL("image/png");
      if (this.fallbackCanvas) return this.fallbackCanvas.toDataURL("image/png");
    } catch {
    }
    return "";
  }
  dispose() {
    this.scene.traverse((obj) => {
      const mesh = obj;
      if (mesh.geometry && typeof mesh.geometry.dispose === "function") mesh.geometry.dispose();
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (m && typeof m.dispose === "function") m.dispose();
        }
      }
    });
    if (this.ownsRenderer && this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode) this.renderer.domElement.remove();
    }
    if (this.fallbackCanvas && this.fallbackCanvas.parentNode) this.fallbackCanvas.remove();
  }
}
class InkRenderer {
  constructor(container) {
    __publicField(this, "theme", "ink");
    __publicField(this, "canvas");
    __publicField(this, "ctx");
    __publicField(this, "width", 390);
    __publicField(this, "height", 844);
    __publicField(this, "paperPattern", null);
    this.canvas = document.createElement("canvas");
    this.canvas.className = "stage-canvas";
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D 不可用");
    this.ctx = ctx;
    this.paperPattern = this.ctx.createPattern(this.createPaperTexture(), "repeat");
  }
  createPaperTexture() {
    const c = document.createElement("canvas");
    c.width = 180;
    c.height = 180;
    const g = c.getContext("2d");
    g.fillStyle = "#f3e9d2";
    g.fillRect(0, 0, 180, 180);
    for (let i = 0; i < 820; i++) {
      const x = Math.random() * 180;
      const y = Math.random() * 180;
      const a = 0.02 + Math.random() * 0.045;
      g.fillStyle = Math.random() > 0.45 ? `rgba(138, 108, 72, ${a})` : `rgba(255, 250, 236, ${a * 1.4})`;
      g.fillRect(x, y, 1 + Math.random() * 3, 1);
    }
    for (let i = 0; i < 28; i++) {
      g.strokeStyle = `rgba(122, 92, 58, ${0.03 + Math.random() * 0.035})`;
      g.lineWidth = 0.8;
      g.beginPath();
      const sx = Math.random() * 180;
      const sy = Math.random() * 180;
      g.moveTo(sx, sy);
      g.quadraticCurveTo(sx + 8, sy + (Math.random() - 0.5) * 8, sx + 22, sy + (Math.random() - 0.5) * 10);
      g.stroke();
    }
    return c;
  }
  resize(width, height, maxDpr = 2) {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  render(state) {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    ctx.save();
    if (state.shakeIntensity > 0.2) {
      const s = state.shakeIntensity * 0.55;
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }
    this.drawBackground(state, W, H);
    this.drawDepthWorld(state, W, H);
    drawFloatingDust(ctx, W, H, state.time, state.cameraDepthCm < 40 ? "#b88530" : "#f5d273", 22);
    const pxPerCm = Math.max(7.2, Math.min(11.5, H / 76));
    const isLobby = state.phase === "title";
    const centerY = isLobby ? H * 0.59 : H * 0.53;
    const bossEffDepth = state.bossDepthCm + state.bossWobbleCm;
    const bossY = centerY + (bossEffDepth - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;
    if (!isLobby) {
      if (state.mode === "duel") {
        this.drawDuelBand(state, W, playerY, bossY, pxPerCm);
      } else {
        this.drawTargetBand(state, W, bossY, pxPerCm);
      }
    } else {
      const glow = ctx.createRadialGradient(W * 0.5, centerY - 6, 12, W * 0.5, centerY - 6, W * 0.48);
      glow.addColorStop(0, "rgba(242, 202, 108, 0.36)");
      glow.addColorStop(1, "rgba(242, 202, 108, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(W * 0.5, centerY - 6, W * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }
    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    const leftX = isLobby ? W * 0.33 : W * 0.3;
    this.drawPlayerSide(
      ctx,
      leftX,
      playerY,
      pRank.sleeveMain,
      pRank.sleeveDark,
      pRank.sleeveTrim,
      pRank.vessel,
      state.playerTilt,
      state.liquidSloshPlayer,
      state.time,
      W
    );
    const enterT = easeOutCubic(state.bossEnterProgress);
    const exitT = state.bossExitProgress;
    const slideOffset = (1 - enterT) * W * 0.38 + exitT * W * 0.25;
    const rightX = (isLobby ? W * 0.67 : W * 0.7) + slideOffset;
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, Math.min(1, enterT * (1 - exitT * 0.85)));
    this.drawBossSide(
      ctx,
      rightX,
      bossY,
      br.sleeveMain,
      br.sleeveDark,
      br.sleeveTrim,
      br.sleeveAccent,
      br.vessel,
      state.bossTilt,
      state.liquidSloshBoss,
      state.time,
      W
    );
    ctx.restore();
    this.drawParticles(state, W, H);
    drawSharedFeedback2D(ctx, state, W, H, leftX, playerY, "#e6b84c", "#4a2e16");
    if (state.flashAlpha > 0.01) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.25;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  drawBackground(state, W, H) {
    const ctx = this.ctx;
    const d = state.cameraDepthCm;
    if (this.paperPattern) {
      ctx.fillStyle = this.paperPattern;
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.fillStyle = "#f2e8d1";
      ctx.fillRect(0, 0, W, H);
    }
    const deepT = Math.min(1, Math.max(0, (d - 32) / 520));
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (d < 40) {
      grad.addColorStop(0, "rgba(222, 200, 162, 0.34)");
      grad.addColorStop(0.52, "rgba(204, 178, 134, 0.14)");
      grad.addColorStop(1, "rgba(96, 66, 42, 0.34)");
    } else if (d < 240) {
      grad.addColorStop(0, `rgba(42, 30, 22, ${0.42 + deepT * 0.22})`);
      grad.addColorStop(0.6, `rgba(74, 56, 40, ${0.38 + deepT * 0.18})`);
      grad.addColorStop(1, `rgba(34, 24, 18, ${0.52 + deepT * 0.2})`);
    } else if (d < 650) {
      grad.addColorStop(0, "rgba(24, 34, 38, 0.72)");
      grad.addColorStop(0.55, "rgba(38, 46, 42, 0.62)");
      grad.addColorStop(1, "rgba(18, 22, 22, 0.78)");
    } else {
      grad.addColorStop(0, "rgba(42, 16, 22, 0.80)");
      grad.addColorStop(0.55, "rgba(66, 24, 34, 0.68)");
      grad.addColorStop(1, "rgba(20, 8, 12, 0.84)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    if (d < 65) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - (d - 15) / 50);
      ctx.fillStyle = "rgba(72, 62, 52, 0.11)";
      ctx.beginPath();
      ctx.moveTo(0, H * 0.62);
      ctx.quadraticCurveTo(W * 0.22, H * 0.44, W * 0.48, H * 0.54);
      ctx.quadraticCurveTo(W * 0.78, H * 0.4, W, H * 0.56);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(92, 72, 54, 0.08)";
      ctx.beginPath();
      ctx.moveTo(0, H * 0.68);
      ctx.quadraticCurveTo(W * 0.3, H * 0.54, W * 0.62, H * 0.62);
      ctx.quadraticCurveTo(W * 0.85, H * 0.5, W, H * 0.66);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        const cx = W * (0.2 + i * 0.32) + Math.sin(state.time * 0.22 + i) * 14;
        const cy = H * 0.16 + i * 20;
        ctx.fillStyle = "rgba(66, 54, 42, 0.09)";
        ctx.beginPath();
        ctx.ellipse(cx, cy, W * 0.28, 42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  drawDepthWorld(state, W, H) {
    const ctx = this.ctx;
    const d = state.cameraDepthCm;
    const pxPerCm = Math.max(7.2, Math.min(11.5, H / 76));
    const tableOffsetY = (1 - d) * pxPerCm;
    if (d < 80) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - (d - 12) / 52);
      ctx.strokeStyle = "rgba(92, 62, 38, 0.24)";
      ctx.lineWidth = 2;
      const winY = H * 0.22 + tableOffsetY * 0.25;
      for (const wx of [14, W - 94]) {
        ctx.fillStyle = "rgba(255, 224, 152, 0.22)";
        ctx.fillRect(wx, winY, 80, 185);
        ctx.strokeRect(wx, winY, 80, 185);
        for (let i = 1; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(wx + i * 20, winY);
          ctx.lineTo(wx + i * 20, winY + 185);
          ctx.stroke();
        }
        for (let j = 1; j < 7; j++) {
          ctx.beginPath();
          ctx.moveTo(wx, winY + j * 26);
          ctx.lineTo(wx + 80, winY + j * 26);
          ctx.stroke();
        }
      }
      const lanternY = H * 0.14 + tableOffsetY * 0.4;
      this.drawInkLantern(W * 0.13, lanternY, 21, state.time, "#d1432d");
      this.drawInkLantern(W * 0.87, lanternY + 4, 21, state.time + 1.2, "#d1432d");
      this.drawInkLantern(W * 0.28, lanternY + 34, 13, state.time + 0.6, "#dc5b34");
      this.drawInkLantern(W * 0.72, lanternY + 30, 13, state.time + 2, "#dc5b34");
      ctx.restore();
    }
    const centerY = state.phase === "title" ? H * 0.59 : H * 0.53;
    const tableY = state.phase === "title" ? H * 0.77 : centerY + (40 - d) * pxPerCm + 28;
    if (tableY > -120 && tableY < H + 80) {
      ctx.save();
      ctx.fillStyle = "#3b2416";
      ctx.fillRect(W * 0.08, tableY + 26, 16, 260);
      ctx.fillRect(W * 0.92 - 16, tableY + 26, 16, 260);
      const tGrad = ctx.createLinearGradient(0, tableY, 0, tableY + 44);
      tGrad.addColorStop(0, "#855333");
      tGrad.addColorStop(0.55, "#593420");
      tGrad.addColorStop(1, "#3d2214");
      ctx.fillStyle = tGrad;
      ctx.fillRect(0, tableY, W, 38);
      ctx.strokeStyle = "#2a160c";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-2, tableY, W + 4, 38);
      ctx.fillStyle = "#472818";
      ctx.fillRect(0, tableY + 38, W, 24);
      ctx.strokeStyle = "#b4874b";
      ctx.lineWidth = 1.2;
      for (let x = 22; x < W - 24; x += 48) ctx.strokeRect(x, tableY + 44, 30, 12);
      this.drawInkWinePot(W * 0.74, tableY - 6);
      this.drawInkDish(W * 0.27, tableY + 12, "#823b26");
      this.drawInkDish(W * 0.5, tableY + 16, "#c27e35");
      ctx.restore();
    }
    if (d > 55 && d < 320) {
      const alpha = Math.min(0.85, (d - 55) / 50) * Math.min(1, (320 - d) / 50);
      ctx.save();
      ctx.globalAlpha = alpha;
      const scrollY = -(d - 120) * pxPerCm * 0.38 % 140;
      for (let row = -1; row < 4; row++) {
        const y = H * 0.25 + row * 145 + scrollY;
        this.drawInkJar(W * 0.12, y);
        this.drawInkJar(W * 0.88, y + 40);
      }
      ctx.restore();
    }
    if (d > 210 && d < 460) {
      ctx.save();
      ctx.strokeStyle = "rgba(130, 182, 194, 0.18)";
      ctx.lineWidth = 1.5;
      const sy = -(d * pxPerCm * 0.35) % 44;
      for (let y = sy; y < H; y += 44) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        const off = Math.round(y / 44) % 2 * 32;
        for (let x = off; x < W; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + 44);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    if (d > 380) {
      ctx.save();
      const col = d >= 650 ? "#e63c5a" : "#4ec494";
      const sy = -(d * pxPerCm * 0.28) % 220;
      for (let i = 0; i < 4; i++) {
        const ly = i * 220 + sy + 80;
        this.drawInkLantern(W * 0.1, ly, 15, state.time + i, col);
        this.drawInkLantern(W * 0.9, ly + 70, 15, state.time + i + 1, col);
      }
      ctx.restore();
    }
    ctx.save();
    ctx.strokeStyle = d < 40 ? "rgba(90, 62, 36, 0.28)" : "rgba(218, 185, 118, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, W - 16, H - 16);
    ctx.restore();
  }
  drawInkLantern(x, y, r, t, color) {
    const ctx = this.ctx;
    const sway = Math.sin(t * 1.4) * 2.5;
    ctx.save();
    ctx.translate(x + sway, y);
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 2.8);
    glow.addColorStop(0, "rgba(255, 198, 92, 0.42)");
    glow.addColorStop(1, "rgba(255, 140, 60, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5c3c22";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -r - 42);
    ctx.lineTo(0, -r);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.85, r * 1.02, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4f2014";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 232, 160, 0.58)";
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.36, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c89b3c";
    ctx.fillRect(-r * 0.42, -r * 1.08, r * 0.84, 4);
    ctx.fillRect(-r * 0.42, r * 0.96, r * 0.84, 4);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, r * 1.02);
    ctx.lineTo(0, r * 1.72);
    ctx.stroke();
    ctx.restore();
  }
  drawInkWinePot(x, y) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#f2f0e6";
    ctx.strokeStyle = "#3b4a5e";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#3c63a6";
    ctx.beginPath();
    ctx.arc(0, 2, 8, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.fillStyle = "#f2f0e6";
    ctx.fillRect(-5, -27, 10, 12);
    ctx.strokeStyle = "#3b4a5e";
    ctx.strokeRect(-5, -27, 10, 12);
    ctx.fillStyle = "#3c63a6";
    ctx.fillRect(-7, -31, 14, 4);
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.quadraticCurveTo(-28, -10, -24, -22);
    ctx.stroke();
    ctx.restore();
  }
  drawInkDish(x, y, foodColor) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#f2efe6";
    ctx.strokeStyle = "#475461";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = foodColor;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 6, -3 + Math.abs(i), 5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  drawInkJar(x, y) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#5c3c28";
    ctx.strokeStyle = "#26170e";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#b32f24";
    ctx.beginPath();
    ctx.ellipse(0, -24, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8d7ae";
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 10);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  drawTargetBand(state, W, bossY, pxPerCm) {
    const ctx = this.ctx;
    const bandTop = bossY + 1;
    const bandH = Math.max(26, state.toleranceCm * pxPerCm);
    const bandRight = W * 0.63;
    const perfH = Math.min(bandH * 0.36, Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm);
    ctx.save();
    const grad = ctx.createLinearGradient(0, bandTop, bandRight, bandTop);
    if (state.inZone) {
      grad.addColorStop(0, "rgba(246, 200, 74, 0.32)");
      grad.addColorStop(0.55, "rgba(255, 214, 92, 0.60)");
      grad.addColorStop(1, "rgba(255, 232, 140, 0.78)");
    } else if (state.tooLow) {
      grad.addColorStop(0, "rgba(180, 72, 62, 0.14)");
      grad.addColorStop(1, "rgba(214, 88, 74, 0.36)");
    } else {
      grad.addColorStop(0, "rgba(235, 205, 132, 0.15)");
      grad.addColorStop(1, "rgba(252, 224, 148, 0.44)");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, bandTop, bandRight, bandH);
    ctx.fillStyle = state.inPerfectZone ? "rgba(255, 238, 120, 0.78)" : "rgba(255, 218, 92, 0.28)";
    ctx.fillRect(0, bandTop, bandRight, perfH);
    ctx.strokeStyle = state.inZone ? "rgba(255, 248, 200, 0.78)" : "rgba(194, 150, 74, 0.45)";
    ctx.lineWidth = 1.4;
    const drift = state.time * 16 % 60;
    for (let x = -40 + drift; x < bandRight - 20; x += 68) {
      const cy = bandTop + bandH * 0.56;
      ctx.beginPath();
      ctx.arc(x, cy, 7, Math.PI, Math.PI * 2);
      ctx.arc(x + 12, cy - 2, 9, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = state.inZone ? "#fff0a8" : "#d6a444";
    ctx.lineWidth = state.inZone ? 2.4 : 1.7;
    ctx.beginPath();
    ctx.moveTo(0, bandTop);
    ctx.lineTo(bandRight, bandTop);
    ctx.moveTo(0, bandTop + bandH);
    ctx.lineTo(bandRight, bandTop + bandH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#ffd666";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bandRight, bandTop);
    ctx.lineTo(bandRight, bandTop + bandH);
    ctx.stroke();
    ctx.restore();
  }
  drawDuelBand(state, W, p1Y, p2Y, pxPerCm) {
    const ctx = this.ctx;
    const topY = Math.min(p1Y, p2Y);
    const botY = Math.max(p1Y, p2Y);
    const ok = botY - topY <= state.duelToleranceCm * pxPerCm;
    ctx.save();
    ctx.fillStyle = ok ? "rgba(245, 200, 74, 0.28)" : "rgba(214, 72, 62, 0.25)";
    ctx.fillRect(W * 0.14, topY, W * 0.72, Math.max(4, botY - topY));
    ctx.strokeStyle = ok ? "#ffe072" : "#ff6b5c";
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.14, topY);
    ctx.lineTo(W * 0.86, topY);
    ctx.moveTo(W * 0.14, botY);
    ctx.lineTo(W * 0.86, botY);
    ctx.stroke();
    ctx.restore();
  }
  drawPlayerSide(ctx, cupX, cupY, sleeveMain, sleeveDark, sleeveTrim, vessel, tilt, slosh, time, W) {
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.rotate(tilt);
    const sx = -cupX - 18;
    const g = ctx.createLinearGradient(0, -14, 0, 96);
    g.addColorStop(0, sleeveMain);
    g.addColorStop(1, sleeveDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx, 8);
    ctx.lineTo(-42, 4);
    ctx.quadraticCurveTo(-36, 44, -44, 78);
    ctx.quadraticCurveTo(-95, 122, sx, 116);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#332419";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 250, 236, 0.22)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-66, 22);
    ctx.quadraticCurveTo(-110, 28, sx + 10, 20);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-64, 52);
    ctx.quadraticCurveTo(-115, 62, sx + 10, 58);
    ctx.stroke();
    ctx.fillStyle = sleeveTrim;
    ctx.strokeStyle = "#332419";
    ctx.lineWidth = 2;
    ctx.fillRect(-52, 4, 12, 68);
    ctx.strokeRect(-52, 4, 12, 68);
    ctx.fillStyle = "#f5f0e3";
    ctx.fillRect(-40, 8, 9, 58);
    ctx.strokeRect(-40, 8, 9, 58);
    ctx.fillStyle = "#f2caa8";
    ctx.strokeStyle = "#5c3c28";
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, -34, 14, 34, 24, 9);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-10, 12, 11, 6, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    this.drawVessel(ctx, 0, 0, vessel, false, slosh, time, W > 340 ? 1 : 0.92);
    ctx.restore();
  }
  drawBossSide(ctx, cupX, cupY, sleeveMain, sleeveDark, sleeveTrim, sleeveAccent, vessel, tilt, slosh, time, W) {
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.rotate(tilt);
    const ex = W - cupX + 180;
    const g = ctx.createLinearGradient(0, -14, 0, 96);
    g.addColorStop(0, sleeveMain);
    g.addColorStop(1, sleeveDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ex, 6);
    ctx.lineTo(44, 4);
    ctx.quadraticCurveTo(38, 46, 46, 86);
    ctx.quadraticCurveTo(96, 130, ex, 122);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#332018";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 224, 140, 0.25)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(72, 24);
    ctx.quadraticCurveTo(120, 30, 190, 22);
    ctx.stroke();
    ctx.fillStyle = sleeveTrim;
    ctx.strokeStyle = "#332018";
    ctx.lineWidth = 2;
    ctx.fillRect(42, 4, 14, 72);
    ctx.strokeRect(42, 4, 14, 72);
    ctx.fillStyle = sleeveAccent;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(49, 20 + i * 20, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#f5f0e3";
    ctx.fillRect(33, 8, 9, 60);
    ctx.strokeRect(33, 8, 9, 60);
    ctx.fillStyle = "#f2caa8";
    ctx.strokeStyle = "#5c3c28";
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, 2, 12, 34, 24, 9);
    ctx.fill();
    ctx.stroke();
    this.drawVessel(ctx, 0, 0, vessel, true, slosh, time, W > 340 ? 1 : 0.92);
    ctx.restore();
  }
  drawVessel(ctx, x, y, vessel, isBoss, slosh, time, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const wave = Math.sin(time * 9) * slosh * 3.2;
    const isTripod = isBoss && (vessel === "jade" || vessel === "bronze" || vessel === "enamel" || vessel === "dragon");
    if (isTripod) {
      const bodyFill = vessel === "dragon" ? "#f0be38" : vessel === "bronze" ? "#8b7958" : vessel === "enamel" ? "#36758f" : "#f5f1e4";
      const trimFill = vessel === "dragon" ? "#fff0a3" : "#d8a63c";
      ctx.fillStyle = bodyFill;
      ctx.strokeStyle = "#332318";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, 16);
      ctx.lineTo(-22, 52);
      ctx.lineTo(-12, 52);
      ctx.lineTo(-6, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-3, 18);
      ctx.lineTo(-4, 46);
      ctx.lineTo(4, 46);
      ctx.lineTo(3, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8, 16);
      ctx.lineTo(14, 52);
      ctx.lineTo(24, 52);
      ctx.lineTo(16, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-24, -18);
      ctx.lineTo(24, -18);
      ctx.quadraticCurveTo(22, 18, 0, 22);
      ctx.quadraticCurveTo(-22, 18, -24, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-22, -16);
      ctx.quadraticCurveTo(-40, -24, -46, -32);
      ctx.quadraticCurveTo(-30, -18, -20, -6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(22, -15);
      ctx.quadraticCurveTo(38, -22, 42, -26);
      ctx.lineTo(38, -14);
      ctx.lineTo(20, -6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.42)";
      ctx.fillRect(-16, -15, 7, 26);
      ctx.fillStyle = trimFill;
      for (const px of [-10, 4]) {
        ctx.fillRect(px, -44, 5, 26);
        ctx.strokeRect(px, -44, 5, 26);
        ctx.beginPath();
        ctx.arc(px + 2.5, -45, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillRect(-22, -4, 44, 12);
      ctx.strokeRect(-22, -4, 44, 12);
      ctx.fillStyle = "#e5a432";
      ctx.beginPath();
      ctx.ellipse(0, -18 + wave * 0.4, 21, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#332318";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      const palette = {
        clay: ["#b38963", "#805b3c", "#2b1c12"],
        celadon: ["#a4d4c8", "#73a89a", "#26423a"],
        porcelain: ["#f2f4f0", "#cfd7d4", "#2e4a73"],
        jade: ["#f5f2e6", "#d8d2bc", "#4f4632"],
        bronze: ["#a38d62", "#6b593a", "#261e12"],
        enamel: ["#4c91ad", "#285a6e", "#d6a43c"],
        dragon: ["#f2c23c", "#b88318", "#5c1812"]
      };
      const [fill, shade, stroke] = palette[vessel];
      ctx.fillStyle = shade;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.fillRect(-13, 22, 26, 7);
      ctx.strokeRect(-13, 22, 26, 7);
      const g = ctx.createLinearGradient(-24, 0, 24, 0);
      g.addColorStop(0, fill);
      g.addColorStop(0.7, fill);
      g.addColorStop(1, shade);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-26, -12);
      ctx.lineTo(26, -12);
      ctx.lineTo(18, 18);
      ctx.quadraticCurveTo(0, 26, -18, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
      ctx.beginPath();
      ctx.moveTo(-18, -8);
      ctx.lineTo(-10, -8);
      ctx.lineTo(-7, 16);
      ctx.lineTo(-13, 15);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f5f2ea";
      ctx.beginPath();
      ctx.ellipse(0, -12, 26, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e5a432";
      ctx.beginPath();
      ctx.ellipse(0, -11.5 + wave * 0.45, 21, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 248, 198, 0.7)";
      ctx.beginPath();
      ctx.ellipse(-6, -12.5 + wave * 0.35, 8, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  drawParticles(state, W, H) {
    const ctx = this.ctx;
    for (const pt of state.particles) {
      const a = Math.max(0, pt.life / pt.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = pt.color;
      const x = pt.x * W;
      const y = pt.y * H;
      if (pt.kind === "gold") {
        ctx.translate(x, y);
        ctx.rotate(pt.life * 6);
        ctx.fillRect(-pt.size * 0.5, -pt.size * 0.5, pt.size, pt.size);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, pt.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  captureSnapshot() {
    try {
      return this.canvas.toDataURL("image/png");
    } catch {
      return "";
    }
  }
  getCanvas() {
    return this.canvas;
  }
  dispose() {
    if (this.canvas.parentNode) this.canvas.remove();
  }
}
class PixelRenderer {
  constructor(container) {
    __publicField(this, "theme", "pixel");
    __publicField(this, "canvas");
    __publicField(this, "ctx");
    __publicField(this, "W", 180);
    __publicField(this, "H", 320);
    this.canvas = document.createElement("canvas");
    this.canvas.className = "stage-canvas stage-canvas--pixel";
    this.canvas.width = this.W;
    this.canvas.height = this.H;
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D 不可用");
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
  }
  resize(width, height) {
    this.canvas.style.width = `${Math.max(1, width)}px`;
    this.canvas.style.height = `${Math.max(1, height)}px`;
  }
  p(x, y, w, h, c) {
    this.ctx.fillStyle = c;
    this.ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }
  render(state) {
    const ctx = this.ctx;
    const W = this.W;
    const H = this.H;
    const isLobby = state.phase === "title";
    ctx.imageSmoothingEnabled = false;
    const sx = state.shakeIntensity > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeIntensity * 0.4) : 0;
    const sy = state.shakeIntensity > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeIntensity * 0.4) : 0;
    ctx.save();
    ctx.translate(sx, sy);
    const d = state.cameraDepthCm;
    const z = state.zone;
    this.p(0, 0, W, H, z.bgTop);
    this.p(0, 56, W, 170, z.bgMid);
    this.p(0, 226, W, 94, z.bgBot);
    if (d < 220) {
      for (let x = 12; x < W; x += 15) {
        this.p(x, 32, 1, 204, "rgba(0,0,0,0.22)");
        this.p(x + 1, 32, 1, 204, "rgba(255,205,130,0.06)");
      }
    } else {
      const by = Math.floor(-d * 3.1 % 16);
      for (let y = by; y < H; y += 16) {
        this.p(0, y, W, 1, "rgba(0,0,0,0.3)");
        const ox = Math.floor(y / 16) % 2 * 14;
        for (let x = ox; x < W; x += 28) this.p(x, y, 1, 16, "rgba(0,0,0,0.3)");
      }
    }
    this.p(0, 0, W, 16, "#1a0c07");
    this.p(0, 16, W, 9, "#3e1e11");
    this.p(0, 25, W, 2, "#6d381c");
    for (let x = 8; x < W; x += 24) {
      this.p(x, 18, 12, 5, "#592c16");
      this.p(x + 3, 19, 6, 3, "#8d4c23");
    }
    this.p(0, 26, 12, H, "#461a11");
    this.p(2, 26, 3, H, "#6e2818");
    this.p(W - 12, 26, 12, H, "#461a11");
    this.p(W - 5, 26, 3, H, "#6e2818");
    const scrollOff = (1 - d) * 3.6;
    if (d < 90) {
      const wy = 84 + scrollOff * 0.35;
      this.drawLatticeWindow(16, wy, 38, 88);
      this.drawLatticeWindow(126, wy, 38, 88);
      this.drawLantern(26, 48 + scrollOff * 0.4, true, state.time, z.lanternColor);
      this.drawLantern(154, 48 + scrollOff * 0.4, true, state.time + 1, z.lanternColor);
      this.drawLantern(54, 66 + scrollOff * 0.4, false, state.time + 0.5, z.lanternColor);
      this.drawLantern(126, 66 + scrollOff * 0.4, false, state.time + 1.5, z.lanternColor);
      this.drawCandle(68, 162 + scrollOff * 0.35, state.time);
      this.drawCandle(112, 162 + scrollOff * 0.35, state.time + 1.6);
    } else {
      const ly = Math.floor(-d * 2.1 % 110);
      for (let i = 0; i < 4; i++) {
        this.drawLantern(22, ly + i * 110 + 20, false, state.time + i, z.lanternColor);
        this.drawLantern(158, ly + i * 110 + 60, false, state.time + i + 0.8, z.lanternColor);
      }
    }
    if (d > 75 && d < 280) {
      const jy = Math.floor((120 - d) * 1.4) % 90;
      for (let r = 0; r < 3; r++) {
        this.drawJar(18, 90 + r * 86 + jy);
        this.drawJar(142, 118 + r * 86 + jy);
      }
    }
    const pxPerCmForTable = 4.1;
    const centerYForTable = isLobby ? 186 : 178;
    const tableY = Math.floor(
      isLobby ? 238 : centerYForTable + (40 - d) * pxPerCmForTable + 24
    );
    if (tableY > -65 && tableY < H + 30) {
      this.p(0, tableY, W, 28, "#683017");
      this.p(0, tableY, W, 3, "#8b4724");
      this.p(0, tableY + 28, W, 4, "#3a170c");
      this.p(0, tableY + 32, W, 48, "#471e10");
      this.p(12, tableY + 38, 156, 18, "#38150b");
      for (let x = 22; x < 152; x += 26) this.p(x, tableY + 42, 16, 10, "#5a2815");
      this.drawPot(122, tableY - 12);
      this.p(46, tableY + 13, 22, 4, "#e5ecef");
      this.p(47, tableY + 14, 20, 1, "#3b6db8");
      this.p(48, tableY + 9, 14, 4, "#8c371e");
      this.p(88, tableY + 15, 18, 4, "#e5ecef");
      this.p(90, tableY + 12, 14, 3, "#d48434");
    }
    for (let i = 0; i < 12; i++) {
      const fx = Math.floor((i * 23 + Math.sin(state.time * 0.6 + i) * 12) % W);
      const fy = Math.floor(((i * 41 - state.time * 10) % H + H) % H);
      this.p(fx, fy, 1, 1, "#ffe896");
    }
    const pxPerCm = 4.1;
    const centerY = isLobby ? 186 : 178;
    const bossY = centerY + (state.bossDepthCm + state.bossWobbleCm - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;
    if (!isLobby) {
      if (state.mode === "duel") {
        const top = Math.min(playerY, bossY);
        const h = Math.max(4, Math.abs(playerY - bossY));
        const ok = h <= state.duelToleranceCm * pxPerCm;
        this.p(18, top, W - 36, h, ok ? "rgba(255, 215, 65, 0.30)" : "rgba(255, 90, 75, 0.28)");
        for (let x = 18; x < W - 18; x += 5) {
          this.p(x, top, 3, 1, ok ? "#fff08a" : "#ff8a7a");
          this.p(x, top + h, 3, 1, ok ? "#fff08a" : "#ff8a7a");
        }
      } else {
        const bandTop = Math.floor(bossY + 1);
        const bandH = Math.max(18, Math.floor(state.toleranceCm * pxPerCm));
        const bandRight = 109;
        const perfH = Math.max(4, Math.min(bandH * 0.35, Math.floor(Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm)));
        ctx.fillStyle = state.inZone ? "rgba(255, 218, 66, 0.44)" : state.tooLow ? "rgba(220, 76, 60, 0.24)" : "rgba(255, 215, 80, 0.24)";
        ctx.fillRect(4, bandTop, bandRight - 4, bandH);
        this.p(4, bandTop, bandRight - 4, perfH, state.inPerfectZone ? "rgba(255, 245, 130, 0.65)" : "rgba(255, 224, 96, 0.25)");
        for (let x = 4; x < bandRight; x += 5) {
          this.p(x, bandTop, 3, 1, state.inZone ? "#ffffff" : "#ffe47a");
          this.p(x, bandTop + bandH - 1, 3, 1, state.inZone ? "#ffffff" : "#ffe47a");
        }
        this.p(bandRight, bandTop, 1, bandH, "#fff08a");
        const sxStar = 10 + Math.floor(state.time * 28 % 88);
        this.p(sxStar, bandTop + Math.floor(bandH * 0.5), 2, 2, "#fff8c2");
      }
    }
    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    const leftX = isLobby ? 60 : 56;
    this.drawLeftHand(leftX, playerY, pRank.sleeveMain, pRank.sleeveDark, pRank.sleeveTrim, pRank.vessel);
    const enterT = easeOutCubic(state.bossEnterProgress);
    const slideX = Math.round((1 - enterT) * 56 + state.bossExitProgress * 44);
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, Math.min(1, enterT * (1 - state.bossExitProgress * 0.85)));
    this.drawRightHand((isLobby ? 120 : 122) + slideX, bossY, br.sleeveMain, br.sleeveDark, br.sleeveTrim, br.sleeveAccent, br.vessel);
    ctx.restore();
    for (const pt of state.particles) {
      this.p(pt.x * W - 1, pt.y * H - 1, 2, 2, pt.color);
    }
    if (state.clinkRing > 0.04) {
      const r = 8 + (1 - state.clinkRing) * 48;
      ctx.save();
      ctx.globalAlpha = state.clinkRing * 0.75;
      ctx.strokeStyle = "#ffe055";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W * 0.5, (playerY + bossY) * 0.5, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (state.pressRipple > 0.02 && !isLobby) {
      const rx = state.pressX * W;
      const ry = state.pressY * H;
      const rr = 6 + state.pressRipple * 22;
      ctx.save();
      ctx.globalAlpha = (1 - state.pressRipple) * 0.65;
      ctx.strokeStyle = "#ffd558";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (state.pressSpeedNorm > 0.08 && !isLobby) {
      for (let i = 0; i < 3; i++) {
        const ly = playerY - 20 + Math.floor((state.time * 70 + i * 7) % 16);
        this.p(leftX - 10 + i * 10, ly, 1, 4, "#ffe88a");
      }
    }
    if (state.flashAlpha > 0.02) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.25;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  drawCandle(cx, cy, time) {
    const f = Math.sin(time * 9 + cx) > 0 ? 1 : 0;
    this.ctx.fillStyle = "rgba(255, 196, 80, 0.2)";
    this.ctx.beginPath();
    this.ctx.arc(cx, cy - 2, 10 + f, 0, Math.PI * 2);
    this.ctx.fill();
    this.p(cx - 1, cy, 3, 5, "#f2e0bd");
    this.p(cx, cy - 3 - f, 1, 2 + f, "#ffae2a");
    this.p(cx, cy - 2, 1, 1, "#fff6b8");
  }
  drawLatticeWindow(x, y, w, h) {
    this.p(x - 2, y - 2, w + 4, h + 4, "#210e09");
    this.p(x, y, w, h, "#b87a36");
    this.p(x + 2, y + 2, w - 4, h - 4, "#d99c4e");
    for (let gx = x + 9; gx < x + w - 2; gx += 9) this.p(gx, y, 2, h, "#421e10");
    for (let gy = y + 10; gy < y + h - 2; gy += 11) this.p(x, gy, w, 2, "#421e10");
  }
  drawLantern(cx, topY, big, time, color) {
    const sw = Math.round(Math.sin(time * 1.4) * 1.2);
    const x = cx + sw;
    const rad = big ? 18 : 12;
    this.ctx.fillStyle = "rgba(255, 165, 65, 0.16)";
    this.ctx.beginPath();
    this.ctx.arc(x, topY + rad, rad, 0, Math.PI * 2);
    this.ctx.fill();
    this.p(x, 16, 1, Math.max(0, topY - 16), "#5c2c12");
    if (big) {
      this.p(x - 5, topY, 11, 2, "#d49a2a");
      this.p(x - 8, topY + 2, 17, 16, color);
      this.p(x - 4, topY + 4, 9, 12, "#ffbe4a");
      this.p(x - 2, topY + 6, 5, 8, "#fff29c");
      this.p(x - 5, topY + 18, 11, 2, "#d49a2a");
      this.p(x, topY + 20, 1, 9, color);
    } else {
      this.p(x - 4, topY, 9, 2, "#d49a2a");
      this.p(x - 6, topY + 2, 13, 12, color);
      this.p(x - 3, topY + 4, 7, 8, "#ffd259");
      this.p(x - 3, topY + 14, 7, 2, "#d49a2a");
      this.p(x, topY + 16, 1, 5, color);
    }
  }
  drawJar(x, y) {
    this.p(x, y, 20, 22, "#5c3c28");
    this.p(x + 2, y - 3, 16, 4, "#b82d24");
    this.p(x + 7, y + 7, 6, 6, "#e8d7ae");
  }
  drawPot(x, y) {
    this.p(x + 2, y + 9, 12, 10, "#eef4f7");
    this.p(x + 4, y + 12, 3, 2, "#2d5ca8");
    this.p(x + 9, y + 13, 3, 2, "#2d5ca8");
    this.p(x + 5, y + 3, 6, 6, "#f6fbff");
    this.p(x + 4, y + 1, 8, 2, "#2d5ca8");
    this.p(x - 2, y + 7, 4, 2, "#edf4f7");
  }
  drawLeftHand(cx, cy, main, dark, trim, vessel) {
    const y = Math.floor(cy);
    this.p(0, y + 1, 29, 28, dark);
    this.p(0, y + 3, 26, 23, main);
    this.p(0, y + 20, 20, 18, dark);
    this.p(23, y + 2, 4, 24, trim);
    this.p(27, y + 4, 4, 20, "#f0eee4");
    this.p(30, y + 6, 18, 9, "#2b150e");
    this.p(31, y + 7, 16, 7, "#f2ba94");
    this.p(40, y + 5, 8, 4, "#f7cba8");
    const col = {
      clay: ["#b38963", "#7a5437"],
      celadon: ["#8bc7ba", "#538c80"],
      porcelain: ["#eef2ee", "#b8c4c0"],
      jade: ["#f2eee0", "#c4bca2"],
      bronze: ["#9e875b", "#635334"],
      enamel: ["#4a8da8", "#29576b"],
      dragon: ["#f0bf3a", "#b08016"]
    };
    const [fill, shade] = col[vessel];
    this.p(cx - 10, y - 9, 20, 19, "#192b24");
    this.p(cx - 9, y - 8, 18, 10, fill);
    this.p(cx - 7, y + 2, 14, 6, shade);
    this.p(cx - 5, y + 8, 10, 2, shade);
    this.p(cx - 7, y - 8, 14, 2, "#f0b83a");
    this.p(cx - 7, y - 6, 2, 9, "rgba(255,255,255,0.45)");
  }
  drawRightHand(cx, cy, main, dark, trim, accent, vessel) {
    const y = Math.floor(cy);
    this.p(cx + 28, y - 4, 48, 34, dark);
    this.p(cx + 30, y - 2, 46, 28, main);
    this.p(cx + 34, y + 22, 42, 18, dark);
    this.p(cx + 26, y - 3, 5, 30, trim);
    this.p(cx + 28, y + 4, 2, 3, accent);
    this.p(cx + 28, y + 14, 2, 3, accent);
    this.p(cx + 21, y - 1, 5, 25, "#f2efe4");
    this.p(cx + 8, y + 3, 14, 10, "#2b150e");
    this.p(cx + 9, y + 4, 12, 8, "#f2ba94");
    const isJue = vessel === "jade" || vessel === "bronze" || vessel === "enamel" || vessel === "dragon";
    const bodyCol = vessel === "dragon" ? "#f2c43a" : vessel === "bronze" ? "#9e875b" : vessel === "enamel" ? "#3d7e99" : "#f2eee0";
    if (isJue) {
      this.p(cx - 8, y + 10, 3, 14, "#2b1a10");
      this.p(cx - 7, y + 10, 1, 13, bodyCol);
      this.p(cx - 1, y + 10, 3, 12, "#2b1a10");
      this.p(cx, y + 10, 1, 11, bodyCol);
      this.p(cx + 6, y + 10, 3, 14, "#2b1a10");
      this.p(cx + 7, y + 10, 1, 13, bodyCol);
      this.p(cx - 11, y - 10, 22, 20, "#2b1a10");
      this.p(cx - 10, y - 9, 20, 18, bodyCol);
      this.p(cx - 17, y - 12, 8, 5, bodyCol);
      this.p(cx + 9, y - 12, 8, 5, bodyCol);
      this.p(cx - 10, y - 2, 20, 6, "#d99e28");
      this.p(cx - 10, y - 2, 20, 1, "#ffe88a");
      this.p(cx - 5, y - 20, 2, 10, "#ffd24d");
      this.p(cx + 3, y - 18, 2, 8, "#ffd24d");
      this.p(cx - 6, y - 21, 4, 2, "#ffe88a");
      this.p(cx + 2, y - 19, 4, 2, "#ffe88a");
    } else {
      this.p(cx - 10, y - 9, 20, 19, "#1f1610");
      this.p(cx - 9, y - 8, 18, 16, bodyCol);
      this.p(cx - 7, y - 8, 14, 2, "#f0b83a");
    }
  }
  captureSnapshot() {
    try {
      return this.canvas.toDataURL("image/png");
    } catch {
      return "";
    }
  }
  getCanvas() {
    return this.canvas;
  }
  dispose() {
    if (this.canvas.parentNode) this.canvas.remove();
  }
}
class ToyRenderer {
  constructor(container) {
    __publicField(this, "theme", "toy");
    __publicField(this, "canvas");
    __publicField(this, "ctx");
    __publicField(this, "width", 390);
    __publicField(this, "height", 460);
    this.canvas = document.createElement("canvas");
    this.canvas.className = "stage-canvas";
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D 不可用");
    this.ctx = ctx;
  }
  resize(width, height, maxDpr = 2) {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  render(state) {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const d = state.cameraDepthCm;
    const isLobby = state.phase === "title";
    ctx.save();
    if (state.shakeIntensity > 0.2) {
      ctx.translate((Math.random() - 0.5) * state.shakeIntensity * 0.6, (Math.random() - 0.5) * state.shakeIntensity * 0.6);
    }
    const stripeSets = [
      ["#fffaf0", "#fff0bf", "#e6f6fe"],
      ["#f7efe2", "#ffe0ea", "#fff3c4"],
      ["#edf4f7", "#d8f2fd", "#e8e2ff"],
      ["#f3e8f7", "#ffe0ea", "#d6f5dc"]
    ];
    const [base, s1, s2] = d < 40 ? stripeSets[0] : d < 120 ? stripeSets[1] : d < 400 ? stripeSets[2] : stripeSets[3];
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.rotate(-0.46);
    for (let x = -H; x < W + H; x += 42) {
      ctx.fillStyle = s1;
      ctx.fillRect(x, -H, 16, H * 3);
      ctx.fillStyle = s2;
      ctx.fillRect(x + 24, -H, 7, H * 3);
    }
    ctx.restore();
    const shapes = [
      [0.1, 0.22, "#9463f7", "sq"],
      [0.88, 0.28, "#5bc5f2", "dot"],
      [0.5, 0.16, "#fce055", "star"],
      [0.82, 0.66, "#5dd36d", "dot"]
    ];
    shapes.forEach(([nx, ny, col, kind], i) => {
      const fx = nx * W;
      const fy = ny * H + Math.sin(state.time * 1.4 + i) * 5;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(state.time * 0.25 * (i % 2 === 0 ? 1 : -1));
      ctx.fillStyle = col;
      ctx.strokeStyle = "#141824";
      ctx.lineWidth = 2.4;
      if (kind === "sq") {
        ctx.fillRect(-7, -7, 14, 14);
        ctx.strokeRect(-7, -7, 14, 14);
      } else if (kind === "dot") {
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const a1 = Math.PI * 2 * k / 5 - Math.PI / 2;
          const a2 = a1 + Math.PI / 5;
          ctx.lineTo(Math.cos(a1) * 11, Math.sin(a1) * 11);
          ctx.lineTo(Math.cos(a2) * 5, Math.sin(a2) * 5);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    });
    const scrollOff = (1 - d) * 6.5;
    if (d < 85) {
      this.drawPopLantern(W * 0.17, 54 + scrollOff * 0.25, 22, state.time, "#f46b92");
      this.drawPopLantern(W * 0.83, 50 + scrollOff * 0.25, 20, state.time + 1.1, "#f46b92");
      if (!state.chantText && !isLobby) {
        ctx.save();
        ctx.translate(W * 0.5, 62 + scrollOff * 0.2);
        ctx.rotate(-0.04);
        ctx.fillStyle = "#141824";
        ctx.fillRect(-52, -13, 108, 30);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#141824";
        ctx.lineWidth = 3;
        ctx.fillRect(-55, -16, 108, 30);
        ctx.strokeRect(-55, -16, 108, 30);
        ctx.fillStyle = "#141824";
        ctx.font = '900 15px "PingFang SC", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("醉仙酒楼", -1, -1);
        ctx.restore();
      }
    }
    const pxPerCm = Math.max(6.2, Math.min(9.5, H / 52));
    const centerY = isLobby ? H * 0.56 : H * 0.5;
    const tableY = isLobby ? H * 0.83 : centerY + (40 - d) * pxPerCm + 30;
    if (tableY > -60 && tableY < H + 40) {
      ctx.fillStyle = "#8d4d2c";
      ctx.strokeStyle = "#141824";
      ctx.lineWidth = 3.5;
      ctx.fillRect(-2, tableY, W + 4, 80);
      ctx.strokeRect(-2, tableY, W + 4, 80);
      ctx.fillStyle = "#b86b3f";
      ctx.fillRect(-2, tableY, W + 4, 22);
      ctx.strokeRect(-2, tableY, W + 4, 22);
      const barCols = ["#fce055", "#5bc5f2", "#f46b92", "#5dd36d", "#9463f7"];
      const bw = (W - 44) / 5;
      barCols.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect(22 + i * bw + 4, tableY + 34, bw - 8, 16);
        ctx.strokeRect(22 + i * bw + 4, tableY + 34, bw - 8, 16);
      });
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.ellipse(W * 0.44, tableY - 2, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fce055";
      for (const nx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.ellipse(W * 0.44 + nx, tableY - 6, 5, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    const bossY = centerY + (state.bossDepthCm + state.bossWobbleCm - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;
    if (!isLobby) {
      if (state.mode === "duel") {
        const topY = Math.min(playerY, bossY);
        const h = Math.max(6, Math.abs(playerY - bossY));
        const ok = h <= state.duelToleranceCm * pxPerCm;
        ctx.fillStyle = ok ? "rgba(252, 224, 85, 0.65)" : "rgba(244, 107, 146, 0.55)";
        ctx.fillRect(24, topY, W - 48, h);
        ctx.strokeStyle = "#141824";
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 7]);
        ctx.strokeRect(24, topY, W - 48, h);
        ctx.setLineDash([]);
      } else {
        const bandTop = bossY + 1;
        const bandH = Math.max(24, state.toleranceCm * pxPerCm);
        const bandR = W * 0.62;
        const perfH = Math.min(bandH * 0.36, Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm);
        ctx.fillStyle = state.inZone ? "rgba(252, 224, 85, 0.85)" : state.tooLow ? "rgba(244, 107, 146, 0.50)" : "rgba(252, 224, 85, 0.45)";
        ctx.fillRect(0, bandTop, bandR, bandH);
        ctx.fillStyle = state.inPerfectZone ? "#5dd36d" : "rgba(93, 211, 109, 0.32)";
        ctx.fillRect(0, bandTop, bandR, perfH);
        ctx.strokeStyle = "#141824";
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 7]);
        ctx.beginPath();
        ctx.moveTo(0, bandTop);
        ctx.lineTo(bandR, bandTop);
        ctx.moveTo(0, bandTop + bandH);
        ctx.lineTo(bandR, bandTop + bandH);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(bandR, bandTop);
        ctx.lineTo(bandR, bandTop + bandH);
        ctx.stroke();
        if (state.inZone) {
          ctx.save();
          ctx.translate(42, bandTop - 16);
          ctx.rotate(-0.12);
          ctx.fillStyle = "#141824";
          ctx.fillRect(-26, -10, 56, 22);
          ctx.fillStyle = state.inPerfectZone ? "#f46b92" : "#5dd36d";
          ctx.strokeStyle = "#141824";
          ctx.lineWidth = 2.5;
          ctx.fillRect(-29, -13, 56, 22);
          ctx.strokeRect(-29, -13, 56, 22);
          ctx.fillStyle = state.inPerfectZone ? "#ffffff" : "#141824";
          ctx.font = '900 12px "PingFang SC", sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(state.inPerfectZone ? "绝妙!" : "刚好!", -1, -2);
          ctx.restore();
        }
      }
    }
    const leftX = isLobby ? W * 0.32 : W * 0.3;
    this.drawPopLeft(leftX, playerY, state.playerTilt, state.playerRank.vessel);
    const enterT = easeOutCubic(state.bossEnterProgress);
    const slideOffset = (1 - enterT) * W * 0.36 + state.bossExitProgress * W * 0.24;
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, Math.min(1, enterT * (1 - state.bossExitProgress * 0.85)));
    this.drawPopRight((isLobby ? W * 0.68 : W * 0.7) + slideOffset, bossY, state.bossTilt, br.vessel, br.id >= 19);
    ctx.restore();
    for (const pt of state.particles) {
      ctx.save();
      ctx.translate(pt.x * W, pt.y * H);
      ctx.rotate(pt.life * 6);
      ctx.fillStyle = pt.color;
      ctx.strokeStyle = "#141824";
      ctx.lineWidth = 1.6;
      const sz = pt.size * 1.3;
      ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
      ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    }
    drawSharedFeedback2D(ctx, state, W, H, leftX, playerY, "#5bc5f2", "#141824");
    if (state.flashAlpha > 0.02) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.22;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  drawPopLantern(x, y, r, t, color) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x + Math.sin(t * 1.5) * 2, y);
    ctx.strokeStyle = "#141824";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, -y);
    ctx.lineTo(0, -r);
    ctx.stroke();
    ctx.fillStyle = "#fce055";
    ctx.fillRect(-r * 0.52, -r - 4, r * 1.04, 8);
    ctx.strokeRect(-r * 0.52, -r - 4, r * 1.04, 8);
    ctx.fillStyle = color;
    roundRectPath(ctx, -r * 1.1, -r + 4, r * 2.2, r * 1.85, r * 0.72);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffd9e5";
    ctx.fillRect(-r * 0.65, -r * 0.45, 7, 16);
    ctx.fillStyle = "#fce055";
    ctx.fillRect(-r * 0.45, r * 0.9, r * 0.9, 7);
    ctx.strokeRect(-r * 0.45, r * 0.9, r * 0.9, 7);
    ctx.restore();
  }
  drawPopLeft(cx, cy, tilt, _vessel) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.strokeStyle = "#141824";
    ctx.lineWidth = 3.2;
    ctx.fillStyle = "#141824";
    ctx.fillRect(-cx - 4, 24, cx - 44, 52);
    ctx.fillStyle = "#5bc5f2";
    ctx.fillRect(-cx - 4, 18, cx - 48, 52);
    ctx.strokeRect(-cx - 4, 18, cx - 48, 52);
    ctx.fillStyle = "#5dd36d";
    ctx.fillRect(-cx - 4, -12, cx - 46, 46);
    ctx.strokeRect(-cx - 4, -12, cx - 46, 46);
    ctx.fillStyle = "#fce055";
    ctx.fillRect(-58, -12, 13, 46);
    ctx.strokeRect(-58, -12, 13, 46);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-45, -10, 11, 42);
    ctx.strokeRect(-45, -10, 11, 42);
    ctx.fillStyle = "#ffd9bf";
    ctx.fillRect(-34, 4, 34, 20);
    ctx.strokeRect(-34, 4, 34, 20);
    ctx.fillStyle = "#77bfba";
    ctx.fillRect(-15, 22, 30, 8);
    ctx.strokeRect(-15, 22, 30, 8);
    ctx.fillStyle = "#90dcd5";
    ctx.beginPath();
    ctx.moveTo(-27, -14);
    ctx.lineTo(27, -14);
    ctx.lineTo(19, 22);
    ctx.lineTo(-19, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, -14, 27, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fce055";
    ctx.beginPath();
    ctx.ellipse(0, -13, 21, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  drawPopRight(cx, cy, tilt, _vessel, isImperial) {
    const ctx = this.ctx;
    const W = this.width;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.strokeStyle = "#141824";
    ctx.lineWidth = 3.2;
    ctx.fillStyle = "#141824";
    ctx.fillRect(48, 22, W - cx + 160, 54);
    ctx.fillStyle = "#9463f7";
    ctx.fillRect(44, 16, W - cx + 160, 54);
    ctx.strokeRect(44, 16, W - cx + 160, 54);
    ctx.fillStyle = isImperial ? "#fce055" : "#f46b92";
    ctx.fillRect(44, -18, W - cx + 160, 52);
    ctx.strokeRect(44, -18, W - cx + 160, 52);
    ctx.fillStyle = isImperial ? "#f46b92" : "#fce055";
    ctx.fillRect(42, -18, 16, 52);
    ctx.strokeRect(42, -18, 16, 52);
    ["#f46b92", "#5bc5f2", "#5dd36d"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(46, -10 + i * 15, 8, 8);
      ctx.strokeRect(46, -10 + i * 15, 8, 8);
    });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(31, -15, 11, 46);
    ctx.strokeRect(31, -15, 11, 46);
    ctx.fillStyle = "#ffd9bf";
    ctx.fillRect(0, 0, 31, 22);
    ctx.strokeRect(0, 0, 31, 22);
    ctx.fillStyle = "#faf7ed";
    ctx.fillRect(-16, 18, 8, 24);
    ctx.strokeRect(-16, 18, 8, 24);
    ctx.fillRect(-4, 18, 8, 20);
    ctx.strokeRect(-4, 18, 8, 20);
    ctx.fillRect(8, 18, 8, 24);
    ctx.strokeRect(8, 18, 8, 24);
    ctx.fillStyle = isImperial ? "#fce055" : "#fffdf5";
    ctx.beginPath();
    ctx.moveTo(-24, -18);
    ctx.lineTo(24, -18);
    ctx.lineTo(21, 20);
    ctx.quadraticCurveTo(0, 26, -21, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-22, -16);
    ctx.quadraticCurveTo(-40, -18, -44, -24);
    ctx.lineTo(-20, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(22, -15);
    ctx.quadraticCurveTo(36, -18, 40, -22);
    ctx.lineTo(20, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fce055";
    ctx.fillRect(-23, -4, 46, 14);
    ctx.strokeRect(-23, -4, 46, 14);
    ["#f46b92", "#5bc5f2", "#5dd36d"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(-12 + i * 12, 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    for (const px of [-10, 4]) {
      ctx.fillStyle = "#fce055";
      ctx.fillRect(px, -38, 6, 20);
      ctx.strokeRect(px, -38, 6, 20);
      ctx.beginPath();
      ctx.arc(px + 3, -40, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
  captureSnapshot() {
    try {
      return this.canvas.toDataURL("image/png");
    } catch {
      return "";
    }
  }
  getCanvas() {
    return this.canvas;
  }
  dispose() {
    if (this.canvas.parentNode) this.canvas.remove();
  }
}
const SFX_PATHS = {
  click: "assets/audio/click.mp3",
  cue: "assets/audio/cue.mp3",
  beat: "assets/audio/beat.mp3",
  clink_good: "assets/audio/clink_good.mp3",
  clink_perfect: "assets/audio/clink_perfect.mp3",
  promote: "assets/audio/promote.mp3",
  fail: "assets/audio/fail.mp3"
};
const BGM_PATH = "assets/audio/bgm.mp3";
function getDy() {
  const w = window;
  return w.dy ?? null;
}
function createSlot(src, loop, volume) {
  const dyApi = getDy();
  if (dyApi && typeof dyApi.createInnerAudioContext === "function") {
    try {
      const ctx = dyApi.createInnerAudioContext();
      ctx.src = src;
      ctx.loop = loop;
      ctx.volume = volume;
      return {
        play(restart = true) {
          try {
            if (restart && typeof ctx.seek === "function") ctx.seek(0);
            ctx.play();
          } catch {
          }
        },
        pause() {
          try {
            ctx.pause();
          } catch {
          }
        }
      };
    } catch {
    }
  }
  if (typeof Audio === "function") {
    try {
      const el = new Audio(src);
      el.loop = loop;
      el.volume = volume;
      el.preload = "auto";
      return {
        play(restart = true) {
          try {
            if (restart) el.pause();
            const p = el.play();
            if (p && typeof p.catch === "function") p.catch(() => {
            });
          } catch {
          }
        },
        pause() {
          try {
            el.pause();
          } catch {
          }
        }
      };
    } catch {
    }
  }
  return { play() {
  }, pause() {
  } };
}
class SoundEngine {
  constructor() {
    __publicField(this, "enabled", true);
    __publicField(this, "voiceEnabled", false);
    __publicField(this, "paused", false);
    __publicField(this, "initialized", false);
    __publicField(this, "lastTickAt", 0);
    __publicField(this, "pools", {});
    __publicField(this, "poolIdx", {});
    __publicField(this, "bgm", null);
    this.syncFromStorage();
  }
  syncFromStorage() {
    if (platform.storageGet("jing_daren_sound") === "0") this.enabled = false;
    else if (platform.storageGet("jing_daren_sound") === "1") this.enabled = true;
    this.voiceEnabled = false;
  }
  isEnabled() {
    return this.enabled;
  }
  isVoiceEnabled() {
    return this.voiceEnabled;
  }
  toggle() {
    this.enabled = !this.enabled;
    platform.storageSet("jing_daren_sound", this.enabled ? "1" : "0");
    if (this.enabled) {
      this.unlock();
      this.playClick();
    } else if (this.bgm) {
      this.bgm.pause();
    }
    return this.enabled;
  }
  toggleVoice() {
    this.voiceEnabled = false;
    return false;
  }
  setPaused(paused) {
    this.paused = paused;
    if (!this.bgm) return;
    if (this.paused || !this.enabled) this.bgm.pause();
    else if (this.initialized) this.bgm.play(false);
  }
  ensureInit() {
    if (this.initialized) return;
    this.initialized = true;
    for (const key of Object.keys(SFX_PATHS)) {
      const vol = key === "click" ? 0.55 : key === "beat" ? 0.72 : 0.8;
      this.pools[key] = [
        createSlot(SFX_PATHS[key], false, vol),
        createSlot(SFX_PATHS[key], false, vol)
      ];
      this.poolIdx[key] = 0;
    }
    this.bgm = createSlot(BGM_PATH, true, 0.24);
    const dyApi = getDy();
    if (dyApi && typeof dyApi.onAudioInterruptionBegin === "function") {
      dyApi.onAudioInterruptionBegin(() => this.bgm?.pause());
    }
    if (dyApi && typeof dyApi.onAudioInterruptionEnd === "function") {
      dyApi.onAudioInterruptionEnd(() => {
        if (!this.paused && this.enabled) this.bgm?.play(false);
      });
    }
  }
  playPool(key) {
    if (!this.enabled || this.paused) return;
    this.ensureInit();
    const list = this.pools[key];
    if (!list || list.length === 0) return;
    const idx = this.poolIdx[key] % list.length;
    this.poolIdx[key] = idx + 1;
    list[idx].play(true);
  }
  unlock() {
    this.ensureInit();
    if (!this.paused && this.enabled && this.bgm) {
      this.bgm.play(false);
    }
  }
  setSceneZone(_zoneId) {
  }
  speak(_text, _rate = 1.15, _pitch = 0.92) {
  }
  vibrate(pattern) {
    if (!this.enabled) return;
    platform.vibrate(pattern);
  }
  playClick() {
    this.playPool("click");
  }
  playCue() {
    this.playPool("cue");
  }
  playDrum(_step) {
    this.playPool("beat");
  }
  playPressDown() {
    this.playPool("click");
  }
  playRelease() {
  }
  playHoldTick(_velocity) {
    const now = performance.now();
    if (now - this.lastTickAt < 260) return;
    this.lastTickAt = now;
    this.playPool("click");
  }
  playEnterZone(isPerfect) {
    this.playPool(isPerfect ? "clink_perfect" : "click");
  }
  playClink(isPerfect) {
    this.playPool(isPerfect ? "clink_perfect" : "clink_good");
  }
  playPromote() {
    this.playPool("promote");
  }
  playFailHigh() {
    this.playPool("fail");
  }
  playFailLow() {
    this.playPool("fail");
  }
  playPardon() {
    this.playPool("promote");
  }
  playFeint() {
    this.playPool("cue");
  }
}
const THEME_STORAGE_KEY = "jing_daren_theme_v1";
class DouyinStageHost {
  constructor() {
    __publicField(this, "glCanvas");
    __publicField(this, "glRenderer");
    __publicField(this, "sound");
    __publicField(this, "engine");
    __publicField(this, "stageRenderer", null);
    __publicField(this, "currentTheme", "ink");
    // 2D 离屏渲染器全屏合成层（用于水墨 / 像素 / TOY风）
    __publicField(this, "quadScene");
    __publicField(this, "quadCamera");
    __publicField(this, "quadGeo");
    __publicField(this, "stageTex", null);
    __publicField(this, "stageTexW", 0);
    __publicField(this, "stageTexH", 0);
    __publicField(this, "stageQuadMat");
    __publicField(this, "stageQuad");
    // 顶层透明 HUD 叠层
    __publicField(this, "hudCanvas");
    __publicField(this, "hudCtx");
    __publicField(this, "hudTex", null);
    __publicField(this, "hudTexW", 0);
    __publicField(this, "hudTexH", 0);
    __publicField(this, "hudQuadMat");
    __publicField(this, "hudQuad");
    __publicField(this, "width", 390);
    __publicField(this, "height", 844);
    __publicField(this, "pixelRatio", 1);
    __publicField(this, "contextLost", false);
    __publicField(this, "fontFamily", "sans-serif");
    __publicField(this, "layoutRev", 0);
    __publicField(this, "safeSnapshot", null);
    __publicField(this, "activeSceneName", "feed");
    __publicField(this, "lastState", null);
    __publicField(this, "lastSummary", null);
    __publicField(this, "activeModal", "none");
    __publicField(this, "rankPage", 0);
    __publicField(this, "onHudRenderNeeded", null);
    __publicField(this, "onResultReady", null);
    const mainGlEl = document.createElement("canvas");
    mainGlEl.style.display = "block";
    mainGlEl.style.width = "100%";
    mainGlEl.style.height = "100%";
    document.body.appendChild(mainGlEl);
    this.glCanvas = mainGlEl;
    this.glRenderer = new THREE.WebGLRenderer({
      canvas: mainGlEl,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    this.glRenderer.setPixelRatio(this.pixelRatio);
    this.glRenderer.autoClear = false;
    this.glRenderer.outputColorSpace = THREE.SRGBColorSpace;
    mainGlEl.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    mainGlEl.addEventListener("webglcontextrestored", () => {
      this.contextLost = false;
      this.layoutRev += 1;
      this.onHudRenderNeeded?.();
    });
    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    this.quadCamera.position.z = 1;
    this.quadGeo = new THREE.PlaneGeometry(2, 2);
    this.stageQuadMat = new THREE.MeshBasicMaterial({
      name: "stage_quad_mat",
      transparent: false,
      depthTest: false,
      depthWrite: false
    });
    this.stageQuad = new THREE.Mesh(this.quadGeo, this.stageQuadMat);
    this.stageQuad.position.z = 0;
    this.quadScene.add(this.stageQuad);
    this.hudCanvas = document.createElement("canvas");
    const hctx = this.hudCanvas.getContext("2d");
    if (!hctx) throw new Error("HUD Canvas 2D 不可用");
    this.hudCtx = hctx;
    this.hudQuadMat = new THREE.MeshBasicMaterial({
      name: "hud_quad_mat",
      transparent: true,
      depthTest: false,
      depthWrite: false
    });
    this.hudQuad = new THREE.Mesh(this.quadGeo, this.hudQuadMat);
    this.hudQuad.position.z = 0.5;
    this.quadScene.add(this.hudQuad);
    this.sound = new SoundEngine();
    this.engine = new GameEngine(this.sound, {
      onStateChange: (state) => {
        this.lastState = state;
      },
      onEnd: (summary) => {
        this.lastSummary = summary;
        this.activeModal = "result";
        this.onResultReady?.(summary);
      },
      captureSnapshot: () => ""
    });
    this.resize();
    this.switchTheme("ink", false);
    this.engine.returnToTitle();
    this.lastState = this.engine.getRenderState();
  }
  async initCloudStorage() {
    const seed = getInitialDailySeed();
    await platform.preloadStorageKeys([
      THEME_STORAGE_KEY,
      "jing_daren_sound",
      ACHIEVEMENTS_STORAGE_KEY,
      BEST_CAREER_KEY,
      `${BEST_DAILY_PREFIX}${seed}`
    ]);
    this.sound.syncFromStorage();
    this.engine.reloadBestCaches();
    const savedTheme = platform.storageGet(THEME_STORAGE_KEY);
    if (savedTheme === "ink" || savedTheme === "banquet3d" || savedTheme === "pixel" || savedTheme === "toy") {
      if (savedTheme !== this.currentTheme) this.switchTheme(savedTheme, false);
    }
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }
  getTheme() {
    return this.currentTheme;
  }
  switchTheme(theme, persist = true) {
    this.currentTheme = theme;
    if (persist) platform.storageSet(THEME_STORAGE_KEY, theme);
    if (this.stageTex) {
      this.stageTex.dispose();
      this.stageTex = null;
      this.stageTexW = 0;
      this.stageTexH = 0;
    }
    if (this.stageRenderer) {
      this.stageRenderer.dispose();
      this.stageRenderer = null;
    }
    if (theme === "banquet3d") {
      this.stageRenderer = new Banquet3DRenderer(null, this.glRenderer);
    } else if (theme === "pixel") {
      this.stageRenderer = new PixelRenderer(null);
    } else if (theme === "toy") {
      this.stageRenderer = new ToyRenderer(null);
    } else {
      this.stageRenderer = new InkRenderer(null);
    }
    this.stageRenderer.resize(this.width, this.height, 1.5);
    this.engine.setTheme(theme);
    this.lastState = this.engine.getRenderState();
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }
  resize() {
    const nextW = Math.max(1, window.innerWidth || 390);
    const nextH = Math.max(1, window.innerHeight || 844);
    const nextPr = Math.min(window.devicePixelRatio || 1, 1.5);
    const changed = nextW !== this.width || nextH !== this.height || nextPr !== this.pixelRatio;
    this.width = nextW;
    this.height = nextH;
    this.pixelRatio = nextPr;
    this.glRenderer.setPixelRatio(nextPr);
    this.glRenderer.setSize(nextW, nextH, false);
    if (this.stageRenderer) {
      this.stageRenderer.resize(nextW, nextH, 1.5);
    }
    const hw = Math.max(1, Math.round(nextW * nextPr));
    const hh = Math.max(1, Math.round(nextH * nextPr));
    if (this.hudCanvas.width !== hw || this.hudCanvas.height !== hh || !this.hudTex) {
      this.hudCanvas.width = hw;
      this.hudCanvas.height = hh;
      this.hudCtx.setTransform(nextPr, 0, 0, nextPr, 0, 0);
      if (this.hudTex) this.hudTex.dispose();
      const tex = new THREE.CanvasTexture(this.hudCanvas);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      this.hudTex = tex;
      this.hudTexW = hw;
      this.hudTexH = hh;
      this.hudQuadMat.map = tex;
      this.hudQuadMat.needsUpdate = true;
    }
    if (changed) {
      this.layoutRev += 1;
      this.onHudRenderNeeded?.();
    }
    return changed;
  }
  setSafeAreaSnapshot(snap) {
    this.safeSnapshot = snap;
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }
  /** 获取当前场景对称兜底或真实 safeArea */
  getSafeRect(scene) {
    const W = this.width;
    const H = this.height;
    const raw = this.safeSnapshot?.safeArea;
    if (raw && raw.right > raw.left && raw.bottom > raw.top) {
      return {
        left: Math.max(0, raw.left),
        top: Math.max(0, raw.top),
        right: Math.min(W, raw.right),
        bottom: Math.min(H, raw.bottom)
      };
    }
    if (scene === "detail") {
      return { left: W * 0.04, top: H * 0.09, right: W * 0.96, bottom: H * 0.95 };
    }
    return { left: W * 0.05, top: H * 0.11, right: W * 0.84, bottom: H * 0.82 };
  }
  /** 计算指定纵向区间内的水平居中对称安全带（避免被 Feed 右侧互动列连累整体左偏） */
  getCenteredBand(scene, yTop, yBottom, gap = 6) {
    const W = this.width;
    const safe = this.getSafeRect(scene);
    const cx = W * 0.5;
    let sL = safe.left;
    let sR = safe.right;
    const avoids = this.safeSnapshot?.avoidAreas || [];
    for (let i = 0; i < avoids.length; i++) {
      const a = avoids[i];
      if (!a || a.bottom + gap <= yTop || a.top - gap >= yBottom) continue;
      if (a.right + gap <= cx) sL = Math.max(sL, a.right + gap);
      else if (a.left - gap >= cx) sR = Math.min(sR, a.left - gap);
    }
    const half = Math.max(40, Math.min(cx - sL, sR - cx));
    return { left: cx - half, right: cx + half, width: half * 2, cx };
  }
  markHudTextureUpdated() {
    if (this.hudTex) this.hudTex.needsUpdate = true;
  }
  /**
   * 完整合成帧：先绘制原版真渲染器（3D 直渲或 2D 离屏纹理），再叠加顶层透明 HUD CanvasTexture
   */
  renderFrame(state) {
    if (this.contextLost) return;
    this.lastState = state;
    if (!this.stageRenderer) return;
    this.glRenderer.setViewport(0, 0, this.width, this.height);
    this.glRenderer.clear(true, true, true);
    if (this.currentTheme === "banquet3d") {
      this.stageRenderer.render(state);
      this.stageQuad.visible = false;
      this.hudQuad.visible = true;
      this.glRenderer.clearDepth();
      this.glRenderer.toneMapping = THREE.NoToneMapping;
      this.glRenderer.render(this.quadScene, this.quadCamera);
    } else {
      this.stageRenderer.render(state);
      const off = this.stageRenderer.getCanvas?.();
      if (off && off.width > 0 && off.height > 0) {
        if (!this.stageTex || this.stageTexW !== off.width || this.stageTexH !== off.height) {
          if (this.stageTex) this.stageTex.dispose();
          const tex = new THREE.CanvasTexture(off);
          tex.generateMipmaps = false;
          tex.minFilter = this.currentTheme === "pixel" ? THREE.NearestFilter : THREE.LinearFilter;
          tex.magFilter = this.currentTheme === "pixel" ? THREE.NearestFilter : THREE.LinearFilter;
          tex.colorSpace = THREE.SRGBColorSpace;
          this.stageTex = tex;
          this.stageTexW = off.width;
          this.stageTexH = off.height;
          this.stageQuadMat.map = tex;
          this.stageQuadMat.needsUpdate = true;
        } else {
          this.stageTex.needsUpdate = true;
        }
      }
      this.stageQuad.visible = true;
      this.hudQuad.visible = true;
      this.glRenderer.toneMapping = THREE.NoToneMapping;
      this.glRenderer.render(this.quadScene, this.quadCamera);
    }
  }
  getHudPixelSize() {
    return { w: this.hudTexW, h: this.hudTexH };
  }
  dispose() {
    if (this.stageRenderer) {
      this.stageRenderer.dispose();
      this.stageRenderer = null;
    }
    if (this.stageTex) {
      this.stageTex.dispose();
      this.stageTex = null;
    }
    if (this.hudTex) {
      this.hudTex.dispose();
      this.hudTex = null;
    }
    this.quadGeo.dispose();
    this.stageQuadMat.dispose();
    this.hudQuadMat.dispose();
    this.glRenderer.dispose();
  }
}
let sharedHost = null;
function getSharedHost() {
  if (!sharedHost) {
    sharedHost = new DouyinStageHost();
  }
  return sharedHost;
}
function disposeSharedHost() {
  if (sharedHost) {
    sharedHost.dispose();
    sharedHost = null;
  }
}
export {
  CanvasHud as C,
  OFFICIAL_RANKS as O,
  THEME_LIST as T,
  getBossRank as a,
  disposeSharedHost as d,
  getSharedHost as g
};
