import { RenderState, VesselKind } from '../types';
import { StageRenderer } from './StageRenderer';
import { drawSharedFeedback2D, easeOutCubic, roundRectPath } from './renderEffects';

/** 风格四：新粗野主义 × 复古窗口拼贴风（bilibili.com/toy/intro 同款精修版） */
export class ToyRenderer implements StageRenderer {
  readonly theme = 'toy' as const;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width = 390;
  private height = 460;

  constructor(container: HTMLElement | null) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'stage-canvas';
    if (container) container.appendChild(this.canvas);
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D 不可用');
    this.ctx = ctx;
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
    const d = state.cameraDepthCm;
    const isLobby = state.phase === 'title';

    ctx.save();
    if (state.shakeIntensity > 0.2) {
      ctx.translate((Math.random() - 0.5) * state.shakeIntensity * 0.6, (Math.random() - 0.5) * state.shakeIntensity * 0.6);
    }

    // 波普斜条纹背景
    const stripeSets: Array<[string, string, string]> = [
      ['#fffaf0', '#fff0bf', '#e6f6fe'],
      ['#f7efe2', '#ffe0ea', '#fff3c4'],
      ['#edf4f7', '#d8f2fd', '#e8e2ff'],
      ['#f3e8f7', '#ffe0ea', '#d6f5dc'],
    ];
    const [base, s1, s2] = d < 40 ? stripeSets[0] : d < 120 ? stripeSets[1] : d < 400 ? stripeSets[2] : stripeSets[3];
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.rotate(-0.46);
    for (let x = -H; x < W + H; x += 42) {
      ctx.fillStyle = s1; ctx.fillRect(x, -H, 16, H * 3);
      ctx.fillStyle = s2; ctx.fillRect(x + 24, -H, 7, H * 3);
    }
    ctx.restore();

    // 漂浮波普几何小贴纸
    const shapes: Array<[number, number, string, string]> = [
      [0.10, 0.22, '#9463f7', 'sq'], [0.88, 0.28, '#5bc5f2', 'dot'],
      [0.50, 0.16, '#fce055', 'star'], [0.82, 0.66, '#5dd36d', 'dot'],
    ];
    shapes.forEach(([nx, ny, col, kind], i) => {
      const fx = nx * W;
      const fy = ny * H + Math.sin(state.time * 1.4 + i) * 5;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(state.time * 0.25 * (i % 2 === 0 ? 1 : -1));
      ctx.fillStyle = col; ctx.strokeStyle = '#141824'; ctx.lineWidth = 2.4;
      if (kind === 'sq') {
        ctx.fillRect(-7, -7, 14, 14); ctx.strokeRect(-7, -7, 14, 14);
      } else if (kind === 'dot') {
        ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        for (let k = 0; k < 5; k++) {
          const a1 = (Math.PI * 2 * k) / 5 - Math.PI / 2;
          const a2 = a1 + Math.PI / 5;
          ctx.lineTo(Math.cos(a1) * 11, Math.sin(a1) * 11);
          ctx.lineTo(Math.cos(a2) * 5, Math.sin(a2) * 5);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });

    const scrollOff = (1 - d) * 6.5;
    if (d < 85) {
      this.drawPopLantern(W * 0.17, 54 + scrollOff * 0.25, 22, state.time, '#f46b92');
      this.drawPopLantern(W * 0.83, 50 + scrollOff * 0.25, 20, state.time + 1.1, '#f46b92');

      if (!state.chantText && !isLobby) {
        ctx.save();
        ctx.translate(W * 0.5, 62 + scrollOff * 0.2);
        ctx.rotate(-0.04);
        ctx.fillStyle = '#141824'; ctx.fillRect(-52, -13, 108, 30);
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#141824'; ctx.lineWidth = 3;
        ctx.fillRect(-55, -16, 108, 30); ctx.strokeRect(-55, -16, 108, 30);
        ctx.fillStyle = '#141824'; ctx.font = '900 15px "PingFang SC", sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('醉仙酒楼', -1, -1);
        ctx.restore();
      }
    }

    // 红木桌沿与五色回纹（严格锚定 40cm 桌面分界线，1~30cm 绝不与酒杯重叠穿模）
    const pxPerCm = Math.max(6.2, Math.min(9.5, H / 52));
    const centerY = isLobby ? H * 0.56 : H * 0.50;
    const tableY = isLobby
      ? H * 0.83
      : centerY + (40 - d) * pxPerCm + 30;
    if (tableY > -60 && tableY < H + 40) {
      ctx.fillStyle = '#8d4d2c'; ctx.strokeStyle = '#141824'; ctx.lineWidth = 3.5;
      ctx.fillRect(-2, tableY, W + 4, 80); ctx.strokeRect(-2, tableY, W + 4, 80);
      ctx.fillStyle = '#b86b3f';
      ctx.fillRect(-2, tableY, W + 4, 22); ctx.strokeRect(-2, tableY, W + 4, 22);
      const barCols = ['#fce055', '#5bc5f2', '#f46b92', '#5dd36d', '#9463f7'];
      const bw = (W - 44) / 5;
      barCols.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect(22 + i * bw + 4, tableY + 34, bw - 8, 16);
        ctx.strokeRect(22 + i * bw + 4, tableY + 34, bw - 8, 16);
      });
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.ellipse(W * 0.44, tableY - 2, 26, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fce055';
      for (const nx of [-10, 0, 10]) {
        ctx.beginPath(); ctx.ellipse(W * 0.44 + nx, tableY - 6, 5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    const bossY = centerY + (state.bossDepthCm + state.bossWobbleCm - state.cameraDepthCm) * pxPerCm;
    const playerY = centerY + (state.playerDepthCm + state.playerVisualBounceCm - state.cameraDepthCm) * pxPerCm;

    if (!isLobby) {
      if (state.mode === 'duel') {
        const topY = Math.min(playerY, bossY);
        const h = Math.max(6, Math.abs(playerY - bossY));
        const ok = h <= state.duelToleranceCm * pxPerCm;
        ctx.fillStyle = ok ? 'rgba(252, 224, 85, 0.65)' : 'rgba(244, 107, 146, 0.55)';
        ctx.fillRect(24, topY, W - 48, h);
        ctx.strokeStyle = '#141824'; ctx.lineWidth = 3;
        ctx.setLineDash([12, 7]); ctx.strokeRect(24, topY, W - 48, h); ctx.setLineDash([]);
      } else {
        const bandTop = bossY + 1;
        const bandH = Math.max(24, state.toleranceCm * pxPerCm);
        const bandR = W * 0.62;
        const perfH = Math.min(bandH * 0.36, Math.min(2.3, state.toleranceCm * 0.28) * pxPerCm);
        ctx.fillStyle = state.inZone
          ? 'rgba(252, 224, 85, 0.85)'
          : state.tooLow
          ? 'rgba(244, 107, 146, 0.50)'
          : 'rgba(252, 224, 85, 0.45)';
        ctx.fillRect(0, bandTop, bandR, bandH);
        ctx.fillStyle = state.inPerfectZone ? '#5dd36d' : 'rgba(93, 211, 109, 0.32)';
        ctx.fillRect(0, bandTop, bandR, perfH);

        ctx.strokeStyle = '#141824'; ctx.lineWidth = 3;
        ctx.setLineDash([12, 7]);
        ctx.beginPath(); ctx.moveTo(0, bandTop); ctx.lineTo(bandR, bandTop); ctx.moveTo(0, bandTop + bandH); ctx.lineTo(bandR, bandTop + bandH); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(bandR, bandTop); ctx.lineTo(bandR, bandTop + bandH); ctx.stroke();

        if (state.inZone) {
          ctx.save();
          ctx.translate(42, bandTop - 16);
          ctx.rotate(-0.12);
          ctx.fillStyle = '#141824'; ctx.fillRect(-26, -10, 56, 22);
          ctx.fillStyle = state.inPerfectZone ? '#f46b92' : '#5dd36d';
          ctx.strokeStyle = '#141824'; ctx.lineWidth = 2.5;
          ctx.fillRect(-29, -13, 56, 22); ctx.strokeRect(-29, -13, 56, 22);
          ctx.fillStyle = state.inPerfectZone ? '#ffffff' : '#141824';
          ctx.font = '900 12px "PingFang SC", sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(state.inPerfectZone ? '绝妙!' : '刚好!', -1, -2);
          ctx.restore();
        }
      }
    }

    const leftX = isLobby ? W * 0.32 : W * 0.30;
    this.drawPopLeft(leftX, playerY, state.playerTilt, state.playerRank.vessel);

    const enterT = easeOutCubic(state.bossEnterProgress);
    const slideOffset = (1 - enterT) * W * 0.36 + state.bossExitProgress * W * 0.24;
    const br = state.visualBossRank;
    ctx.save();
    ctx.globalAlpha = Math.max(0.08, Math.min(1, enterT * (1 - state.bossExitProgress * 0.85)));
    this.drawPopRight((isLobby ? W * 0.68 : W * 0.70) + slideOffset, bossY, state.bossTilt, br.vessel, br.id >= 19);
    ctx.restore();

    for (const pt of state.particles) {
      ctx.save();
      ctx.translate(pt.x * W, pt.y * H); ctx.rotate(pt.life * 6);
      ctx.fillStyle = pt.color; ctx.strokeStyle = '#141824'; ctx.lineWidth = 1.6;
      const sz = pt.size * 1.3;
      ctx.fillRect(-sz / 2, -sz / 2, sz, sz); ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    }

    drawSharedFeedback2D(ctx, state, W, H, leftX, playerY, '#5bc5f2', '#141824');

    if (state.flashAlpha > 0.02) {
      ctx.fillStyle = state.flashColor;
      ctx.globalAlpha = state.flashAlpha * 0.22;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  private drawPopLantern(x: number, y: number, r: number, t: number, color: string): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x + Math.sin(t * 1.5) * 2, y);
    ctx.strokeStyle = '#141824'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(0, -y); ctx.lineTo(0, -r); ctx.stroke();
    ctx.fillStyle = '#fce055';
    ctx.fillRect(-r * 0.52, -r - 4, r * 1.04, 8); ctx.strokeRect(-r * 0.52, -r - 4, r * 1.04, 8);
    ctx.fillStyle = color;
    roundRectPath(ctx, -r * 1.1, -r + 4, r * 2.2, r * 1.85, r * 0.72); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd9e5'; ctx.fillRect(-r * 0.65, -r * 0.45, 7, 16);
    ctx.fillStyle = '#fce055';
    ctx.fillRect(-r * 0.45, r * 0.9, r * 0.9, 7); ctx.strokeRect(-r * 0.45, r * 0.9, r * 0.9, 7);
    ctx.restore();
  }

  private drawPopLeft(cx: number, cy: number, tilt: number, _vessel: VesselKind): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(tilt);
    ctx.strokeStyle = '#141824'; ctx.lineWidth = 3.2;
    ctx.fillStyle = '#141824'; ctx.fillRect(-cx - 4, 24, cx - 44, 52);
    ctx.fillStyle = '#5bc5f2'; ctx.fillRect(-cx - 4, 18, cx - 48, 52); ctx.strokeRect(-cx - 4, 18, cx - 48, 52);
    ctx.fillStyle = '#5dd36d'; ctx.fillRect(-cx - 4, -12, cx - 46, 46); ctx.strokeRect(-cx - 4, -12, cx - 46, 46);
    ctx.fillStyle = '#fce055'; ctx.fillRect(-58, -12, 13, 46); ctx.strokeRect(-58, -12, 13, 46);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(-45, -10, 11, 42); ctx.strokeRect(-45, -10, 11, 42);
    ctx.fillStyle = '#ffd9bf'; ctx.fillRect(-34, 4, 34, 20); ctx.strokeRect(-34, 4, 34, 20);
    ctx.fillStyle = '#77bfba'; ctx.fillRect(-15, 22, 30, 8); ctx.strokeRect(-15, 22, 30, 8);
    ctx.fillStyle = '#90dcd5';
    ctx.beginPath(); ctx.moveTo(-27, -14); ctx.lineTo(27, -14); ctx.lineTo(19, 22); ctx.lineTo(-19, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(0, -14, 27, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fce055'; ctx.beginPath(); ctx.ellipse(0, -13, 21, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  private drawPopRight(cx: number, cy: number, tilt: number, _vessel: VesselKind, isImperial: boolean): void {
    const ctx = this.ctx;
    const W = this.width;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(tilt);
    ctx.strokeStyle = '#141824'; ctx.lineWidth = 3.2;
    ctx.fillStyle = '#141824'; ctx.fillRect(48, 22, W - cx + 160, 54);
    ctx.fillStyle = '#9463f7'; ctx.fillRect(44, 16, W - cx + 160, 54); ctx.strokeRect(44, 16, W - cx + 160, 54);
    ctx.fillStyle = isImperial ? '#fce055' : '#f46b92'; ctx.fillRect(44, -18, W - cx + 160, 52); ctx.strokeRect(44, -18, W - cx + 160, 52);
    ctx.fillStyle = isImperial ? '#f46b92' : '#fce055'; ctx.fillRect(42, -18, 16, 52); ctx.strokeRect(42, -18, 16, 52);
    ['#f46b92', '#5bc5f2', '#5dd36d'].forEach((c, i) => {
      ctx.fillStyle = c; ctx.fillRect(46, -10 + i * 15, 8, 8); ctx.strokeRect(46, -10 + i * 15, 8, 8);
    });
    ctx.fillStyle = '#ffffff'; ctx.fillRect(31, -15, 11, 46); ctx.strokeRect(31, -15, 11, 46);
    ctx.fillStyle = '#ffd9bf'; ctx.fillRect(0, 0, 31, 22); ctx.strokeRect(0, 0, 31, 22);

    // 优雅流口曲线白玉三足爵
    ctx.fillStyle = '#faf7ed';
    ctx.fillRect(-16, 18, 8, 24); ctx.strokeRect(-16, 18, 8, 24);
    ctx.fillRect(-4, 18, 8, 20); ctx.strokeRect(-4, 18, 8, 20);
    ctx.fillRect(8, 18, 8, 24); ctx.strokeRect(8, 18, 8, 24);
    ctx.fillStyle = isImperial ? '#fce055' : '#fffdf5';
    ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.lineTo(21, 20); ctx.quadraticCurveTo(0, 26, -21, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 流口与尾翘
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(-40, -18, -44, -24); ctx.lineTo(-20, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(22, -15); ctx.quadraticCurveTo(36, -18, 40, -22); ctx.lineTo(20, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fce055'; ctx.fillRect(-23, -4, 46, 14); ctx.strokeRect(-23, -4, 46, 14);
    ['#f46b92', '#5bc5f2', '#5dd36d'].forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-12 + i * 12, 3, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    for (const px of [-10, 4]) {
      ctx.fillStyle = '#fce055'; ctx.fillRect(px, -38, 6, 20); ctx.strokeRect(px, -38, 6, 20);
      ctx.beginPath(); ctx.arc(px + 3, -40, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  captureSnapshot(): string {
    try { return this.canvas.toDataURL('image/png'); } catch { return ''; }
  }

  getCanvas(): HTMLCanvasElement { return this.canvas; }

  dispose(): void { if (this.canvas.parentNode) this.canvas.remove(); }
}
