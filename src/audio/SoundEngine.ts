/** 纯 Web Audio API 古风场景音效引擎 + 五声古筝氛围乐 + 喊酒人声（零外部依赖） */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private enabled = true;
  private voiceEnabled = false;
  private lastTickAt = 0;
  private ambientTimer: number | null = null;
  private ambientStep = 0;
  private currentZoneId = 'table';

  constructor() {
    try {
      if (localStorage.getItem('jing_daren_sound') === '0') this.enabled = false;
      // 默认关闭原生 TTS 以避免主线程卡顿，用户可随时手动开启
      if (localStorage.getItem('jing_daren_voice') === '1') this.voiceEnabled = true;
    } catch {
      // 忽略
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem('jing_daren_sound', this.enabled ? '1' : '0');
    } catch {
      // 忽略
    }
    if (this.enabled) {
      this.unlock();
      this.playClick();
      this.startAmbient();
    } else {
      this.stopAmbient();
      this.cancelSpeech();
    }
    return this.enabled;
  }

  toggleVoice(): boolean {
    this.voiceEnabled = !this.voiceEnabled;
    try {
      localStorage.setItem('jing_daren_voice', this.voiceEnabled ? '1' : '0');
    } catch {
      // 忽略
    }
    if (!this.voiceEnabled) {
      this.cancelSpeech();
    } else if (this.enabled) {
      this.speak('人声已开', 1.15, 1.0);
    }
    return this.voiceEnabled;
  }

  unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.buildNoiseBuffer();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.enabled && this.ambientTimer === null && this.ctx) {
      this.startAmbient();
    }
  }

  setSceneZone(zoneId: string): void {
    this.currentZoneId = zoneId;
  }

  private buildNoiseBuffer(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.6);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuf = buf;
  }

  /** 柔和古风五声音阶拨弦氛围乐（随场景实时切换调式） */
  private startAmbient(): void {
    if (this.ambientTimer !== null) return;
    const playNote = () => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const z = this.currentZoneId;
      // 宫/商/羽 三套五声调式
      let scale: number[];
      let intervalMs = 1150;
      let vol = 0.022;
      if (z === 'underworld' || z === 'tomb') {
        scale = [220, 261.63, 293.66, 329.63, 392.0, 440]; // 神秘羽调
        intervalMs = 1550;
        vol = 0.018;
      } else if (z === 'cellar' || z === 'sewer') {
        scale = [293.66, 329.63, 392.0, 440.0, 523.25]; // 低沉商调
        intervalMs = 1320;
        vol = 0.019;
      } else {
        scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]; // 清雅宫调
        intervalMs = 1080;
        vol = 0.021;
      }

      const pattern = [0, 2, 3, 5, 4, 2, 1, 3];
      const idx = pattern[this.ambientStep % pattern.length] % scale.length;
      const freq = scale[idx] * (this.ambientStep % 16 >= 8 ? 1 : 0.5);
      this.pluckGuzheng(freq, vol, z === 'underworld' || z === 'tomb' ? 1.8 : 1.15);

      // 暗渠偶发水滴清音
      if ((z === 'sewer' || z === 'cellar') && this.ambientStep % 5 === 2) {
        this.playWaterDrop();
      }
      this.ambientStep++;
      this.ambientTimer = window.setTimeout(playNote, intervalMs);
    };
    this.ambientTimer = window.setTimeout(playNote, 500);
  }

  private stopAmbient(): void {
    if (this.ambientTimer !== null) {
      window.clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  /** 模拟古筝/琵琶拨弦音色（复合谐波 + 柔和低通衰减） */
  private pluckGuzheng(freq: number, volume: number, dur: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 5.2, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.1, now + dur * 0.7);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + dur);

    const g2 = ctx.createGain();
    g2.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(g2).connect(filter);
    filter.connect(gain).connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.05);
    osc2.stop(now + dur + 0.05);
  }

  private playWaterDrop(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(1480, now + 0.09);
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  /** 场景化中文喊酒人声（优雅降级，防堆积） */
  speak(text: string, rate = 1.15, pitch = 0.92): void {
    if (!this.enabled || !this.voiceEnabled) return;
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = rate;
      u.pitch = pitch;
      u.volume = 0.78;
      const voices = synth.getVoices();
      const zh = voices.find((v) => v.lang.toLowerCase().startsWith('zh-cn'))
        || voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
      if (zh) u.voice = zh;
      synth.speak(u);
    } catch {
      // 浏览器不支持时静默降级
    }
  }

  private cancelSpeech(): void {
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // 忽略
    }
  }

  vibrate(pattern: number | number[]): void {
    if (!this.enabled) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // 忽略
    }
  }

  /** 古风玉板按钮轻点声 */
  playClick(): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  /** 起势预警：清脆双响惊堂木/木鱼（从试探期切入「敬・大・人！」） */
  playCue(): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.11].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + offset;
      osc.frequency.setValueAtTime(idx === 0 ? 780 : 1040, t);
      osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 390 : 520, t + 0.055);
      gain.gain.setValueAtTime(idx === 0 ? 0.14 : 0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.075);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.085);
    });
    this.vibrate(14);
  }

  /** 堂鼓 + 惊堂木三拍 */
  playDrum(step: 1 | 2 | 3): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    // 鼓腔低频
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = step === 3 ? 168 : step === 2 ? 128 : 108;
    osc.frequency.setValueAtTime(base * 1.65, now);
    osc.frequency.exponentialRampToValueAtTime(base * 0.52, now + 0.19);
    gain.gain.setValueAtTime(step === 3 ? 0.36 : 0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (step === 3 ? 0.28 : 0.22));
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.30);

    // 鼓皮拍击瞬态噪声
    if (this.noiseBuf) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = step === 3 ? 1400 : 880;
      bp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(step === 3 ? 0.18 : 0.10, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
      n.connect(bp).connect(ng).connect(ctx.destination);
      n.start(now);
      n.stop(now + 0.08);
    }

    // 惊堂木脆响
    const wood = ctx.createOscillator();
    const wg = ctx.createGain();
    wood.type = 'triangle';
    wood.frequency.setValueAtTime(step === 3 ? 980 : 680, now);
    wood.frequency.exponentialRampToValueAtTime(280, now + 0.045);
    wg.gain.setValueAtTime(step === 3 ? 0.16 : 0.09, now);
    wg.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
    wood.connect(wg).connect(ctx.destination);
    wood.start(now);
    wood.stop(now + 0.06);

    // 同步喊酒人声
    if (step === 1) this.speak('敬', 1.15, 0.90);
    if (step === 2) this.speak('大', 1.05, 0.95);
    if (step === 3) this.speak('人！', 1.30, 1.10);
  }

  /** 按下瞬间袖袍拂动与酒液微晃 */
  playPressDown(): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    if (this.noiseBuf) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(520, now);
      lp.frequency.exponentialRampToValueAtTime(260, now + 0.09);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.065, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.10);
      n.connect(lp).connect(ng).connect(ctx.destination);
      n.start(now);
      n.stop(now + 0.11);
    }
    this.vibrate(10);
  }

  /** 松手顿音 */
  playRelease(): void {
    if (!this.enabled) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.05);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /** 长按下降时的细腻算盘珠刻度微音 */
  playHoldTick(velocity: number): void {
    if (!this.enabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTickAt < 85) return;
    this.lastTickAt = nowMs;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const f = 260 + Math.min(280, velocity * 4.2);
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.03);
    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.035);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  /** 刚滑入合法金带的清灵玉磬提示音 */
  playEnterZone(isPerfect: boolean): void {
    if (!this.enabled) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const f = isPerfect ? 1318.5 : 1046.5;
    osc.frequency.setValueAtTime(f, now);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.22);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
    this.vibrate(12);
  }

  /** 物理建模玉瓷碰杯（非谐波泛音 1 : 2.76 : 5.40）+ 绝妙古筝扫弦 */
  playClink(isPerfect: boolean): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    const base = isPerfect ? 1560 : 1380;
    const modes = [1, 2.76, 5.40];
    modes.forEach((m, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * m, now);
      gain.gain.setValueAtTime(0.14 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + (isPerfect ? 0.85 : 0.52) / (idx * 0.5 + 1));
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.92);
    });

    // 极短瓷器撞击瞬态
    if (this.noiseBuf) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 3200;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.14, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.025);
      n.connect(hp).connect(ng).connect(ctx.destination);
      n.start(now);
      n.stop(now + 0.03);
    }

    if (isPerfect) {
      // 古筝五声上行琶音
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        window.setTimeout(() => this.pluckGuzheng(f, 0.065, 0.75), 40 + i * 50);
      });
      this.speak('绝妙！', 1.25, 1.15);
    }
    this.vibrate(isPerfect ? [22, 20, 38] : 22);
  }

  /** 升官编磬 */
  playPromote(): void {
    if (!this.enabled) return;
    this.unlock();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      window.setTimeout(() => this.pluckGuzheng(n, 0.075, 0.8), i * 65);
    });
  }

  /** 大不敬：戏曲大铜锣 + 惊堂木重拍 */
  playFailHigh(): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    [164, 219, 287, 369].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(f * 1.04, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.86, now + 0.75);
      gain.gain.setValueAtTime(0.065 / (idx * 0.4 + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.78);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.82);
    });
    if (this.noiseBuf) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 650;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.18, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);
      n.connect(bp).connect(ng).connect(ctx.destination);
      n.start(now);
      n.stop(now + 0.4);
    }
    this.speak('大不敬！', 1.05, 0.72);
    this.vibrate([85, 35, 130]);
  }

  /** 落空：滑稽竹笛急坠 + 闷声撞桌底 */
  playFailLow(): void {
    if (!this.enabled) return;
    this.unlock();
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.52);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.58);
    this.speak('落空啦！', 1.15, 1.05);
    this.vibrate([55, 45, 95]);
  }

  /** 免罪金牌救场钟声 */
  playPardon(): void {
    if (!this.enabled) return;
    this.unlock();
    [440, 587.33, 880, 1174.66].forEach((f, i) => {
      window.setTimeout(() => this.pluckGuzheng(f, 0.10, 1.15), i * 85);
    });
    this.speak('免罪金牌！', 1.10, 1.0);
    this.vibrate([40, 30, 40, 30, 70]);
  }

  /** 微服私访/假动作提示音 */
  playFeint(): void {
    if (!this.enabled) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.12);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.16);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }
}
