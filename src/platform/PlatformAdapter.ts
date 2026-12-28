/**
 * 统一多平台适配层（Web / GitHub Pages / 小红书小工具 / 后续抖音小游戏）
 * 核心游戏逻辑禁止直接调用 localStorage、navigator.clipboard、a[download] 或平台私有 SDK。
 */

export type PlatformId = 'web' | 'xhs' | 'douyin';

interface XhsMiniToolApi {
  setStorage?: (opts: { key: string; data: string; encrypt?: boolean }) => Promise<{ errMsg?: string }>;
  getStorage?: (opts: { key: string; encrypt?: boolean }) => Promise<{ data: string | null; errMsg?: string }>;
  writeTempFile?: (opts: { data: string }) => Promise<{ filePath: string; errMsg?: string }>;
  saveImageToPhotosAlbum?: (opts: { filePath: string }) => Promise<{ errMsg?: string }>;
  vibrateShort?: (opts?: { type?: 'heavy' | 'medium' | 'light' }) => Promise<unknown>;
  vibrateLong?: () => Promise<unknown>;
  share?: (opts: { type?: 'miniTool' | 'image'; image_resource?: string; title?: string; content?: string }) => Promise<unknown>;
  getLaunchOptions?: () => Promise<{ miniToolEnv?: { buildVersion?: number } }>;
}

interface XhsGlobal {
  miniTool?: XhsMiniToolApi;
  launchOptions?: { miniToolEnv?: { buildVersion?: number } };
}

interface DyGlobal {
  loadArchive?: () => Promise<{ ok: boolean; exist?: boolean; archive?: string; message?: string }>;
  saveArchive?: (data: string) => Promise<{ ok: boolean; message?: string }>;
  vibrateShort?: (opts?: { type?: 'heavy' | 'medium' | 'light' }) => void;
}

function getDyGlobal(): DyGlobal | null {
  const w = window as unknown as { dy?: DyGlobal };
  return w.dy ?? null;
}

const BUILD_PLATFORM: PlatformId =
  import.meta.env.VITE_PLATFORM === 'xhs'
    ? 'xhs'
    : import.meta.env.VITE_PLATFORM === 'douyin'
    ? 'douyin'
    : 'web';

function getXhsMiniTool(): XhsMiniToolApi | null {
  const w = window as unknown as { xhs?: XhsGlobal };
  return w.xhs && w.xhs.miniTool ? w.xhs.miniTool : null;
}

class PlatformAdapter {
  readonly id: PlatformId = BUILD_PLATFORM;
  private memoryStore = new Map<string, string>();
  private storageReady = false;
  private dyArchiveLoaded = false;
  private dyArchiveTimer: number | null = null;
  private dyLastVibrateAt = 0;
  private preparedPosterPath: string | null = null;
  private preparedPosterSource: string | null = null;

  get isXhs(): boolean {
    return BUILD_PLATFORM === 'xhs';
  }

  get isDouyin(): boolean {
    return BUILD_PLATFORM === 'douyin';
  }

  get isWeb(): boolean {
    return BUILD_PLATFORM === 'web';
  }

  getPlatformName(): string {
    if (BUILD_PLATFORM === 'xhs') return '小红书小工具';
    if (BUILD_PLATFORM === 'douyin') return '抖音小游戏';
    return '网页版';
  }

  /** 启动时预热异步平台存储（如小红书 9.46+ Storage API） */
  async preloadStorageKeys(keys: string[]): Promise<void> {
    if (this.storageReady) return;
    this.storageReady = true;

    if (BUILD_PLATFORM === 'xhs') {
      const miniTool = getXhsMiniTool();
      if (!miniTool || typeof miniTool.getStorage !== 'function') return;
      for (const k of keys) {
        try {
          const res = await miniTool.getStorage({ key: k });
          if (res && typeof res.data === 'string') {
            this.memoryStore.set(k, res.data);
          }
        } catch {
          // 未存过或低版本客户端，保持默认
        }
      }
      return;
    }

    if (BUILD_PLATFORM === 'douyin') {
      const dyApi = getDyGlobal();
      if (!dyApi || typeof dyApi.loadArchive !== 'function') return;
      try {
        const res = await dyApi.loadArchive();
        if (res && res.ok) {
          this.dyArchiveLoaded = true;
          if (res.exist && typeof res.archive === 'string') {
            const parsed = JSON.parse(res.archive) as Record<string, unknown>;
            if (parsed && typeof parsed === 'object') {
              for (const k of Object.keys(parsed)) {
                const v = parsed[k];
                if (typeof v === 'string') this.memoryStore.set(k, v);
              }
            }
          }
        }
      } catch {
        // 读档失败时暂留内存，避免覆盖远端已有进度
      }
      return;
    }

    if (BUILD_PLATFORM === 'web') {
      try {
        for (const k of keys) {
          const val = window.localStorage.getItem(k);
          if (val !== null) this.memoryStore.set(k, val);
        }
      } catch {
        // 隐私模式受限
      }
    }
  }

  storageGet(key: string): string | null {
    if (this.memoryStore.has(key)) {
      return this.memoryStore.get(key) ?? null;
    }
    if (BUILD_PLATFORM === 'web') {
      try {
        const val = window.localStorage.getItem(key);
        if (val !== null) this.memoryStore.set(key, val);
        return val;
      } catch {
        return null;
      }
    }
    return null;
  }

  storageSet(key: string, value: string): void {
    this.memoryStore.set(key, value);
    if (BUILD_PLATFORM === 'xhs') {
      const miniTool = getXhsMiniTool();
      if (miniTool && typeof miniTool.setStorage === 'function') {
        miniTool.setStorage({ key, data: value }).catch(() => {
          // 低版本或配额不足时保留内存态
        });
      }
      return;
    }
    if (BUILD_PLATFORM === 'web') {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // 忽略
      }
      return;
    }
    if (BUILD_PLATFORM === 'douyin') {
      if (!this.dyArchiveLoaded || this.dyArchiveTimer !== null) return;
      this.dyArchiveTimer = window.setTimeout(() => {
        this.dyArchiveTimer = null;
        const dyApi = getDyGlobal();
        if (!dyApi || typeof dyApi.saveArchive !== 'function') return;
        const snap: Record<string, string> = {};
        this.memoryStore.forEach((val, k) => {
          snap[k] = val;
        });
        dyApi.saveArchive(JSON.stringify(snap)).catch(() => {});
      }, 3000);
      return;
    }
    // 抖音小游戏后续可在此接入 tt.setStorageSync(key, value)
  }

  vibrate(pattern: number | number[]): void {
    if (BUILD_PLATFORM === 'douyin') {
      const now = performance.now();
      if (now - this.dyLastVibrateAt < 70) return;
      this.dyLastVibrateAt = now;
      const dyApi = getDyGlobal();
      if (dyApi && typeof dyApi.vibrateShort === 'function') {
        try { dyApi.vibrateShort({}); } catch { /* 忽略 */ }
      }
      return;
    }
    if (BUILD_PLATFORM === 'xhs') {
      const miniTool = getXhsMiniTool();
      if (miniTool) {
        const total = Array.isArray(pattern) ? pattern.reduce((a, b) => a + b, 0) : pattern;
        if (total >= 120 && typeof miniTool.vibrateLong === 'function') {
          miniTool.vibrateLong().catch(() => {});
          return;
        }
        if (typeof miniTool.vibrateShort === 'function') {
          miniTool.vibrateShort({ type: total >= 35 ? 'medium' : 'light' }).catch(() => {});
          return;
        }
      }
      return;
    }
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // 忽略
    }
  }

  /**
   * 分享/复制挑战信息
   * 小红书容器禁用剪贴板写 API，返回 manual 模式由 UI 展示可选中文本
   */
  async shareChallenge(seedText: string): Promise<'shared' | 'copied' | 'manual'> {
    if (BUILD_PLATFORM === 'xhs') {
      const miniTool = getXhsMiniTool();
      if (miniTool && typeof miniTool.share === 'function') {
        try {
          await miniTool.share({ type: 'miniTool' });
          return 'shared';
        } catch {
          return 'manual';
        }
      }
      return 'manual';
    }
    if (BUILD_PLATFORM === 'web') {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('seed', seedText);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(url.toString());
          return 'copied';
        }
      } catch {
        // 降级 manual
      }
    }
    return 'manual';
  }

  /**
   * 预写海报临时文件（非保存手势阶段提前执行）
   * 小红书 JS-MEDIA-001 安全规则要求 saveImageToPhotosAlbum 必须在 click/tap 回调同步顶层直调，
   * 不能置于 await writeTempFile 之后；因此提前异步准备 filePath，失败则保存时回退直传 dataUrl。
   */
  preparePosterTempFile(dataUrl: string): void {
    this.preparedPosterPath = null;
    this.preparedPosterSource = dataUrl;
    if (BUILD_PLATFORM !== 'xhs') return;
    const miniTool = getXhsMiniTool();
    if (!miniTool || typeof miniTool.writeTempFile !== 'function') return;
    miniTool
      .writeTempFile({ data: dataUrl })
      .then((temp) => {
        if (this.preparedPosterSource === dataUrl && temp && temp.filePath) {
          this.preparedPosterPath = temp.filePath;
        }
      })
      .catch(() => {
        // 静默忽略，点击保存时回退直传 dataUrl
      });
  }

  /**
   * 绑定战绩海报保存按钮
   * 小红书：必须在 button.addEventListener('click', ...) 同步顶层直调 saveImageToPhotosAlbum（绝不使用 a[download]）
   * Web：触发浏览器下载
   */
  bindSavePosterButton(
    button: HTMLButtonElement,
    getDataUrl: () => string,
    filename: string,
    onStatus: (msg: string) => void,
  ): void {
    if (BUILD_PLATFORM === 'xhs') {
      button.addEventListener('click', () => {
        const miniTool = getXhsMiniTool();
        if (!miniTool || typeof miniTool.saveImageToPhotosAlbum !== 'function') {
          onStatus('当前环境暂不支持一键保存，请长按海报图片保存');
          return;
        }
        const filePath = this.preparedPosterPath || getDataUrl();
        miniTool
          .saveImageToPhotosAlbum({ filePath })
          .then(() => {
            onStatus('海报已保存至系统相册！');
          })
          .catch(() => {
            onStatus('相册保存未授权或失败，请长按图片保存');
          });
      });
      return;
    }

    if (BUILD_PLATFORM === 'web') {
      button.addEventListener('click', () => {
        try {
          const a = document.createElement('a');
          a.href = getDataUrl();
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          a.remove();
          onStatus('已开始下载海报 PNG');
        } catch {
          onStatus('请长按或右键保存海报图片');
        }
      });
      return;
    }

    button.addEventListener('click', () => {
      onStatus('请长按海报图片保存');
    });
  }

  getDailySeedFromUrl(): string | null {
    if (BUILD_PLATFORM !== 'web') return null;
    try {
      const params = new URLSearchParams(window.location.search);
      const seed = params.get('seed');
      if (seed && seed.trim().length > 0 && seed.length <= 32) {
        return seed.trim();
      }
    } catch {
      // 忽略
    }
    return null;
  }
}

export const platform = new PlatformAdapter();
