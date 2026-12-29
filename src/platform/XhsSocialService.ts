import { EndSummary, GameMode } from '../types';

export type RankBoardId = 1 | 2;
export type RankPeriod = 'all' | 'month' | 'week' | 'day';
export type MyRankStatus = 'EXACT' | 'OVER_LIMIT' | 'NO_SCORE' | 'NOT_PARTICIPATING';

export const BOARD_CAREER: RankBoardId = 1;
export const BOARD_DAILY: RankBoardId = 2;

export interface RankEntry {
  rank: number;
  score: number;
  nickname: string;
}

export interface MyRankInfo {
  status: MyRankStatus;
  rank: number | null;
  score: number | null;
}

export interface LeaderboardResult {
  ok: boolean;
  board: RankBoardId;
  period: RankPeriod;
  list: RankEntry[];
  my: MyRankInfo;
  fromCache?: boolean;
  unauthorized?: boolean;
  message?: string;
  errCode?: number;
}

export interface SubmitScoreResult {
  ok: boolean;
  bestScore?: number;
  unauthorized?: boolean;
  message?: string;
  errCode?: number;
}

export interface AiCritiqueResult {
  ok: boolean;
  text: string;
  requestId?: string;
  reason?: 'unavailable' | 'not_allowed' | 'quota' | 'blocked' | 'empty' | 'error';
  notice?: string;
}

export interface ChallengeSnapshot {
  v: number;
  mode: GameMode;
  seed: string;
  depth: number;
  rank: string;
}

export interface ActionResult {
  ok: boolean;
  message: string;
  errCode?: number;
}

interface XhsMiniToolError {
  errMsg?: string;
  errCode?: number;
}

interface XhsWindowRect {
  left?: number;
  top?: number;
  right?: number;
  bottom?: number;
  width?: number;
  height?: number;
}

interface XhsWindowInfo {
  safeArea?: XhsWindowRect;
  menuButtons?: {
    back?: XhsWindowRect;
    me?: XhsWindowRect;
    share?: XhsWindowRect;
    capsule?: XhsWindowRect;
  };
}

interface XhsMiniToolSocialApi {
  getLaunchOptions?: () => Promise<Record<string, unknown>>;
  writeTempFile?: (opts: { data: string }) => Promise<{ filePath?: string; errMsg?: string }>;
  submitScore?: (opts: { board?: number; score: number }) => Promise<{ score?: number; errMsg?: string }>;
  getRankList?: (opts: { board?: number; period?: RankPeriod }) => Promise<{
    data?: Array<{ rank?: number; score?: number; nickname?: string | null }>;
    errMsg?: string;
  }>;
  getMyRank?: (opts: { board?: number; period?: RankPeriod }) => Promise<{
    status?: MyRankStatus;
    rank?: number | null;
    score?: number | null;
    errMsg?: string;
  }>;
  setImRankData?: (opts: {
    dataType: 0;
    value: string;
    display?: string;
  }) => Promise<{ errMsg?: string }>;
  getImRankList?: (opts: {
    dataType: 0;
    rankType: 'week' | 'month' | 'all';
    relationType?: 'friend';
    rankTitle?: string;
    suffix?: string;
  }) => Promise<{ errMsg?: string }>;
  interactionOpenApi?: (opts: {
    payload: {
      action: 'post_comment';
      content?: string;
      media_bean?: Array<{ media_type: 'image'; cover_image_url: string }>;
      miniToolSnapshotInfo?: string;
    };
    saveToAlbum?: boolean;
  }) => Promise<{ routed?: boolean; savedToAlbum?: boolean; albumFailReason?: string }>;
  postNote?: (opts: {
    title?: string;
    content?: string;
    pageType?: 'photo_publish' | 'video_publish' | 'slides_edit';
    mediaInfo: {
      image_resources?: Array<{ url: string }>;
    };
  }) => Promise<{ errMsg?: string }>;
  share?: (opts: {
    type: 'miniTool' | 'image';
    image_resource?: string;
  }) => Promise<{ errMsg?: string }>;
  setKeepScreenOn?: (opts: { keepScreenOn: boolean }) => Promise<{ errMsg?: string }>;
  rewardAuthor?: () => Promise<{ errMsg?: string }>;
  setCloseRetentionEnabled?: (opts: { enabled: boolean }) => Promise<{ errMsg?: string }>;
  getWindowInfo?: () => Promise<XhsWindowInfo>;
}

interface XhsAiModel {
  generateText: (opts: {
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
    max_output_tokens?: number;
    temperature?: number;
  }) => Promise<{
    request_id?: string;
    choices?: Array<{ message?: { content?: string } }>;
  }>;
}

interface XhsGlobalSocial {
  launchOptions?: Record<string, unknown>;
  miniTool?: XhsMiniToolSocialApi;
  AI?: {
    createModel?: (modelId: string) => XhsAiModel;
  };
}

const IS_XHS_BUILD = import.meta.env.VITE_PLATFORM === 'xhs';
const AI_MODEL_ID = 'DeepSeek-V4.1-Flash-1017';
const RANK_CACHE_TTL_MS = 45000;
const RETRY_DELAYS_MS = [500, 1000, 2000];

const MIN_VER_WINDOW = 9490;
const MIN_VER_COMMENT = 9490;
const MIN_VER_RANK = 9510;
const MIN_VER_SHARE = 9530;
const MIN_VER_REWARD = 9533;
const MIN_VER_KEEP_SCREEN = 9550;
const MIN_VER_IM_RANK = 9610;

const FALLBACK_CRITIQUES = [
  '这手压杯尚欠三分火候，大人眉峰微蹙，再喝三杯好生悟道。',
  '礼数险险过关，席间众僚暗暗称奇，下次再低半寸必得圣眷！',
  '酒爵未稳先惊了案几，快去桌底寻回你的官帽与体面吧。',
  '好个玲珑心窍！低眉顺眼又不失分寸，官场酒局算是被你拿捏了。',
  '礼部观礼官批曰：此子敢与上官抢低位，胆识可嘉，罚酒继续！',
];

function getXhs(): XhsGlobalSocial | null {
  if (!IS_XHS_BUILD) return null;
  const w = window as unknown as { xhs?: XhsGlobalSocial };
  return w.xhs || null;
}

function getMiniTool(): XhsMiniToolSocialApi | null {
  const xhs = getXhs();
  return xhs && xhs.miniTool ? xhs.miniTool : null;
}

function extractErrCode(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const code = (err as XhsMiniToolError).errCode;
  return typeof code === 'number' && Number.isFinite(code) ? Math.floor(code) : undefined;
}

function extractErrMsg(err: unknown): string {
  if (!err || typeof err !== 'object') return String(err || '');
  const obj = err as XhsMiniToolError & { message?: string };
  return String(obj.errMsg || obj.message || '');
}

function readBuildVersionFromLaunch(launchOptions: Record<string, unknown> | undefined | null): number {
  if (!launchOptions || typeof launchOptions !== 'object') return 0;
  const env = launchOptions.miniToolEnv as Record<string, unknown> | undefined;
  return Number(env && env.buildVersion) || 0;
}

function getClientVersion(buildVersion: number): number {
  return Math.floor((Number(buildVersion) || 0) / 1000);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function clampScore(depthCm: number): number | null {
  if (!Number.isFinite(depthCm)) return null;
  const clamped = Math.max(0.1, Math.min(1000000, depthCm));
  return Math.round(clamped * 10) / 10;
}

function truncateText(text: string, maxLen: number): string {
  const s = String(text || '').trim();
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen);
}

function buildFallbackCritique(summary: EndSummary): string {
  if (summary.depthCm >= 120) {
    return `好家伙，一路敬穿至${summary.depthCm}cm！连${summary.maxRank.title}都自叹弗如，赐号${summary.endTitle}。`;
  }
  if (summary.reason === 'high' && summary.wins === 0) {
    return '首轮便高过大人杯沿，礼部尚书连夜把你名字写进了《反面教材录》。';
  }
  const idx = Math.abs(Math.round(summary.depthCm * 10 + summary.wins)) % FALLBACK_CRITIQUES.length;
  return FALLBACK_CRITIQUES[idx];
}

function parseSnapshotFromObject(obj: unknown): ChallengeSnapshot | null {
  if (!obj) return null;
  let parsed: Record<string, unknown> | null = null;
  if (typeof obj === 'string') {
    try {
      parsed = JSON.parse(obj) as Record<string, unknown>;
    } catch {
      return null;
    }
  } else if (typeof obj === 'object') {
    parsed = obj as Record<string, unknown>;
  }
  if (!parsed) return null;
  const depth = Number(parsed.depth);
  const seed = typeof parsed.seed === 'string' ? parsed.seed.trim() : '';
  const modeRaw = parsed.mode;
  const mode: GameMode = modeRaw === 'daily' || modeRaw === 'duel' ? modeRaw : 'career';
  const rank = typeof parsed.rank === 'string' ? parsed.rank.trim() : '上官';
  if (!Number.isFinite(depth) || depth <= 0) return null;
  if (seed.length > 32) return null;
  return {
    v: Number(parsed.v) || 1,
    mode,
    seed,
    depth: Math.round(depth * 10) / 10,
    rank: truncateText(rank || '上官', 16),
  };
}

interface RankCacheEntry {
  ts: number;
  list: RankEntry[];
  my: MyRankInfo;
}

class XhsSocialService {
  private initialized = false;
  private buildVersion = 0;
  private pendingScore: { board: RankBoardId; depthCm: number } | null = null;
  private keepScreenState: boolean | null = null;
  private sharePending = false;
  private friendRankOpening = false;
  private lastFriendBest = 0;
  private rewardPending = false;
  private challengeSnapshot: ChallengeSnapshot | null = null;
  private rankCache = new Map<string, RankCacheEntry>();

  get isXhs(): boolean {
    return IS_XHS_BUILD;
  }

  async init(): Promise<void> {
    if (!IS_XHS_BUILD || this.initialized) return;
    this.initialized = true;
    this.buildVersion = await this.readBuildVersion();
    this.challengeSnapshot = await this.readChallengeSnapshotInternal();
    await this.applyWindowSafeInsets();
  }

  private async readBuildVersion(): Promise<number> {
    const xhs = getXhs();
    const syncVer = readBuildVersionFromLaunch(xhs && xhs.launchOptions);
    if (syncVer) return syncVer;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getLaunchOptions !== 'function') return 0;
    try {
      const opts = await miniTool.getLaunchOptions();
      return readBuildVersionFromLaunch(opts);
    } catch {
      return 0;
    }
  }

  private isVersionSupported(minVer: number): boolean {
    if (!IS_XHS_BUILD) return false;
    // 部分 PC 模拟器可能未注入 buildVersion（为 0），此时允许按方法存在性尝试并优雅降级
    if (this.buildVersion <= 0) return true;
    return getClientVersion(this.buildVersion) >= minVer;
  }

  isRankAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getRankList !== 'function' || typeof miniTool.getMyRank !== 'function') {
      return false;
    }
    return this.isVersionSupported(MIN_VER_RANK);
  }

  isFriendRankAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getImRankList !== 'function') {
      return false;
    }
    return this.isVersionSupported(MIN_VER_IM_RANK);
  }

  isCommentAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    return !!(miniTool && typeof miniTool.interactionOpenApi === 'function' && this.isVersionSupported(MIN_VER_COMMENT));
  }

  isPostNoteAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    return !!(miniTool && typeof miniTool.postNote === 'function');
  }

  isShareAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    return !!(miniTool && typeof miniTool.share === 'function' && this.isVersionSupported(MIN_VER_SHARE));
  }

  isRewardAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const miniTool = getMiniTool();
    return !!(miniTool && typeof miniTool.rewardAuthor === 'function' && this.isVersionSupported(MIN_VER_REWARD));
  }

  async rewardAuthor(): Promise<ActionResult> {
    if (!IS_XHS_BUILD) return { ok: false, message: '仅小红书端支持赞赏' };
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.rewardAuthor !== 'function' || !this.isVersionSupported(MIN_VER_REWARD)) {
      return { ok: false, message: '请升级至 9.53.3+' };
    }
    if (this.rewardPending) return { ok: true, message: '正在打开…' };
    this.rewardPending = true;
    try {
      await miniTool.rewardAuthor();
      return { ok: true, message: '感谢大人打赏！' };
    } catch (err) {
      return { ok: false, errCode: extractErrCode(err), message: '暂未打开赞赏面板' };
    } finally {
      window.setTimeout(() => {
        this.rewardPending = false;
      }, 1500);
    }
  }

  async setCloseRetention(enabled: boolean): Promise<void> {
    if (!IS_XHS_BUILD) return;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.setCloseRetentionEnabled !== 'function' || !this.isVersionSupported(MIN_VER_REWARD)) {
      return;
    }
    try {
      await miniTool.setCloseRetentionEnabled({ enabled });
    } catch {
      // 忽略低版本或未开通时的异常
    }
  }

  isAiAvailable(): boolean {
    if (!IS_XHS_BUILD) return false;
    const xhs = getXhs();
    return !!(xhs && xhs.AI && typeof xhs.AI.createModel === 'function');
  }

  getChallengeSnapshot(): ChallengeSnapshot | null {
    return this.challengeSnapshot;
  }

  clearChallengeSnapshot(): void {
    this.challengeSnapshot = null;
  }

  private async readChallengeSnapshotInternal(): Promise<ChallengeSnapshot | null> {
    const xhs = getXhs();
    let launchOpts: Record<string, unknown> | null = (xhs && xhs.launchOptions) || null;
    if (!launchOpts) {
      const miniTool = getMiniTool();
      if (miniTool && typeof miniTool.getLaunchOptions === 'function') {
        try {
          launchOpts = await miniTool.getLaunchOptions();
        } catch {
          launchOpts = null;
        }
      }
    }
    if (!launchOpts || typeof launchOpts !== 'object') return null;

    const query = launchOpts.query as Record<string, unknown> | undefined;
    const extra = launchOpts.extra as Record<string, unknown> | undefined;
    const candidates = [
      launchOpts.miniToolSnapshotInfo,
      query && query.miniToolSnapshotInfo,
      extra && extra.miniToolSnapshotInfo,
    ];
    for (let i = 0; i < candidates.length; i++) {
      const snap = parseSnapshotFromObject(candidates[i]);
      if (snap) return snap;
    }
    return null;
  }

  async applyWindowSafeInsets(): Promise<void> {
    if (!IS_XHS_BUILD) return;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getWindowInfo !== 'function' || !this.isVersionSupported(MIN_VER_WINDOW)) {
      return;
    }
    try {
      const info = await miniTool.getWindowInfo();
      if (!info || typeof info !== 'object') return;
      const safeTop = info.safeArea && Number.isFinite(info.safeArea.top) ? Number(info.safeArea.top) : 0;
      const mb = info.menuButtons;
      const capsuleBottom = mb && mb.capsule && Number.isFinite(mb.capsule.bottom) ? Number(mb.capsule.bottom) : 0;
      const backBottom = mb && mb.back && Number.isFinite(mb.back.bottom) ? Number(mb.back.bottom) : 0;
      const targetTop = Math.max(0, safeTop, capsuleBottom > 0 ? capsuleBottom + 6 : 0, backBottom > 0 ? backBottom + 6 : 0);
      if (targetTop > 0 && targetTop <= 140) {
        document.documentElement.style.setProperty('--xhs-top-inset', `${Math.round(targetTop)}px`);
        document.documentElement.classList.add('has-xhs-top-inset');
      }
    } catch {
      // 旧客户端或模拟器不支持时保留默认 CSS 安全区
    }
  }

  async setKeepScreenOn(keepScreenOn: boolean): Promise<void> {
    if (!IS_XHS_BUILD) return;
    if (this.keepScreenState === keepScreenOn) return;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.setKeepScreenOn !== 'function' || !this.isVersionSupported(MIN_VER_KEEP_SCREEN)) {
      return;
    }
    this.keepScreenState = keepScreenOn;
    try {
      await miniTool.setKeepScreenOn({ keepScreenOn });
    } catch {
      this.keepScreenState = null;
    }
  }

  private invalidateBoardCache(board: RankBoardId): void {
    const prefix = `${board}:`;
    const toDelete: string[] = [];
    this.rankCache.forEach((_v, k) => {
      if (k.indexOf(prefix) === 0) toDelete.push(k);
    });
    for (let i = 0; i < toDelete.length; i++) {
      this.rankCache.delete(toDelete[i]);
    }
  }

  async submitDepthScore(board: RankBoardId, depthCm: number): Promise<SubmitScoreResult> {
    if (!IS_XHS_BUILD) return { ok: false, message: '非小红书环境' };
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.submitScore !== 'function' || !this.isVersionSupported(MIN_VER_RANK)) {
      return { ok: false, message: '当前客户端版本暂不支持排行榜' };
    }
    const score = clampScore(depthCm);
    if (score === null) {
      return { ok: false, message: '无效成绩' };
    }
    try {
      const res = await miniTool.submitScore({ board, score });
      if (this.pendingScore && this.pendingScore.board === board) {
        this.pendingScore = null;
      }
      this.invalidateBoardCache(board);
      return {
        ok: true,
        bestScore: res && typeof res.score === 'number' ? res.score : score,
      };
    } catch (err) {
      const code = extractErrCode(err);
      if (code === 1005) {
        this.pendingScore = { board, depthCm: score };
        return { ok: false, unauthorized: true, errCode: code, message: '未授权排行榜，点此重新授权上榜' };
      }
      if (code === 2009) {
        return { ok: false, errCode: code, message: '提交过于频繁，请稍后再试' };
      }
      return { ok: false, errCode: code, message: '暂未同步至榜单' };
    }
  }

  /** 小红书 9.61+ 上报好友榜成绩（写分不弹授权窗，仅刷新纪录时上报） */
  async submitFriendRankScore(depthCm: number): Promise<ActionResult> {
    if (!IS_XHS_BUILD) return { ok: false, message: '非小红书环境' };
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.setImRankData !== 'function' || !this.isVersionSupported(MIN_VER_IM_RANK)) {
      return { ok: false, message: '当前版本暂不支持好友榜' };
    }
    const score = clampScore(depthCm);
    if (score === null || score <= this.lastFriendBest) {
      return { ok: false, message: '未刷新好友榜纪录' };
    }
    try {
      await miniTool.setImRankData({ dataType: 0, value: String(score) });
      this.lastFriendBest = score;
      return { ok: true, message: '已上报好友榜' };
    } catch (err) {
      return { ok: false, errCode: extractErrCode(err), message: '好友榜暂未同步' };
    }
  }

  /** 小红书 9.61+ 拉起平台原生好友榜半层（自带互关好友真实头像与成绩） */
  async openFriendRankList(): Promise<ActionResult> {
    if (!IS_XHS_BUILD) return { ok: false, message: '仅小红书端支持好友榜' };
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getImRankList !== 'function' || !this.isVersionSupported(MIN_VER_IM_RANK)) {
      return { ok: false, message: '请升级小红书至 9.61+' };
    }
    if (this.friendRankOpening) return { ok: true, message: '正在打开…' };
    this.friendRankOpening = true;
    try {
      await miniTool.getImRankList({
        dataType: 0,
        rankType: 'all',
        relationType: 'friend',
        rankTitle: '官场好友榜',
        suffix: 'cm',
      });
      return { ok: true, message: '已唤起好友榜' };
    } catch (err) {
      return { ok: false, errCode: extractErrCode(err), message: '暂未开启，请稍后重试' };
    } finally {
      window.setTimeout(() => {
        this.friendRankOpening = false;
      }, 800);
    }
  }

  async requestRankWithPendingRetry(
    board: RankBoardId,
    period: RankPeriod,
    force = true,
    onRetrying?: (attempt: number) => void,
  ): Promise<LeaderboardResult> {
    if (this.pendingScore) {
      const target = this.pendingScore;
      const subRes = await this.submitDepthScore(target.board, target.depthCm);
      if (subRes.unauthorized) {
        return {
          ok: false,
          board,
          period,
          list: [],
          my: { status: 'NOT_PARTICIPATING', rank: null, score: null },
          unauthorized: true,
          errCode: subRes.errCode,
          message: '尚未授权头像和昵称，点击下方按钮重新授权即可查看全民排行',
        };
      }
      this.invalidateBoardCache(target.board);
    }
    return this.fetchLeaderboard(board, period, force, onRetrying);
  }

  async fetchLeaderboard(
    board: RankBoardId,
    period: RankPeriod,
    force = false,
    onRetrying?: (attempt: number) => void,
  ): Promise<LeaderboardResult> {
    const emptyMy: MyRankInfo = { status: 'NOT_PARTICIPATING', rank: null, score: null };
    if (!IS_XHS_BUILD) {
      return { ok: false, board, period, list: [], my: emptyMy, message: '仅小红书客户端支持全民排行榜' };
    }
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.getRankList !== 'function' || typeof miniTool.getMyRank !== 'function' || !this.isVersionSupported(MIN_VER_RANK)) {
      return { ok: false, board, period, list: [], my: emptyMy, message: '请升级小红书至 9.51+ 查看全民排行' };
    }

    const key = `${board}:${period}`;
    const cached = this.rankCache.get(key);
    if (!force && cached && Date.now() - cached.ts < RANK_CACHE_TTL_MS) {
      return {
        ok: true,
        board,
        period,
        list: cached.list,
        my: cached.my,
        fromCache: true,
      };
    }

    for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
      try {
        const [listRes, myRes] = await Promise.all([
          miniTool.getRankList({ board, period }),
          miniTool.getMyRank({ board, period }),
        ]);

        const rawList = listRes && Array.isArray(listRes.data) ? listRes.data : [];
        const list: RankEntry[] = rawList.map((item, idx) => ({
          rank: typeof item.rank === 'number' && Number.isFinite(item.rank) ? item.rank : idx + 1,
          score: typeof item.score === 'number' && Number.isFinite(item.score) ? item.score : 0,
          nickname: typeof item.nickname === 'string' && item.nickname.trim() ? item.nickname.trim() : '匿名大人',
        }));

        const myStatus: MyRankStatus =
          myRes &&
          (myRes.status === 'EXACT' ||
            myRes.status === 'OVER_LIMIT' ||
            myRes.status === 'NO_SCORE' ||
            myRes.status === 'NOT_PARTICIPATING')
            ? myRes.status
            : 'NOT_PARTICIPATING';

        const my: MyRankInfo = {
          status: myStatus,
          rank: myRes && typeof myRes.rank === 'number' ? myRes.rank : null,
          score: myRes && typeof myRes.score === 'number' ? myRes.score : null,
        };

        this.rankCache.set(key, { ts: Date.now(), list, my });
        return { ok: true, board, period, list, my };
      } catch (err) {
        const code = extractErrCode(err);
        if (code === 1005) {
          return { ok: false, board, period, list: [], my: emptyMy, unauthorized: true, errCode: code, message: '尚未授权头像和昵称，点击下方按钮重新授权即可查看全民排行' };
        }
        if (code === 2002 && attempt < RETRY_DELAYS_MS.length) {
          if (onRetrying) onRetrying(attempt + 1);
          await delay(RETRY_DELAYS_MS[attempt]);
          continue;
        }
        if (code === 2009 && cached) {
          return { ok: true, board, period, list: cached.list, my: cached.my, fromCache: true, errCode: code, message: '查询太快，已展示最近榜单' };
        }
        if (code === 2009) {
          return { ok: false, board, period, list: [], my: emptyMy, errCode: code, message: '查询太快，请稍后再试' };
        }
        if (code === 2002) {
          return { ok: false, board, period, list: [], my: emptyMy, errCode: code, message: '榜单正在生成中，请稍后点击刷新' };
        }
        return { ok: false, board, period, list: [], my: emptyMy, errCode: code, message: '暂时无法获取榜单，请稍后再试' };
      }
    }
    return { ok: false, board, period, list: [], my: emptyMy, message: '榜单正在准备中' };
  }

  async requestAiCritique(summary: EndSummary): Promise<AiCritiqueResult> {
    const fallbackText = buildFallbackCritique(summary);
    const xhs = getXhs();
    if (!xhs || !xhs.AI || typeof xhs.AI.createModel !== 'function') {
      return {
        ok: false,
        text: fallbackText,
        reason: 'unavailable',
        notice: '当前环境未启用 AI 赐评，已献上礼官锦囊评语',
      };
    }

    const modeName = summary.mode === 'daily' ? '每日御宴' : summary.mode === 'duel' ? '双人同屏' : '仕途无尽';
    const causeText =
      summary.mode === 'duel'
        ? summary.bossLine
        : summary.reason === 'high'
        ? `杯沿高过上官 ${summary.diffCm}cm（大不敬）`
        : `压太低挥空 ${summary.diffCm}cm（落空）`;

    try {
      const model = xhs.AI.createModel(AI_MODEL_ID);
      const res = await model.generateText({
        messages: [
          {
            role: 'system',
            content:
              '你是古代酒局中的「礼部尚书兼毒舌评酒官」，负责用幽默古风口吻点评玩家刚刚结束的一局《敬大人》碰杯游戏。要求：纯文本、不使用 Markdown 或书名号堆砌、不超过 42 个汉字、贴合小红书轻松好玩的调性、既调侃又有鼓励。',
          },
          {
            role: 'user',
            content: `模式：${modeName}；压杯深度：${summary.depthCm}cm；连敬成功：${summary.wins}轮；最高见官：${summary.maxRank.fullTitle}；到达场景：${summary.zone.name}；结局称号：${summary.endTitle}；失误情况：${causeText}。请给一句本局判词！`,
          },
        ],
        max_output_tokens: 120,
        temperature: 0.85,
      });

      const content =
        res &&
        res.choices &&
        res.choices[0] &&
        res.choices[0].message &&
        typeof res.choices[0].message.content === 'string'
          ? res.choices[0].message.content.trim()
          : '';

      if (!content) {
        return {
          ok: false,
          text: fallbackText,
          requestId: res && res.request_id,
          reason: 'empty',
          notice: '大人沉吟未语，已代宣礼官批语',
        };
      }

      return {
        ok: true,
        text: content.replace(/\r?\n/g, ' ').slice(0, 80),
        requestId: res && res.request_id,
      };
    } catch (err) {
      const msg = extractErrMsg(err);
      if (msg.indexOf('AI_NOT_ALLOWED') !== -1) {
        return { ok: false, text: fallbackText, reason: 'not_allowed', notice: '当前版本未开启 AI 对话能力，已切换本地赐评' };
      }
      if (msg.indexOf('AI_QUOTA_EXCEEDED') !== -1) {
        return { ok: false, text: fallbackText, reason: 'quota', notice: '今日 AI 赐评次数已用完，已献上本地评语' };
      }
      if (msg.indexOf('AI_CONTENT_BLOCKED') !== -1) {
        return { ok: false, text: fallbackText, reason: 'blocked', notice: '原评语被礼官拦截，已换为安全赐评' };
      }
      return { ok: false, text: fallbackText, reason: 'error', notice: '礼官暂忙，已献上备选判词' };
    }
  }

  private async toTempFilePath(dataUrl: string): Promise<string | null> {
    if (!dataUrl || dataUrl.indexOf('data:') !== 0) return null;
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.writeTempFile !== 'function') return null;
    try {
      const res = await miniTool.writeTempFile({ data: dataUrl });
      return res && typeof res.filePath === 'string' && res.filePath ? res.filePath : null;
    } catch {
      return null;
    }
  }

  async postCommentChallenge(summary: EndSummary, posterDataUrl: string, aiLine?: string): Promise<ActionResult> {
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.interactionOpenApi !== 'function' || !this.isVersionSupported(MIN_VER_COMMENT)) {
      return { ok: false, message: '请升级小红书至 9.49+ 发起评论区 PK' };
    }

    const filePath = posterDataUrl ? await this.toTempFilePath(posterDataUrl) : null;
    const snapObj: ChallengeSnapshot = {
      v: 1,
      mode: summary.mode === 'daily' ? 'daily' : 'career',
      seed: summary.dailySeed,
      depth: Math.round(summary.depthCm * 10) / 10,
      rank: truncateText(summary.maxRank.title, 12),
    };
    const commentText =
      `我在《敬大人》把酒杯压到了 ${summary.depthCm}cm（连敬 ${summary.wins} 轮，喜提${summary.endTitle}）！` +
      (aiLine ? `礼部赐评：「${truncateText(aiLine, 36)}」` : '') +
      `谁敢比我更低半寸？点进来接招！`;

    try {
      const res = await miniTool.interactionOpenApi({
        payload: {
          action: 'post_comment',
          content: commentText,
          media_bean: filePath ? [{ media_type: 'image', cover_image_url: filePath }] : undefined,
          miniToolSnapshotInfo: JSON.stringify(snapObj),
        },
        saveToAlbum: Boolean(filePath),
      });
      if (res && res.routed === false) {
        return { ok: false, message: '评论区暂未成功拉起，请稍后再试' };
      }
      return { ok: true, message: '已为你带图前往评论区发战书！' };
    } catch (err) {
      return { ok: false, errCode: extractErrCode(err), message: '未能打开评论区，可先保存海报晒图' };
    }
  }

  async publishResultNote(summary: EndSummary, posterDataUrl: string, aiLine?: string): Promise<ActionResult> {
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.postNote !== 'function') {
      return { ok: false, message: '当前环境暂不支持一键发笔记' };
    }
    if (!posterDataUrl) {
      return { ok: false, message: '海报还在绘制中，请稍候' };
    }

    const filePath = await this.toTempFilePath(posterDataUrl);
    const url = filePath || posterDataUrl;
    const title = truncateText(`敬大人压到${summary.depthCm}cm！谁敢接招`, 20);
    const content =
      `在小红书小工具《敬大人》挑战古代官场碰杯礼仪：\n` +
      `· 压杯深度：${summary.depthCm}cm（${summary.zone.name}）\n` +
      `· 连敬成功：${summary.wins} 位大人，最高见 ${summary.maxRank.fullTitle}\n` +
      `· 结算称号：${summary.endTitle}\n` +
      (aiLine ? `· 礼官赐评：「${aiLine}」\n` : '') +
      `#敬大人 #小红书小工具 #魔性小游戏`;

    try {
      await miniTool.postNote({
        title,
        content,
        pageType: 'photo_publish',
        mediaInfo: {
          image_resources: [{ url }],
        },
      });
      return { ok: true, message: '已唤起笔记发布页！' };
    } catch (err) {
      return { ok: false, errCode: extractErrCode(err), message: '未唤起发布页，请保存海报后手动发布' };
    }
  }

  async shareMiniToolCard(posterDataUrl?: string): Promise<ActionResult> {
    const miniTool = getMiniTool();
    if (!miniTool || typeof miniTool.share !== 'function' || !this.isVersionSupported(MIN_VER_SHARE)) {
      return { ok: false, message: '请升级小红书至 9.53+ 使用分享功能' };
    }
    if (this.sharePending) {
      return { ok: false, message: '分享面板正在打开，请勿重复点击' };
    }
    this.sharePending = true;
    try {
      if (posterDataUrl) {
        const filePath = await this.toTempFilePath(posterDataUrl);
        await miniTool.share({
          type: 'image',
          image_resource: filePath || posterDataUrl,
        });
      } else {
        await miniTool.share({ type: 'miniTool' });
      }
      return { ok: true, message: '已拉起分享面板！' };
    } catch (err) {
      const code = extractErrCode(err);
      if (code === 15503) return { ok: false, errCode: code, message: '今日分享次数已达上限（10次）' };
      if (code === 15502) return { ok: false, errCode: code, message: '请在小红书全屏模式下发起分享' };
      return { ok: false, errCode: code, message: '暂时无法拉起分享面板' };
    } finally {
      this.sharePending = false;
    }
  }
}

export const xhsSocial = new XhsSocialService();
