import { ACHIEVEMENTS } from '../config/achievements';
import { OFFICIAL_RANKS } from '../config/ranks';
import { roundRectPath } from '../renderers/renderEffects';
import { EndSummary, RenderState, THEME_LIST, ThemeId } from '../types';
import { DouyinStageHost, HitRect } from './stageHost';

interface Palette {
  cardBg: string;
  cardBorder: string;
  cardText: string;
  mutedText: string;
  accent: string;
  accentText: string;
  gold: string;
  pillBg: string;
  pillActiveBg: string;
  pillActiveText: string;
  pillText: string;
  titleColor: string;
  shadow: boolean;
}

function getPalette(theme: ThemeId): Palette {
  if (theme === 'banquet3d') {
    return {
      cardBg: 'rgba(42, 20, 14, 0.88)',
      cardBorder: '#e2b557',
      cardText: '#fff3d4',
      mutedText: '#dec090',
      accent: '#b83226',
      accentText: '#fff6e0',
      gold: '#f5cc64',
      pillBg: 'rgba(30, 14, 10, 0.78)',
      pillActiveBg: '#f5cc64',
      pillActiveText: '#2b120d',
      pillText: '#f5e0b8',
      titleColor: '#ffe18f',
      shadow: false,
    };
  }
  if (theme === 'pixel') {
    return {
      cardBg: 'rgba(26, 20, 50, 0.90)',
      cardBorder: '#6fffe9',
      cardText: '#ffffff',
      mutedText: '#9ef2e8',
      accent: '#ff3b6b',
      accentText: '#ffffff',
      gold: '#ffe45e',
      pillBg: 'rgba(20, 16, 40, 0.84)',
      pillActiveBg: '#ffe45e',
      pillActiveText: '#1a1432',
      pillText: '#ffffff',
      titleColor: '#ffe45e',
      shadow: false,
    };
  }
  if (theme === 'toy') {
    return {
      cardBg: '#fffdf5',
      cardBorder: '#151515',
      cardText: '#151515',
      mutedText: '#443d32',
      accent: '#ff5a36',
      accentText: '#151515',
      gold: '#ffbe0b',
      pillBg: '#fffdf5',
      pillActiveBg: '#ffbe0b',
      pillActiveText: '#151515',
      pillText: '#151515',
      titleColor: '#151515',
      shadow: true,
    };
  }
  return {
    cardBg: 'rgba(248, 238, 214, 0.92)',
    cardBorder: '#9e6f32',
    cardText: '#3b2214',
    mutedText: '#6b4d32',
    accent: '#9c281e',
    accentText: '#fff5df',
    gold: '#d89f2e',
    pillBg: 'rgba(246, 236, 212, 0.86)',
    pillActiveBg: '#9c281e',
    pillActiveText: '#fff5df',
    pillText: '#4e301d',
    titleColor: '#8c2218',
    shadow: false,
  };
}

function drawBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  border: string,
  lw: number,
  hardShadow: boolean,
): void {
  if (hardShadow) {
    ctx.fillStyle = '#151515';
    roundRectPath(ctx, x + 3, y + 3, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = fill;
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fill();
  if (border && lw > 0) {
    ctx.strokeStyle = border;
    ctx.lineWidth = lw;
    roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, Math.max(0, r - 0.5));
    ctx.stroke();
  }
}

function drawTextFit(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  maxW: number,
  fontSize: number,
  fontFamily: string,
  weight = '700',
  minSize = 10,
): void {
  const safeText = String(text).replace(/<[^>]*>/g, '');
  let sz = fontSize;
  ctx.font = `${weight} ${sz}px ${fontFamily}`;
  while (sz > minSize && ctx.measureText(safeText).width > maxW) {
    sz -= 1;
    ctx.font = `${weight} ${sz}px ${fontFamily}`;
  }
  ctx.fillText(safeText, cx, cy);
}

/**
 * 1:1 完整复刻原版 HudController.ts 的全部 Canvas UI：
 * - Feed 轻 UI（4 画风热切换 + 实时官阶 + 中央碰杯热区 + 国风自绘详情入口）
 * - 详情页 · 全屏沉浸大厅（名片卡、右侧印/阶/礼坞、每日御宴、双人同屏、入席敬酒）
 * - 详情页 · 局内完整 HUD（深度/情景/容差/绝妙3圆点/金牌、上官品阶与气泡、大字口令、按压反馈条、双人分隔）
 * - 12 枚成就图鉴、19 级官阶谱（可翻页）、玩法说明、战绩结算卡
 * 绘制与点击命中共用同一份 hitRects，确保 100% 指哪打哪。
 */
export class CanvasHud {
  private host: DouyinStageHost;
  hitRects: HitRect[] = [];

  feedClinks = 0;
  feedBanner = '轻点酒杯，比大人低半寸';
  feedBannerTimer = 0;

  constructor(host: DouyinStageHost) {
    this.host = host;
  }

  private addHit(id: string, x: number, y: number, w: number, h: number, payload?: string): void {
    this.hitRects.push({ id, x, y, w, h, payload });
  }

  hitTest(x: number, y: number): HitRect | null {
    for (let i = this.hitRects.length - 1; i >= 0; i--) {
      const r = this.hitRects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return r;
      }
    }
    return null;
  }

  drawFeed(state: RenderState): void {
    const ctx = this.host.hudCtx;
    const W = this.host.width;
    const H = this.host.height;
    const p = getPalette(state.theme);
    const ff = this.host.fontFamily;
    const safe = this.host.getSafeRect('feed');

    ctx.clearRect(0, 0, W, H);
    this.hitRects = [];

    // 1) 顶部 4 画风切换条（在 Feed 即可实时切换 水墨 / 真3D夜宴 / 像素 / TOY风）
    const topY = safe.top + 8;
    const barBand = this.host.getCenteredBand('feed', topY, topY + 34, 6);
    this.drawThemeBar(ctx, p, ff, barBand.cx, topY, Math.min(barBand.width, 300), 32);

    // 2) 大标题与副标
    const titleY = topY + 62;
    const titleBand = this.host.getCenteredBand('feed', titleY - 24, titleY + 64, 6);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = state.theme === 'toy' ? '#151515' : 'rgba(0,0,0,0.28)';
    drawTextFit(ctx, '敬大人', titleBand.cx + 1, titleY + 2, titleBand.width, 38, ff, '900', 22);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, '敬大人', titleBand.cx, titleY, titleBand.width, 38, ff, '900', 22);

    const subY = titleY + 34;
    ctx.fillStyle = state.theme === 'ink' || state.theme === 'toy' ? p.mutedText : '#f7e5be';
    drawTextFit(
      ctx,
      `${state.bossRank.fullTitle}  ·  已敬 ${this.feedClinks} 盏`,
      titleBand.cx,
      subY,
      titleBand.width,
      14,
      ff,
      '700',
      11,
    );

    const pillW = Math.min(titleBand.width - 10, 240);
    const pillY = subY + 18;
    drawBox(ctx, titleBand.cx - pillW / 2, pillY, pillW, 28, 14, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, this.feedBanner, titleBand.cx, pillY + 14, pillW - 18, 12.5, ff, '700', 10);

    // 3) 底部国风朱砂烫金自绘详情入口按钮（>= 44 逻辑像素高，实际对应 92+ 设计高度）
    const entryH = 48;
    const entryY = Math.min(safe.bottom - entryH - 8, H * 0.78);
    const entryBand = this.host.getCenteredBand('feed', entryY, entryY + entryH, 8);
    const entryW = Math.min(entryBand.width - 8, 210);
    const entryX = entryBand.cx - entryW / 2;
    drawBox(ctx, entryX, entryY, entryW, entryH, 24, p.accent, p.gold, 2.5, p.shadow);
    if (state.theme !== 'toy') {
      ctx.strokeStyle = p.gold;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1;
      roundRectPath(ctx, entryX + 4, entryY + 4, entryW - 8, entryH - 8, 20);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, '入席敬酒 · 赴御宴', entryBand.cx, entryY + entryH / 2, entryW - 24, 17, ff, '900', 13);
    this.addHit('enter-detail', entryX, entryY, entryW, entryH);

    // 4) 中央碰杯试玩热区（透明不遮挡原版真渲染器酒杯）
    const playTop = pillY + 38;
    const playBot = entryY - 12;
    if (playBot > playTop + 60) {
      this.addHit('feed-clink', 16, playTop, W - 32, playBot - playTop);
    }

    this.host.markHudTextureUpdated();
  }

  drawDetail(state: RenderState): void {
    const ctx = this.host.hudCtx;
    const W = this.host.width;
    const H = this.host.height;
    const p = getPalette(state.theme);
    const ff = this.host.fontFamily;
    const safe = this.host.getSafeRect('detail');

    ctx.clearRect(0, 0, W, H);
    this.hitRects = [];

    if (this.host.activeModal !== 'none') {
      if (this.host.activeModal === 'result' && this.host.lastSummary) {
        this.drawResultModal(ctx, p, ff, W, H, safe, this.host.lastSummary);
      } else if (this.host.activeModal === 'ach') {
        this.drawAchModal(ctx, p, ff, W, H, safe);
      } else if (this.host.activeModal === 'ranks') {
        this.drawRanksModal(ctx, p, ff, W, H, safe);
      } else if (this.host.activeModal === 'help') {
        this.drawHelpModal(ctx, p, ff, W, H, safe);
      }
      this.host.markHudTextureUpdated();
      return;
    }

    if (state.phase === 'title') {
      this.drawLobby(ctx, state, p, ff, W, H, safe);
    } else {
      this.drawInGameHud(ctx, state, p, ff, W, H, safe);
    }

    this.host.markHudTextureUpdated();
  }

  private drawThemeBar(
    ctx: CanvasRenderingContext2D,
    p: Palette,
    ff: string,
    cx: number,
    y: number,
    totalW: number,
    h: number,
  ): void {
    const gap = 4;
    const itemW = (totalW - gap * (THEME_LIST.length - 1)) / THEME_LIST.length;
    const startX = cx - totalW / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < THEME_LIST.length; i++) {
      const t = THEME_LIST[i];
      const bx = startX + i * (itemW + gap);
      const active = this.host.getTheme() === t.id;
      drawBox(
        ctx,
        bx,
        y,
        itemW,
        h,
        h / 2,
        active ? p.pillActiveBg : p.pillBg,
        active ? p.gold : p.cardBorder,
        active ? 2 : 1.2,
        p.shadow && active,
      );
      ctx.fillStyle = active ? p.pillActiveText : p.pillText;
      drawTextFit(ctx, t.shortLabel, bx + itemW / 2, y + h / 2, itemW - 8, 12, ff, '800', 10);
      this.addHit('theme', bx, y - 4, itemW, h + 8, t.id);
    }
  }

  private drawLobby(
    ctx: CanvasRenderingContext2D,
    state: RenderState,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
  ): void {
    const topY = safe.top + 6;
    const ctrlW = safe.right - safe.left;
    const muteW = 54;
    const themeW = Math.min(240, ctrlW - muteW - 10);
    this.drawThemeBar(ctx, p, ff, safe.left + themeW / 2, topY, themeW, 30);

    // 音效开关按钮
    const mX = safe.right - muteW;
    const soundOn = this.host.sound.isEnabled();
    drawBox(ctx, mX, topY, muteW, 30, 15, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawTextFit(ctx, soundOn ? '音ON' : '静音', mX + muteW / 2, topY + 15, muteW - 8, 11.5, ff, '800', 9);
    this.addHit('sound', mX - 4, topY - 4, muteW + 8, 38);

    // 官衔名片卡
    const profY = topY + 42;
    const best = this.host.engine.getBestDepth('career');
    const lr = state.lobbyBestRank;
    drawBox(ctx, safe.left, profY, 174, 48, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    drawBox(ctx, safe.left + 8, profY + 8, 32, 32, 6, p.accent, p.gold, 1.5, false);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, lr.grade.slice(0, 1), safe.left + 24, profY + 24, 26, 16, ff, '900', 12);
    ctx.textAlign = 'left';
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, `${lr.grade} · ${lr.title}`, safe.left + 48, profY + 17, 118, 14, ff, '900', 11);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `最高纪录 ${best.toFixed(1)}cm`, safe.left + 48, profY + 35, 118, 11, ff, '700', 9);

    // 主视觉标题
    ctx.textAlign = 'center';
    const titleTop = profY + 68;
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, '古代官场敬酒反应手游', W / 2, titleTop, ctrlW, 12, ff, '700', 10);
    ctx.fillStyle = state.theme === 'toy' ? '#151515' : 'rgba(0,0,0,0.22)';
    drawTextFit(ctx, '敬大人', W / 2 + 1, titleTop + 38, ctrlW, 48, ff, '900', 28);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, '敬大人', W / 2, titleTop + 36, ctrlW, 48, ff, '900', 28);

    const tagW = 192;
    drawBox(ctx, W / 2 - tagW / 2, titleTop + 68, tagW, 24, 12, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, '九品十八阶 · 伴君如伴虎', W / 2, titleTop + 80, tagW - 14, 11.5, ff, '700', 9);

    // 右侧功能坞（印 图鉴 / 阶 官阶谱 / 礼 玩法）
    const dockW = 62;
    const dockH = 54;
    const dockX = safe.right - dockW;
    const unlockedCount = this.host.engine.getUnlockedIds().size;
    const dockItems = [
      { id: 'openAch', seal: '印', label: `${unlockedCount}/${ACHIEVEMENTS.length}` },
      { id: 'openRanks', seal: '阶', label: '官阶谱' },
      { id: 'openHelp', seal: '礼', label: '玩法' },
    ];
    let dockY = Math.max(titleTop + 106, H * 0.44);
    for (let i = 0; i < dockItems.length; i++) {
      const it = dockItems[i];
      drawBox(ctx, dockX, dockY, dockW, dockH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
      drawBox(ctx, dockX + 18, dockY + 7, 26, 24, 6, p.accent, p.gold, 1.2, false);
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, it.seal, dockX + 31, dockY + 19, 22, 13, ff, '900', 10);
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, it.label, dockX + dockW / 2, dockY + 42, dockW - 8, 10.5, ff, '800', 9);
      this.addHit(it.id, dockX - 4, dockY - 2, dockW + 8, dockH + 4);
      dockY += dockH + 10;
    }

    // 底部操作矩阵：每日御宴 + 双人同屏 + 大号主按钮「入席敬酒」
    const hintY = safe.bottom - 14;
    ctx.fillStyle = state.theme === 'ink' || state.theme === 'toy' ? p.mutedText : '#ead2a4';
    drawTextFit(ctx, '支持「长按屏幕」或「向下拖拽」压低酒杯', W / 2, hintY, ctrlW, 11.5, ff, '700', 9);

    const gridBot = hintY - 18;
    const gridH = 92;
    const gridY = gridBot - gridH;
    const playW = Math.min(200, (ctrlW - 10) * 0.56);
    const subW = ctrlW - 10 - playW;

    // 每日御宴
    const miniH = (gridH - 8) / 2;
    drawBox(ctx, safe.left, gridY, subW, miniH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, '每日御宴', safe.left + subW / 2, gridY + 15, subW - 12, 13.5, ff, '900', 10);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, this.host.engine.getDailySeed(), safe.left + subW / 2, gridY + 31, subW - 12, 10, ff, '700', 8);
    this.addHit('start-daily', safe.left, gridY, subW, miniH);

    // 双人同屏
    const duelY = gridY + miniH + 8;
    drawBox(ctx, safe.left, duelY, subW, miniH, 12, p.cardBg, p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, '双人同屏', safe.left + subW / 2, duelY + 15, subW - 12, 13.5, ff, '900', 10);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, '酒桌面对面', safe.left + subW / 2, duelY + 31, subW - 12, 10, ff, '700', 8);
    this.addHit('start-duel', safe.left, duelY, subW, miniH);

    // 主按钮：入席敬酒
    const playX = safe.left + subW + 10;
    drawBox(ctx, playX, gridY, playW, gridH, 18, p.accent, p.gold, 2.5, p.shadow);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, '入席敬酒', playX + playW / 2, gridY + 35, playW - 18, 22, ff, '900', 16);
    ctx.fillStyle = p.gold;
    drawTextFit(ctx, '仕途无尽 · 开始', playX + playW / 2, gridY + 64, playW - 18, 12, ff, '800', 10);
    this.addHit('start-career', playX, gridY, playW, gridH);
  }

  private drawInGameHud(
    ctx: CanvasRenderingContext2D,
    state: RenderState,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
  ): void {
    const topY = safe.top + 6;
    const ctrlW = safe.right - safe.left;
    const rightCtrlW = 98;
    const themeW = Math.min(220, ctrlW - rightCtrlW - 8);
    this.drawThemeBar(ctx, p, ff, safe.left + themeW / 2, topY, themeW, 28);

    // 大厅 + 音效按钮
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const homeX = safe.right - rightCtrlW;
    drawBox(ctx, homeX, topY, 46, 28, 14, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '大厅', homeX + 23, topY + 14, 38, 11.5, ff, '800', 9);
    this.addHit('home', homeX - 2, topY - 4, 50, 36);

    const soundX = homeX + 52;
    drawBox(ctx, soundX, topY, 46, 28, 14, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, this.host.sound.isEnabled() ? '音ON' : '静音', soundX + 23, topY + 14, 38, 10.5, ff, '800', 8);
    this.addHit('sound', soundX - 2, topY - 4, 50, 36);

    // 双人同屏分隔线与上席提示
    if (state.mode === 'duel') {
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(0, H * 0.45);
      ctx.lineTo(W, H * 0.45);
      ctx.stroke();
      ctx.setLineDash([]);

      const dY = topY + 38;
      drawBox(ctx, safe.left, dY, 112, 26, 13, p.cardBg, p.cardBorder, 1.2, false);
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, `上席 · ${state.duelP2Wins}胜`, safe.left + 56, dY + 13, 98, 12, ff, '800', 9);
      drawBox(ctx, safe.right - 122, dY, 122, 26, 13, p.cardBg, p.cardBorder, 1.2, false);
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, '长按上半屏压杯', safe.right - 61, dY + 13, 110, 11, ff, '700', 9);
    }

    // 左上：深度 + 情景 + 容差 + 绝妙三圆点 + 金牌
    const rowY = topY + (state.mode === 'duel' ? 74 : 42);
    ctx.textAlign = 'left';
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `${state.cameraDepthCm.toFixed(1)} cm`, safe.left, rowY + 16, 140, 28, ff, '900', 20);
    ctx.fillStyle = state.theme === 'ink' || state.theme === 'toy' ? p.mutedText : '#f2ddba';
    drawTextFit(ctx, state.zone.name, safe.left, rowY + 40, 120, 13, ff, '800', 10);

    drawBox(ctx, safe.left, rowY + 52, 102, 22, 11, p.gold, p.cardBorder, 1.2, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#2b120d';
    drawTextFit(ctx, `容差 ${state.toleranceCm.toFixed(1)}cm`, safe.left + 51, rowY + 63, 90, 11, ff, '900', 9);

    // 绝妙圆点与免罪金牌
    let dotX = safe.left + 8;
    const dotY = rowY + 86;
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < state.pardonCharge ? p.gold : 'rgba(255,255,255,0.22)';
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(dotX + i * 14, dotY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = state.theme === 'ink' || state.theme === 'toy' ? p.cardText : '#fff2cf';
    drawTextFit(
      ctx,
      state.hasPardon ? '金牌护体!' : `绝妙${state.pardonCharge}/3`,
      dotX + 44,
      dotY,
      90,
      11,
      ff,
      '800',
      9,
    );

    // 右上：上官品阶徽章 + 气泡台词
    const badgeW = Math.min(136, ctrlW * 0.39);
    const badgeX = safe.right - badgeW;
    drawBox(ctx, badgeX, rowY, badgeW, 28, 14, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, state.visualBossRank.fullTitle, badgeX + badgeW / 2, rowY + 14, badgeW - 14, 12.5, ff, '800', 10);

    const bubW = Math.min(156, ctrlW * 0.45);
    const bubX = safe.right - bubW;
    drawBox(ctx, bubX, rowY + 34, bubW, 34, 12, '#fffdf5', p.cardBorder, 1.5, p.shadow);
    ctx.fillStyle = '#362115';
    drawTextFit(ctx, state.bossSpeech, bubX + bubW / 2, rowY + 51, bubW - 14, 12, ff, '800', 9);

    // 奇遇横幅
    if (state.eventKind !== 'none' && state.eventRevealed) {
      const evText = state.eventKind === 'emperor_disguise' ? '奇遇：微服私访圣驾亲临！' : '奇遇：钦差巡宴 连升两级！';
      const evW = Math.min(ctrlW - 20, 236);
      drawBox(ctx, W / 2 - evW / 2, rowY + 98, evW, 28, 14, p.accent, p.gold, 2, false);
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, evText, W / 2, rowY + 112, evW - 16, 12, ff, '900', 10);
    }

    // 中央大字口令（敬 / 大 / 人！）与即时判词
    if (state.chantText) {
      const cy = H * 0.34;
      const sc = 1 + state.chantPulse * 0.22;
      ctx.save();
      ctx.translate(W / 2, cy);
      ctx.scale(sc, sc);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      drawTextFit(ctx, state.chantText, 2, 3, ctrlW - 20, 52, ff, '900', 26);
      ctx.fillStyle = state.phase === 'pardon' ? '#ffe066' : state.phase === 'success' ? '#ffe57f' : p.gold;
      drawTextFit(ctx, state.chantText, 0, 0, ctrlW - 20, 52, ff, '900', 26);
      ctx.restore();
    }

    // 底部按压反馈进度条按钮 + 己方品阶
    const footY = safe.bottom - 14;
    ctx.textAlign = 'center';
    ctx.fillStyle = state.theme === 'ink' || state.theme === 'toy' ? p.mutedText : '#f2deb6';
    drawTextFit(
      ctx,
      `己方：${state.playerRank.grade}·${state.playerRank.title}（已胜 ${state.wins} 轮）`,
      W / 2,
      footY,
      ctrlW,
      11.5,
      ff,
      '700',
      9,
    );

    const padH = 48;
    const padY = footY - padH - 12;
    const padW = Math.min(ctrlW, 332);
    const padX = W / 2 - padW / 2;
    drawBox(ctx, padX, padY, padW, padH, 24, 'rgba(34, 16, 10, 0.88)', p.gold, 2, p.shadow);
    // 动态填充按压速度条
    const fillPct = state.isHoldingP1 ? Math.max(0.22, state.pressSpeedNorm) : 0.08;
    const fillW = (padW - 8) * fillPct;
    ctx.fillStyle = state.inZone ? '#ffd859' : state.isHoldingP1 ? '#e09b3d' : 'rgba(240, 196, 94, 0.45)';
    roundRectPath(ctx, padX + 4, padY + 4, fillW, padH - 8, 20);
    ctx.fill();

    ctx.fillStyle = '#fff6df';
    const padLabel = state.inPerfectZone
      ? '绝妙位置！稳住！'
      : state.inZone
        ? '好位置！保持！'
        : state.isHoldingP1
          ? '正在压低酒杯…'
          : '按住 或 下拉 压低酒杯';
    drawTextFit(ctx, padLabel, W / 2, padY + padH / 2, padW - 28, 15, ff, '900', 12);
    this.addHit('press-pad', padX, padY, padW, padH);
  }

  private drawResultModal(
    ctx: CanvasRenderingContext2D,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
    summary: EndSummary,
  ): void {
    ctx.fillStyle = 'rgba(14, 8, 6, 0.62)';
    ctx.fillRect(0, 0, W, H);

    const cardW = Math.min(safe.right - safe.left - 8, 326);
    const cardH = Math.min(safe.bottom - safe.top - 24, 490);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;

    drawBox(ctx, cardX, cardY, cardW, cardH, 20, p.cardBg, p.cardBorder, 3, p.shadow);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const title = summary.mode === 'duel'
      ? (summary.duelWinner === 'p1' ? '下席胜出！' : '上席胜出！')
      : (summary.reason === 'high' ? '礼失 · 案上失仪' : '礼过 · 挥空散席');
    ctx.fillStyle = '#d13d2e';
    drawTextFit(ctx, title, cx, cardY + 38, cardW - 28, 22, ff, '900', 16);

    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, summary.endTitle, cx, cardY + 72, cardW - 28, 18, ff, '900', 14);

    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `“${summary.bossLine}”`, cx, cardY + 102, cardW - 30, 12.5, ff, '700', 10);

    // 战绩数据盒
    const statY = cardY + 124;
    drawBox(ctx, cardX + 18, statY, cardW - 36, 98, 14, 'rgba(0,0,0,0.06)', p.cardBorder, 1.2, false);
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `${summary.depthCm.toFixed(1)} cm`, cx, statY + 30, cardW - 56, 30, ff, '900', 22);
    ctx.fillStyle = p.cardText;
    drawTextFit(ctx, `连敬 ${summary.wins} 位大人 · 最高见 ${summary.maxRank.fullTitle}`, cx, statY + 62, cardW - 52, 12.5, ff, '800', 10);
    ctx.fillStyle = summary.isNewBest ? '#d13d2e' : p.mutedText;
    drawTextFit(
      ctx,
      `${summary.isNewBest ? '新纪录! ' : ''}历史最佳 ${summary.bestDepthCm.toFixed(1)}cm · ${summary.zone.name}`,
      cx,
      statY + 84,
      cardW - 52,
      11.5,
      ff,
      '800',
      9,
    );

    // 本局新解锁成就
    if (summary.newlyUnlocked.length > 0) {
      const names = summary.newlyUnlocked.slice(0, 2).map((a) => `【${a.name}】`).join(' ');
      ctx.fillStyle = p.gold;
      drawTextFit(ctx, `解锁印鉴：${names}`, cx, statY + 118, cardW - 32, 12, ff, '800', 10);
    }

    // 操作按钮组
    const btnW = cardW - 44;
    const btnX = cx - btnW / 2;
    let by = cardY + cardH - 178;

    drawBox(ctx, btnX, by, btnW, 48, 24, p.accent, p.gold, 2.5, p.shadow);
    ctx.fillStyle = p.accentText;
    drawTextFit(ctx, '再赴御宴（再来一局）', cx, by + 24, btnW - 24, 16, ff, '900', 12);
    this.addHit('retry', btnX, by, btnW, 48);

    by += 58;
    const halfW = (btnW - 10) / 2;
    drawBox(ctx, btnX, by, halfW, 42, 21, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '返回大厅', btnX + halfW / 2, by + 21, halfW - 12, 14, ff, '800', 11);
    this.addHit('result-home', btnX, by, halfW, 42);

    drawBox(ctx, btnX + halfW + 10, by, halfW, 42, 21, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '换画风', btnX + halfW + 10 + halfW / 2, by + 21, halfW - 12, 14, ff, '800', 11);
    this.addHit('cycle-theme', btnX + halfW + 10, by, halfW, 42);

    by += 52;
    drawBox(ctx, btnX, by, btnW, 38, 19, p.pillBg, p.cardBorder, 1.2, false);
    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, '查看印鉴图鉴', cx, by + 19, btnW - 20, 12.5, ff, '800', 10);
    this.addHit('openAch', btnX, by, btnW, 38);
  }

  private drawAchModal(
    ctx: CanvasRenderingContext2D,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
  ): void {
    ctx.fillStyle = 'rgba(14, 8, 6, 0.68)';
    ctx.fillRect(0, 0, W, H);
    const unlocked = this.host.engine.getUnlockedIds();

    const cardW = Math.min(safe.right - safe.left - 4, 344);
    const cardH = Math.min(safe.bottom - safe.top - 16, 560);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;

    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, `印鉴图鉴（${unlocked.size}/${ACHIEVEMENTS.length}）`, cardX + 16, cardY + 28, cardW - 100, 17, ff, '900', 13);

    drawBox(ctx, cardX + cardW - 68, cardY + 12, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '关闭', cardX + cardW - 41, cardY + 28, 44, 13, ff, '800', 10);
    this.addHit('close-modal', cardX + cardW - 72, cardY + 8, 62, 40);

    const cols = 2;
    const gap = 8;
    const itemW = (cardW - 28 - gap) / cols;
    const rows = 6;
    const gridTop = cardY + 54;
    const itemH = Math.min(72, (cardH - 70 - gap * (rows - 1)) / rows);

    for (let i = 0; i < ACHIEVEMENTS.length; i++) {
      const a = ACHIEVEMENTS[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const ix = cardX + 14 + col * (itemW + gap);
      const iy = gridTop + row * (itemH + gap);
      const got = unlocked.has(a.id);

      drawBox(ctx, ix, iy, itemW, itemH, 10, got ? 'rgba(240, 196, 94, 0.20)' : 'rgba(0,0,0,0.06)', got ? p.gold : p.cardBorder, 1.2, false);
      drawBox(ctx, ix + 6, iy + 8, 32, 32, 6, got ? p.accent : 'rgba(120,110,100,0.35)', got ? p.gold : 'transparent', 1, false);
      ctx.textAlign = 'center';
      ctx.fillStyle = got ? p.accentText : p.mutedText;
      drawTextFit(ctx, a.stamp, ix + 22, iy + 24, 28, 11, ff, '900', 9);
      ctx.textAlign = 'left';
      ctx.fillStyle = got ? p.cardText : p.mutedText;
      drawTextFit(ctx, a.name, ix + 44, iy + 20, itemW - 50, 12.5, ff, '900', 9);
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, a.desc, ix + 8, iy + itemH - 14, itemW - 16, 9.5, ff, '700', 8);
    }
  }

  private drawRanksModal(
    ctx: CanvasRenderingContext2D,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
  ): void {
    ctx.fillStyle = 'rgba(14, 8, 6, 0.68)';
    ctx.fillRect(0, 0, W, H);

    const cardW = Math.min(safe.right - safe.left - 4, 340);
    const cardH = Math.min(safe.bottom - safe.top - 16, 540);
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;

    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, '九品十八阶 · 官阶谱', cardX + 16, cardY + 28, cardW - 100, 16, ff, '900', 12);

    drawBox(ctx, cardX + cardW - 68, cardY + 12, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '关闭', cardX + cardW - 41, cardY + 28, 44, 13, ff, '800', 10);
    this.addHit('close-modal', cardX + cardW - 72, cardY + 8, 62, 40);

    const perPage = 7;
    const totalPages = Math.ceil(OFFICIAL_RANKS.length / perPage);
    const page = Math.max(0, Math.min(totalPages - 1, this.host.rankPage));
    const slice = OFFICIAL_RANKS.slice(page * perPage, page * perPage + perPage);
    const rowTop = cardY + 58;
    const rowH = (cardH - 122) / perPage;

    for (let i = 0; i < slice.length; i++) {
      const r = slice[i];
      const ry = rowTop + i * rowH;
      drawBox(ctx, cardX + 14, ry + 3, cardW - 28, rowH - 6, 10, 'rgba(0,0,0,0.05)', p.cardBorder, 1, false);
      drawBox(ctx, cardX + 22, ry + (rowH - 22) / 2, 16, 22, 4, r.sleeveMain, r.sleeveTrim, 1.5, false);
      ctx.textAlign = 'left';
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, `${r.id}. ${r.fullTitle}`, cardX + 46, ry + rowH / 2, 150, 13.5, ff, '800', 10);
      ctx.textAlign = 'right';
      ctx.fillStyle = p.mutedText;
      drawTextFit(ctx, `压速 ${r.pressSpeed} · 假动作 ${Math.round(r.feintChance * 100)}%`, cardX + cardW - 22, ry + rowH / 2, 130, 10.5, ff, '700', 9);
    }

    // 翻页按钮
    const fy = cardY + cardH - 50;
    drawBox(ctx, cardX + 16, fy, 74, 34, 17, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '上一页', cardX + 53, fy + 17, 60, 12.5, ff, '800', 10);
    this.addHit('rank-prev', cardX + 12, fy - 4, 82, 42);

    ctx.fillStyle = p.mutedText;
    drawTextFit(ctx, `${page + 1} / ${totalPages}`, cx, fy + 17, 70, 12.5, ff, '800', 10);

    drawBox(ctx, cardX + cardW - 90, fy, 74, 34, 17, p.pillBg, p.cardBorder, 1.5, false);
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '下一页', cardX + cardW - 53, fy + 17, 60, 12.5, ff, '800', 10);
    this.addHit('rank-next', cardX + cardW - 94, fy - 4, 82, 42);
  }

  private drawHelpModal(
    ctx: CanvasRenderingContext2D,
    p: Palette,
    ff: string,
    W: number,
    H: number,
    safe: { left: number; top: number; right: number; bottom: number },
  ): void {
    ctx.fillStyle = 'rgba(14, 8, 6, 0.68)';
    ctx.fillRect(0, 0, W, H);
    const cardW = Math.min(safe.right - safe.left - 8, 326);
    const cardH = 330;
    const cx = W / 2;
    const cardX = cx - cardW / 2;
    const cardY = (safe.top + safe.bottom) / 2 - cardH / 2;

    drawBox(ctx, cardX, cardY, cardW, cardH, 18, p.cardBg, p.cardBorder, 2.5, p.shadow);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.titleColor;
    drawTextFit(ctx, '古代酒桌礼仪', cardX + 18, cardY + 30, cardW - 100, 18, ff, '900', 14);

    drawBox(ctx, cardX + cardW - 68, cardY + 14, 54, 32, 16, p.pillBg, p.cardBorder, 1.5, false);
    ctx.textAlign = 'center';
    ctx.fillStyle = p.pillText;
    drawTextFit(ctx, '关闭', cardX + cardW - 41, cardY + 30, 44, 13, ff, '800', 10);
    this.addHit('close-modal', cardX + cardW - 72, cardY + 10, 62, 40);

    const steps = [
      ['1', '按住或向下拖动屏幕压低你的酒杯，松手微微回弹。'],
      ['2', '听到「敬・大・人！」三拍落定瞬间，杯沿必须低于上官且落在金色容差带内。'],
      ['3', '贴近杯底可得「绝妙」，攒满 3 次自动获赐【免罪金牌】抵消一次失误！'],
      ['4', '顶部随时可热切换 水墨 / 真3D夜宴 / 像素 / TOY风 四套画风。'],
    ];
    let sy = cardY + 78;
    for (const [num, desc] of steps) {
      drawBox(ctx, cardX + 18, sy - 12, 24, 24, 12, p.accent, p.gold, 1, false);
      ctx.textAlign = 'center';
      ctx.fillStyle = p.accentText;
      drawTextFit(ctx, num, cardX + 30, sy, 20, 13, ff, '900', 10);
      ctx.textAlign = 'left';
      ctx.fillStyle = p.cardText;
      drawTextFit(ctx, desc.slice(0, 17), cardX + 52, sy - 6, cardW - 68, 12.5, ff, '700', 10);
      if (desc.length > 17) {
        drawTextFit(ctx, desc.slice(17), cardX + 52, sy + 12, cardW - 68, 12.5, ff, '700', 10);
      }
      sy += 60;
    }
  }
}
