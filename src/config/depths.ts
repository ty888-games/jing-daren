import { DepthZone } from '../types';

export const DEPTH_ZONES: DepthZone[] = [
  {
    id: 'table',
    name: '宴桌之上',
    minCm: 0,
    maxCm: 40,
    endTitle: '【案上失仪者】',
    bgTop: '#2d160e',
    bgMid: '#452214',
    bgBot: '#29130b',
    accent: '#f0b94b',
    lanternColor: '#e84a27',
    desc: '红木八仙桌，灯笼暖酒香',
  },
  {
    id: 'under_table',
    name: '八仙桌底',
    minCm: 40,
    maxCm: 120,
    endTitle: '【桌底潜行客】',
    bgTop: '#20100a',
    bgMid: '#301a11',
    bgBot: '#1b0d08',
    accent: '#d99a3e',
    lanternColor: '#c93c22',
    desc: '穿过雕花桌板，脚边官靴林立',
  },
  {
    id: 'cellar',
    name: '酒楼地窖',
    minCm: 120,
    maxCm: 240,
    endTitle: '【地窖偷香仙】',
    bgTop: '#1c1816',
    bgMid: '#2e2621',
    bgBot: '#171210',
    accent: '#c97e42',
    lanternColor: '#d97625',
    desc: '红布泥封女儿红，满屋陈酿香',
  },
  {
    id: 'sewer',
    name: '地下暗渠',
    minCm: 240,
    maxCm: 400,
    endTitle: '【暗渠摸鱼臣】',
    bgTop: '#121d21',
    bgMid: '#1c2f36',
    bgBot: '#0d1518',
    accent: '#5ca9b8',
    lanternColor: '#d98836',
    desc: '青石砖拱火把摇曳，暗流潺潺',
  },
  {
    id: 'tomb',
    name: '秦陵地宫',
    minCm: 400,
    maxCm: 650,
    endTitle: '【喝穿地宫之臣】',
    bgTop: '#1c1914',
    bgMid: '#2d2820',
    bgBot: '#14120e',
    accent: '#b89f68',
    lanternColor: '#56c496',
    desc: '长明幽灯照陶俑，古陵敬千杯',
  },
  {
    id: 'underworld',
    name: '九幽阎王殿',
    minCm: 650,
    maxCm: 99999,
    endTitle: '【九幽敬酒第一人】',
    bgTop: '#1a0c12',
    bgMid: '#2d111a',
    bgBot: '#10060a',
    accent: '#f05c6e',
    lanternColor: '#ff3b5c',
    desc: '一路喝穿地府，阎王也要让半分',
  },
];

export function getDepthZone(depthCm: number): DepthZone {
  for (let i = DEPTH_ZONES.length - 1; i >= 0; i--) {
    if (depthCm >= DEPTH_ZONES[i].minCm) return DEPTH_ZONES[i];
  }
  return DEPTH_ZONES[0];
}
