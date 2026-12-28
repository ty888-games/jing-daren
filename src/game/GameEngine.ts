import {
  AchievementDef,
  EndSummary,
  EventKind,
  GameMode,
  JudgeGrade,
  Phase,
  RankDef,
  RenderState,
  SparkParticle,
  ThemeId,
} from '../types';
import {
  ACHIEVEMENTS,
  loadUnlockedAchievements,
  saveUnlockedAchievements,
} from '../config/achievements';
import { getDepthZone } from '../config/depths';
import { EMPEROR_RANK, getBossRank, getPlayerRank } from '../config/ranks';
import { SoundEngine } from '../audio/SoundEngine';
import { getInitialDailySeed, getTodaySeed, SeededRng } from './rng';
import { platform } from '../platform/PlatformAdapter';

export const BEST_CAREER_KEY = 'guan_kanpai_best_career_v1';
export const BEST_DAILY_PREFIX = 'guan_kanpai_best_daily_v1_';

export interface EngineCallbacks {
  onStateChange: (state: RenderState) => void;
  onEnd: (summary: EndSummary) => void;
  captureSnapshot: () => string;
}

const TEASE_LINES = [
  '先压一压气势…',
  '莫拘束，来，试试',
  '这杯我先低半分',
  '急什么，喝着聊',
  '且看你沉得住否',
];
const CUE_LINES = [
  '来了！准备敬杯！',
  '满饮此杯，请！',
  '好！接稳了！',
];

export class GameEngine {
  private sound: SoundEngine;
  private cb: EngineCallbacks;

  private mode: GameMode = 'career';
  private theme: ThemeId = 'ink';
  private phase: Phase = 'title';
  private time = 0;
  private phaseTimer = 0;
  private round = 1;
  private wins = 0;
  private maxRank: RankDef = getBossRank(1);
  private dailySeed = getInitialDailySeed();
  private dailySeedOverride: string | null = null;
  private rng = new SeededRng();

  // 内存缓存最佳纪录（避免每帧同步读写 localStorage 造成卡顿）
  private cachedCareerBest = 0;
  private cachedDailyBest = 0;

  // 物理位置与平滑速度（cm，向下为正）
  private cameraDepthCm = 1;
  private cameraVel = 0;
  private playerDepthCm = 1;
  private playerVisualBounceCm = 0;
  private playerBounceVel = 0;
  private bossDepthCm = 1;
  private bossVel = 0;
  private bossWobbleCm = 0;
  private toleranceCm = 10.5;

  // 转场与触控反馈
  private bossEnterProgress = 1;
  private bossExitProgress = 0;
  private pressSpeedNorm = 0;
  private pressX = 0.5;
  private pressY = 0.72;
  private pressRipple = 0;
  private clinkRing = 0;
  private prevInZone = false;
  private prevInPerfect = false;
  private hasEverMoved = false;
  private lastZoneId = 'table';

  // 输入与长按/拖拽分离
  private isHoldingP1 = false;
  private isHoldingP2 = false;
  private holdTimeP1 = 0;
  private holdTimeP2 = 0;
  private dragActiveTimer = 0;
  private movedThisRoundP1 = false;

  // 表现状态
  private playerTilt = 0;
  private bossTilt = 0;
  private liquidSloshPlayer = 0;
  private liquidSloshBoss = 0;
  private shakeIntensity = 0;
  private flashAlpha = 0;
  private flashColor = '#ffe680';
  private particles: SparkParticle[] = [];

  // 上官 AI 与试探拉扯状态
  private bossRank: RankDef = getBossRank(1);
  private visualBossRank: RankDef = getBossRank(1);
  private eventKind: EventKind = 'none';
  private eventRevealed = false;
  private bossSpeech = '同僚客气，先请！';
  private chantText = '';
  private chantPulse = 0;
  private bossBelowTimer = 0;
  private bossTargetDepth = 1;
  private bossYieldCooldown = 0;
  private chant1PushDone = false;
  private chant2PushDone = false;
  private bossFakeHumbleActive = false;
  private bossFeintPlanned = false;
  private bossFeintDone = false;
  private bossFeintTimer = 0;
  private teasePullTimer = 0;
  private teasePullsLeft = 0;
  private chantDuration1 = 0.85;
  private chantDuration2 = 0.85;
  private chantDuration3 = 0.62;
  private bossWobblePhase = 0;

  // 判定与奖励
  private judgeGrade: JudgeGrade | null = null;
  private lastDiffCm = 0;
  private pardonCharge = 0;
  private hasPardon = false;
  private pardonFlash = 0;

  // 双人模式
  private duelP1Wins = 0;
  private duelP2Wins = 0;
  private duelBestOf = 3;
  private duelToleranceCm = 12.0;
  private duelMessage = '';

  // 成就
  private unlocked = loadUnlockedAchievements();
  private sessionNewUnlocked: AchievementDef[] = [];

  constructor(sound: SoundEngine, cb: EngineCallbacks) {
    this.sound = sound;
    this.cb = cb;
    this.reloadBestCaches();
  }

  reloadBestCaches(): void {
    const cVal = Number(platform.storageGet(BEST_CAREER_KEY) || '0');
    this.cachedCareerBest = Number.isFinite(cVal) ? cVal : 0;
    const dVal = Number(platform.storageGet(`${BEST_DAILY_PREFIX}${this.dailySeed}`) || '0');
    this.cachedDailyBest = Number.isFinite(dVal) ? dVal : 0;
    this.unlocked = loadUnlockedAchievements();
  }

  setTheme(theme: ThemeId): void {
    this.theme = theme;
    this.cb.onStateChange(this.getRenderState());
  }

  getTheme(): ThemeId { return this.theme; }
  getMode(): GameMode { return this.mode; }
  getPhase(): Phase { return this.phase; }
  getDailySeed(): string { return this.dailySeed; }

  setDailySeedOverride(seed: string | null): void {
    const cleaned = seed ? seed.trim().slice(0, 32) : '';
    this.dailySeedOverride = cleaned || null;
    if (this.dailySeedOverride) {
      this.dailySeed = this.dailySeedOverride;
      this.reloadBestCaches();
    }
  }

  getBestDepth(mode: GameMode = 'career'): number {
    return mode === 'daily' ? this.cachedDailyBest : this.cachedCareerBest;
  }

  private getLobbyBestRank() {
    const approxWins = Math.min(18, Math.floor(this.cachedCareerBest / 18));
    return getPlayerRank(approxWins);
  }

  private saveBestDepth(mode: GameMode, depthCm: number): boolean {
    const prev = this.getBestDepth(mode);
    const rounded = Math.round(depthCm * 10) / 10;
    if (rounded > prev) {
      if (mode === 'daily') this.cachedDailyBest = rounded;
      else this.cachedCareerBest = rounded;
      const key = mode === 'daily' ? `${BEST_DAILY_PREFIX}${this.dailySeed}` : BEST_CAREER_KEY;
      platform.storageSet(key, String(rounded));
      return true;
    }
    return false;
  }

  getUnlockedIds(): Set<string> {
    return new Set(this.unlocked);
  }

  private unlock(id: string): void {
    if (this.unlocked.has(id)) return;
    const def = ACHIEVEMENTS.find((a) => a.id === id);
    if (!def) return;
    this.unlocked.add(id);
    this.sessionNewUnlocked.push(def);
    saveUnlockedAchievements(this.unlocked);
  }

  startGame(mode: GameMode): void {
    this.sound.unlock();
    this.sound.playClick();
    this.mode = mode;
    if (mode === 'daily') {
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
    this.duelToleranceCm = 12.0;
    this.duelMessage = '';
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

  returnToTitle(): void {
    this.phase = 'title';
    this.isHoldingP1 = false;
    this.isHoldingP2 = false;
    this.holdTimeP1 = 0;
    this.holdTimeP2 = 0;
    this.dragActiveTimer = 0;
    this.pressSpeedNorm = 0;
    this.chantText = '';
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
    this.eventKind = 'none';
    this.eventRevealed = false;
    this.bossSpeech = '使不得，贤弟过谦了';
    this.judgeGrade = null;
    this.toleranceCm = 9.3;
    this.lastZoneId = 'table';
    this.sound.setSceneZone('table');
    this.cb.onStateChange(this.getRenderState());
  }

  setPointerPos(nx: number, ny: number): void {
    this.pressX = Math.max(0.05, Math.min(0.95, nx));
    this.pressY = Math.max(0.05, Math.min(0.95, ny));
  }

  setHoldingP1(down: boolean): void {
    if (this.phase === 'title' || this.phase === 'gameover' || this.phase === 'duel_over') {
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
  applyDragDelta(dyPx: number, stageHeightPx: number): void {
    if (dyPx <= 0 || stageHeightPx <= 1) return;
    if (
      this.phase !== 'ready' &&
      this.phase !== 'tease' &&
      this.phase !== 'cue' &&
      this.phase !== 'chant1' &&
      this.phase !== 'chant2' &&
      this.phase !== 'chant3'
    ) return;
    const cmDelta = Math.min(1.6, (dyPx / stageHeightPx) * 20);
    this.playerDepthCm += cmDelta;
    this.dragActiveTimer = 0.095; // 激活期间暂停自动长按下落，避免双重加速
    this.pressSpeedNorm = Math.min(1, cmDelta / 1.1);
    this.movedThisRoundP1 = true;
    this.hasEverMoved = true;
    this.liquidSloshPlayer = Math.min(1.3, this.liquidSloshPlayer + cmDelta * 0.22);
  }

  setHoldingP2(down: boolean): void {
    if (this.mode !== 'duel') return;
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

  private setupRound(isFirst = false): void {
    this.phase = 'ready';
    this.phaseTimer = this.mode === 'duel' ? 0.65 : isFirst ? 0.78 : 0.54;
    this.chantText = '';
    this.chantPulse = 0;
    this.judgeGrade = null;
    this.movedThisRoundP1 = false;
    this.bossBelowTimer = 0;
    this.bossYieldCooldown = 0;
    this.chant1PushDone = false;
    this.chant2PushDone = false;
    this.bossFeintDone = false;
    this.bossFeintTimer = 0;
    this.eventKind = 'none';
    this.eventRevealed = false;
    this.pardonFlash = 0;
    this.prevInZone = false;
    this.prevInPerfect = false;
    this.bossVel = 0;
    this.bossEnterProgress = 0;
    this.bossExitProgress = 0;

    if (this.mode === 'duel') {
      const base = Math.max(this.playerDepthCm, this.bossDepthCm);
      this.playerDepthCm = base;
      this.bossDepthCm = base;
      this.bossTargetDepth = base;
      this.bossWobbleCm = 0;
      this.duelToleranceCm = Math.max(6.0, 12.0 - (this.round - 1) * 1.4);
      this.toleranceCm = this.duelToleranceCm;
      this.bossRank = getBossRank(6);
      this.visualBossRank = this.bossRank;
      this.bossSpeech = '双方就位，待起杯！';
      this.chantDuration1 = this.rng.range(0.76, 0.92);
      this.chantDuration2 = this.rng.range(0.78, 0.98);
      this.chantDuration3 = 0.62;
      return;
    }

    // 丝滑承接：新上官在玩家略上方 0.8cm 平滑滑入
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
        this.eventKind = 'emperor_disguise';
        this.visualBossRank = getBossRank(1);
        this.bossRank = EMPEROR_RANK;
        this.bossSpeech = '卑职只是个小巡检…请！';
      } else if (roll < 0.19) {
        this.eventKind = 'inspector';
        tol = Math.max(4.6, tol * 0.82);
        this.bossSpeech = '钦差巡宴！接稳连升两级！';
      }
    }

    this.toleranceCm = Math.round(tol * 10) / 10;
    if (this.eventKind === 'none') {
      this.bossSpeech = this.rng.pick(this.bossRank.linesIdle);
    }

    // 随机试探拉扯参数（每轮 1~2 次主动慢压试探）
    this.teasePullsLeft = isFirst ? 1 : this.rng.next() < 0.65 ? 2 : 1;
    this.teasePullTimer = this.rng.range(0.55, 0.95);

    // 三拍性格节奏 + ±15% 随机人性波动
    const tempo = this.bossRank.tempo;
    const jitter1 = this.rng.range(0.88, 1.15);
    const jitter2 = this.rng.range(0.88, 1.16);
    if (tempo === 'fast') {
      this.chantDuration1 = 0.68 * jitter1;
      this.chantDuration2 = 0.72 * jitter2;
      this.chantDuration3 = 0.56;
    } else if (tempo === 'slow') {
      this.chantDuration1 = 0.88 * jitter1;
      this.chantDuration2 = 1.24 * jitter2;
      this.chantDuration3 = 0.62;
    } else {
      this.chantDuration1 = 0.82 * jitter1;
      this.chantDuration2 = 0.88 * jitter2;
      this.chantDuration3 = 0.60;
    }

    this.bossFakeHumbleActive = this.rng.next() < this.bossRank.fakeHumbleChance;
    this.bossFeintPlanned = this.rng.next() < this.bossRank.feintChance;
    this.bossFeintTimer = this.rng.range(0.28, 0.62);
  }

  update(rawDt: number): void {
    const dt = Math.min(0.05, Math.max(0.001, rawDt));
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

    // 手腕轻弹性回弹
    const bounceAcc = -this.playerVisualBounceCm * 140 - this.playerBounceVel * 18;
    this.playerBounceVel += bounceAcc * dt;
    this.playerVisualBounceCm += this.playerBounceVel * dt;

    if (this.phase !== 'success') {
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
      if (pt.kind === 'drop' || pt.kind === 'spark' || pt.kind === 'gold') {
        pt.vy += 1.45 * dt;
      }
    }

    const zone = getDepthZone(this.playerDepthCm);
    if (zone.id !== this.lastZoneId) {
      this.lastZoneId = zone.id;
      this.sound.setSceneZone(zone.id);
    }

    if (this.phase === 'title') {
      this.bossWobbleCm = Math.sin(this.time * 1.2) * 0.35;
      this.playerDepthCm = 5.2 + Math.sin(this.time * 0.95) * 0.9;
      this.bossDepthCm = 1.2 + Math.sin(this.time * 1.15 + 0.8) * 0.3;
      this.cameraDepthCm = 2.0;
      this.pressSpeedNorm = 0;
      this.cb.onStateChange(this.getRenderState());
      return;
    }

    if (this.phase === 'success') {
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
        if (this.mode === 'duel') {
          if (this.duelP1Wins >= 2 || this.duelP2Wins >= 2) this.finishDuel();
          else { this.round++; this.setupRound(); }
        } else {
          this.setupRound();
        }
      }
      this.smoothCamera(dt);
      this.cb.onStateChange(this.getRenderState());
      return;
    }

    if (this.phase === 'pardon') {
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

    if (this.phase === 'gameover' || this.phase === 'duel_over') {
      this.pressSpeedNorm = 0;
      this.cb.onStateChange(this.getRenderState());
      return;
    }

    // 柔速可控压杯（拖拽活跃时不叠加长按自动加速）
    if (this.isHoldingP1 && this.dragActiveTimer <= 0) {
      this.holdTimeP1 += dt;
      const vel = 4.6 + Math.min(22, 16 * Math.pow(this.holdTimeP1, 1.25));
      this.playerDepthCm += vel * dt;
      this.pressSpeedNorm = Math.min(1, vel / 26);
      this.movedThisRoundP1 = true;
      this.hasEverMoved = true;
      this.liquidSloshPlayer = Math.min(1.35, this.liquidSloshPlayer + dt * 2.8);
      this.sound.playHoldTick(vel);
      if (this.rng.next() < 0.24) this.spawnDrop(0.30, 0.54);
    } else if (!this.isHoldingP1 && this.dragActiveTimer <= 0) {
      this.pressSpeedNorm *= Math.pow(0.015, dt);
    }

    if (this.mode === 'duel' && this.isHoldingP2) {
      this.holdTimeP2 += dt;
      const vel = 4.6 + Math.min(22, 16 * Math.pow(this.holdTimeP2, 1.25));
      this.bossDepthCm += vel * dt;
      this.liquidSloshBoss = Math.min(1.35, this.liquidSloshBoss + dt * 2.8);
      this.sound.playHoldTick(vel);
      if (this.rng.next() < 0.24) this.spawnDrop(0.70, 0.54);
    }

    if (this.mode !== 'duel') {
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

    // 两段式随机节奏：ready → tease（随机拉扯）→ cue（起势预警）→ 敬 → 大 → 人！
    this.phaseTimer -= dt;
    if (this.phaseTimer <= 0) {
      if (this.phase === 'ready') {
        this.phase = 'tease';
        this.phaseTimer = this.mode === 'duel'
          ? this.rng.range(1.2, 2.2)
          : this.round === 1
          ? this.rng.range(1.8, 2.6)
          : this.rng.range(1.9, 3.6);
        this.chantText = '';
        if (this.mode !== 'duel' && this.eventKind === 'none') {
          this.bossSpeech = this.rng.pick(TEASE_LINES);
        }
      } else if (this.phase === 'tease') {
        this.phase = 'cue';
        this.phaseTimer = 0.36;
        this.chantText = '起杯!';
        this.chantPulse = 0.7;
        this.sound.playCue();
        if (this.mode !== 'duel') {
          this.bossSpeech = this.rng.pick(CUE_LINES);
        }
      } else if (this.phase === 'cue') {
        this.phase = 'chant1';
        this.phaseTimer = this.chantDuration1;
        this.chantText = '敬';
        this.chantPulse = 1.0;
        this.sound.playDrum(1);
      } else if (this.phase === 'chant1') {
        this.phase = 'chant2';
        this.phaseTimer = this.chantDuration2;
        this.chantText = this.bossRank.tempo === 'slow' ? '大——' : '大';
        this.chantPulse = 1.0;
        this.sound.playDrum(2);
        if (this.eventKind === 'emperor_disguise' && !this.eventRevealed) {
          this.eventRevealed = true;
          this.visualBossRank = EMPEROR_RANK;
          this.bossSpeech = '朕微服私访，岂敢敷衍！';
          this.flashAlpha = 0.22;
          this.flashColor = '#ffd84d';
          this.shakeIntensity = 7;
          this.sound.playFeint();
          this.spawnBurst(0.66, 0.52, '#ffd84d', 18, 'gold');
        }
        if (this.bossFakeHumbleActive && this.mode !== 'duel') {
          this.bossFakeHumbleActive = false;
          this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2.2, 3.8));
          this.bossSpeech = '岂敢岂敢，还是老夫低些！';
          this.sound.playFeint();
        }
      } else if (this.phase === 'chant2') {
        this.phase = 'chant3';
        this.phaseTimer = this.chantDuration3;
        this.chantText = '人！';
        this.chantPulse = 1.25;
        this.sound.playDrum(3);
      } else if (this.phase === 'chant3') {
        this.evaluateRound();
      }
    }

    this.smoothCamera(dt);
    this.cb.onStateChange(this.getRenderState());
  }

  /** 弹簧阻尼上官 AI + 试探期随机慢压拉扯 */
  private updateBossAI(dt: number): void {
    const wobAmp = this.playerDepthCm > 120 ? Math.max(this.bossRank.wobbleAmp, 0.55) : this.bossRank.wobbleAmp;
    if (wobAmp > 0) {
      this.bossWobblePhase += dt * (2.2 + Math.min(1.4, this.round * 0.08));
      this.bossWobbleCm = Math.sin(this.bossWobblePhase) * wobAmp;
    } else {
      this.bossWobbleCm = 0;
    }

    // 第三拍最后 0.34s 彻底刹停，留足公平反应窗口
    const locked = this.phase === 'chant3' && this.phaseTimer < 0.34;
    if (locked) {
      this.bossVel *= Math.pow(0.004, dt);
      return;
    }

    if (this.bossYieldCooldown > 0) {
      this.bossYieldCooldown = Math.max(0, this.bossYieldCooldown - dt);
    }

    // 推杯试探期：主动做 1~2 次随机试探性慢压下拉
    if (this.phase === 'tease' && this.teasePullsLeft > 0) {
      this.teasePullTimer -= dt;
      if (this.teasePullTimer <= 0) {
        this.teasePullsLeft--;
        this.teasePullTimer = this.rng.range(0.75, 1.35);
        const pullCm = this.rng.range(2.4, 5.8);
        this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm - 1.5)) + pullCm;
        this.bossSpeech = this.rng.pick(TEASE_LINES);
      }
    }

    // 假谦让前期按兵不动
    const allowYield = !(this.bossFakeHumbleActive && (this.phase === 'ready' || this.phase === 'tease' || this.phase === 'cue' || this.phase === 'chant1'));

    if (allowYield) {
      // 持续动态跟压：只要玩家压到上官下方，冷却结束就再次反压拉扯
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

      // 「敬」拍主动发力下压，保证喊「敬！」时酒杯必在动
      if (this.phase === 'chant1' && !this.chant1PushDone && this.phaseTimer < this.chantDuration1 * 0.85) {
        this.chant1PushDone = true;
        this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2.2, 4.2));
        this.bossSpeech = this.rng.pick(this.bossRank.linesYield);
      }

      // 「大」拍二次发力逼迫微调（首轮即有 >=60% 概率触发，若玩家已在带内则必追压）
      if (this.phase === 'chant2' && !this.chant2PushDone && this.phaseTimer < this.chantDuration2 * 0.65) {
        this.chant2PushDone = true;
        const playerDiff = this.playerDepthCm - (this.bossDepthCm + this.bossWobbleCm);
        const nearOrInZone = playerDiff > -1.2 && playerDiff <= this.toleranceCm;
        const pushChance = Math.max(0.60, 0.55 + this.bossRank.id * 0.025);
        if (nearOrInZone || this.rng.next() < pushChance) {
          this.bossTargetDepth = Math.max(this.bossTargetDepth, Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(2.0, 4.4));
          this.bossSpeech = this.rng.pick(this.bossRank.linesYield);
        }
      }

      // 心机假动作
      if (this.bossFeintPlanned && !this.bossFeintDone && this.phase === 'chant2') {
        this.bossFeintTimer -= dt;
        if (this.bossFeintTimer <= 0) {
          this.bossFeintDone = true;
          this.bossTargetDepth = Math.max(this.bossDepthCm, this.playerDepthCm) + this.rng.range(3.8, 6.0);
          this.bossSpeech = this.rng.pick(this.bossRank.linesFeint);
          this.sound.playFeint();
          this.shakeIntensity = 3.2;
        }
      }
    }

    // 弹簧阻尼柔和跟踪（喊三拍期间更紧凑有力，试探期更慢更有呼吸感）
    const diff = this.bossTargetDepth - this.bossDepthCm;
    if (Math.abs(diff) > 0.02 || Math.abs(this.bossVel) > 0.04) {
      const isTease = this.phase === 'tease';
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

  private evaluateRound(): void {
    this.isHoldingP1 = false;
    this.isHoldingP2 = false;
    this.holdTimeP1 = 0;
    this.holdTimeP2 = 0;
    this.dragActiveTimer = 0;

    if (this.mode === 'duel') {
      this.evaluateDuelRound();
      return;
    }

    const effBoss = this.bossDepthCm + this.bossWobbleCm;
    const diff = this.playerDepthCm - effBoss;
    this.lastDiffCm = Math.round(diff * 10) / 10;

    if (diff > 0.1 && diff <= this.toleranceCm) {
      const isPerfect = diff <= Math.min(2.3, this.toleranceCm * 0.28);
      const isClose = diff >= this.toleranceCm * 0.8;
      this.judgeGrade = isPerfect ? 'perfect' : isClose ? 'close' : 'good';
      this.wins++;
      this.sound.playClink(isPerfect);
      this.shakeIntensity = isPerfect ? 7 : 4;
      this.flashAlpha = isPerfect ? 0.15 : 0.08;
      this.flashColor = '#ffd859';
      this.clinkRing = 1.0;
      this.spawnBurst(0.5, 0.52, isPerfect ? '#ffd84d' : '#fff0a6', isPerfect ? 26 : 16, 'gold');

      this.unlock('first_toast');
      if (this.playerDepthCm >= 40) this.unlock('under_table');
      if (this.playerDepthCm >= 120) this.unlock('cellar_reach');
      if (this.playerDepthCm >= 650) this.unlock('underworld_reach');
      if (this.bossRank.id === 19 && this.eventKind !== 'emperor_disguise') this.unlock('beat_emperor');
      if (this.eventKind === 'emperor_disguise') {
        this.unlock('emperor_disguise');
        this.playerDepthCm += 25;
        this.bossSpeech = '好胆识！赏深二十五寸！';
        this.round++;
      } else if (this.eventKind === 'inspector') {
        this.unlock('inspector_win');
        this.round += 2;
        this.bossSpeech = '钦差大悦，破格连升两级！';
      } else {
        this.round++;
        this.bossSpeech = this.rng.pick(this.bossRank.linesWin);
      }

      if (isPerfect && !this.hasPardon) {
        this.pardonCharge++;
        if (this.pardonCharge >= 3) {
          this.pardonCharge = 0;
          this.hasPardon = true;
          this.unlock('perfect_3');
          this.sound.playPromote();
          this.chantText = '赐免罪金牌!';
        } else {
          this.chantText = '绝妙！';
        }
      } else {
        this.chantText = isPerfect ? '绝妙！' : isClose ? '好险！' : '锵！';
        if (this.wins % 2 === 0) this.sound.playPromote();
      }

      this.chantPulse = 1.35;
      this.phase = 'success';
      this.phaseTimer = 1.15;
      return;
    }

    const isHigh = diff <= 0.1;
    if (this.hasPardon) {
      this.hasPardon = false;
      this.pardonFlash = 1.0;
      this.unlock('pardon_used');
      this.sound.playPardon();
      this.shakeIntensity = 7;
      this.flashAlpha = 0.20;
      this.flashColor = '#ffd24d';
      this.clinkRing = 1.0;
      this.chantText = '免罪金牌!';
      this.chantPulse = 1.4;
      this.bossSpeech = '罚酒三杯，下不为例！';
      this.spawnBurst(0.5, 0.45, '#ffd859', 28, 'gold');
      this.phase = 'pardon';
      this.phaseTimer = 1.6;
      return;
    }

    this.judgeGrade = isHigh ? 'high' : 'low';
    this.chantText = isHigh ? '大不敬！' : '落空！';
    this.chantPulse = 1.45;
    this.shakeIntensity = 12;
    this.flashAlpha = 0.24;
    this.flashColor = isHigh ? '#e0392d' : '#5889a8';
    if (isHigh) {
      this.sound.playFailHigh();
      this.unlock('high_miss');
      if (this.round === 1 && !this.movedThisRoundP1) this.unlock('rookie_freeze');
    } else {
      this.sound.playFailLow();
      this.unlock('low_miss');
    }

    const line = this.rng.pick(isHigh ? this.bossRank.linesLoseHigh : this.bossRank.linesLoseLow);
    this.bossSpeech = line;
    this.phase = 'gameover';

    this.cb.onStateChange(this.getRenderState());
    const snapshotUrl = this.cb.captureSnapshot();
    const zone = getDepthZone(this.playerDepthCm);
    const isNewBest = this.saveBestDepth(this.mode, this.playerDepthCm);
    const endTitle = this.getSpecialEndTitle(zone.endTitle, isHigh);

    const summary: EndSummary = {
      mode: this.mode,
      depthCm: Math.round(this.playerDepthCm * 10) / 10,
      wins: this.wins,
      maxRank: this.maxRank,
      zone,
      endTitle,
      reason: isHigh ? 'high' : 'low',
      diffCm: Math.round(Math.abs(diff) * 10) / 10,
      bossLine: line,
      isNewBest,
      bestDepthCm: this.getBestDepth(this.mode),
      dailySeed: this.dailySeed,
      newlyUnlocked: [...this.sessionNewUnlocked],
      snapshotUrl,
    };

    window.setTimeout(() => {
      if (this.phase === 'gameover') this.cb.onEnd(summary);
    }, 520);
  }

  private getSpecialEndTitle(zoneTitle: string, isHigh: boolean): string {
    if (this.bossRank.id === 19 && isHigh) return '【推出午门者】';
    if (this.round === 1 && !this.movedThisRoundP1 && isHigh) return '【初席愣头青】';
    if (this.playerDepthCm >= 40 && this.playerDepthCm < 120 && !isHigh) return '【桌底寻鞋客】';
    return zoneTitle;
  }

  private evaluateDuelRound(): void {
    const gap = this.playerDepthCm - this.bossDepthCm;
    const absGap = Math.abs(gap);
    this.lastDiffCm = Math.round(absGap * 10) / 10;

    if (absGap < 0.35) {
      this.judgeGrade = 'draw';
      this.chantText = '平手!';
      this.duelMessage = '分毫不差，再来一回合！';
      this.sound.playClink(false);
    } else if (absGap <= this.duelToleranceCm) {
      if (gap > 0) {
        this.duelP1Wins++;
        this.judgeGrade = 'p1win';
        this.chantText = '下席胜!';
        this.duelMessage = `下席低 ${this.lastDiffCm}cm，礼数绝佳！`;
      } else {
        this.duelP2Wins++;
        this.judgeGrade = 'p2win';
        this.chantText = '上席胜!';
        this.duelMessage = `上席低 ${this.lastDiffCm}cm，压制成功！`;
      }
      this.clinkRing = 1.0;
      this.sound.playClink(true);
      this.spawnBurst(0.5, 0.5, '#ffd84d', 22, 'gold');
    } else {
      if (gap > 0) {
        this.duelP2Wins++;
        this.judgeGrade = 'p2win';
        this.chantText = '下席落空!';
        this.duelMessage = `下席钻桌底 ${this.lastDiffCm}cm，上席赢！`;
      } else {
        this.duelP1Wins++;
        this.judgeGrade = 'p1win';
        this.chantText = '上席落空!';
        this.duelMessage = `上席钻桌底 ${this.lastDiffCm}cm，下席赢！`;
      }
      this.sound.playFailLow();
    }

    this.chantPulse = 1.3;
    this.shakeIntensity = 6;
    this.phase = 'success';
    this.phaseTimer = 1.45;
  }

  private finishDuel(): void {
    this.phase = 'duel_over';
    const p1Win = this.duelP1Wins > this.duelP2Wins;
    this.chantText = p1Win ? '下席称尊!' : '上席称尊!';
    this.sound.playPromote();
    this.cb.onStateChange(this.getRenderState());
    const snapshotUrl = this.cb.captureSnapshot();
    const zone = getDepthZone(Math.max(this.playerDepthCm, this.bossDepthCm));
    const summary: EndSummary = {
      mode: 'duel',
      depthCm: Math.round(Math.max(this.playerDepthCm, this.bossDepthCm) * 10) / 10,
      wins: Math.max(this.duelP1Wins, this.duelP2Wins),
      maxRank: this.bossRank,
      zone,
      endTitle: p1Win ? '【下席酒桌霸主】' : '【上席酒桌霸主】',
      reason: 'high',
      diffCm: this.lastDiffCm,
      bossLine: `${p1Win ? '下席' : '上席'}以 ${this.duelP1Wins} : ${this.duelP2Wins} 赢得本局！`,
      isNewBest: false,
      bestDepthCm: this.cachedCareerBest,
      dailySeed: this.dailySeed,
      newlyUnlocked: [],
      snapshotUrl,
      duelWinner: p1Win ? 'p1' : 'p2',
      duelScore: `${this.duelP1Wins} : ${this.duelP2Wins}`,
    };
    this.cb.onEnd(summary);
  }

  private smoothCamera(dt: number): void {
    const target = Math.max(1, (this.playerDepthCm + this.bossDepthCm) * 0.5 - 1.5);
    const omega = 5.4;
    const x = omega * dt;
    const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = this.cameraDepthCm - target;
    const temp = (this.cameraVel + omega * change) * dt;
    this.cameraVel = (this.cameraVel - omega * temp) * exp;
    this.cameraDepthCm = target + (change + temp) * exp;
  }

  private spawnDrop(nx: number, ny: number): void {
    if (this.particles.length > 52) return;
    this.particles.push({
      x: nx + (Math.random() - 0.5) * 0.08,
      y: ny,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.22 - Math.random() * 0.16,
      life: 0.45,
      maxLife: 0.45,
      size: 2.5 + Math.random() * 2.5,
      color: '#ffdf75',
      kind: 'drop',
    });
  }

  private spawnBurst(nx: number, ny: number, color: string, count: number, kind: SparkParticle['kind']): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 0.22 + Math.random() * 0.50;
      this.particles.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.16,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
        size: 3 + Math.random() * 4.5,
        color,
        kind,
      });
    }
  }

  getRenderState(): RenderState {
    const effBoss = this.bossDepthCm + this.bossWobbleCm;
    const diff = this.playerDepthCm - effBoss;
    const inZone = diff > 0.1 && diff <= this.toleranceCm;
    const inPerfectZone = inZone && diff <= Math.min(2.3, this.toleranceCm * 0.28);
    const tooLow = diff > this.toleranceCm;
    const isTeasing = this.phase === 'tease' || this.phase === 'cue';
    const showFirstHint =
      this.mode !== 'duel' &&
      this.round === 1 &&
      !this.hasEverMoved &&
      (this.phase === 'ready' || this.phase === 'tease' || this.phase === 'cue' || this.phase === 'chant1');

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
      particles: this.particles,
    };
  }
}
