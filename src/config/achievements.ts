import { AchievementDef } from '../types';
import { platform } from '../platform/PlatformAdapter';

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_toast', stamp: '初饮', name: '初入官场', desc: '完成首次敬酒碰杯', rarity: 'common' },
  { id: 'under_table', stamp: '钻桌', name: '桌底寻鞋', desc: '下潜至八仙桌底（40cm+）', rarity: 'common' },
  { id: 'rookie_freeze', stamp: '呆若', name: '愣头青', desc: '一动不动输给从九品巡检', rarity: 'common' },
  { id: 'high_miss', stamp: '失仪', name: '案上失仪', desc: '因「大不敬」惨遭散席', rarity: 'common' },
  { id: 'low_miss', stamp: '扑空', name: '捞月落空', desc: '压太低挥空导致散席', rarity: 'common' },
  { id: 'perfect_3', stamp: '巧手', name: '丹书铁券', desc: '攒满 3 次绝妙获得免罪金牌', rarity: 'rare' },
  { id: 'pardon_used', stamp: '免死', name: '逢凶化吉', desc: '触发免罪金牌逃过散席', rarity: 'rare' },
  { id: 'inspector_win', stamp: '钦差', name: '钦差赏识', desc: '成功接住「钦差巡宴」连升两级', rarity: 'rare' },
  { id: 'emperor_disguise', stamp: '识驾', name: '识破圣驾', desc: '在「微服私访」中稳稳接杯', rarity: 'rare' },
  { id: 'cellar_reach', stamp: '地窖', name: '地窖酒仙', desc: '深度突破 120cm 进入酒楼地窖', rarity: 'rare' },
  { id: 'beat_emperor', stamp: '伴君', name: '午门幸存者', desc: '与「至尊·圣上」碰杯成功', rarity: 'epic' },
  { id: 'underworld_reach', stamp: '九幽', name: '阎王座上宾', desc: '喝穿 650cm 抵达九幽阎王殿', rarity: 'epic' },
];

export const ACHIEVEMENTS_STORAGE_KEY = 'guan_kanpai_achievements_v1';

export function loadUnlockedAchievements(): Set<string> {
  try {
    const raw = platform.storageGet(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch {
    return new Set();
  }
}

export function saveUnlockedAchievements(set: Set<string>): void {
  try {
    platform.storageSet(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // 忽略存储受限
  }
}
