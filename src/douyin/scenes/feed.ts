import { getBossRank } from '../../config/ranks';
import { RenderState, SparkParticle, ThemeId } from '../../types';
import { CanvasHud } from '../CanvasHud';
import { DouyinStageHost, getSharedHost } from '../stageHost';

export interface SceneController {
  mount(host: DouyinStageHost): void;
  unmount(): void;
  onLayout(): void;
  cancelPress(): void;
  update(dt: number): boolean;
  render(): void;
  onPointer(type: string, x: number, y: number, e: PointerEvent): string | void;
}

const TAP_SLOP = 22;
const TAP_TIME = 750;

export function createScene(): SceneController {
  let host: DouyinStageHost | null = null;
  let hud: CanvasHud | null = null;
  let hudDirty = true;
  let lastLayoutRev = -1;

  let press: { id: number; x: number; y: number; time: number; moved: boolean; hitId: string; payload?: string } | null = null;
  let simTime = 0;
  let bossDepthCm = 14;
  let playerDepthCm = 10;
  let dropTargetCm = 19;
  let dropping = false;
  let clinkRing = 0;
  let shakeIntensity = 0;
  let flashAlpha = 0;
  let roundIdx = 1;
  let particles: SparkParticle[] = [];

  function spawnParticles(isPerfect: boolean): void {
    const col = isPerfect ? '#ffe678' : '#ffffff';
    const count = isPerfect ? 18 : 12;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const sp = 0.25 + Math.random() * 0.45;
      particles.push({
        x: 0.5,
        y: 0.52,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.15,
        life: 0.55,
        maxLife: 0.55,
        size: isPerfect ? 7 : 5,
        color: col,
        kind: isPerfect ? 'gold' : 'spark',
      });
    }
    if (particles.length > 36) particles.splice(0, particles.length - 36);
  }

  function buildFeedRenderState(h: DouyinStageHost): RenderState {
    const base = h.engine.getRenderState();
    const boss = getBossRank(roundIdx);
    return {
      ...base,
      mode: 'career',
      phase: 'ready',
      theme: h.getTheme(),
      time: simTime,
      round: roundIdx,
      wins: Math.max(base.wins, hud ? hud.feedClinks : 0),
      cameraDepthCm: Math.max(1, bossDepthCm - 2),
      playerDepthCm,
      playerVisualBounceCm: 0,
      bossDepthCm,
      bossWobbleCm: Math.sin(simTime * 1.4) * 1.4,
      toleranceCm: 9.8,
      bossEnterProgress: 1,
      bossExitProgress: 0,
      pressSpeedNorm: dropping ? 0.85 : 0.1,
      clinkRing,
      isHoldingP1: dropping,
      isHoldingP2: false,
      inZone: playerDepthCm > bossDepthCm && playerDepthCm <= bossDepthCm + 9.8,
      inPerfectZone: playerDepthCm > bossDepthCm + 1.0 && playerDepthCm <= bossDepthCm + 3.2,
      tooLow: playerDepthCm > bossDepthCm + 9.8,
      isTeasing: false,
      showFirstHint: false,
      playerTilt: dropping ? -0.1 : 0,
      bossTilt: Math.sin(simTime * 1.2) * 0.04,
      liquidSloshPlayer: dropping ? 0.8 : 0.12,
      liquidSloshBoss: 0.15,
      shakeIntensity,
      flashAlpha,
      flashColor: '#ffe680',
      bossRank: boss,
      visualBossRank: boss,
      chantText: '',
      chantPulse: 0,
      particles,
    };
  }

  function triggerFeedClink(h: DouyinStageHost): void {
    if (!hud) return;
    h.sound.unlock();
    const target = bossDepthCm + 4.8 + Math.sin(simTime * 2.1) * 1.2;
    dropTargetCm = Math.max(8, Math.min(36, target));
    dropping = true;
    clinkRing = 1;
    flashAlpha = 0.25;
    hud.feedClinks += 1;
    const isPerfect = Math.abs(dropTargetCm - (bossDepthCm + 4.8)) < 0.7;
    const boss = getBossRank(roundIdx);
    roundIdx += 1;
    hud.feedBanner = isPerfect ? `绝妙！${boss.title}拜服` : `得礼！敬过${boss.fullTitle}`;
    hud.feedBannerTimer = 1.6;
    shakeIntensity = isPerfect ? 6 : 3;
    spawnParticles(isPerfect);
    h.sound.playClink(isPerfect);
    h.sound.vibrate(isPerfect ? 40 : 20);
    hudDirty = true;
  }

  return {
    mount(h) {
      host = h;
      host.activeSceneName = 'feed';
      host.activeModal = 'none';
      hud = new CanvasHud(host);
      hudDirty = true;
      lastLayoutRev = -1;
      press = null;
      particles = [];
    },

    unmount() {
      press = null;
      particles = [];
      hud = null;
      host = null;
    },

    onLayout() {
      press = null;
      hudDirty = true;
    },

    cancelPress() {
      press = null;
    },

    update(dt) {
      simTime += dt;
      bossDepthCm = 14 + Math.sin(simTime * 1.35) * 4.2;
      if (dropping) {
        playerDepthCm += (dropTargetCm - playerDepthCm) * Math.min(1, dt * 16);
        if (Math.abs(playerDepthCm - dropTargetCm) < 0.4) dropping = false;
      } else {
        const rest = 12 + Math.sin(simTime * 1.1 + 0.7) * 2.5;
        playerDepthCm += (rest - playerDepthCm) * Math.min(1, dt * 5);
      }
      if (clinkRing > 0) clinkRing = Math.max(0, clinkRing - dt * 2.4);
      if (shakeIntensity > 0) shakeIntensity = Math.max(0, shakeIntensity - dt * 22);
      if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 1.8);
      if (hud && hud.feedBannerTimer > 0) {
        hud.feedBannerTimer -= dt;
        if (hud.feedBannerTimer <= 0) {
          hud.feedBanner = '轻点酒杯，再敬下一位大人';
          hudDirty = true;
        }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 1.2 * dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }
      return true;
    },

    render() {
      const h = host || getSharedHost();
      if (!hud) return;
      const state = buildFeedRenderState(h);
      if (hudDirty || lastLayoutRev !== h.layoutRev) {
        hudDirty = false;
        lastLayoutRev = h.layoutRev;
        hud.drawFeed(state);
      }
      h.renderFrame(state);
    },

    onPointer(type, x, y, e) {
      if (!host || !hud) return;
      if (type === 'pointerdown') {
        const hit = hud.hitTest(x, y);
        if (hit) {
          press = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, moved: false, hitId: hit.id, payload: hit.payload };
        }
        return;
      }
      if (!press || e.pointerId !== press.id) return;
      if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) > TAP_SLOP) {
        press.moved = true;
      }
      let result: string | undefined;
      if (type === 'pointerup' && !press.moved && e.timeStamp - press.time <= TAP_TIME) {
        if (press.hitId === 'theme' && press.payload) {
          host.sound.unlock();
          host.sound.playClick();
          host.switchTheme(press.payload as ThemeId, true);
          hudDirty = true;
        } else if (press.hitId === 'enter-detail') {
          host.sound.unlock();
          host.sound.playClick();
          result = 'enter-detail';
        } else if (press.hitId === 'feed-clink') {
          triggerFeedClink(host);
        }
      }
      if (type === 'pointerup' || type === 'pointercancel') {
        press = null;
      }
      return result;
    },
  };
}
