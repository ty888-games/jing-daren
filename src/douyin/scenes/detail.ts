import { OFFICIAL_RANKS } from '../../config/ranks';
import { GameMode, THEME_LIST, ThemeId } from '../../types';
import { CanvasHud } from '../CanvasHud';
import { DouyinStageHost, getSharedHost } from '../stageHost';
import type { SceneController } from './feed';

interface DetailConfig {
  defaultMode: GameMode;
  allowDuel: boolean;
  allowDaily: boolean;
}

let detailCfg: DetailConfig = {
  defaultMode: 'career',
  allowDuel: true,
  allowDaily: true,
};

export async function prepareScene(): Promise<void> {
  try {
    const res = await fetch('detail/assets/config.json');
    if (res.ok) {
      const json = await res.json();
      detailCfg = { ...detailCfg, ...json };
    }
  } catch {
    // 忽略读取异常，使用默认配置
  }
}

export function createScene(): SceneController {
  let host: DouyinStageHost | null = null;
  let hud: CanvasHud | null = null;
  let lastLayoutRev = -1;
  let hudThrottle = 0;

  let p1PointerId: number | null = null;
  let p1LastY = 0;
  let p2PointerId: number | null = null;
  let activeBtnId: string | null = null;
  let activeBtnPayload: string | undefined;
  let activeBtnPointer: number | null = null;

  function cycleTheme(h: DouyinStageHost): void {
    const idx = THEME_LIST.findIndex((t) => t.id === h.getTheme());
    const next = THEME_LIST[(idx + 1) % THEME_LIST.length].id;
    h.sound.playClick();
    h.switchTheme(next, true);
  }

  function handleAction(h: DouyinStageHost, id: string, payload?: string): void {
    h.sound.unlock();
    if (id === 'theme' && payload) {
      h.sound.playClick();
      h.switchTheme(payload as ThemeId, true);
      return;
    }
    if (id === 'cycle-theme') {
      cycleTheme(h);
      return;
    }
    if (id === 'sound') {
      h.sound.toggle();
      return;
    }
    if (id === 'home' || id === 'result-home') {
      h.sound.playClick();
      h.activeModal = 'none';
      h.engine.returnToTitle();
      return;
    }
    if (id === 'start-career') {
      h.activeModal = 'none';
      h.engine.startGame('career');
      return;
    }
    if (id === 'start-daily' && detailCfg.allowDaily) {
      h.activeModal = 'none';
      h.engine.startGame('daily');
      return;
    }
    if (id === 'start-duel' && detailCfg.allowDuel) {
      h.activeModal = 'none';
      h.engine.startGame('duel');
      return;
    }
    if (id === 'retry') {
      h.activeModal = 'none';
      h.engine.startGame(h.engine.getMode());
      return;
    }
    if (id === 'openAch') {
      h.sound.playClick();
      h.activeModal = 'ach';
      return;
    }
    if (id === 'openRanks') {
      h.sound.playClick();
      h.rankPage = 0;
      h.activeModal = 'ranks';
      return;
    }
    if (id === 'openHelp') {
      h.sound.playClick();
      h.activeModal = 'help';
      return;
    }
    if (id === 'close-modal') {
      h.sound.playClick();
      h.activeModal = 'none';
      return;
    }
    if (id === 'rank-prev') {
      h.sound.playClick();
      h.rankPage = Math.max(0, h.rankPage - 1);
      return;
    }
    if (id === 'rank-next') {
      h.sound.playClick();
      const maxPage = Math.max(0, Math.ceil(OFFICIAL_RANKS.length / 7) - 1);
      h.rankPage = Math.min(maxPage, h.rankPage + 1);
      return;
    }
  }

  return {
    mount(h) {
      host = h;
      host.activeSceneName = 'detail';
      host.activeModal = 'none';
      hud = new CanvasHud(host);
      lastLayoutRev = -1;
      hudThrottle = 0;
      p1PointerId = null;
      p2PointerId = null;
      activeBtnId = null;
      activeBtnPointer = null;
      // 进入详情展示完整王者/吃鸡式沉浸大厅（保留原版全模式入口）
      host.engine.returnToTitle();
      host.onHudRenderNeeded = () => {
        lastLayoutRev = -1;
      };
      host.onResultReady = () => {
        lastLayoutRev = -1;
      };
    },

    unmount() {
      if (host) {
        host.engine.setHoldingP1(false);
        host.engine.setHoldingP2(false);
        host.onHudRenderNeeded = null;
        host.onResultReady = null;
      }
      p1PointerId = null;
      p2PointerId = null;
      activeBtnId = null;
      activeBtnPointer = null;
      hud = null;
      host = null;
    },

    onLayout() {
      lastLayoutRev = -1;
    },

    cancelPress() {
      p1PointerId = null;
      p2PointerId = null;
      activeBtnId = null;
      activeBtnPointer = null;
      host?.engine.setHoldingP1(false);
      host?.engine.setHoldingP2(false);
    },

    update(dt) {
      if (!host) return false;
      host.engine.update(dt);
      hudThrottle += dt;
      return true;
    },

    render() {
      const h = host || getSharedHost();
      if (!hud) return;
      const state = h.engine.getRenderState();
      // 局内按 15Hz~20Hz 平滑刷 HUD，布局变化或弹窗/按钮事件时立即强刷
      if (lastLayoutRev !== h.layoutRev || hudThrottle >= 0.05) {
        hudThrottle = 0;
        lastLayoutRev = h.layoutRev;
        hud.drawDetail(state);
      }
      h.renderFrame(state);
    },

    onPointer(type, x, y, e) {
      if (!host || !hud) return;
      const state = host.engine.getRenderState();

      if (type === 'pointerdown') {
        host.sound.unlock();
        const hit = hud.hitTest(x, y);
        if (hit && hit.id !== 'press-pad') {
          activeBtnId = hit.id;
          activeBtnPayload = hit.payload;
          activeBtnPointer = e.pointerId;
          return;
        }
        if (host.activeModal !== 'none' || state.phase === 'title') {
          return;
        }
        // 双人同屏多点触控按 pointerId 独立追踪
        if (state.mode === 'duel' && y < host.height * 0.45) {
          if (p2PointerId === null) {
            p2PointerId = e.pointerId;
            host.engine.setHoldingP2(true);
          }
          return;
        }
        if (p1PointerId === null) {
          p1PointerId = e.pointerId;
          p1LastY = y;
          host.engine.setPointerPos(x / Math.max(1, host.width), y / Math.max(1, host.height));
          host.engine.setHoldingP1(true);
          lastLayoutRev = -1;
        }
        return;
      }

      if (type === 'pointermove') {
        if (e.pointerId === p1PointerId && state.phase !== 'title' && host.activeModal === 'none') {
          const dy = y - p1LastY;
          p1LastY = y;
          if (dy > 0) host.engine.applyDragDelta(dy, host.height);
          host.engine.setPointerPos(x / Math.max(1, host.width), y / Math.max(1, host.height));
        }
        return;
      }

      if (type === 'pointerup' || type === 'pointercancel') {
        if (e.pointerId === activeBtnPointer && activeBtnId) {
          if (type === 'pointerup') {
            const hit = hud.hitTest(x, y);
            if (hit && hit.id === activeBtnId && hit.payload === activeBtnPayload) {
              handleAction(host, activeBtnId, activeBtnPayload);
              lastLayoutRev = -1;
            }
          }
          activeBtnId = null;
          activeBtnPayload = undefined;
          activeBtnPointer = null;
          return;
        }
        if (e.pointerId === p1PointerId) {
          p1PointerId = null;
          host.engine.setHoldingP1(false);
          lastLayoutRev = -1;
        }
        if (e.pointerId === p2PointerId) {
          p2PointerId = null;
          host.engine.setHoldingP2(false);
          lastLayoutRev = -1;
        }
      }
    },
  };
}
