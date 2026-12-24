# 《敬大人》多平台适配与发布手册

## 一、平台矩阵

| 平台 | 构建变量 | 构建命令 | 产物位置 | 平台能力实现（`src/platform/PlatformAdapter.ts`） |
| --- | --- | --- | --- | --- |
| **Web / GitHub Pages** | `VITE_PLATFORM=web` | `npm run build` / `npm run build:web` | `dist/` | `localStorage`、`navigator.clipboard`、`a[download]`、`navigator.vibrate` |
| **小红书小工具** | `VITE_PLATFORM=xhs` | `npm run pack:xhs` | `dist-xhs/` + `jing-daren-xhs.zip` | `window.xhs.miniTool.setStorage/getStorage`、`writeTempFile + saveImageToPhotosAlbum`、`share`、`vibrateShort/Long`；IIFE 经典脚本 + `es2017`/`chrome61` |
| **抖音小游戏（预留）** | `VITE_PLATFORM=douyin` | `npm run build:douyin` | `dist-douyin/` | 在 `PlatformAdapter.ts` 中接入 `tt.setStorageSync`、`tt.vibrateShort`、`tt.saveImageToPhotosAlbum`、`tt.shareAppMessage` |

## 二、小红书小工具离线包硬性规范（摘自 `minitool-zip-builder`）

1. `index.html` 必须位于 ZIP 根目录，**压缩目录内容而非目录本身**。
2. 禁止 `<script type="module">` 和内联 `<script>`，统一通过 `vite.config.ts` 的 `xhsClassicScriptPlugin()` 转成位于 `</body>` 前的经典 `<script src="./assets/...">`。
3. 禁止任何外部域名资源（`https://...` 图片、字体、样式、脚本）及 `fetch`/`XHR`/`WebSocket`。
4. 禁止 `localStorage`、`navigator.clipboard`、`a[download]`、`eval`/`new Function`/`Worker`/`WASM`。
5. ZIP 总体积上限 10 MiB（建议 ≤ 2 MiB），无 `*.map`、`node_modules`、`.DS_Store`。
6. **`JS-MEDIA-001` 相册写入手势安全规则**：`window.xhs.miniTool.saveImageToPhotosAlbum` 必须直接位于 `addEventListener('click', ...)` 回调的同步顶层，不能位于 `await writeTempFile` 之后或跨层异步封装中。本项目在 `PlatformAdapter.ts` 通过 `preparePosterTempFile` 提前异步准备路径，在 `bindSavePosterButton` 的 `click` 监听内同步直调并回退 `dataUrl`。

## 三、如何接入新平台（例如抖音小游戏）

1. 在 `src/platform/PlatformAdapter.ts` 新增对应的分支实现（存储、震动、保存相册、分享）。
2. 如目标平台要求特定打包格式（如 `game.json`、特定入口脚本或分包限制），在 `vite.config.ts` 的 `targetPlatform === 'douyin'` 分支扩展构建插件。
3. 在 `package.json` 补充对应 `pack:douyin` 审计脚本，并同步更新 `AGENTS.md`。
