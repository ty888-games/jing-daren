import * as THREE from 'three';
import { ACHIEVEMENTS_STORAGE_KEY } from '../config/achievements';
import { BEST_CAREER_KEY, BEST_DAILY_PREFIX, GameEngine } from '../game/GameEngine';
import { getInitialDailySeed } from '../game/rng';
import { platform } from '../platform/PlatformAdapter';
import { Banquet3DRenderer } from '../renderers/Banquet3DRenderer';
import { InkRenderer } from '../renderers/InkRenderer';
import { PixelRenderer } from '../renderers/PixelRenderer';
import { StageRenderer } from '../renderers/StageRenderer';
import { ToyRenderer } from '../renderers/ToyRenderer';
import { SoundEngine } from '../audio/DouyinSoundEngine';
import type { SoundEngine as WebSoundEngine } from '../audio/SoundEngine';
import { EndSummary, RenderState, ThemeId } from '../types';

export interface SafeRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SafeAreaSnapshot {
  safeArea?: SafeRect;
  avoidAreas?: SafeRect[];
}

export interface HitRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  payload?: string;
}

export type ActiveModal = 'none' | 'result' | 'ach' | 'ranks' | 'help';

const THEME_STORAGE_KEY = 'jing_daren_theme_v1';

/**
 * 抖音小站统一主 WebGL 画布宿主：
 * - 唯一主 <canvas> 挂 document.body，只使用 Three.js WebGLRenderer（严禁主画布 getContext('2d')）
 * - 4 套原版真渲染器 100% 保留：
 *     - 'banquet3d' 直接渲染至共享 THREE.WebGLRenderer
 *     - 'ink' / 'pixel' / 'toy' 渲染至各自离屏 2D <canvas>，经 CanvasTexture + OrthographicCamera 全屏合成
 * - 顶层离屏 HUD 2D <canvas> 经透明 CanvasTexture 叠加，精确对齐视口 × pixelRatio，绝不使用 toDataURL
 */
export class DouyinStageHost {
  readonly glCanvas: HTMLCanvasElement;
  readonly glRenderer: THREE.WebGLRenderer;
  readonly sound: SoundEngine;
  readonly engine: GameEngine;

  private stageRenderer: StageRenderer | null = null;
  private currentTheme: ThemeId = 'ink';

  // 2D 离屏渲染器全屏合成层（用于水墨 / 像素 / TOY风）
  private quadScene: THREE.Scene;
  private quadCamera: THREE.OrthographicCamera;
  private quadGeo: THREE.PlaneGeometry;
  private stageTex: THREE.CanvasTexture | null = null;
  private stageTexW = 0;
  private stageTexH = 0;
  private stageQuadMat: THREE.MeshBasicMaterial;
  private stageQuad: THREE.Mesh;

  // 顶层透明 HUD 叠层
  private hudCanvas: HTMLCanvasElement;
  readonly hudCtx: CanvasRenderingContext2D;
  private hudTex: THREE.CanvasTexture | null = null;
  private hudTexW = 0;
  private hudTexH = 0;
  private hudQuadMat: THREE.MeshBasicMaterial;
  private hudQuad: THREE.Mesh;

  width = 390;
  height = 844;
  pixelRatio = 1;
  contextLost = false;
  fontFamily = 'sans-serif';
  layoutRev = 0;

  safeSnapshot: SafeAreaSnapshot | null = null;
  activeSceneName: 'feed' | 'detail' = 'feed';
  lastState: RenderState | null = null;
  lastSummary: EndSummary | null = null;
  activeModal: ActiveModal = 'none';
  rankPage = 0;

  onHudRenderNeeded: (() => void) | null = null;
  onResultReady: ((summary: EndSummary) => void) | null = null;

  constructor() {
    const mainGlEl = document.createElement('canvas');
    mainGlEl.style.display = 'block';
    mainGlEl.style.width = '100%';
    mainGlEl.style.height = '100%';
    document.body.appendChild(mainGlEl);
    this.glCanvas = mainGlEl;

    this.glRenderer = new THREE.WebGLRenderer({
      canvas: mainGlEl,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    this.glRenderer.setPixelRatio(this.pixelRatio);
    this.glRenderer.autoClear = false;
    this.glRenderer.outputColorSpace = THREE.SRGBColorSpace;

    mainGlEl.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    });
    mainGlEl.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this.layoutRev += 1;
      this.onHudRenderNeeded?.();
    });

    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    this.quadCamera.position.z = 1;
    this.quadGeo = new THREE.PlaneGeometry(2, 2);

    this.stageQuadMat = new THREE.MeshBasicMaterial({
      name: 'stage_quad_mat',
      transparent: false,
      depthTest: false,
      depthWrite: false,
    });
    this.stageQuad = new THREE.Mesh(this.quadGeo, this.stageQuadMat);
    this.stageQuad.position.z = 0;
    this.quadScene.add(this.stageQuad);

    this.hudCanvas = document.createElement('canvas');
    const hctx = this.hudCanvas.getContext('2d');
    if (!hctx) throw new Error('HUD Canvas 2D 不可用');
    this.hudCtx = hctx;

    this.hudQuadMat = new THREE.MeshBasicMaterial({
      name: 'hud_quad_mat',
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    this.hudQuad = new THREE.Mesh(this.quadGeo, this.hudQuadMat);
    this.hudQuad.position.z = 0.5;
    this.quadScene.add(this.hudQuad);

    this.sound = new SoundEngine();
    this.engine = new GameEngine(this.sound as unknown as WebSoundEngine, {
      onStateChange: (state) => {
        this.lastState = state;
      },
      onEnd: (summary) => {
        this.lastSummary = summary;
        this.activeModal = 'result';
        this.onResultReady?.(summary);
      },
      captureSnapshot: () => '',
    });

    this.resize();
    this.switchTheme('ink', false);
    this.engine.returnToTitle();
    this.lastState = this.engine.getRenderState();
  }

  async initCloudStorage(): Promise<void> {
    const seed = getInitialDailySeed();
    await platform.preloadStorageKeys([
      THEME_STORAGE_KEY,
      'jing_daren_sound',
      ACHIEVEMENTS_STORAGE_KEY,
      BEST_CAREER_KEY,
      `${BEST_DAILY_PREFIX}${seed}`,
    ]);
    this.sound.syncFromStorage();
    this.engine.reloadBestCaches();
    const savedTheme = platform.storageGet(THEME_STORAGE_KEY);
    if (savedTheme === 'ink' || savedTheme === 'banquet3d' || savedTheme === 'pixel' || savedTheme === 'toy') {
      if (savedTheme !== this.currentTheme) this.switchTheme(savedTheme, false);
    }
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }

  getTheme(): ThemeId {
    return this.currentTheme;
  }

  switchTheme(theme: ThemeId, persist = true): void {
    this.currentTheme = theme;
    if (persist) platform.storageSet(THEME_STORAGE_KEY, theme);
    if (this.stageTex) {
      this.stageTex.dispose();
      this.stageTex = null;
      this.stageTexW = 0;
      this.stageTexH = 0;
    }
    if (this.stageRenderer) {
      this.stageRenderer.dispose();
      this.stageRenderer = null;
    }
    if (theme === 'banquet3d') {
      this.stageRenderer = new Banquet3DRenderer(null, this.glRenderer);
    } else if (theme === 'pixel') {
      this.stageRenderer = new PixelRenderer(null);
    } else if (theme === 'toy') {
      this.stageRenderer = new ToyRenderer(null);
    } else {
      this.stageRenderer = new InkRenderer(null);
    }
    this.stageRenderer.resize(this.width, this.height, 1.5);
    this.engine.setTheme(theme);
    this.lastState = this.engine.getRenderState();
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }

  resize(): boolean {
    const nextW = Math.max(1, window.innerWidth || 390);
    const nextH = Math.max(1, window.innerHeight || 844);
    const nextPr = Math.min(window.devicePixelRatio || 1, 1.5);
    const changed = nextW !== this.width || nextH !== this.height || nextPr !== this.pixelRatio;
    this.width = nextW;
    this.height = nextH;
    this.pixelRatio = nextPr;

    this.glRenderer.setPixelRatio(nextPr);
    this.glRenderer.setSize(nextW, nextH, false);

    if (this.stageRenderer) {
      this.stageRenderer.resize(nextW, nextH, 1.5);
    }

    const hw = Math.max(1, Math.round(nextW * nextPr));
    const hh = Math.max(1, Math.round(nextH * nextPr));
    if (this.hudCanvas.width !== hw || this.hudCanvas.height !== hh || !this.hudTex) {
      this.hudCanvas.width = hw;
      this.hudCanvas.height = hh;
      this.hudCtx.setTransform(nextPr, 0, 0, nextPr, 0, 0);
      if (this.hudTex) this.hudTex.dispose();
      const tex = new THREE.CanvasTexture(this.hudCanvas);
      tex.generateMipmaps = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      this.hudTex = tex;
      this.hudTexW = hw;
      this.hudTexH = hh;
      this.hudQuadMat.map = tex;
      this.hudQuadMat.needsUpdate = true;
    }

    if (changed) {
      this.layoutRev += 1;
      this.onHudRenderNeeded?.();
    }
    return changed;
  }

  setSafeAreaSnapshot(snap: SafeAreaSnapshot | null): void {
    this.safeSnapshot = snap;
    this.layoutRev += 1;
    this.onHudRenderNeeded?.();
  }

  /** 获取当前场景对称兜底或真实 safeArea */
  getSafeRect(scene: 'feed' | 'detail'): SafeRect {
    const W = this.width;
    const H = this.height;
    const raw = this.safeSnapshot?.safeArea;
    if (raw && raw.right > raw.left && raw.bottom > raw.top) {
      return {
        left: Math.max(0, raw.left),
        top: Math.max(0, raw.top),
        right: Math.min(W, raw.right),
        bottom: Math.min(H, raw.bottom),
      };
    }
    if (scene === 'detail') {
      return { left: W * 0.04, top: H * 0.09, right: W * 0.96, bottom: H * 0.95 };
    }
    return { left: W * 0.05, top: H * 0.11, right: W * 0.84, bottom: H * 0.82 };
  }

  /** 计算指定纵向区间内的水平居中对称安全带（避免被 Feed 右侧互动列连累整体左偏） */
  getCenteredBand(scene: 'feed' | 'detail', yTop: number, yBottom: number, gap = 6): { left: number; right: number; width: number; cx: number } {
    const W = this.width;
    const safe = this.getSafeRect(scene);
    const cx = W * 0.5;
    let sL = safe.left;
    let sR = safe.right;
    const avoids = this.safeSnapshot?.avoidAreas || [];
    for (let i = 0; i < avoids.length; i++) {
      const a = avoids[i];
      if (!a || a.bottom + gap <= yTop || a.top - gap >= yBottom) continue;
      if (a.right + gap <= cx) sL = Math.max(sL, a.right + gap);
      else if (a.left - gap >= cx) sR = Math.min(sR, a.left - gap);
    }
    const half = Math.max(40, Math.min(cx - sL, sR - cx));
    return { left: cx - half, right: cx + half, width: half * 2, cx };
  }

  markHudTextureUpdated(): void {
    if (this.hudTex) this.hudTex.needsUpdate = true;
  }

  /**
   * 完整合成帧：先绘制原版真渲染器（3D 直渲或 2D 离屏纹理），再叠加顶层透明 HUD CanvasTexture
   */
  renderFrame(state: RenderState): void {
    if (this.contextLost) return;
    this.lastState = state;
    if (!this.stageRenderer) return;

    this.glRenderer.setViewport(0, 0, this.width, this.height);
    this.glRenderer.clear(true, true, true);

    if (this.currentTheme === 'banquet3d') {
      this.stageRenderer.render(state);
      // 在 3D 画面上直接叠画透明 HUD
      this.stageQuad.visible = false;
      this.hudQuad.visible = true;
      this.glRenderer.clearDepth();
      this.glRenderer.toneMapping = THREE.NoToneMapping;
      this.glRenderer.render(this.quadScene, this.quadCamera);
    } else {
      this.stageRenderer.render(state);
      const off = this.stageRenderer.getCanvas?.();
      if (off && off.width > 0 && off.height > 0) {
        if (!this.stageTex || this.stageTexW !== off.width || this.stageTexH !== off.height) {
          if (this.stageTex) this.stageTex.dispose();
          const tex = new THREE.CanvasTexture(off);
          tex.generateMipmaps = false;
          tex.minFilter = this.currentTheme === 'pixel' ? THREE.NearestFilter : THREE.LinearFilter;
          tex.magFilter = this.currentTheme === 'pixel' ? THREE.NearestFilter : THREE.LinearFilter;
          tex.colorSpace = THREE.SRGBColorSpace;
          this.stageTex = tex;
          this.stageTexW = off.width;
          this.stageTexH = off.height;
          this.stageQuadMat.map = tex;
          this.stageQuadMat.needsUpdate = true;
        } else {
          this.stageTex.needsUpdate = true;
        }
      }
      this.stageQuad.visible = true;
      this.hudQuad.visible = true;
      this.glRenderer.toneMapping = THREE.NoToneMapping;
      this.glRenderer.render(this.quadScene, this.quadCamera);
    }
  }

  getHudPixelSize(): { w: number; h: number } {
    return { w: this.hudTexW, h: this.hudTexH };
  }

  dispose(): void {
    if (this.stageRenderer) {
      this.stageRenderer.dispose();
      this.stageRenderer = null;
    }
    if (this.stageTex) {
      this.stageTex.dispose();
      this.stageTex = null;
    }
    if (this.hudTex) {
      this.hudTex.dispose();
      this.hudTex = null;
    }
    this.quadGeo.dispose();
    this.stageQuadMat.dispose();
    this.hudQuadMat.dispose();
    this.glRenderer.dispose();
  }
}

let sharedHost: DouyinStageHost | null = null;

export function getSharedHost(): DouyinStageHost {
  if (!sharedHost) {
    sharedHost = new DouyinStageHost();
  }
  return sharedHost;
}

export function disposeSharedHost(): void {
  if (sharedHost) {
    sharedHost.dispose();
    sharedHost = null;
  }
}
