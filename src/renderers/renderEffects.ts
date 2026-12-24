import { RenderState } from '../types';

export function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

/** 兼容 Chrome 61 / 旧 WebView 的圆角矩形路径（替代 ctx.roundRect） */
export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/** 绘制 2D 通用高级互动反馈层（触控涟漪、下降速度线、首轮引导手势、碰杯扩散光环） */
export function drawSharedFeedback2D(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  W: number,
  H: number,
  playerX: number,
  playerY: number,
  accentColor: string,
  outlineColor?: string,
): void {
  // 1. 碰杯扩散光环
  if (state.clinkRing > 0.01) {
    const prog = 1 - state.clinkRing;
    const r = 18 + prog * Math.min(W, H) * 0.36;
    ctx.save();
    ctx.globalAlpha = state.clinkRing * 0.85;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(1.5, state.clinkRing * 7);
    ctx.beginPath();
    ctx.arc(W * 0.5, (playerY + H * 0.5) * 0.5, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 2. 玩家按压时的向下气流速度线
  if (state.pressSpeedNorm > 0.08 && state.phase !== 'title') {
    const count = 4;
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.globalAlpha = Math.min(0.7, state.pressSpeedNorm * 0.75);
    for (let i = 0; i < count; i++) {
      const lx = playerX - 28 + i * 18 + Math.sin(state.time * 12 + i) * 2;
      const travel = ((state.time * 160 + i * 17) % 34);
      const ly = playerY - 46 + travel;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly - 10 - state.pressSpeedNorm * 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. 实时触控涟漪（让玩家明确感知长按/拖拽已触发）
  if (state.pressRipple > 0.02 && state.phase !== 'title') {
    const rx = state.pressX * W;
    const ry = state.pressY * H;
    const radius = 16 + state.pressRipple * 54;
    ctx.save();
    ctx.globalAlpha = (1 - state.pressRipple) * 0.65;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(rx, ry, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, ry, Math.max(6, radius * 0.52), 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.globalAlpha = (1 - state.pressRipple) * 0.22;
    ctx.fill();
    ctx.restore();
  }

  // 4. 首轮新手轻量动效箭头：「按住 / 下拉」
  if (state.showFirstHint) {
    const bob = Math.sin(state.time * 5.2) * 8;
    const ax = playerX;
    const ay = playerY + 56 + bob;
    ctx.save();
    ctx.strokeStyle = outlineColor || accentColor;
    ctx.fillStyle = accentColor;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(ax, playerY + 34);
    ctx.lineTo(ax, ay + 12);
    ctx.stroke();
    ctx.setLineDash([]);
    // 实心向下箭头
    ctx.beginPath();
    ctx.moveTo(ax - 9, ay + 8);
    ctx.lineTo(ax + 9, ay + 8);
    ctx.lineTo(ax, ay + 20);
    ctx.closePath();
    ctx.fill();
    if (outlineColor) ctx.stroke();

    // 简洁文字胶囊
    const label = '按住 / 下拉压杯';
    ctx.font = '900 12px "PingFang SC", sans-serif';
    const tw = ctx.measureText(label).width + 18;
    ctx.fillStyle = 'rgba(20, 12, 8, 0.82)';
    roundRectPath(ctx, ax - tw / 2, ay + 26, tw, 24, 12);
    ctx.fill();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#fff5d4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, ax, ay + 38);
    ctx.restore();
  }
}

/** 漂浮金箔/微尘粒子背景 */
export function drawFloatingDust(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  time: number,
  color: string,
  count = 20,
): void {
  ctx.save();
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const px = ((i * 73.1 + Math.sin(time * 0.4 + i) * 26) % W + W) % W;
    const py = ((i * 97.7 - time * (9 + (i % 4) * 3)) % H + H) % H;
    const a = 0.16 + 0.25 * (0.5 + 0.5 * Math.sin(time * 1.9 + i * 1.3));
    const r = 1.2 + (i % 3) * 0.9;
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
