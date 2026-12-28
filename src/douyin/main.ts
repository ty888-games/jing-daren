import { createScene as createFeedScene, SceneController } from './scenes/feed';
import { disposeSharedHost, getSharedHost, SafeAreaSnapshot } from './stageHost';

interface DyLifecycleState {
  type?: 'init' | 'show' | 'hide' | 'scene';
  visible?: boolean;
  scene?: 'feed' | 'detail' | null;
}

interface DyHostApi {
  deferFeedReady: () => () => void;
  enterDetail: () => Promise<void>;
  onLifecycleChange: (fn: (state: DyLifecycleState) => void) => void;
  watchSafeArea: (fn: (snap: SafeAreaSnapshot | null) => void) => { supportsChanges?: boolean; unsubscribe: () => void };
  refreshSafeArea?: () => SafeAreaSnapshot | null;
  setPreferredFramesPerSecond?: (fps: number) => void;
  loadFont?: (path: string) => string | null;
}

declare const dy: DyHostApi;

const ready = dy.deferFeedReady();
const host = getSharedHost();

const loaded: Record<string, () => SceneController> = { feed: createFeedScene };
let active: SceneController | null = null;
let activeName: '' | 'feed' | 'detail' = '';
let wanted: 'feed' | 'detail' = 'feed';
let switching = false;
let readyCalled = false;
let detailPreloaded = false;
let paused = true;
let last = 0;
let frameId: number | null = null;
let enteringDetail = false;

function loadDetailModule() {
  return import('./scenes/detail');
}

function prefetchDetailIfFeed(): void {
  if (detailPreloaded || paused || activeName !== 'feed' || wanted !== 'feed') return;
  detailPreloaded = true;
  loadDetailModule().catch(() => {
    detailPreloaded = false;
  });
}

function markReady(): void {
  if (readyCalled || paused || !active || activeName !== wanted) return;
  readyCalled = true;
  ready();
  window.setTimeout(() => {
    void host.initCloudStorage();
    prefetchDetailIfFeed();
    void loadFont();
  }, 0);
}

function scheduleFrame(): void {
  if (paused || frameId !== null) return;
  last = performance.now();
  frameId = requestAnimationFrame(frame);
}

function frame(now: number): void {
  frameId = null;
  if (paused) return;
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  if (active) {
    active.update(dt);
    active.render();
  }
  markReady();
  scheduleFrame();
}

function switchScene(name: 'feed' | 'detail'): void {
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
  loadDetailModule()
    .then(async (mod) => {
      if (mod.prepareScene) await mod.prepareScene();
      return mod.createScene;
    })
    .then((creator) => {
      loaded[name] = creator;
    })
    .catch((err) => {
      console.warn('[scene] 详情分包加载失败', err);
    })
    .finally(() => {
      switching = false;
      if (wanted === name && loaded[name]) switchScene(wanted);
    });
}

function pointerToLocal(e: PointerEvent): { x: number; y: number } | null {
  const r = host.glCanvas.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return {
    x: ((e.clientX - r.left) / r.width) * host.width,
    y: ((e.clientY - r.top) / r.height) * host.height,
  };
}

(['pointerdown', 'pointermove', 'pointerup', 'pointercancel'] as const).forEach((type) => {
  host.glCanvas.addEventListener(type, (e) => {
    if (paused) return;
    const pt = pointerToLocal(e);
    if (!pt || !active || activeName !== wanted) return;
    const action = active.onPointer(type, pt.x, pt.y, e);
    if (activeName === 'feed' && action === 'enter-detail' && !enteringDetail) {
      enteringDetail = true;
      dy
        .enterDetail()
        .catch((err) => {
          console.warn('[scene] 进入详情失败', err);
        })
        .finally(() => {
          enteringDetail = false;
        });
    }
    if (type !== 'pointermove') scheduleFrame();
  });
});

let safeAreaSub: { supportsChanges?: boolean; unsubscribe: () => void } | null = null;

function handleResize(): void {
  host.resize();
  if (!safeAreaSub?.supportsChanges && typeof dy.refreshSafeArea === 'function') {
    host.setSafeAreaSnapshot(dy.refreshSafeArea());
  }
  active?.onLayout();
  if (active && !paused) active.render();
}

window.addEventListener('resize', handleResize);

async function loadFont(): Promise<void> {
  const path = 'fonts/JingDaren-Subset.ttf';
  let family = typeof dy.loadFont === 'function' ? dy.loadFont(path) : null;
  if (!family && typeof FontFace === 'function' && document.fonts) {
    try {
      const face = await new FontFace('JingDarenFont', `url(${path})`).load();
      document.fonts.add(face);
      family = face.family;
    } catch {
      // 忽略
    }
  }
  if (family) {
    host.fontFamily = `${JSON.stringify(family)}, sans-serif`;
    host.layoutRev += 1;
    active?.onLayout();
    scheduleFrame();
  }
}

if (typeof dy.setPreferredFramesPerSecond === 'function') {
  dy.setPreferredFramesPerSecond(60);
}

safeAreaSub = dy.watchSafeArea((snap) => {
  host.setSafeAreaSnapshot(snap);
  active?.onLayout();
});

window.addEventListener('pagehide', (event) => {
  if (event && event.persisted) return;
  safeAreaSub?.unsubscribe();
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  disposeSharedHost();
});

dy.onLifecycleChange((state) => {
  const nextScene: 'feed' | 'detail' = state.scene === 'detail' ? 'detail' : 'feed';
  wanted = nextScene;
  paused = !state.visible;
  host.sound.setPaused(paused);
  if (paused) {
    active?.cancelPress();
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    return;
  }
  if (state.type === 'show') {
    void host.initCloudStorage();
  }
  switchScene(nextScene);
  if (readyCalled && state.type === 'show') {
    window.setTimeout(prefetchDetailIfFeed, 0);
  }
  if (frameId === null) {
    last = performance.now();
    frameId = requestAnimationFrame(frame);
  }
});
