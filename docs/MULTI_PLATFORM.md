# 《敬大人》多平台适配与发布手册

## 一、平台矩阵

| 平台 | 构建变量 | 构建命令 | 产物位置 | 平台能力实现（`src/platform/PlatformAdapter.ts`） |
| --- | --- | --- | --- | --- |
| **Web / GitHub Pages** | `VITE_PLATFORM=web` | `npm run build` / `npm run build:web` | `dist/` | `localStorage`、`navigator.clipboard`、`a[download]`、`navigator.vibrate` |
| **小红书小工具** | `VITE_PLATFORM=xhs` | `npm run pack:xhs` | `dist-xhs/` + `jing-daren-xhs.zip` | `window.xhs.miniTool.setStorage/getStorage`、`writeTempFile + saveImageToPhotosAlbum`、`share`、`vibrateShort/Long`；IIFE 经典脚本 + `es2017`/`chrome61` |
| **抖音小站互动内容** | `VITE_PLATFORM=douyin`（`vite.douyin.config.ts` 复用 `src/`） | `npm run build:douyin` / `npm run pack:douyin` | `douyin-app/` + `jing-daren-douyin.zip` | 官方 `douyin-interact-bridge-sdk`（`dy`）+ 真 `Three.js r160` + 4 套原版真渲染器 + `CanvasHud` 1:1 全功能复刻 + `DouyinSoundEngine` 对象池离线 44.1 kHz MP3 + `hb-subset` 零缺字 `.ttf` |

## 二、小红书小工具离线包硬性规范（摘自 `minitool-zip-builder`）

1. `index.html` 必须位于 ZIP 根目录，**压缩目录内容而非目录本身**。
2. 禁止 `<script type="module">` 和内联 `<script>`，统一通过 `vite.config.ts` 的 `xhsClassicScriptPlugin()` 转成位于 `</body>` 前的经典 `<script src="./assets/...">`。
3. 禁止任何外部域名资源（`https://...` 图片、字体、样式、脚本）及 `fetch`/`XHR`/`WebSocket`。
4. 禁止 `localStorage`、`navigator.clipboard`、`a[download]`、`eval`/`new Function`/`Worker`/`WASM`。
5. ZIP 总体积上限 10 MiB（建议 ≤ 2 MiB），无 `*.map`、`node_modules`、`.DS_Store`。
6. **`JS-MEDIA-001` 相册写入手势安全规则**：`window.xhs.miniTool.saveImageToPhotosAlbum` 必须直接位于 `addEventListener('click', ...)` 回调的同步顶层，不能位于 `await writeTempFile` 之后或跨层异步封装中。本项目在 `PlatformAdapter.ts` 通过 `preparePosterTempFile` 提前异步准备路径，在 `bindSavePosterButton` 的 `click` 监听内同步直调并回退 `dataUrl`。

## 三、抖音小站互动内容硬性规范（摘自 `douyin-interact-bridge-skill` 1.2.3）

1. **100% 共享核心 + 双场景拆分**：通过 `vite.douyin.config.ts` 将 `src/douyin/main.ts`、`src/douyin/scenes/feed.ts`、`src/douyin/scenes/detail.ts` 编译至 `douyin-app/`，完整复用原版 `GameEngine` 与 4 套真渲染器（工笔水墨、真 Three.js r160 3D夜宴、180×320 像素、TOY风）；`openplay.json` 启用 `detailEntry` 与 `customDetailEntryButton: true`。
2. **唯一主 WebGL 画布 + 离屏 HUD 合成**：主 `<canvas>`（`glCanvas`）独占 `THREE.WebGLRenderer`（`setPixelRatio(Math.min(dpr, 1.5))`），严禁主画布 `getContext('2d')`；2D 渲染器与 `CanvasHud` 一律绘制在独立离屏画布，经 `CanvasTexture`（`generateMipmaps = false`）+ `OrthographicCamera` 合成。构建时设置 `minify: false` 与 `modulePreload: false`，避免变量混淆误报与 `link.rel` 合同报错。
3. **音频离线化与池化**：通过 `resolve.alias` 在抖音构建中将 `SoundEngine` 替换为 `src/audio/DouyinSoundEngine.ts`，使用固定 2 槽位对象池化 44.1 kHz MP3（`assets/audio/`），重播走 `seek(0)` 或 `pause()+play()`，零 Web Audio 合成 API、零 TTS、零 `perf.audio-unpooled-new`。
4. **字体规范**：禁止 `.woff2`，包内使用 OFL `NotoSansSC` 经 `hb-subset` 裁剪覆盖整个 `src/` 的 TrueType `.ttf`（`fonts/JingDaren-Subset.ttf`，1,215 字符，0 汉字缺失）。
5. **验收流程**：`npm run build:douyin` → `douyin-interact-bridge-cli check ./douyin-app --json`（`three.revision: 160`、`container: passed`、`errors: []`）→ `pack` 导出 `jing-daren-douyin.zip` → CLI 内置 `--dpr both` 双 DPR 无头自检（含真 3D 夜宴切换、大厅开局、压杯与切页往返）及 `--scene detail` 独立冷启动 → 人工/Agent 逐张核对截图。

## 四、如何接入新平台

1. 在 `src/platform/PlatformAdapter.ts` 新增对应的分支实现（存储、震动、保存相册、分享）。
2. 如目标平台要求特定打包格式（如 `game.json`、特定入口脚本或分包限制），在 `vite.config.ts` 的 `targetPlatform === 'douyin'` 分支扩展构建插件。
3. 在 `package.json` 补充对应 `pack:douyin` 审计脚本，并同步更新 `AGENTS.md`。
