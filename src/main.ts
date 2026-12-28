import './styles/base.css';
import './styles/themes.css';
import { SoundEngine } from './audio/SoundEngine';
import { ACHIEVEMENTS_STORAGE_KEY } from './config/achievements';
import { BEST_CAREER_KEY, BEST_DAILY_PREFIX, GameEngine } from './game/GameEngine';
import { getInitialDailySeed } from './game/rng';
import { platform } from './platform/PlatformAdapter';
import { xhsSocial } from './platform/XhsSocialService';
import { Banquet3DRenderer } from './renderers/Banquet3DRenderer';
import { InkRenderer } from './renderers/InkRenderer';
import { PixelRenderer } from './renderers/PixelRenderer';
import { StageRenderer } from './renderers/StageRenderer';
import { ToyRenderer } from './renderers/ToyRenderer';
import { ThemeId } from './types';
import { HudController } from './ui/HudController';

const THEME_STORAGE_KEY = 'jing_daren_theme_v1';

function loadInitialTheme(): ThemeId {
  const saved = platform.storageGet(THEME_STORAGE_KEY);
  if (saved === 'ink' || saved === 'banquet3d' || saved === 'pixel' || saved === 'toy') {
    return saved;
  }
  return 'ink';
}

function createRenderer(theme: ThemeId, container: HTMLElement): StageRenderer {
  switch (theme) {
    case 'banquet3d': return new Banquet3DRenderer(container);
    case 'pixel': return new PixelRenderer(container);
    case 'toy': return new ToyRenderer(container);
    case 'ink':
    default: return new InkRenderer(container);
  }
}

async function bootstrap(): Promise<void> {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  // 预热异步平台存储（如小红书 9.46+ Storage API）与小红书端能力
  const seed = getInitialDailySeed();
  await Promise.all([
    platform.preloadStorageKeys([
      THEME_STORAGE_KEY,
      'jing_daren_sound',
      'jing_daren_voice',
      ACHIEVEMENTS_STORAGE_KEY,
      BEST_CAREER_KEY,
      `${BEST_DAILY_PREFIX}${seed}`,
    ]),
    xhsSocial.init(),
  ]);

  const sound = new SoundEngine();
  sound.syncFromStorage();
  let renderer: StageRenderer | null = null;
  let lastState: ReturnType<GameEngine['getRenderState']> | null = null;

  const engine = new GameEngine(sound, {
    onStateChange: (state) => {
      lastState = state;
      hud.update(state);
      renderer?.render(state);
    },
    onEnd: (summary) => {
      void xhsSocial.setKeepScreenOn(false);
      hud.showResult(summary);
    },
    captureSnapshot: () => {
      if (renderer && lastState) {
        renderer.render(lastState);
        return renderer.captureSnapshot();
      }
      return '';
    },
  });

  const hud = new HudController(appRoot, {
    onStartMode: (mode) => {
      void xhsSocial.setKeepScreenOn(true);
      engine.startGame(mode);
    },
    onAcceptChallenge: (mode, challengeSeed) => {
      if (mode === 'daily' && challengeSeed) {
        engine.setDailySeedOverride(challengeSeed);
      }
      void xhsSocial.setKeepScreenOn(true);
      engine.startGame(mode);
    },
    onSelectTheme: (theme) => switchTheme(theme),
    onToggleSound: () => sound.toggle(),
    onToggleVoice: () => sound.toggleVoice(),
    onReturnTitle: () => {
      void xhsSocial.setKeepScreenOn(false);
      engine.returnToTitle();
    },
    onCopyDailyLink: () => platform.shareChallenge(engine.getDailySeed()),
    getBestDepth: (mode) => engine.getBestDepth(mode),
    getUnlockedIds: () => engine.getUnlockedIds(),
    getDailySeed: () => engine.getDailySeed(),
    isSoundOn: () => sound.isEnabled(),
    isVoiceOn: () => sound.isVoiceEnabled(),
  });

  const stageContainer = hud.getStageContainer();
  const touchZone = hud.getTouchZone();
  const pressPad = hud.getPressPadButton();
  let cachedStageRect = stageContainer.getBoundingClientRect();

  function resizeStage(): void {
    const rect = stageContainer.getBoundingClientRect();
    cachedStageRect = rect;
    if (rect.width > 0 && rect.height > 0) {
      renderer?.resize(rect.width, rect.height);
      if (lastState) renderer?.render(lastState);
    }
  }

  function switchTheme(theme: ThemeId): void {
    platform.storageSet(THEME_STORAGE_KEY, theme);
    hud.setTheme(theme);
    engine.setTheme(theme);
    if (renderer) {
      renderer.dispose();
      renderer = null;
    }
    renderer = createRenderer(theme, stageContainer);
    requestAnimationFrame(() => {
      resizeStage();
      if (lastState) renderer?.render(lastState);
    });
  }

  switchTheme(loadInitialTheme());
  engine.returnToTitle();

  window.addEventListener('resize', resizeStage);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => resizeStage());
    ro.observe(stageContainer);
  }

  // 触控输入：支持「长按加速」+「向下拖拽微调」双操控，且支持底部实体大按键
  const p1Pointers = new Set<number>();
  const p2Pointers = new Set<number>();
  const lastYByPointer = new Map<number, number>();

  const updatePointerRipple = (e: PointerEvent) => {
    const rect = cachedStageRect;
    if (rect.width > 0 && rect.height > 0) {
      engine.setPointerPos((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
    }
  };

  // 全局禁止手机网页端长按选中、复制菜单、拖拽与双指手势缩放
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('selectstart', (e) => e.preventDefault());
  document.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => e.preventDefault());

  const bindPressTarget = (el: HTMLElement, forceP1: boolean) => {
    const blockTouchDefault = (e: TouchEvent) => {
      if (engine.getPhase() !== 'title' && engine.getPhase() !== 'gameover' && engine.getPhase() !== 'duel_over') {
        e.preventDefault();
        window.getSelection?.()?.removeAllRanges();
      }
    };
    el.addEventListener('touchstart', blockTouchDefault, { passive: false });
    el.addEventListener('touchmove', blockTouchDefault, { passive: false });

    el.addEventListener('pointerdown', (e) => {
      if (engine.getPhase() === 'title') {
        sound.unlock();
        return;
      }
      e.preventDefault();
      window.getSelection?.()?.removeAllRanges();
      el.setPointerCapture?.(e.pointerId);
      updatePointerRipple(e);
      lastYByPointer.set(e.pointerId, e.clientY);

      if (!forceP1 && engine.getMode() === 'duel') {
        const relY = e.clientY - cachedStageRect.top;
        if (relY < cachedStageRect.height * 0.5) {
          p2Pointers.add(e.pointerId);
          engine.setHoldingP2(true);
          return;
        }
      }
      p1Pointers.add(e.pointerId);
      engine.setHoldingP1(true);
    });

    el.addEventListener('pointermove', (e) => {
      if (!p1Pointers.has(e.pointerId)) return;
      updatePointerRipple(e);
      const prevY = lastYByPointer.get(e.pointerId);
      if (prevY !== undefined) {
        const dy = e.clientY - prevY;
        lastYByPointer.set(e.pointerId, e.clientY);
        if (dy > 1.2 && engine.getMode() !== 'duel') {
          engine.applyDragDelta(dy, cachedStageRect.height || 600);
        }
      }
    });

    const releasePointer = (e: PointerEvent) => {
      lastYByPointer.delete(e.pointerId);
      if (p1Pointers.delete(e.pointerId) && p1Pointers.size === 0) {
        engine.setHoldingP1(false);
      }
      if (p2Pointers.delete(e.pointerId) && p2Pointers.size === 0) {
        engine.setHoldingP2(false);
      }
    };
    el.addEventListener('pointerup', releasePointer);
    el.addEventListener('pointercancel', releasePointer);
    el.addEventListener('lostpointercapture', releasePointer);
  };

  bindPressTarget(touchZone, false);
  bindPressTarget(pressPad, true);

  // PC 键盘辅助（空格/下箭头按住压杯）
  window.addEventListener('keydown', (e) => {
    if ((e.code === 'Space' || e.code === 'ArrowDown') && !e.repeat) {
      if (engine.getPhase() !== 'title' && engine.getPhase() !== 'gameover' && engine.getPhase() !== 'duel_over') {
        e.preventDefault();
        engine.setHoldingP1(true);
      }
    }
    if (engine.getMode() === 'duel' && e.code === 'KeyW' && !e.repeat) {
      engine.setHoldingP2(true);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowDown') engine.setHoldingP1(false);
    if (e.code === 'KeyW') engine.setHoldingP2(false);
  });

  // 页面不可见时暂停主循环，恢复后重置时间戳避免补算大帧（符合小工具性能规范）
  let rafId = 0;
  let lastTs = performance.now();
  const loop = (ts: number) => {
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    engine.update(dt);
    rafId = requestAnimationFrame(loop);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      engine.setHoldingP1(false);
      engine.setHoldingP2(false);
      void xhsSocial.setKeepScreenOn(false);
    } else if (!rafId) {
      const p = engine.getPhase();
      if (p !== 'title' && p !== 'gameover' && p !== 'duel_over') {
        void xhsSocial.setKeepScreenOn(true);
      }
      lastTs = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  });

  rafId = requestAnimationFrame(loop);
}

bootstrap();
