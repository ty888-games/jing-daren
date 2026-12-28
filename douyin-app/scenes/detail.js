import { g as getSharedHost, C as CanvasHud, T as THEME_LIST, O as OFFICIAL_RANKS } from "../chunks/stageHost-CW9dWyxv.js";
import "../vendor/three/build/three.module.js";
let detailCfg = {
  defaultMode: "career",
  allowDuel: true,
  allowDaily: true
};
async function prepareScene() {
  try {
    const res = await fetch("detail/assets/config.json");
    if (res.ok) {
      const json = await res.json();
      detailCfg = { ...detailCfg, ...json };
    }
  } catch {
  }
}
function createScene() {
  let host = null;
  let hud = null;
  let lastLayoutRev = -1;
  let hudThrottle = 0;
  let p1PointerId = null;
  let p1LastY = 0;
  let p2PointerId = null;
  let activeBtnId = null;
  let activeBtnPayload;
  let activeBtnPointer = null;
  function cycleTheme(h) {
    const idx = THEME_LIST.findIndex((t) => t.id === h.getTheme());
    const next = THEME_LIST[(idx + 1) % THEME_LIST.length].id;
    h.sound.playClick();
    h.switchTheme(next, true);
  }
  function handleAction(h, id, payload) {
    h.sound.unlock();
    if (id === "theme" && payload) {
      h.sound.playClick();
      h.switchTheme(payload, true);
      return;
    }
    if (id === "cycle-theme") {
      cycleTheme(h);
      return;
    }
    if (id === "sound") {
      h.sound.toggle();
      return;
    }
    if (id === "home" || id === "result-home") {
      h.sound.playClick();
      h.activeModal = "none";
      h.engine.returnToTitle();
      return;
    }
    if (id === "start-career") {
      h.activeModal = "none";
      h.engine.startGame("career");
      return;
    }
    if (id === "start-daily" && detailCfg.allowDaily) {
      h.activeModal = "none";
      h.engine.startGame("daily");
      return;
    }
    if (id === "start-duel" && detailCfg.allowDuel) {
      h.activeModal = "none";
      h.engine.startGame("duel");
      return;
    }
    if (id === "retry") {
      h.activeModal = "none";
      h.engine.startGame(h.engine.getMode());
      return;
    }
    if (id === "openAch") {
      h.sound.playClick();
      h.activeModal = "ach";
      return;
    }
    if (id === "openRanks") {
      h.sound.playClick();
      h.rankPage = 0;
      h.activeModal = "ranks";
      return;
    }
    if (id === "openHelp") {
      h.sound.playClick();
      h.activeModal = "help";
      return;
    }
    if (id === "close-modal") {
      h.sound.playClick();
      h.activeModal = "none";
      return;
    }
    if (id === "rank-prev") {
      h.sound.playClick();
      h.rankPage = Math.max(0, h.rankPage - 1);
      return;
    }
    if (id === "rank-next") {
      h.sound.playClick();
      const maxPage = Math.max(0, Math.ceil(OFFICIAL_RANKS.length / 7) - 1);
      h.rankPage = Math.min(maxPage, h.rankPage + 1);
      return;
    }
  }
  return {
    mount(h) {
      host = h;
      host.activeSceneName = "detail";
      host.activeModal = "none";
      hud = new CanvasHud(host);
      lastLayoutRev = -1;
      hudThrottle = 0;
      p1PointerId = null;
      p2PointerId = null;
      activeBtnId = null;
      activeBtnPointer = null;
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
      if (type === "pointerdown") {
        host.sound.unlock();
        const hit = hud.hitTest(x, y);
        if (hit && hit.id !== "press-pad") {
          activeBtnId = hit.id;
          activeBtnPayload = hit.payload;
          activeBtnPointer = e.pointerId;
          return;
        }
        if (host.activeModal !== "none" || state.phase === "title") {
          return;
        }
        if (state.mode === "duel" && y < host.height * 0.45) {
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
      if (type === "pointermove") {
        if (e.pointerId === p1PointerId && state.phase !== "title" && host.activeModal === "none") {
          const dy = y - p1LastY;
          p1LastY = y;
          if (dy > 0) host.engine.applyDragDelta(dy, host.height);
          host.engine.setPointerPos(x / Math.max(1, host.width), y / Math.max(1, host.height));
        }
        return;
      }
      if (type === "pointerup" || type === "pointercancel") {
        if (e.pointerId === activeBtnPointer && activeBtnId) {
          if (type === "pointerup") {
            const hit = hud.hitTest(x, y);
            if (hit && hit.id === activeBtnId && hit.payload === activeBtnPayload) {
              handleAction(host, activeBtnId, activeBtnPayload);
              lastLayoutRev = -1;
            }
          }
          activeBtnId = null;
          activeBtnPayload = void 0;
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
    }
  };
}
export {
  createScene,
  prepareScene
};
