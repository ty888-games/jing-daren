import { RenderState, VesselKind } from '../types';
import { StageRenderer } from './StageRenderer';
import { drawSharedFeedback2D, easeOutCubic } from './renderEffects';

/** 风格三：现代国潮像素 × 复古街机风（精修大厅全景 + 烛火灯笼暖晕 + 丝滑滑入） */
export class PixelRenderer implements StageRenderer {
  readonly theme = 'pixel' as const;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private readonly W = 180;
  private readonly H = 320;

  constructor(container: HTMLElement | null) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'stage-canvas stage-canvas--pixel';
    this.canvas.width = this.W;
    this.canvas.height = this.H;
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D 不可用');
    this.ctx = ctx;
    this.ctx.imageSmoothingEnabled = false;
  }

  resize(width: number, height: number): void {
    this.canvas.style.width = `${Math.max(1, width)}px`;
    this.canvas.style.height = `${Math.max(1, height)}px`;
  }

  private p(x: number, y: number, w: number, h: number, c: string): void {
    this.ctx.fillStyle = c;
    this.ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  render(state: RenderState): void {
    const ctx = this.ctx;
    const W = this.W;
    const H = this.H;
    const isLobby = state.phase === 'title';
    ctx.imageSmoothingEnabled = false;

    const sx = state.shakeIntensity > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeIntensity * 0.4) : 0;
    const sy = state.shakeIntensity > 0.2 ? Math.round((Math.random() - 0.5) * state.shakeIntensity * 0.4) : 0;

    ctx.save();
    ctx.translate(sx, sy);

    const d = state.cameraDepthCm;
    const z = state.zone;
    this.p(0, 0, W, H, z.bgTop);
    this.p(0, 56, W, 170, z.bgMid);
    this.p(0, 226, W, 94, z.bgBot);

    if (d < 220) {
      for (let x = 12; x < W; x += 15) {
        this.p(x, 32, 1, 204, 'rgba(0,0,0,0.22)');
        this.p(x + 1, 32, 1, 204, 'rgba(255,205,130,0.06)');
      }
    } else {
      const by = Math.floor((-d * 3.1) % 16);
      for (let y = by; y < H; y += 16) {
        this.p(0, y, W, 1, 'rgba(0,0,0,0.3)');
        const ox = (Math.floor(y / 16) % 2) * 14;
        for (let x = ox; x < W; x += 28) this.p(x, y, 1, 16, 'rgba(0,0,0,0.3)');
      }
    }

    // 梁柱斗拱
    this.p(0, 0, W, 16, '#1a0c07');
    this.p(0, 16, W, 9, '#3e1e11');
    this.p(0, 25, W, 2, '#6d381c');
    for (let x = 8; x < W; x += 24) {
      this.p(x, 18, 12, 5, '#592c16');
      this.p(x + 3, 19, 6, 3, '#8d4c23');
    }
    this.p(0, 26, 12, H, '#461a11'); this.p(2, 26, 3, H, '#6e2818');
    this.p(W - 12, 26, 12, H, '#461a11'); this.p(W - 5, 26, 3, H, '#6e2818');

    const scrollOff = (1 - d) * 3.6;
    if (d < 90) {
      const wy = 84 + scrollOff * 0.35;
      this.drawLatticeWindow(16, wy, 38, 88);
      this.drawLatticeWindow(126, wy, 38, 88);
      this.drawLantern(26, 48 + scrollOff * 0.4, true, state.time, z.lanternColor);
      this.drawLantern(154, 48 + scrollOff * 0.4, true, state.time + 1, z.lanternColor);
      this.drawLantern(54, 66 + scrollOff * 0.4, false, state.time + 0.5, z.lanternColor);
      this.drawLantern(126, 66 + scrollOff * 0.4, false, state.time + 1.5, z.lanternColor);
      // 摇曳壁烛
      this.drawCandle(68, 162 + scrollOff * 0.35, state.time);
      this.drawCandle(112, 162 + scrollOff * 0.35, state.time + 1.6);
    } else {
      const ly = Math.floor((-d * 2.1) % 110);
      for (let i = 0; i < 4; i++) {
        this.drawLantern(22, ly + i * 110 + 20, false, state.time + i, z.lanternColor);
        this.drawLantern(158, ly + i * 110 + 60, false, state.time + i + 0.8, z.lanternColor);
      }
    }

    if (d > 75 && d < 280) {
      const jy = Math.floor((120 - d) * 1.4) % 90;
      for (let r = 0; r < 3; r++) {
        this.drawJar(18, 90 + r * 86 + jy);
        this.drawJar(142, 118 + r * 86 + jy);
      }
    }

    // 红木八仙桌（严格锚定 40cm 桌面分界线，1~30cm 绝不与酒杯重叠穿模）
    const pxPerCmForTable = 4.1;
    const centerYForTable = isLobby ? 186 : 178;
    const tableY = Math.floor(
      isLobby ? 238 : centerYForTable + (40 - d) * pxPerCmForTable + 24,
    );
    if (tableY > -65 && tableY < H + 30) {
      this.p(0, tableY, W, 28, '#683017');
      this.p(0, tableY, W, 3, '#8b4724');
      this.p(0, tableY + 28, W, 4, '#3a170c');
      this.p(0, tableY + 32, W, 48, '#471e10');
      this.p(12, tableY + 38, 156, 18, '#38150b');
      for (let x = 22; x < 152; x += 26) this.p(x, tableY + 42, 16, 10, '#5a2815');
      this.drawPot(122, tableY - 12);
      this.p(46, tableY + 13, 22, 4, '#e5ecef'); this.p(47, tableY + 14, 20, 1, '#3b6db8'); this.p(48, tableY + 9, 14, 4, '#8c371e');
      this.p(88, tableY + 15, 18, 4, '#e5ecef'); this.p(90, tableY + 12, 14, 3, '#d48434');
    }

    // 漂浮像素星尘
    for (let i = 0; i < 12; i++) {
      const fx = Math.floor((i * 23 + Math.sin(state.time * 0.6 + i) * 12) % W);
      const fy = Math.floor(((i * 41 - state.time * 10) % H + H) % H);
      this.p(fx, fy, 1, 1, '#ffe896');
    }

    const pxPerCm = 4.1;
    const centerY = isLobby ? 186 : 178;
    const bossY = centerY + (state.bossDepthCm + state.bossWobbleCm - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;

    if (!isLobby) {
      if (state.mode === 'duel') {
        const top = Math.min(playerY, bossY);
        const h = Math.max(4, Math.abs(playerY - bossY));
        const ok = h <= state.duelToleranceCm * pxPerCm;
        this.p(18, top, W - 36, h, ok ? 'rgba(255, 215, 65, 0.30)' : 'rgba(255, 90, 75, 0.28)');
        for (let x = 18; x < W - 18; x += 5) {
          this.p(x, top, 3, 1, ok ? '#fff08a' : '#ff8a7a');
          this.p(x, top + h, 3, 1, ok ? '#fff08a' : '#ff8a7a');
        }
      } else {
        const bandTop = Math.floor(bossY + 1);
        const bandH = Math.max(18, Math.floor(state.toleranceCm * pxPerCm));
        const bandRight = 109;
        const perfH = Math.max(4, Math.min(bandH * 0.35, Math.floor(Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm)));
        ctx.fillStyle = state.inZone
          ? 'rgba(255, 218, 66, 0.44)'
          : state.tooLow
          ? 'rgba(220, 76, 60, 0.24)'
          : 'rgba(255, 215, 80, 0.24)';
        ctx.fillRect(4, bandTop, bandRight - 4, bandH);
        this.p(4, bandTop, bandRight - 4, perfH, state.inPerfectZone ? 'rgba(255, 245, 130, 0.65)' : 'rgba(255, 224, 96, 0.25)');
        for (let x = 4; x < bandRight; x += 5) {
          this.p(x, bandTop, 3, 1, state.inZone ? '#ffffff' : '#ffe47a');
          this.p(x, bandTop + bandH - 1, 3, 1, state.inZone ? '#ffffff' : '#ffe47a');
        }
        this.p(bandRight, bandTop, 1, bandH, '#fff08a');
        // 流动星点
        const sxStar = 10 + Math.floor((state.time * 28) % 88);
        this.p(sxStar, bandTop + Math.floor(bandH * 0.5), 2, 2, '#fff8c2');
      }
    }

    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    const leftX = isLobby ? 60 : 56;
    this.drawLeftHand(leftX, playerY, pRank.sleeveMain, pRank.sleeveDark, pRank.sleeveTrim, pRank.vessel);

    const enterT = easeOutCubic(state.bossEnterProgress);
    const slideX = Math.round((1 - enterT) * 56 + state.bossExitProgress * 44);
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, Math.min(1, enterT * (1 - state.bossExitProgress * 0.85)));
    this.drawRightHand((isLobby ? 120 : 122) + slideX, bossY, br.sleeveMain, br.sleeveDark, br.sleeveTrim, br.sleeveAccent, br.vessel);
    ctx.restore();

    for (const pt of state.particles) {
      this.p(pt.x * W - 1, pt.y * H - 1, 2, 2, pt.color);
    }

    // 精简版像素反馈（涟漪与速度线，文字提示由高分 DOM 按钮承担避免像素糊字）
    if (state.clinkRing > 0.04) {
      const r = 8 + (1 - state.clinkRing) * 48;
      ctx.save();
      ctx.globalAlpha = state.clinkRing * 0.75;
      ctx.strokeStyle = '#ffe055';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(W * 0.5, (playerY + bossY) * 0.5, r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (state.pressRipple > 0.02 && !isLobby) {
      const rx = state.pressX * W;
      const ry = state.pressY * H;
      const rr = 6 + state.pressRipple * 22;
      ctx.save();
      ctx.globalAlpha = (1 - state.pressRipple) * 0.65;
      ctx.strokeStyle = '#ffd558';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (state.pressSpeedNorm > 0.08 && !isLobby) {
      for (let i = 0; i < 3; i++) {
        const ly = playerY - 20 + Math.floor((state.time * 70 + i * 7) % 16);
        this.p(leftX - 10 + i * 10, ly, 1, 4, '#ffe88a');
      }
    }
    // 防止未使用导入告警（仅 180x320 像素画布采用像素原生反馈）
    void drawSharedFeedback2D;

    if (state.flashAlpha > 0.02) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.25;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  private drawCandle(cx: number, cy: number, time: number): void {
    const f = Math.sin(time * 9 + cx) > 0 ? 1 : 0;
    this.ctx.fillStyle = 'rgba(255, 196, 80, 0.2)';
    this.ctx.beginPath(); this.ctx.arc(cx, cy - 2, 10 + f, 0, Math.PI * 2); this.ctx.fill();
    this.p(cx - 1, cy, 3, 5, '#f2e0bd');
    this.p(cx, cy - 3 - f, 1, 2 + f, '#ffae2a');
    this.p(cx, cy - 2, 1, 1, '#fff6b8');
  }

  private drawLatticeWindow(x: number, y: number, w: number, h: number): void {
    this.p(x - 2, y - 2, w + 4, h + 4, '#210e09');
    this.p(x, y, w, h, '#b87a36');
    this.p(x + 2, y + 2, w - 4, h - 4, '#d99c4e');
    for (let gx = x + 9; gx < x + w - 2; gx += 9) this.p(gx, y, 2, h, '#421e10');
    for (let gy = y + 10; gy < y + h - 2; gy += 11) this.p(x, gy, w, 2, '#421e10');
  }

  private drawLantern(cx: number, topY: number, big: boolean, time: number, color: string): void {
    const sw = Math.round(Math.sin(time * 1.4) * 1.2);
    const x = cx + sw;
    const rad = big ? 18 : 12;
    this.ctx.fillStyle = 'rgba(255, 165, 65, 0.16)';
    this.ctx.beginPath(); this.ctx.arc(x, topY + rad, rad, 0, Math.PI * 2); this.ctx.fill();
    this.p(x, 16, 1, Math.max(0, topY - 16), '#5c2c12');
    if (big) {
      this.p(x - 5, topY, 11, 2, '#d49a2a');
      this.p(x - 8, topY + 2, 17, 16, color);
      this.p(x - 4, topY + 4, 9, 12, '#ffbe4a');
      this.p(x - 2, topY + 6, 5, 8, '#fff29c');
      this.p(x - 5, topY + 18, 11, 2, '#d49a2a');
      this.p(x, topY + 20, 1, 9, color);
    } else {
      this.p(x - 4, topY, 9, 2, '#d49a2a');
      this.p(x - 6, topY + 2, 13, 12, color);
      this.p(x - 3, topY + 4, 7, 8, '#ffd259');
      this.p(x - 3, topY + 14, 7, 2, '#d49a2a');
      this.p(x, topY + 16, 1, 5, color);
    }
  }

  private drawJar(x: number, y: number): void {
    this.p(x, y, 20, 22, '#5c3c28');
    this.p(x + 2, y - 3, 16, 4, '#b82d24');
    this.p(x + 7, y + 7, 6, 6, '#e8d7ae');
  }

  private drawPot(x: number, y: number): void {
    this.p(x + 2, y + 9, 12, 10, '#eef4f7');
    this.p(x + 4, y + 12, 3, 2, '#2d5ca8');
    this.p(x + 9, y + 13, 3, 2, '#2d5ca8');
    this.p(x + 5, y + 3, 6, 6, '#f6fbff');
    this.p(x + 4, y + 1, 8, 2, '#2d5ca8');
    this.p(x - 2, y + 7, 4, 2, '#edf4f7');
  }

  private drawLeftHand(cx: number, cy: number, main: string, dark: string, trim: string, vessel: VesselKind): void {
    const y = Math.floor(cy);
    this.p(0, y + 1, 29, 28, dark);
    this.p(0, y + 3, 26, 23, main);
    this.p(0, y + 20, 20, 18, dark);
    this.p(23, y + 2, 4, 24, trim);
    this.p(27, y + 4, 4, 20, '#f0eee4');
    this.p(30, y + 6, 18, 9, '#2b150e');
    this.p(31, y + 7, 16, 7, '#f2ba94');
    this.p(40, y + 5, 8, 4, '#f7cba8');
    const col: Record<VesselKind, [string, string]> = {
      clay: ['#b38963', '#7a5437'], celadon: ['#8bc7ba', '#538c80'], porcelain: ['#eef2ee', '#b8c4c0'],
      jade: ['#f2eee0', '#c4bca2'], bronze: ['#9e875b', '#635334'], enamel: ['#4a8da8', '#29576b'], dragon: ['#f0bf3a', '#b08016'],
    };
    const [fill, shade] = col[vessel];
    this.p(cx - 10, y - 9, 20, 19, '#192b24');
    this.p(cx - 9, y - 8, 18, 10, fill);
    this.p(cx - 7, y + 2, 14, 6, shade);
    this.p(cx - 5, y + 8, 10, 2, shade);
    this.p(cx - 7, y - 8, 14, 2, '#f0b83a');
    this.p(cx - 7, y - 6, 2, 9, 'rgba(255,255,255,0.45)');
  }

  private drawRightHand(
    cx: number, cy: number, main: string, dark: string, trim: string, accent: string, vessel: VesselKind,
  ): void {
    const y = Math.floor(cy);
    this.p(cx + 28, y - 4, 48, 34, dark);
    this.p(cx + 30, y - 2, 46, 28, main);
    this.p(cx + 34, y + 22, 42, 18, dark);
    this.p(cx + 26, y - 3, 5, 30, trim);
    this.p(cx + 28, y + 4, 2, 3, accent);
    this.p(cx + 28, y + 14, 2, 3, accent);
    this.p(cx + 21, y - 1, 5, 25, '#f2efe4');
    this.p(cx + 8, y + 3, 14, 10, '#2b150e');
    this.p(cx + 9, y + 4, 12, 8, '#f2ba94');
    const isJue = vessel === 'jade' || vessel === 'bronze' || vessel === 'enamel' || vessel === 'dragon';
    const bodyCol = vessel === 'dragon' ? '#f2c43a' : vessel === 'bronze' ? '#9e875b' : vessel === 'enamel' ? '#3d7e99' : '#f2eee0';
    if (isJue) {
      this.p(cx - 8, y + 10, 3, 14, '#2b1a10'); this.p(cx - 7, y + 10, 1, 13, bodyCol);
      this.p(cx - 1, y + 10, 3, 12, '#2b1a10'); this.p(cx, y + 10, 1, 11, bodyCol);
      this.p(cx + 6, y + 10, 3, 14, '#2b1a10'); this.p(cx + 7, y + 10, 1, 13, bodyCol);
      this.p(cx - 11, y - 10, 22, 20, '#2b1a10'); this.p(cx - 10, y - 9, 20, 18, bodyCol);
      this.p(cx - 17, y - 12, 8, 5, bodyCol); this.p(cx + 9, y - 12, 8, 5, bodyCol);
      this.p(cx - 10, y - 2, 20, 6, '#d99e28'); this.p(cx - 10, y - 2, 20, 1, '#ffe88a');
      this.p(cx - 5, y - 20, 2, 10, '#ffd24d'); this.p(cx + 3, y - 18, 2, 8, '#ffd24d');
      this.p(cx - 6, y - 21, 4, 2, '#ffe88a'); this.p(cx + 2, y - 19, 4, 2, '#ffe88a');
    } else {
      this.p(cx - 10, y - 9, 20, 19, '#1f1610'); this.p(cx - 9, y - 8, 18, 16, bodyCol);
      this.p(cx - 7, y - 8, 14, 2, '#f0b83a');
    }
  }

  captureSnapshot(): string {
    try { return this.canvas.toDataURL('image/png'); } catch { return ''; }
  }

  getCanvas(): HTMLCanvasElement { return this.canvas; }

  dispose(): void { if (this.canvas.parentNode) this.canvas.remove(); }
}
