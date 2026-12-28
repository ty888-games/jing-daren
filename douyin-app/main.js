import { createScene } from "./scenes/feed.js";
import { g as getSharedHost, d as disposeSharedHost } from "./chunks/stageHost-CW9dWyxv.js";
import "./vendor/three/build/three.module.js";
const scriptRel = function detectScriptRel() {
  const relList = typeof document !== "undefined" && document.createElement("link").relList;
  return relList && relList.supports && relList.supports("modulepreload") ? "modulepreload" : "preload";
}();
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const ready = dy.deferFeedReady();
const host = getSharedHost();
const loaded = { feed: createScene };
let active = null;
let activeName = "";
let wanted = "feed";
let switching = false;
let readyCalled = false;
let detailPreloaded = false;
let paused = true;
let last = 0;
let frameId = null;
let enteringDetail = false;
function loadDetailModule() {
  return __vitePreload(() => import("./scenes/detail.js"), true ? [] : void 0);
}
function prefetchDetailIfFeed() {
  if (detailPreloaded || paused || activeName !== "feed" || wanted !== "feed") return;
  detailPreloaded = true;
  loadDetailModule().catch(() => {
    detailPreloaded = false;
  });
}
function markReady() {
  if (readyCalled || paused || !active || activeName !== wanted) return;
  readyCalled = true;
  ready();
  window.setTimeout(() => {
    void host.initCloudStorage();
    prefetchDetailIfFeed();
    void loadFont();
  }, 0);
}
function scheduleFrame() {
  if (paused || frameId !== null) return;
  last = performance.now();
  frameId = requestAnimationFrame(frame);
}
function frame(now) {
  frameId = null;
  if (paused) return;
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  if (active) {
    active.update(dt);
    active.render();
  }
  markReady();
  scheduleFrame();
}
function switchScene(name) {
  const changed = name !== wanted;
  if (changed) {
    active?.cancelPress();
  }
  wanted = name;
  if (switching || name === activeName) return;
  if (loaded[name]) {
    if (active) active.unmount();
    active = loaded[name]();
    activeName = name;
    active.mount(host);
    active.render();
    markReady();
    scheduleFrame();
    return;
  }
  switching = true;
  loadDetailModule().then(async (mod) => {
    if (mod.prepareScene) await mod.prepareScene();
    return mod.createScene;
  }).then((creator) => {
    loaded[name] = creator;
  }).catch((err) => {
    console.warn("[scene] 详情分包加载失败", err);
  }).finally(() => {
    switching = false;
    if (wanted === name && loaded[name]) switchScene(wanted);
  });
}
function pointerToLocal(e) {
  const r = host.glCanvas.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return {
    x: (e.clientX - r.left) / r.width * host.width,
    y: (e.clientY - r.top) / r.height * host.height
  };
}
["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach((type) => {
  host.glCanvas.addEventListener(type, (e) => {
    if (paused) return;
    const pt = pointerToLocal(e);
    if (!pt || !active || activeName !== wanted) return;
    const action = active.onPointer(type, pt.x, pt.y, e);
    if (activeName === "feed" && action === "enter-detail" && !enteringDetail) {
      enteringDetail = true;
      dy.enterDetail().catch((err) => {
        console.warn("[scene] 进入详情失败", err);
      }).finally(() => {
        enteringDetail = false;
      });
    }
    if (type !== "pointermove") scheduleFrame();
  });
});
let safeAreaSub = null;
function handleResize() {
  host.resize();
  if (!safeAreaSub?.supportsChanges && typeof dy.refreshSafeArea === "function") {
    host.setSafeAreaSnapshot(dy.refreshSafeArea());
  }
  active?.onLayout();
  if (active && !paused) active.render();
}
window.addEventListener("resize", handleResize);
async function loadFont() {
  const path = "fonts/JingDaren-Subset.ttf";
  let family = typeof dy.loadFont === "function" ? dy.loadFont(path) : null;
  if (!family && typeof FontFace === "function" && document.fonts) {
    try {
      const face = await new FontFace("JingDarenFont", `url(${path})`).load();
      document.fonts.add(face);
      family = face.family;
    } catch {
    }
  }
  if (family) {
    host.fontFamily = `${JSON.stringify(family)}, sans-serif`;
    host.layoutRev += 1;
    active?.onLayout();
    scheduleFrame();
  }
}
if (typeof dy.setPreferredFramesPerSecond === "function") {
  dy.setPreferredFramesPerSecond(60);
}
safeAreaSub = dy.watchSafeArea((snap) => {
  host.setSafeAreaSnapshot(snap);
  active?.onLayout();
});
window.addEventListener("pagehide", (event) => {
  if (event && event.persisted) return;
  safeAreaSub?.unsubscribe();
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  disposeSharedHost();
});
dy.onLifecycleChange((state) => {
  const nextScene = state.scene === "detail" ? "detail" : "feed";
  wanted = nextScene;
  paused = !state.visible;
  host.sound.setPaused(paused);
  if (paused) {
    active?.cancelPress();
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    return;
  }
  if (state.type === "show") {
    void host.initCloudStorage();
  }
  switchScene(nextScene);
  if (readyCalled && state.type === "show") {
    window.setTimeout(prefetchDetailIfFeed, 0);
  }
  if (frameId === null) {
    last = performance.now();
    frameId = requestAnimationFrame(frame);
  }
});
