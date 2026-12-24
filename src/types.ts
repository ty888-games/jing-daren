export type ThemeId = 'ink' | 'banquet3d' | 'pixel' | 'toy';

export type GameMode = 'career' | 'daily' | 'duel';

export type Phase =
  | 'title'
  | 'ready'
  | 'tease'
  | 'cue'
  | 'chant1'
  | 'chant2'
  | 'chant3'
  | 'success'
  | 'pardon'
  | 'gameover'
  | 'duel_over';

export type TempoKind = 'normal' | 'fast' | 'slow';

export type EventKind = 'none' | 'inspector' | 'emperor_disguise';

export type VesselKind = 'clay' | 'celadon' | 'porcelain' | 'jade' | 'bronze' | 'enamel' | 'dragon';

export type JudgeGrade = 'perfect' | 'good' | 'close' | 'high' | 'low' | 'draw' | 'p1win' | 'p2win';

export interface RankDef {
  id: number;
  grade: string;        // 如 "从九品"
  title: string;        // 如 "巡检"
  fullTitle: string;    // 如 "从九品·巡检"
  sleeveMain: string;   // 官袍主色
  sleeveDark: string;   // 阴影色
  sleeveTrim: string;   // 袖边镶色
  sleeveAccent: string; // 织锦纹饰色
  vessel: VesselKind;
  reactionDelay: number;    // 秒
  pressSpeed: number;       // cm/s
  feintChance: number;      // 心机假动作概率
  fakeHumbleChance: number; // 口蜜腹剑假谦让概率
  wobbleAmp: number;        // 微醺手抖幅度 cm
  tempo: TempoKind;
  linesIdle: string[];
  linesYield: string[];
  linesFeint: string[];
  linesWin: string[];
  linesLoseHigh: string[];
  linesLoseLow: string[];
}

export interface PlayerRankDef {
  minWins: number;
  grade: string;
  title: string;
  sleeveMain: string;
  sleeveDark: string;
  sleeveTrim: string;
  vessel: VesselKind;
}

export interface DepthZone {
  id: string;
  name: string;
  minCm: number;
  maxCm: number;
  endTitle: string;
  bgTop: string;
  bgMid: string;
  bgBot: string;
  accent: string;
  lanternColor: string;
  desc: string;
}

export interface AchievementDef {
  id: string;
  stamp: string;
  name: string;
  desc: string;
  rarity: 'common' | 'rare' | 'epic';
}

export interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: 'spark' | 'drop' | 'gold' | 'petal';
}

export interface SnapshotData {
  dataUrl: string;
  width: number;
  height: number;
}

export interface RenderState {
  mode: GameMode;
  phase: Phase;
  theme: ThemeId;
  time: number;
  round: number;
  wins: number;

  // 深度与位置（cm，向下为正）
  cameraDepthCm: number;
  playerDepthCm: number;
  playerVisualBounceCm: number; // 松手手腕弹性回弹视觉偏移
  bossDepthCm: number;
  bossWobbleCm: number;
  toleranceCm: number;

  // 丝滑转场与按压反馈
  bossEnterProgress: number;    // 0→1 新上官滑入
  bossExitProgress: number;     // 0→1 旧上官退场淡出
  pressSpeedNorm: number;       // 0..1 按压下降速度归一化
  pressX: number;               // 0..1 触摸点 X
  pressY: number;               // 0..1 触摸点 Y
  pressRipple: number;          // 0..1 触摸涟漪进度
  clinkRing: number;            // 0..1 碰杯光环扩散

  // 状态旗标
  isHoldingP1: boolean;
  isHoldingP2: boolean;
  inZone: boolean;
  inPerfectZone: boolean;
  tooLow: boolean;
  isTeasing: boolean;
  showFirstHint: boolean;
  playerTilt: number;       // 碰杯倾斜弧度
  bossTilt: number;
  liquidSloshPlayer: number;
  liquidSloshBoss: number;
  shakeIntensity: number;
  flashAlpha: number;
  flashColor: string;

  // 视觉层级与事件
  playerRank: PlayerRankDef;
  lobbyBestRank: PlayerRankDef;
  bossRank: RankDef;
  visualBossRank: RankDef;  // 微服私访揭晓前伪装用
  eventKind: EventKind;
  eventRevealed: boolean;
  bossSpeech: string;
  chantText: string;
  chantPulse: number;
  zone: DepthZone;
  judgeGrade: JudgeGrade | null;
  lastDiffCm: number;
  pardonCharge: number;     // 0~3
  hasPardon: boolean;
  pardonFlash: number;      // 救场特效进度 0~1

  // 双人模式专用
  duelP1Wins: number;
  duelP2Wins: number;
  duelBestOf: number;
  duelToleranceCm: number;
  duelMessage: string;

  // 粒子
  particles: SparkParticle[];
}

export interface EndSummary {
  mode: GameMode;
  depthCm: number;
  wins: number;
  maxRank: RankDef;
  zone: DepthZone;
  endTitle: string;
  reason: 'high' | 'low';
  diffCm: number;
  bossLine: string;
  isNewBest: boolean;
  bestDepthCm: number;
  dailySeed: string;
  newlyUnlocked: AchievementDef[];
  snapshotUrl: string;
  duelWinner?: 'p1' | 'p2';
  duelScore?: string;
}

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  shortLabel: string;
  desc: string;
}

export const THEME_LIST: ThemeMeta[] = [
  { id: 'ink', label: '工笔水墨', shortLabel: '水墨', desc: '宣纸印章 · 祥云金箔' },
  { id: 'banquet3d', label: '3D夜宴', shortLabel: '3D夜宴', desc: '暖调潮玩 · 纵深穿桌' },
  { id: 'pixel', label: '国潮像素', shortLabel: '像素', desc: '32位街机 · 霓虹金带' },
  { id: 'toy', label: 'TOY拼贴', shortLabel: 'TOY风', desc: '新粗野主义 · 复古窗口' },
];
