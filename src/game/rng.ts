/** Mulberry32 确定性随机数，用于每日御宴与分享挑战链接 */
export class SeededRng {
  private state: number;

  constructor(seedStr?: string) {
    if (seedStr) {
      this.state = hashString(seedStr);
    } else {
      this.state = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
    }
  }

  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  pick<T>(items: T[]): T {
    return items[Math.floor(this.next() * items.length) % items.length];
  }
}

function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getTodaySeed(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getInitialDailySeed(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const seed = params.get('seed');
    if (seed && seed.trim().length > 0 && seed.length <= 32) {
      return seed.trim();
    }
  } catch {
    // 忽略
  }
  return getTodaySeed();
}
