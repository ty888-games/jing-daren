import { EndSummary, ThemeId } from '../types';

/** 根据当前激活的 4 套视觉风格生成 720×1280 竖屏《敬大人》专属战绩海报 */
export async function generateShareCard(summary: EndSummary, theme: ThemeId): Promise<string> {
  const W = 720;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const palette: Record<ThemeId, {
    bg: string; card: string; stroke: string; accent: string; titleCol: string; text: string; sub: string; badgeBg: string;
  }> = {
    ink: {
      bg: '#efe2c6', card: '#fbf4e2', stroke: '#8c6638', accent: '#9e241d',
      titleCol: '#8e1e18', text: '#2f1f14', sub: '#69472c', badgeBg: '#e8cf9c',
    },
    banquet3d: {
      bg: '#2b160e', card: '#fff8ea', stroke: '#d49d2e', accent: '#b32d22',
      titleCol: '#2e190e', text: '#2e190e', sub: '#7a5436', badgeBg: '#f7d87c',
    },
    pixel: {
      bg: '#1b0f0a', card: '#2c170f', stroke: '#f4c14e', accent: '#ffe156',
      titleCol: '#ffe156', text: '#fff3c7', sub: '#f0c473', badgeBg: '#9e241d',
    },
    toy: {
      bg: '#fbfbf7', card: '#ffffff', stroke: '#141824', accent: '#5bc5f2',
      titleCol: '#141824', text: '#141824', sub: '#4f566b', badgeBg: '#fce055',
    },
  };

  const p = palette[theme];
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, W, H);

  // TOY 风格方格纸底纹
  if (theme === 'toy') {
    ctx.strokeStyle = '#e5e5dc';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  // 主卡片框
  const cx = 42;
  const cy = 48;
  const cw = W - 84;
  const ch = H - 96;
  if (theme === 'toy' || theme === 'pixel') {
    ctx.fillStyle = theme === 'toy' ? '#141824' : '#0f0604';
    ctx.fillRect(cx + 12, cy + 12, cw, ch);
  }
  ctx.fillStyle = p.card;
  ctx.fillRect(cx, cy, cw, ch);
  ctx.strokeStyle = p.stroke;
  ctx.lineWidth = theme === 'toy' ? 6 : 4;
  ctx.strokeRect(cx, cy, cw, ch);

  // TOY 顶栏装饰
  if (theme === 'toy') {
    ctx.fillStyle = '#e6f6fe';
    ctx.fillRect(cx, cy, cw, 58);
    ctx.strokeRect(cx, cy, cw, 58);
    ['#f46b92', '#fce055', '#5dd36d'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(cx + 22 + i * 30, cy + 19, 20, 20);
      ctx.strokeRect(cx + 22 + i * 30, cy + 19, 20, 20);
    });
  }

  // 顶部标题
  ctx.textAlign = 'center';
  ctx.fillStyle = p.sub;
  ctx.font = '800 24px "PingFang SC", sans-serif';
  ctx.fillText(summary.mode === 'daily' ? `每日御宴 · ${summary.dailySeed}` : summary.mode === 'duel' ? '酒桌双人同屏战报' : '官场敬酒战报', W / 2, cy + 106);

  ctx.fillStyle = p.titleCol;
  ctx.font = '900 58px "PingFang SC", sans-serif';
  ctx.fillText('《敬大人》', W / 2, cy + 178);

  // 定格游戏截图框
  const imgX = cx + 44;
  const imgY = cy + 218;
  const imgW = cw - 88;
  const imgH = 440;
  ctx.fillStyle = '#1b110c';
  ctx.fillRect(imgX, imgY, imgW, imgH);

  if (summary.snapshotUrl) {
    try {
      const img = await loadImage(summary.snapshotUrl);
      const scale = Math.max(imgW / img.width, imgH / img.height);
      const sw = imgW / scale;
      const sh = imgH / scale;
      const sx = (img.width - sw) * 0.5;
      const sy = (img.height - sh) * 0.5;
      ctx.drawImage(img, sx, sy, sw, sh, imgX, imgY, imgW, imgH);
    } catch {
      // 跳过截图
    }
  }
  ctx.strokeStyle = p.stroke;
  ctx.lineWidth = theme === 'toy' ? 5 : 3;
  ctx.strokeRect(imgX, imgY, imgW, imgH);

  // 深度大字
  ctx.fillStyle = p.accent;
  ctx.font = '900 94px "PingFang SC", sans-serif';
  ctx.fillText(`${summary.depthCm}cm`, W / 2, imgY + imgH + 108);

  ctx.fillStyle = p.text;
  ctx.font = '900 34px "PingFang SC", sans-serif';
  ctx.fillText(summary.endTitle, W / 2, imgY + imgH + 162);

  // 三项统计胶囊
  const stats = [
    { lbl: '到达场景', val: summary.zone.name },
    { lbl: '最高上官', val: summary.maxRank.title },
    { lbl: '成功敬酒', val: `${summary.wins} 次` },
  ];
  const sw = (cw - 88 - 24) / 3;
  stats.forEach((st, i) => {
    const bx = cx + 44 + i * (sw + 12);
    const by = imgY + imgH + 196;
    ctx.fillStyle = p.badgeBg;
    ctx.fillRect(bx, by, sw, 92);
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, sw, 92);
    ctx.fillStyle = theme === 'pixel' ? '#fff3c7' : '#241810';
    ctx.font = '900 28px "PingFang SC", sans-serif';
    ctx.fillText(st.val, bx + sw / 2, by + 44);
    ctx.font = '700 18px "PingFang SC", sans-serif';
    ctx.fillText(st.lbl, bx + sw / 2, by + 74);
  });

  // 上官吐槽句
  ctx.fillStyle = p.sub;
  ctx.font = '800 24px "PingFang SC", sans-serif';
  const reasonLabel = summary.mode === 'duel'
    ? summary.bossLine
    : `${summary.reason === 'high' ? '大不敬' : '落空'}：「${summary.bossLine}」`;
  ctx.fillText(reasonLabel.slice(0, 24), W / 2, imgY + imgH + 340);

  // 底部落款
  ctx.font = '700 20px "PingFang SC", sans-serif';
  ctx.fillStyle = p.sub;
  ctx.fillText('长按压杯 · 松手即停 · 不可抬高', W / 2, cy + ch - 46);

  // TOY 五色收尾条
  if (theme === 'toy') {
    const cols = ['#5bc5f2', '#f46b92', '#fce055', '#5dd36d', '#9463f7'];
    cols.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect((W / 5) * i, H - 18, W / 5, 18);
    });
  }

  return canvas.toDataURL('image/png');
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}
