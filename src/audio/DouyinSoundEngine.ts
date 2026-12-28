import { platform } from '../platform/PlatformAdapter';

interface PooledTrack {
  play(restart?: boolean): void;
  pause(): void;
}

interface DyAudioCtx {
  src: string;
  loop: boolean;
  volume: number;
  seek?: (pos: number) => void;
  play: () => void;
  pause: () => void;
  destroy?: () => void;
}

interface DyAudioGlobal {
  createInnerAudioContext?: () => DyAudioCtx;
  onAudioInterruptionBegin?: (fn: () => void) => void;
  onAudioInterruptionEnd?: (fn: () => void) => void;
}

const SFX_PATHS: Record<string, string> = {
  click: 'assets/audio/click.mp3',
  cue: 'assets/audio/cue.mp3',
  beat: 'assets/audio/beat.mp3',
  clink_good: 'assets/audio/clink_good.mp3',
  clink_perfect: 'assets/audio/clink_perfect.mp3',
  promote: 'assets/audio/promote.mp3',
  fail: 'assets/audio/fail.mp3',
};

const BGM_PATH = 'assets/audio/bgm.mp3';

function getDy(): DyAudioGlobal | null {
  const w = window as unknown as { dy?: DyAudioGlobal };
  return w.dy ?? null;
}

function createSlot(src: string, loop: boolean, volume: number): PooledTrack {
  const dyApi = getDy();
  if (dyApi && typeof dyApi.createInnerAudioContext === 'function') {
    try {
      const ctx = dyApi.createInnerAudioContext();
      ctx.src = src;
      ctx.loop = loop;
      ctx.volume = volume;
      return {
        play(restart = true) {
          try {
            if (restart && typeof ctx.seek === 'function') ctx.seek(0);
            ctx.play();
          } catch {
            // 忽略
          }
        },
        pause() {
          try { ctx.pause(); } catch { /* 忽略 */ }
        },
      };
    } catch {
      // 回退 HTML Audio
    }
  }
  if (typeof Audio === 'function') {
    try {
      const el = new Audio(src);
      el.loop = loop;
      el.volume = volume;
      el.preload = 'auto';
      return {
        play(restart = true) {
          try {
            if (restart) el.pause();
            const p = el.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch {
            // 忽略
          }
        },
        pause() {
          try { el.pause(); } catch { /* 忽略 */ }
        },
      };
    } catch {
      // 忽略
    }
  }
  return { play() {}, pause() {} };
}

/**
 * 抖音小站离线 MP3 对象池化音效引擎（接口与原版 SoundEngine 100% 一致）
 * 零 Web Audio 合成 API、零 speechSynthesis、固定 2 槽位复播池（杜绝 perf.audio-unpooled-new）
 */
export class SoundEngine {
  private enabled = true;
  private voiceEnabled = false;
  private paused = false;
  private initialized = false;
  private lastTickAt = 0;
  private pools: Record<string, PooledTrack[]> = {};
  private poolIdx: Record<string, number> = {};
  private bgm: PooledTrack | null = null;

  constructor() {
    this.syncFromStorage();
  }

  syncFromStorage(): void {
    if (platform.storageGet('jing_daren_sound') === '0') this.enabled = false;
    else if (platform.storageGet('jing_daren_sound') === '1') this.enabled = true;
    this.voiceEnabled = false;
  }

  isEnabled(): boolean { return this.enabled; }
  isVoiceEnabled(): boolean { return this.voiceEnabled; }

  toggle(): boolean {
    this.enabled = !this.enabled;
    platform.storageSet('jing_daren_sound', this.enabled ? '1' : '0');
    if (this.enabled) {
      this.unlock();
      this.playClick();
    } else if (this.bgm) {
      this.bgm.pause();
    }
    return this.enabled;
  }

  toggleVoice(): boolean {
    this.voiceEnabled = false;
    return false;
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    if (!this.bgm) return;
    if (this.paused || !this.enabled) this.bgm.pause();
    else if (this.initialized) this.bgm.play(false);
  }

  private ensureInit(): void {
    if (this.initialized) return;
    this.initialized = true;
    for (const key of Object.keys(SFX_PATHS)) {
      const vol = key === 'click' ? 0.55 : key === 'beat' ? 0.72 : 0.8;
      // 固定 2 槽位池化，避免连续碰杯/鼓点裁断或每次 new Audio
      this.pools[key] = [
        createSlot(SFX_PATHS[key], false, vol),
        createSlot(SFX_PATHS[key], false, vol),
      ];
      this.poolIdx[key] = 0;
    }
    this.bgm = createSlot(BGM_PATH, true, 0.24);
    const dyApi = getDy();
    if (dyApi && typeof dyApi.onAudioInterruptionBegin === 'function') {
      dyApi.onAudioInterruptionBegin(() => this.bgm?.pause());
    }
    if (dyApi && typeof dyApi.onAudioInterruptionEnd === 'function') {
      dyApi.onAudioInterruptionEnd(() => {
        if (!this.paused && this.enabled) this.bgm?.play(false);
      });
    }
  }

  private playPool(key: string): void {
    if (!this.enabled || this.paused) return;
    this.ensureInit();
    const list = this.pools[key];
    if (!list || list.length === 0) return;
    const idx = this.poolIdx[key] % list.length;
    this.poolIdx[key] = idx + 1;
    list[idx].play(true);
  }

  unlock(): void {
    this.ensureInit();
    if (!this.paused && this.enabled && this.bgm) {
      this.bgm.play(false);
    }
  }

  setSceneZone(_zoneId: string): void {}
  speak(_text: string, _rate = 1.15, _pitch = 0.92): void {}

  vibrate(pattern: number | number[]): void {
    if (!this.enabled) return;
    platform.vibrate(pattern);
  }

  playClick(): void { this.playPool('click'); }
  playCue(): void { this.playPool('cue'); }
  playDrum(_step: 1 | 2 | 3): void { this.playPool('beat'); }
  playPressDown(): void { this.playPool('click'); }
  playRelease(): void {}
  playHoldTick(_velocity: number): void {
    const now = performance.now();
    if (now - this.lastTickAt < 260) return;
    this.lastTickAt = now;
    this.playPool('click');
  }
  playEnterZone(isPerfect: boolean): void { this.playPool(isPerfect ? 'clink_perfect' : 'click'); }
  playClink(isPerfect: boolean): void { this.playPool(isPerfect ? 'clink_perfect' : 'clink_good'); }
  playPromote(): void { this.playPool('promote'); }
  playFailHigh(): void { this.playPool('fail'); }
  playFailLow(): void { this.playPool('fail'); }
  playPardon(): void { this.playPool('promote'); }
  playFeint(): void { this.playPool('cue'); }
}
