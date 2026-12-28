# 《敬大人》多平台开发规范（Agent 必读）

本游戏需同时兼容 **Web / GitHub Pages**、**小红书小工具（离线 H5 ZIP）** 及后续 **抖音小游戏** 等平台。每次收到功能需求或 Bug 修复时，必须遵循以下规范：

## 1. 平台能力收口原则
- 核心玩法逻辑（`src/game/`）、渲染器（`src/renderers/`）、音效（`src/audio/`）与 UI（`src/ui/`）**禁止直接调用**以下浏览器/平台敏感 API：
  - `localStorage` / `sessionStorage` / `IndexedDB`（统一走 `platform.storageGet` / `platform.storageSet`）
  - `navigator.clipboard.writeText` / `document.execCommand('copy')`（统一走 `platform.shareChallenge`）
  - `<a download>` / blob 下载（统一走 `platform.preparePosterTempFile` + `platform.bindSavePosterButton`）
  - `navigator.vibrate`（统一走 `platform.vibrate`）
  - `fetch` / `XMLHttpRequest` / 外部 CDN 资源（游戏必须保持 100% 离线资源自包含）
- 所有平台差异一律封装在 `src/platform/PlatformAdapter.ts` 中，按 `import.meta.env.VITE_PLATFORM`（`'web' | 'xhs' | 'douyin'`）区分行为。

## 2. 兼容性基线
- **JS 基线**：最低兼容 Android 8.1 Chrome / WebView 61（`es2017`）。禁止直接依赖 `ctx.roundRect` 等较新 API（统一使用 `roundRectPath`）。
- **CSS 基线**：避免把 `inset`、`100dvh`、`aspect-ratio` 作为唯一实现，必须保留 `top/right/bottom/left` 与 `100%`/`100vh` 回退。
- **性能规范**：WebGL DPR 上限 `1.5`，必须保留 `webglcontextlost` 处理与 `visibilitychange` 循环暂停。
- **手势安全规范（小红书 `JS-MEDIA-001`）**：`saveImageToPhotosAlbum` 必须在 `addEventListener('click', ...)` 同步顶层直接调用，严禁放在 `await writeTempFile` 之后或跨层异步封装中（应在生成海报时通过 `preparePosterTempFile` 提前准备 `filePath`，点击时同步回退直传 `dataUrl`）。

## 3. 每次修改完成后的多平台构建与校验
修改代码后，**必须同时验证 Web、小红书与抖音构建**：
```bash
npm run build        # Web / GitHub Pages 产物 -> dist/
npm run pack:xhs     # 小红书离线包构建 + 审计 + 打包 -> jing-daren-xhs.zip
npm run pack:douyin  # 抖音小站双场景校验 + 打包 -> jing-daren-douyin.zip
```
抖音小站版直接复用 `src/` 核心源码（`vite.douyin.config.ts` 多入口输出至 `douyin-app/`）：完整保留原版 `GameEngine` 与 4 套真渲染器（工笔水墨 / 真 Three.js r160 3D夜宴 / 180×320 像素 / TOY风）、`src/douyin/stageHost.ts` 共享主 WebGL 画布 + 离屏 `CanvasTexture` 合成、`src/douyin/CanvasHud.ts` 1:1 复刻全套大厅/局内 HUD/成就/官阶谱/玩法/结算卡、`src/audio/DouyinSoundEngine.ts` 固定 2 槽位对象池化 44.1 kHz 离线 MP3、`hb-subset` 零缺字 `.ttf` 字体、外竖自绘入口 `customDetailEntryButton: true` + `dy.enterDetail()`。**以后任何玩法或渲染需求只需修改共享 `src/`，即可一次构建同步覆盖 Web、小红书、抖音三端。**

详细规范见 [docs/MULTI_PLATFORM.md](./docs/MULTI_PLATFORM.md) 与 `.skill/minitool-zip-builder/SKILL.md`。

## 4. Skill 职责边界
- 项目级 `.skill/minitool-zip-builder`：负责小红书小工具规范校验、修复与 ZIP 打包。
- 用户级 `redapp-cli`：负责通过 CLI 登录、本地模拟器预览、上传、送审；**未经用户明确授权不得执行登录/上传/送审等写操作**。
- 用户级 `douyin-interact-bridge-skill`（配合 `douyin-interact-bridge-cli`）：负责抖音小站 `douyin-app/` 的 `check`、`pack`、无头自检预览、上传与投稿；**未经用户明确授权不得执行 `upload` / `publish`**。
