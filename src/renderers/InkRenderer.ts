import { RenderState, VesselKind } from '../types';
import { StageRenderer } from './StageRenderer';
import { drawFloatingDust, drawSharedFeedback2D, easeOutCubic, roundRectPath } from './renderEffects';

/** 风格一：国风工笔水墨 × 宣纸印章风（精修大厅全景 + 丝滑工笔卷轴） */
export class InkRenderer implements StageRenderer {
  readonly theme = 'ink' as const;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 390;
  private height = 844;
  private paperPattern: CanvasPattern | null = null;

  constructor(container: HTMLElement | null) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'stage-canvas';
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D 不可用');
    this.ctx = ctx;
    this.paperPattern = this.ctx.createPattern(this.createPaperTexture(), 'repeat');
  }

  private createPaperTexture(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = 180;
    c.height = 180;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f3e9d2';
    g.fillRect(0, 0, 180, 180);
    for (let i = 0; i < 820; i++) {
      const x = Math.random() * 180;
      const y = Math.random() * 180;
      const a = 0.02 + Math.random() * 0.045;
      g.fillStyle = Math.random() > 0.45 ? `rgba(138, 108, 72, ${a})` : `rgba(255, 250, 236, ${a * 1.4})`;
      g.fillRect(x, y, 1 + Math.random() * 3, 1);
    }
    for (let i = 0; i < 28; i++) {
      g.strokeStyle = `rgba(122, 92, 58, ${0.03 + Math.random() * 0.035})`;
      g.lineWidth = 0.8;
      g.beginPath();
      const sx = Math.random() * 180;
      const sy = Math.random() * 180;
      g.moveTo(sx, sy);
      g.quadraticCurveTo(sx + 8, sy + (Math.random() - 0.5) * 8, sx + 22, sy + (Math.random() - 0.5) * 10);
      g.stroke();
    }
    return c;
  }

  resize(width: number, height: number, maxDpr = 2): void {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  render(state: RenderState): void {
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    ctx.save();

    if (state.shakeIntensity > 0.2) {
      const s = state.shakeIntensity * 0.55;
      ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    }

    this.drawBackground(state, W, H);
    this.drawDepthWorld(state, W, H);

    // 漂浮金箔微尘
    drawFloatingDust(ctx, W, H, state.time, state.cameraDepthCm < 40 ? '#b88530' : '#f5d273', 22);

    const pxPerCm = Math.max(7.2, Math.min(11.5, H / 76));
    const isLobby = state.phase === 'title';
    const centerY = isLobby ? H * 0.59 : H * 0.53;
    const bossEffDepth = state.bossDepthCm + state.bossWobbleCm;
    const bossY = centerY + (bossEffDepth - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;

    // 局内发光目标带
    if (!isLobby) {
      if (state.mode === 'duel') {
        this.drawDuelBand(state, W, playerY, bossY, pxPerCm);
      } else {
        this.drawTargetBand(state, W, bossY, pxPerCm);
      }
    } else {
      // 大厅中央柔和鎏金光晕衬托主酒爵
      const glow = ctx.createRadialGradient(W * 0.5, centerY - 6, 12, W * 0.5, centerY - 6, W * 0.48);
      glow.addColorStop(0, 'rgba(242, 202, 108, 0.36)');
      glow.addColorStop(1, 'rgba(242, 202, 108, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(W * 0.5, centerY - 6, W * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }

    // 左侧玩家官袖 + 酒杯（大厅展示历史最高荣誉官袖）
    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    const leftX = isLobby ? W * 0.33 : W * 0.30;
    this.drawPlayerSide(
      ctx, leftX, playerY, pRank.sleeveMain, pRank.sleeveDark, pRank.sleeveTrim,
      pRank.vessel, state.playerTilt, state.liquidSloshPlayer, state.time, W,
    );

    // 右侧上官（支持丝滑滑入 & 柔和淡出）
    const enterT = easeOutCubic(state.bossEnterProgress);
    const exitT = state.bossExitProgress;
    const slideOffset = (1 - enterT) * W * 0.38 + exitT * W * 0.25;
    const rightX = (isLobby ? W * 0.67 : W * 0.70) + slideOffset;
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, Math.min(1, enterT * (1 - exitT * 0.85)));
    this.drawBossSide(
      ctx, rightX, bossY, br.sleeveMain, br.sleeveDark, br.sleeveTrim, br.sleeveAccent,
      br.vessel, state.bossTilt, state.liquidSloshBoss, state.time, W,
    );
    ctx.restore();

    // 粒子
    this.drawParticles(state, W, H);

    // 触控反馈层
    drawSharedFeedback2D(ctx, state, W, H, leftX, playerY, '#e6b84c', '#4a2e16');

    if (state.flashAlpha > 0.01) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.25;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  private drawBackground(state: RenderState, W: number, H: number): void {
    const ctx = this.ctx;
    const d = state.cameraDepthCm;
    if (this.paperPattern) {
      ctx.fillStyle = this.paperPattern;
      ctx.fillRect(0, 0, W, H);
    } else {
      ctx.fillStyle = '#f2e8d1';
      ctx.fillRect(0, 0, W, H);
    }

    const deepT = Math.min(1, Math.max(0, (d - 32) / 520));
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (d < 40) {
      grad.addColorStop(0, 'rgba(222, 200, 162, 0.34)');
      grad.addColorStop(0.52, 'rgba(204, 178, 134, 0.14)');
      grad.addColorStop(1, 'rgba(96, 66, 42, 0.34)');
    } else if (d < 240) {
      grad.addColorStop(0, `rgba(42, 30, 22, ${0.42 + deepT * 0.22})`);
      grad.addColorStop(0.6, `rgba(74, 56, 40, ${0.38 + deepT * 0.18})`);
      grad.addColorStop(1, `rgba(34, 24, 18, ${0.52 + deepT * 0.2})`);
    } else if (d < 650) {
      grad.addColorStop(0, 'rgba(24, 34, 38, 0.72)');
      grad.addColorStop(0.55, 'rgba(38, 46, 42, 0.62)');
      grad.addColorStop(1, 'rgba(18, 22, 22, 0.78)');
    } else {
      grad.addColorStop(0, 'rgba(42, 16, 22, 0.80)');
      grad.addColorStop(0.55, 'rgba(66, 24, 34, 0.68)');
      grad.addColorStop(1, 'rgba(20, 8, 12, 0.84)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 远山层叠水墨剪影（大厅与宴桌层专属意境）
    if (d < 65) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - (d - 15) / 50);
      ctx.fillStyle = 'rgba(72, 62, 52, 0.11)';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.62);
      ctx.quadraticCurveTo(W * 0.22, H * 0.44, W * 0.48, H * 0.54);
      ctx.quadraticCurveTo(W * 0.78, H * 0.40, W, H * 0.56);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(92, 72, 54, 0.08)';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.68);
      ctx.quadraticCurveTo(W * 0.30, H * 0.54, W * 0.62, H * 0.62);
      ctx.quadraticCurveTo(W * 0.85, H * 0.50, W, H * 0.66);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // 晕染墨云
      for (let i = 0; i < 3; i++) {
        const cx = W * (0.2 + i * 0.32) + Math.sin(state.time * 0.22 + i) * 14;
        const cy = H * 0.16 + i * 20;
        ctx.fillStyle = 'rgba(66, 54, 42, 0.09)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, W * 0.28, 42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawDepthWorld(state: RenderState, W: number, H: number): void {
    const ctx = this.ctx;
    const d = state.cameraDepthCm;
    const pxPerCm = Math.max(7.2, Math.min(11.5, H / 76));
    const tableOffsetY = (1 - d) * pxPerCm;

    if (d < 80) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - (d - 12) / 52);
      // 雕花木窗棂
      ctx.strokeStyle = 'rgba(92, 62, 38, 0.24)';
      ctx.lineWidth = 2;
      const winY = H * 0.22 + tableOffsetY * 0.25;
      for (const wx of [14, W - 94]) {
        ctx.fillStyle = 'rgba(255, 224, 152, 0.22)';
        ctx.fillRect(wx, winY, 80, 185);
        ctx.strokeRect(wx, winY, 80, 185);
        for (let i = 1; i < 4; i++) {
          ctx.beginPath(); ctx.moveTo(wx + i * 20, winY); ctx.lineTo(wx + i * 20, winY + 185); ctx.stroke();
        }
        for (let j = 1; j < 7; j++) {
          ctx.beginPath(); ctx.moveTo(wx, winY + j * 26); ctx.lineTo(wx + 80, winY + j * 26); ctx.stroke();
        }
      }

      // 飞檐垂挂红灯笼
      const lanternY = H * 0.14 + tableOffsetY * 0.4;
      this.drawInkLantern(W * 0.13, lanternY, 21, state.time, '#d1432d');
      this.drawInkLantern(W * 0.87, lanternY + 4, 21, state.time + 1.2, '#d1432d');
      this.drawInkLantern(W * 0.28, lanternY + 34, 13, state.time + 0.6, '#dc5b34');
      this.drawInkLantern(W * 0.72, lanternY + 30, 13, state.time + 2.0, '#dc5b34');
      ctx.restore();
    }

    // 红木八仙桌（严格锚定 40cm 桌面分界线，1~30cm 绝不与酒杯重叠穿模）
    const centerY = state.phase === 'title' ? H * 0.59 : H * 0.53;
    const tableY = state.phase === 'title'
      ? H * 0.77
      : centerY + (40 - d) * pxPerCm + 28;
    if (tableY > -120 && tableY < H + 80) {
      ctx.save();
      ctx.fillStyle = '#3b2416';
      ctx.fillRect(W * 0.08, tableY + 26, 16, 260);
      ctx.fillRect(W * 0.92 - 16, tableY + 26, 16, 260);

      const tGrad = ctx.createLinearGradient(0, tableY, 0, tableY + 44);
      tGrad.addColorStop(0, '#855333');
      tGrad.addColorStop(0.55, '#593420');
      tGrad.addColorStop(1, '#3d2214');
      ctx.fillStyle = tGrad;
      ctx.fillRect(0, tableY, W, 38);
      ctx.strokeStyle = '#2a160c';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-2, tableY, W + 4, 38);

      ctx.fillStyle = '#472818';
      ctx.fillRect(0, tableY + 38, W, 24);
      ctx.strokeStyle = '#b4874b';
      ctx.lineWidth = 1.2;
      for (let x = 22; x < W - 24; x += 48) ctx.strokeRect(x, tableY + 44, 30, 12);

      this.drawInkWinePot(W * 0.74, tableY - 6);
      this.drawInkDish(W * 0.27, tableY + 12, '#823b26');
      this.drawInkDish(W * 0.50, tableY + 16, '#c27e35');
      ctx.restore();
    }

    if (d > 55 && d < 320) {
      const alpha = Math.min(0.85, (d - 55) / 50) * Math.min(1, (320 - d) / 50);
      ctx.save();
      ctx.globalAlpha = alpha;
      const scrollY = (-(d - 120) * pxPerCm * 0.38) % 140;
      for (let row = -1; row < 4; row++) {
        const y = H * 0.25 + row * 145 + scrollY;
        this.drawInkJar(W * 0.12, y);
        this.drawInkJar(W * 0.88, y + 40);
      }
      ctx.restore();
    }

    if (d > 210 && d < 460) {
      ctx.save();
      ctx.strokeStyle = 'rgba(130, 182, 194, 0.18)';
      ctx.lineWidth = 1.5;
      const sy = (-(d * pxPerCm * 0.35)) % 44;
      for (let y = sy; y < H; y += 44) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        const off = (Math.round(y / 44) % 2) * 32;
        for (let x = off; x < W; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 44); ctx.stroke();
        }
      }
      ctx.restore();
    }

    if (d > 380) {
      ctx.save();
      const col = d >= 650 ? '#e63c5a' : '#4ec494';
      const sy = (-(d * pxPerCm * 0.28)) % 220;
      for (let i = 0; i < 4; i++) {
        const ly = i * 220 + sy + 80;
        this.drawInkLantern(W * 0.10, ly, 15, state.time + i, col);
        this.drawInkLantern(W * 0.90, ly + 70, 15, state.time + i + 1, col);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = d < 40 ? 'rgba(90, 62, 36, 0.28)' : 'rgba(218, 185, 118, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, W - 16, H - 16);
    ctx.restore();
  }

  private drawInkLantern(x: number, y: number, r: number, t: number, color: string): void {
    const ctx = this.ctx;
    const sway = Math.sin(t * 1.4) * 2.5;
    ctx.save();
    ctx.translate(x + sway, y);
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 2.8);
    glow.addColorStop(0, 'rgba(255, 198, 92, 0.42)');
    glow.addColorStop(1, 'rgba(255, 140, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, r * 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5c3c22';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -r - 42); ctx.lineTo(0, -r); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.85, r * 1.02, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4f2014'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = 'rgba(255, 232, 160, 0.58)';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.36, r * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c89b3c';
    ctx.fillRect(-r * 0.42, -r * 1.08, r * 0.84, 4);
    ctx.fillRect(-r * 0.42, r * 0.96, r * 0.84, 4);
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, r * 1.02); ctx.lineTo(0, r * 1.72); ctx.stroke();
    ctx.restore();
  }

  private drawInkWinePot(x: number, y: number): void {
    const ctx = this.ctx;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#f2f0e6'; ctx.strokeStyle = '#3b4a5e'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#3c63a6';
    ctx.beginPath(); ctx.arc(0, 2, 8, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.fillStyle = '#f2f0e6'; ctx.fillRect(-5, -27, 10, 12);
    ctx.strokeStyle = '#3b4a5e'; ctx.strokeRect(-5, -27, 10, 12);
    ctx.fillStyle = '#3c63a6'; ctx.fillRect(-7, -31, 14, 4);
    ctx.beginPath(); ctx.moveTo(-14, -4); ctx.quadraticCurveTo(-28, -10, -24, -22); ctx.stroke();
    ctx.restore();
  }

  private drawInkDish(x: number, y: number, foodColor: string): void {
    const ctx = this.ctx;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#f2efe6'; ctx.strokeStyle = '#475461'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = foodColor;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.ellipse(i * 6, -3 + Math.abs(i), 5, 3, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  private drawInkJar(x: number, y: number): void {
    const ctx = this.ctx;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#5c3c28'; ctx.strokeStyle = '#26170e'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b32f24';
    ctx.beginPath(); ctx.ellipse(0, -24, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d7ae';
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(10, 0); ctx.lineTo(0, 10); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  private drawTargetBand(state: RenderState, W: number, bossY: number, pxPerCm: number): void {
    const ctx = this.ctx;
    const bandTop = bossY + 1;
    const bandH = Math.max(26, state.toleranceCm * pxPerCm);
    const bandRight = W * 0.63;
    const perfH = Math.min(bandH * 0.36, Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm);

    ctx.save();
    const grad = ctx.createLinearGradient(0, bandTop, bandRight, bandTop);
    if (state.inZone) {
      grad.addColorStop(0, 'rgba(246, 200, 74, 0.32)');
      grad.addColorStop(0.55, 'rgba(255, 214, 92, 0.60)');
      grad.addColorStop(1, 'rgba(255, 232, 140, 0.78)');
    } else if (state.tooLow) {
      grad.addColorStop(0, 'rgba(180, 72, 62, 0.14)');
      grad.addColorStop(1, 'rgba(214, 88, 74, 0.36)');
    } else {
      grad.addColorStop(0, 'rgba(235, 205, 132, 0.15)');
      grad.addColorStop(1, 'rgba(252, 224, 148, 0.44)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, bandTop, bandRight, bandH);

    // 「绝妙」黄金紧贴子区高亮条
    ctx.fillStyle = state.inPerfectZone ? 'rgba(255, 238, 120, 0.78)' : 'rgba(255, 218, 92, 0.28)';
    ctx.fillRect(0, bandTop, bandRight, perfH);

    // 祥云线条
    ctx.strokeStyle = state.inZone ? 'rgba(255, 248, 200, 0.78)' : 'rgba(194, 150, 74, 0.45)';
    ctx.lineWidth = 1.4;
    const drift = (state.time * 16) % 60;
    for (let x = -40 + drift; x < bandRight - 20; x += 68) {
      const cy = bandTop + bandH * 0.56;
      ctx.beginPath(); ctx.arc(x, cy, 7, Math.PI, Math.PI * 2); ctx.arc(x + 12, cy - 2, 9, Math.PI, Math.PI * 2); ctx.stroke();
    }

    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = state.inZone ? '#fff0a8' : '#d6a444';
    ctx.lineWidth = state.inZone ? 2.4 : 1.7;
    ctx.beginPath();
    ctx.moveTo(0, bandTop); ctx.lineTo(bandRight, bandTop);
    ctx.moveTo(0, bandTop + bandH); ctx.lineTo(bandRight, bandTop + bandH);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#ffd666'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bandRight, bandTop); ctx.lineTo(bandRight, bandTop + bandH); ctx.stroke();
    ctx.restore();
  }

  private drawDuelBand(state: RenderState, W: number, p1Y: number, p2Y: number, pxPerCm: number): void {
    const ctx = this.ctx;
    const topY = Math.min(p1Y, p2Y);
    const botY = Math.max(p1Y, p2Y);
    const ok = (botY - topY) <= state.duelToleranceCm * pxPerCm;
    ctx.save();
    ctx.fillStyle = ok ? 'rgba(245, 200, 74, 0.28)' : 'rgba(214, 72, 62, 0.25)';
    ctx.fillRect(W * 0.14, topY, W * 0.72, Math.max(4, botY - topY));
    ctx.strokeStyle = ok ? '#ffe072' : '#ff6b5c';
    ctx.setLineDash([6, 5]); ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.14, topY); ctx.lineTo(W * 0.86, topY);
    ctx.moveTo(W * 0.14, botY); ctx.lineTo(W * 0.86, botY);
    ctx.stroke();
    ctx.restore();
  }

  private drawPlayerSide(
    ctx: CanvasRenderingContext2D, cupX: number, cupY: number,
    sleeveMain: string, sleeveDark: string, sleeveTrim: string,
    vessel: VesselKind, tilt: number, slosh: number, time: number, W: number,
  ): void {
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.rotate(tilt);

    const sx = -cupX - 18;
    const g = ctx.createLinearGradient(0, -14, 0, 96);
    g.addColorStop(0, sleeveMain);
    g.addColorStop(1, sleeveDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx, 8); ctx.lineTo(-42, 4);
    ctx.quadraticCurveTo(-36, 44, -44, 78);
    ctx.quadraticCurveTo(-95, 122, sx, 116);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#332419'; ctx.lineWidth = 2.2; ctx.stroke();

    // 工笔衣袖暗褶线
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.22)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-66, 22); ctx.quadraticCurveTo(-110, 28, sx + 10, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-64, 52); ctx.quadraticCurveTo(-115, 62, sx + 10, 58); ctx.stroke();

    ctx.fillStyle = sleeveTrim; ctx.strokeStyle = '#332419'; ctx.lineWidth = 2;
    ctx.fillRect(-52, 4, 12, 68); ctx.strokeRect(-52, 4, 12, 68);
    ctx.fillStyle = '#f5f0e3';
    ctx.fillRect(-40, 8, 9, 58); ctx.strokeRect(-40, 8, 9, 58);

    ctx.fillStyle = '#f2caa8'; ctx.strokeStyle = '#5c3c28'; ctx.lineWidth = 1.8;
    roundRectPath(ctx, -34, 14, 34, 24, 9); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-10, 12, 11, 6, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    this.drawVessel(ctx, 0, 0, vessel, false, slosh, time, W > 340 ? 1 : 0.92);
    ctx.restore();
  }

  private drawBossSide(
    ctx: CanvasRenderingContext2D, cupX: number, cupY: number,
    sleeveMain: string, sleeveDark: string, sleeveTrim: string, sleeveAccent: string,
    vessel: VesselKind, tilt: number, slosh: number, time: number, W: number,
  ): void {
    ctx.save();
    ctx.translate(cupX, cupY);
    ctx.rotate(tilt);

    const ex = W - cupX + 180;
    const g = ctx.createLinearGradient(0, -14, 0, 96);
    g.addColorStop(0, sleeveMain);
    g.addColorStop(1, sleeveDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ex, 6); ctx.lineTo(44, 4);
    ctx.quadraticCurveTo(38, 46, 46, 86);
    ctx.quadraticCurveTo(96, 130, ex, 122);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#332018'; ctx.lineWidth = 2.2; ctx.stroke();

    // 暗金云纹袖褶
    ctx.strokeStyle = 'rgba(255, 224, 140, 0.25)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(72, 24); ctx.quadraticCurveTo(120, 30, 190, 22); ctx.stroke();

    ctx.fillStyle = sleeveTrim; ctx.strokeStyle = '#332018'; ctx.lineWidth = 2;
    ctx.fillRect(42, 4, 14, 72); ctx.strokeRect(42, 4, 14, 72);
    ctx.fillStyle = sleeveAccent;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(49, 20 + i * 20, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f5f0e3';
    ctx.fillRect(33, 8, 9, 60); ctx.strokeRect(33, 8, 9, 60);

    ctx.fillStyle = '#f2caa8'; ctx.strokeStyle = '#5c3c28'; ctx.lineWidth = 1.8;
    roundRectPath(ctx, 2, 12, 34, 24, 9); ctx.fill(); ctx.stroke();

    this.drawVessel(ctx, 0, 0, vessel, true, slosh, time, W > 340 ? 1 : 0.92);
    ctx.restore();
  }

  private drawVessel(
    ctx: CanvasRenderingContext2D, x: number, y: number, vessel: VesselKind,
    isBoss: boolean, slosh: number, time: number, scale: number,
  ): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const wave = Math.sin(time * 9) * slosh * 3.2;
    const isTripod = isBoss && (vessel === 'jade' || vessel === 'bronze' || vessel === 'enamel' || vessel === 'dragon');

    if (isTripod) {
      const bodyFill =
        vessel === 'dragon' ? '#f0be38' :
        vessel === 'bronze' ? '#8b7958' :
        vessel === 'enamel' ? '#36758f' : '#f5f1e4';
      const trimFill = vessel === 'dragon' ? '#fff0a3' : '#d8a63c';

      ctx.fillStyle = bodyFill; ctx.strokeStyle = '#332318'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-22, 52); ctx.lineTo(-12, 52); ctx.lineTo(-6, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, 18); ctx.lineTo(-4, 46); ctx.lineTo(4, 46); ctx.lineTo(3, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, 16); ctx.lineTo(14, 52); ctx.lineTo(24, 52); ctx.lineTo(16, 16); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.quadraticCurveTo(22, 18, 0, 22); ctx.quadraticCurveTo(-22, 18, -24, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(-40, -24, -46, -32); ctx.quadraticCurveTo(-30, -18, -20, -6); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -15); ctx.quadraticCurveTo(38, -22, 42, -26); ctx.lineTo(38, -14); ctx.lineTo(20, -6); ctx.fill(); ctx.stroke();

      // 温润玉光高光
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.fillRect(-16, -15, 7, 26);

      ctx.fillStyle = trimFill;
      for (const px of [-10, 4]) {
        ctx.fillRect(px, -44, 5, 26); ctx.strokeRect(px, -44, 5, 26);
        ctx.beginPath(); ctx.arc(px + 2.5, -45, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillRect(-22, -4, 44, 12); ctx.strokeRect(-22, -4, 44, 12);
      ctx.fillStyle = '#e5a432';
      ctx.beginPath(); ctx.ellipse(0, -18 + wave * 0.4, 21, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#332318'; ctx.lineWidth = 1.6; ctx.stroke();
    } else {
      const palette: Record<VesselKind, [string, string, string]> = {
        clay: ['#b38963', '#805b3c', '#2b1c12'],
        celadon: ['#a4d4c8', '#73a89a', '#26423a'],
        porcelain: ['#f2f4f0', '#cfd7d4', '#2e4a73'],
        jade: ['#f5f2e6', '#d8d2bc', '#4f4632'],
        bronze: ['#a38d62', '#6b593a', '#261e12'],
        enamel: ['#4c91ad', '#285a6e', '#d6a43c'],
        dragon: ['#f2c23c', '#b88318', '#5c1812'],
      };
      const [fill, shade, stroke] = palette[vessel];
      ctx.fillStyle = shade; ctx.strokeStyle = stroke; ctx.lineWidth = 2;
      ctx.fillRect(-13, 22, 26, 7); ctx.strokeRect(-13, 22, 26, 7);
      const g = ctx.createLinearGradient(-24, 0, 24, 0);
      g.addColorStop(0, fill); g.addColorStop(0.7, fill); g.addColorStop(1, shade);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-26, -12); ctx.lineTo(26, -12); ctx.lineTo(18, 18); ctx.quadraticCurveTo(0, 26, -18, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.beginPath(); ctx.moveTo(-18, -8); ctx.lineTo(-10, -8); ctx.lineTo(-7, 16); ctx.lineTo(-13, 15); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f5f2ea';
      ctx.beginPath(); ctx.ellipse(0, -12, 26, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e5a432';
      ctx.beginPath(); ctx.ellipse(0, -11.5 + wave * 0.45, 21, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 198, 0.7)';
      ctx.beginPath(); ctx.ellipse(-6, -12.5 + wave * 0.35, 8, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  private drawParticles(state: RenderState, W: number, H: number): void {
    const ctx = this.ctx;
    for (const pt of state.particles) {
      const a = Math.max(0, pt.life / pt.maxLife);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = pt.color;
      const x = pt.x * W; const y = pt.y * H;
      if (pt.kind === 'gold') {
        ctx.translate(x, y); ctx.rotate(pt.life * 6);
        ctx.fillRect(-pt.size * 0.5, -pt.size * 0.5, pt.size, pt.size);
      } else {
        ctx.beginPath(); ctx.arc(x, y, pt.size * 0.65, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  captureSnapshot(): string {
    try { return this.canvas.toDataURL('image/png'); } catch { return ''; }
  }

  getCanvas(): HTMLCanvasElement { return this.canvas; }

  dispose(): void { if (this.canvas.parentNode) this.canvas.remove(); }
}
