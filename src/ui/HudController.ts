import { ACHIEVEMENTS } from '../config/achievements';
import { OFFICIAL_RANKS } from '../config/ranks';
import { EndSummary, GameMode, RenderState, THEME_LIST, ThemeId } from '../types';
import { platform } from '../platform/PlatformAdapter';
import {
  BOARD_CAREER,
  BOARD_DAILY,
  LeaderboardResult,
  RankBoardId,
  RankPeriod,
  xhsSocial,
} from '../platform/XhsSocialService';
import { generateShareCard } from './ShareCard';

function escapeHtml(raw: string): string {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const RANK_PERIOD_TABS: Array<{ id: RankPeriod; label: string }> = [
  { id: 'day', label: '今日' },
  { id: 'week', label: '本周' },
  { id: 'month', label: '本月' },
  { id: 'all', label: '全民总榜' },
];

export interface HudActions {
  onStartMode: (mode: GameMode) => void;
  onAcceptChallenge?: (mode: GameMode, seed: string) => void;
  onSelectTheme: (theme: ThemeId) => void;
  onToggleSound: () => boolean;
  onToggleVoice: () => boolean;
  onReturnTitle: () => void;
  onCopyDailyLink: () => Promise<'shared' | 'copied' | 'manual'>;
  getBestDepth: (mode: GameMode) => number;
  getUnlockedIds: () => Set<string>;
  getDailySeed: () => string;
  isSoundOn: () => boolean;
  isVoiceOn: () => boolean;
}

export class HudController {
  private root: HTMLElement;
  private actions: HudActions;
  private stageLayer: HTMLElement;
  private touchZone: HTMLElement;
  private pressPadBtn: HTMLButtonElement;
  private pressFillEl: HTMLElement;
  private pressLabelEl: HTMLElement;

  // 大厅层
  private lobbyLayer: HTMLElement;
  private profileRankEl: HTMLElement;
  private profileBestEl: HTMLElement;
  private profileSealEl: HTMLElement;

  // 局内 HUD
  private hudLayer: HTMLElement;
  private hudMainRow: HTMLElement;
  private depthNumEl: HTMLElement;
  private locEl: HTMLElement;
  private tolEl: HTMLElement;
  private pardonRowEl: HTMLElement;
  private rankEl: HTMLElement;
  private bubbleEl: HTMLElement;
  private eventBannerEl: HTMLElement;
  private chantLayerEl: HTMLElement;
  private chantBigEl: HTMLElement;
  private chantSubEl: HTMLElement;
  private playerRankEl: HTMLElement;
  private toyChromeTitleEl: HTMLElement;
  private duelTopHudEl: HTMLElement;
  private duelDividerEl: HTMLElement;
  private soundBtns: HTMLButtonElement[] = [];
  private voiceBtns: HTMLButtonElement[] = [];

  // 弹窗
  private resultOverlay: HTMLElement;
  private achOverlay: HTMLElement;
  private rankOverlay: HTMLElement;
  private leaderboardOverlay: HTMLElement;
  private helpOverlay: HTMLElement;
  private posterOverlay: HTMLElement;
  private challengeBannerEl: HTMLElement | null = null;
  private lastSummary: EndSummary | null = null;
  private lastPosterUrl = '';
  private lastAiCritique = '';
  private lastResultToken = 0;
  private activeBoard: RankBoardId = BOARD_CAREER;
  private activePeriod: RankPeriod = 'day';
  private leaderboardReqSeq = 0;
  private currentTheme: ThemeId = 'ink';
  private cache: Record<string, string | boolean | number> = {};

  constructor(appRoot: HTMLElement, actions: HudActions) {
    this.actions = actions;
    appRoot.innerHTML = `
      <div class="phone-shell">
        <div class="toy-chrome-bar">
          <div class="toy-dots">
            <span class="toy-dot p"></span>
            <span class="toy-dot y"></span>
            <span class="toy-dot g"></span>
          </div>
          <span class="toy-chrome-title" data-el="toyTitle">敬大人 · 宴桌之上</span>
        </div>

        <div class="stage-layer" data-el="stage"></div>
        <div class="pixel-scanlines"></div>
        <div class="touch-zone" data-el="touch"></div>

        <div class="duel-divider hidden" data-el="duelDivider"></div>
        <div class="duel-top-hud hidden" data-el="duelTopHud">
          <span class="duel-tag" data-el="duelP2Tag">上席 · 0胜</span>
          <span class="duel-tag">长按上半屏压杯</span>
        </div>

        <!-- 王者/吃鸡式全屏沉浸大厅（无居中弹框） -->
        <div class="lobby-layer" data-el="lobbyLayer">
          <div class="lobby-top">
            <div class="lobby-ctrl-row">
              <div class="theme-switcher" data-el="lobbyThemes"></div>
              <div style="display:flex;gap:4px;pointer-events:auto;">
                <button class="icon-btn" data-action="voice">声ON</button>
                <button class="icon-btn" data-action="sound">音ON</button>
              </div>
            </div>

            <div class="lobby-profile-row">
              <div class="lobby-profile-card">
                <div class="profile-seal" data-el="profileSeal">白</div>
                <div class="profile-info">
                  <span class="profile-rank" data-el="profileRank">白身 · 秀才</span>
                  <span class="profile-best" data-el="profileBest">最高纪录 0.0cm</span>
                </div>
              </div>
            </div>

            <div class="lobby-hero-title">
              <div class="lobby-kicker">古代官场敬酒反应手游</div>
              <h1 class="lobby-main-title">敬大人</h1>
              <div><span class="lobby-tagline">九品十八阶 · 伴君如伴虎</span></div>
            </div>
            <button class="challenge-banner hidden" data-el="challengeBanner" data-action="acceptChallenge" type="button"></button>
          </div>

          <div class="lobby-side-dock">
            <button class="dock-btn" data-action="openAch">
              <span class="dock-icon">印</span>
              <span class="dock-label" data-el="dockAchLabel">图鉴 0/12</span>
            </button>
            <button class="dock-btn" data-action="openRanks">
              <span class="dock-icon">阶</span>
              <span class="dock-label">官阶谱</span>
            </button>
            <button class="dock-btn" data-action="openHelp">
              <span class="dock-icon">礼</span>
              <span class="dock-label">玩法</span>
            </button>
            <button class="dock-btn hidden" data-el="dockShareBtn" data-action="shareTool">
              <span class="dock-icon">邀</span>
              <span class="dock-label">约友拼酒</span>
            </button>
            <button class="dock-btn dock-btn-reward hidden" data-el="dockRewardBtn" data-action="rewardAuthor">
              <span class="dock-icon">赏</span>
              <span class="dock-label">赞赏作者</span>
            </button>
          </div>

          <div class="lobby-bottom">
            <div class="lobby-rank-strip hidden" data-el="lobbyRankStrip">
              <button class="lobby-rank-cta hidden" data-el="lobbyRankBtn" data-action="openLeaderboard" type="button">
                <span class="rank-cta-badge">冲榜</span>
                <svg class="rank-cta-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#fff3b8" stroke="#6e3600" stroke-width="1.8" stroke-linejoin="round"/>
                  <path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17" fill="none" stroke="#6e3600" stroke-width="1.8" stroke-linecap="round"/>
                  <path d="M12 14v4M8.5 18h7" stroke="#6e3600" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span class="rank-cta-label">全民排行</span>
                <span class="rank-cta-arrow">›</span>
              </button>
              <button class="lobby-friend-cta hidden" data-el="lobbyFriendRankBtn" data-action="openFriendRank" type="button">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <circle cx="9" cy="8.5" r="3.4" fill="#fff"/>
                  <path d="M3.5 18.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" fill="#fff"/>
                  <circle cx="16.5" cy="9.5" r="2.6" fill="rgba(255,255,255,0.82)"/>
                  <path d="M14.2 14.5c2.2 0 4.3 1.4 4.8 4" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" stroke-linecap="round" fill="none"/>
                </svg>
                <span>好友榜</span>
              </button>
            </div>
            <div class="lobby-action-grid">
              <div class="lobby-sub-modes">
                <button class="lobby-mini-btn" data-start="daily">
                  <span>每日御宴</span>
                  <span class="lobby-mini-sub" data-el="dailyDate">今日</span>
                </button>
                <button class="lobby-mini-btn" data-start="duel">
                  <span>双人同屏</span>
                  <span class="lobby-mini-sub">酒桌面对面</span>
                </button>
              </div>
              <button class="lobby-play-btn" data-start="career">
                <span>入席敬酒</span>
                <span class="lobby-play-sub">仕途无尽 · 开始 →</span>
              </button>
            </div>
            <div class="lobby-footer-hint">支持「长按屏幕」或「向下拖拽」压低酒杯</div>
          </div>
        </div>

        <!-- 局内 HUD -->
        <div class="hud-layer hidden" data-el="hud">
          <div>
            <div class="hud-top-bar">
              <div class="theme-switcher" data-el="hudThemes"></div>
              <div style="display:flex;gap:4px;pointer-events:auto;">
                <button class="icon-btn" data-action="voice">声ON</button>
                <button class="icon-btn" data-action="home" title="返回大厅">大厅</button>
                <button class="icon-btn" data-action="sound">音ON</button>
              </div>
            </div>

            <div class="hud-main-row" data-el="hudMainRow">
              <div class="hud-depth-box">
                <div><span class="hud-depth-num" data-el="depthNum">1.0</span><span class="hud-depth-unit">cm</span></div>
                <span class="hud-loc" data-el="loc">宴桌之上</span>
                <span class="hud-tol-pill" data-el="tol">容差 10.5cm</span>
                <div class="hud-pardon-row" data-el="pardonRow"></div>
              </div>

              <div class="hud-right-box">
                <div class="hud-rank-badge" data-el="rank">从九品·巡检</div>
                <div class="hud-bubble" data-el="bubble">同僚客气，先请！</div>
              </div>
            </div>
            <div style="display:flex;justify-content:center;">
              <div class="hud-event-banner hidden" data-el="eventBanner"></div>
            </div>
          </div>

          <div class="hud-bottom">
            <button class="press-pad-btn" data-el="pressPad" type="button">
              <span class="press-fill" data-el="pressFill"></span>
              <span class="press-label" data-el="pressLabel">👇 按住 或 下拉 压低酒杯</span>
            </button>
            <div class="hud-player-rank" data-el="playerRank">己方：白身·秀才</div>
          </div>
        </div>

        <div class="chant-layer hidden" data-el="chantLayer">
          <span class="chant-big" data-el="chantBig"></span>
          <span class="chant-sub-grade" data-el="chantSub"></span>
        </div>

        <!-- 弹窗容器 -->
        <div class="overlay-backdrop hidden" data-el="resultOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="achOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="rankOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="leaderboardOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="helpOverlay"></div>
        <div class="overlay-backdrop hidden" data-el="posterOverlay"></div>

        <div class="toy-five-bar">
          <div class="c1"></div><div class="c2"></div><div class="c3"></div><div class="c4"></div><div class="c5"></div>
        </div>
      </div>
    `;

    this.root = appRoot;
    this.stageLayer = appRoot.querySelector('[data-el="stage"]')!;
    this.touchZone = appRoot.querySelector('[data-el="touch"]')!;
    this.pressPadBtn = appRoot.querySelector('[data-el="pressPad"]')!;
    this.pressFillEl = appRoot.querySelector('[data-el="pressFill"]')!;
    this.pressLabelEl = appRoot.querySelector('[data-el="pressLabel"]')!;
    this.lobbyLayer = appRoot.querySelector('[data-el="lobbyLayer"]')!;
    this.profileRankEl = appRoot.querySelector('[data-el="profileRank"]')!;
    this.profileBestEl = appRoot.querySelector('[data-el="profileBest"]')!;
    this.profileSealEl = appRoot.querySelector('[data-el="profileSeal"]')!;
    this.hudLayer = appRoot.querySelector('[data-el="hud"]')!;
    this.hudMainRow = appRoot.querySelector('[data-el="hudMainRow"]')!;
    this.depthNumEl = appRoot.querySelector('[data-el="depthNum"]')!;
    this.locEl = appRoot.querySelector('[data-el="loc"]')!;
    this.tolEl = appRoot.querySelector('[data-el="tol"]')!;
    this.pardonRowEl = appRoot.querySelector('[data-el="pardonRow"]')!;
    this.rankEl = appRoot.querySelector('[data-el="rank"]')!;
    this.bubbleEl = appRoot.querySelector('[data-el="bubble"]')!;
    this.eventBannerEl = appRoot.querySelector('[data-el="eventBanner"]')!;
    this.chantLayerEl = appRoot.querySelector('[data-el="chantLayer"]')!;
    this.chantBigEl = appRoot.querySelector('[data-el="chantBig"]')!;
    this.chantSubEl = appRoot.querySelector('[data-el="chantSub"]')!;
    this.playerRankEl = appRoot.querySelector('[data-el="playerRank"]')!;
    this.toyChromeTitleEl = appRoot.querySelector('[data-el="toyTitle"]')!;
    this.duelTopHudEl = appRoot.querySelector('[data-el="duelTopHud"]')!;
    this.duelDividerEl = appRoot.querySelector('[data-el="duelDivider"]')!;
    this.resultOverlay = appRoot.querySelector('[data-el="resultOverlay"]')!;
    this.achOverlay = appRoot.querySelector('[data-el="achOverlay"]')!;
    this.rankOverlay = appRoot.querySelector('[data-el="rankOverlay"]')!;
    this.leaderboardOverlay = appRoot.querySelector('[data-el="leaderboardOverlay"]')!;
    this.helpOverlay = appRoot.querySelector('[data-el="helpOverlay"]')!;
    this.posterOverlay = appRoot.querySelector('[data-el="posterOverlay"]')!;
    this.challengeBannerEl = appRoot.querySelector('[data-el="challengeBanner"]');

    const dateEl = appRoot.querySelector('[data-el="dailyDate"]');
    if (dateEl) dateEl.textContent = actions.getDailySeed().slice(5);

    this.buildThemeSwitchers();
    this.bindStaticEvents();
    this.syncSoundLabels();
    this.refreshLobbyMeta();
    this.refreshSocialEntries();
  }

  refreshSocialEntries(): void {
    const canRank = platform.isXhs && xhsSocial.isRankAvailable();
    const canFriend = platform.isXhs && xhsSocial.isFriendRankAvailable();
    const rankStrip = this.root.querySelector('[data-el="lobbyRankStrip"]');
    const rankBtn = this.root.querySelector('[data-el="lobbyRankBtn"]');
    const friendBtn = this.root.querySelector('[data-el="lobbyFriendRankBtn"]');
    if (rankStrip) rankStrip.classList.toggle('hidden', !canRank && !canFriend);
    if (rankBtn) rankBtn.classList.toggle('hidden', !canRank);
    if (friendBtn) friendBtn.classList.toggle('hidden', !canFriend);
    const shareBtn = this.root.querySelector('[data-el="dockShareBtn"]');
    if (shareBtn) shareBtn.classList.toggle('hidden', !(platform.isXhs && xhsSocial.isShareAvailable()));
    const rewardBtn = this.root.querySelector('[data-el="dockRewardBtn"]');
    if (rewardBtn) rewardBtn.classList.toggle('hidden', !(platform.isXhs && xhsSocial.isRewardAvailable()));
    if (this.challengeBannerEl) {
      const snap = platform.isXhs ? xhsSocial.getChallengeSnapshot() : null;
      if (snap) {
        const modeTxt = snap.mode === 'daily' ? `每日御宴(${snap.seed})` : '仕途无尽';
        this.challengeBannerEl.textContent = `收到战书：好友在${modeTxt}压到 ${snap.depth}cm · 点此应战`;
        this.challengeBannerEl.classList.remove('hidden');
      } else {
        this.challengeBannerEl.classList.add('hidden');
      }
    }
  }

  getStageContainer(): HTMLElement { return this.stageLayer; }
  getTouchZone(): HTMLElement { return this.touchZone; }
  getPressPadButton(): HTMLElement { return this.pressPadBtn; }

  private buildThemeSwitchers(): void {
    this.root.querySelectorAll('.theme-switcher').forEach((c) => {
      c.innerHTML = THEME_LIST.map(
        (t) => `<button class="theme-pill" data-theme-btn="${t.id}">${t.shortLabel}</button>`,
      ).join('');
    });
  }

  private bindStaticEvents(): void {
    this.root.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;

      const themeBtn = target.closest('[data-theme-btn]') as HTMLElement | null;
      if (themeBtn) {
        this.actions.onSelectTheme(themeBtn.dataset.themeBtn as ThemeId);
        return;
      }

      const startBtn = target.closest('[data-start]') as HTMLElement | null;
      if (startBtn) {
        this.hideOverlays();
        this.actions.onStartMode(startBtn.dataset.start as GameMode);
        return;
      }

      const actionBtn = target.closest('[data-action]') as HTMLElement | null;
      if (actionBtn) {
        const act = actionBtn.dataset.action;
        if (act === 'sound') {
          this.actions.onToggleSound();
          this.syncSoundLabels();
        } else if (act === 'voice') {
          this.actions.onToggleVoice();
          this.syncSoundLabels();
        } else if (act === 'home') {
          this.hideOverlays();
          this.actions.onReturnTitle();
          this.refreshLobbyMeta();
        } else if (act === 'openAch') {
          this.openAchievements();
        } else if (act === 'closeAch') {
          this.achOverlay.classList.add('hidden');
        } else if (act === 'openRanks') {
          this.openRanks();
        } else if (act === 'closeRanks') {
          this.rankOverlay.classList.add('hidden');
        } else if (act === 'openLeaderboard') {
          this.openLeaderboard(this.activeBoard, this.activePeriod, false);
        } else if (act === 'openFriendRank') {
          const btn = actionBtn as HTMLButtonElement;
          const labelSpan = btn.querySelector('span:last-child') as HTMLElement | null;
          xhsSocial.openFriendRankList().then((res) => {
            if (!res.ok && labelSpan) {
              const old = labelSpan.textContent || '好友榜';
              labelSpan.textContent = res.message.slice(0, 6);
              window.setTimeout(() => { labelSpan.textContent = old; }, 1800);
            }
          });
        } else if (act === 'rewardAuthor') {
          const btn = actionBtn as HTMLButtonElement;
          const labelEl = (btn.querySelector('.dock-label') as HTMLElement | null) || btn;
          const old = labelEl.textContent || '赞赏作者';
          xhsSocial.rewardAuthor().then((res) => {
            labelEl.textContent = res.message;
            window.setTimeout(() => { labelEl.textContent = old; }, 1800);
          });
        } else if (act === 'closeLeaderboard') {
          this.leaderboardOverlay.classList.add('hidden');
        } else if (act === 'refreshLeaderboard') {
          this.openLeaderboard(this.activeBoard, this.activePeriod, true);
        } else if (act === 'lbBoard') {
          const b = Number(actionBtn.dataset.board) === BOARD_DAILY ? BOARD_DAILY : BOARD_CAREER;
          this.openLeaderboard(b, this.activePeriod, false);
        } else if (act === 'lbPeriod') {
          const p = actionBtn.dataset.period as RankPeriod;
          if (p === 'all' || p === 'month' || p === 'week' || p === 'day') {
            this.openLeaderboard(this.activeBoard, p, false);
          }
        } else if (act === 'shareTool') {
          const labelEl = actionBtn.querySelector('.dock-label') as HTMLElement | null;
          xhsSocial.shareMiniToolCard().then((res) => {
            if (labelEl) {
              const old = labelEl.textContent || '约友拼酒';
              labelEl.textContent = res.ok ? '已唤起' : '暂不可用';
              window.setTimeout(() => { labelEl.textContent = old; }, 1800);
            }
          });
        } else if (act === 'acceptChallenge') {
          const snap = xhsSocial.getChallengeSnapshot();
          if (snap) {
            xhsSocial.clearChallengeSnapshot();
            this.refreshSocialEntries();
            this.hideOverlays();
            if (this.actions.onAcceptChallenge) {
              this.actions.onAcceptChallenge(snap.mode, snap.seed);
            } else {
              this.actions.onStartMode(snap.mode);
            }
          }
        } else if (act === 'openHelp') {
          this.openHelp();
        } else if (act === 'closeHelp') {
          this.helpOverlay.classList.add('hidden');
        } else if (act === 'openPoster' && this.lastSummary) {
          this.openPoster(this.lastSummary);
        } else if (act === 'closePoster') {
          this.posterOverlay.classList.add('hidden');
        } else if (act === 'copyDaily') {
          this.actions.onCopyDailyLink().then((res) => {
            if (res === 'copied') actionBtn.textContent = '已复制挑战链接!';
            else if (res === 'shared') actionBtn.textContent = '已发起分享!';
            else actionBtn.textContent = `今日种子：${this.actions.getDailySeed()}（请手动告知好友）`;
          });
        } else if (act === 'askAiCritique' && this.lastSummary) {
          this.handleAskAiCritique(actionBtn as HTMLButtonElement);
        } else if (act === 'commentPk' && this.lastSummary) {
          this.handleCommentPk(actionBtn as HTMLButtonElement);
        } else if (act === 'postNote' && this.lastSummary) {
          this.handlePostNote(actionBtn as HTMLButtonElement);
        } else if (act === 'sharePosterImage' && this.lastPosterUrl) {
          const btn = actionBtn as HTMLButtonElement;
          btn.disabled = true;
          xhsSocial.shareMiniToolCard(this.lastPosterUrl).then((res) => {
            btn.textContent = res.message;
            btn.disabled = false;
          });
        }
      }
    });

    this.soundBtns = Array.from(this.root.querySelectorAll('[data-action="sound"]'));
    this.voiceBtns = Array.from(this.root.querySelectorAll('[data-action="voice"]'));
  }

  private syncSoundLabels(): void {
    const on = this.actions.isSoundOn();
    const vOn = this.actions.isVoiceOn();
    this.soundBtns.forEach((b) => { b.textContent = on ? '音ON' : '静音'; });
    this.voiceBtns.forEach((b) => { b.textContent = vOn ? '声ON' : '声OFF'; });
  }

  setTheme(theme: ThemeId): void {
    this.currentTheme = theme;
    this.root.setAttribute('data-theme', theme);
    this.root.querySelectorAll('[data-theme-btn]').forEach((el) => {
      const btn = el as HTMLElement;
      btn.classList.toggle('active', btn.dataset.themeBtn === theme);
    });
  }

  private refreshLobbyMeta(): void {
    const best = this.actions.getBestDepth('career');
    this.profileBestEl.textContent = `最高纪录 ${best.toFixed(1)}cm`;
    const dockAch = this.root.querySelector('[data-el="dockAchLabel"]');
    if (dockAch) {
      dockAch.textContent = `图鉴 ${this.actions.getUnlockedIds().size}/${ACHIEVEMENTS.length}`;
    }
  }

  private hideOverlays(): void {
    this.resultOverlay.classList.add('hidden');
    this.achOverlay.classList.add('hidden');
    this.rankOverlay.classList.add('hidden');
    this.leaderboardOverlay.classList.add('hidden');
    this.helpOverlay.classList.add('hidden');
    this.posterOverlay.classList.add('hidden');
  }

  private setText(el: HTMLElement, key: string, val: string): void {
    if (this.cache[key] === val) return;
    this.cache[key] = val;
    el.textContent = val;
  }

  private toggleClass(el: HTMLElement, cls: string, key: string, on: boolean): void {
    if (this.cache[key] === on) return;
    this.cache[key] = on;
    el.classList.toggle(cls, on);
  }

  update(state: RenderState): void {
    const isTitle = state.phase === 'title';
    const isEnded = state.phase === 'gameover' || state.phase === 'duel_over';

    this.toggleClass(this.lobbyLayer, 'hidden', 'lobbyHidden', !isTitle);
    this.toggleClass(this.hudLayer, 'hidden', 'hudHidden', isTitle || isEnded);
    this.toggleClass(this.chantLayerEl, 'hidden', 'chantHidden', isTitle || isEnded || !state.chantText);

    if (isTitle) {
      this.toggleClass(this.duelTopHudEl, 'hidden', 'duelTopHidden', true);
      this.toggleClass(this.duelDividerEl, 'hidden', 'duelDivHidden', true);
      this.setText(this.toyChromeTitleEl, 'toyTitle', '敬大人 · 酒楼大厅');
      const r = state.lobbyBestRank;
      this.setText(this.profileRankEl, 'profRank', `${r.grade} · ${r.title}`);
      this.setText(this.profileSealEl, 'profSeal', r.grade.slice(0, 1));
      return;
    }

    this.setText(this.toyChromeTitleEl, 'toyTitle', `敬大人 · ${state.zone.name} · 第${state.round}轮`);

    const isDuel = state.mode === 'duel';
    this.toggleClass(this.hudMainRow, 'hidden', 'mainRowHidden', isDuel);
    this.toggleClass(this.duelTopHudEl, 'hidden', 'duelTopHidden', !isDuel || isEnded);
    this.toggleClass(this.duelDividerEl, 'hidden', 'duelDivHidden', !isDuel || isEnded);

    // 底部按压大按键反馈（GPU transform: scaleX，避免触发重排）
    this.toggleClass(this.pressPadBtn, 'is-pressing', 'padPress', state.isHoldingP1);
    this.toggleClass(this.pressPadBtn, 'is-inzone', 'padZone', !isDuel && state.inZone);
    const sxVal = Math.round(state.pressSpeedNorm * 100) / 100;
    if (this.cache.pressSX !== sxVal) {
      this.cache.pressSX = sxVal;
      this.pressFillEl.style.transform = `scaleX(${sxVal})`;
    }

    if (isDuel) {
      const p2Tag = this.duelTopHudEl.querySelector('[data-el="duelP2Tag"]') as HTMLElement | null;
      if (p2Tag) this.setText(p2Tag, 'p2Tag', `上席 ${state.duelP2Wins}胜 · 容差${state.duelToleranceCm.toFixed(0)}cm`);
      this.toggleClass(this.eventBannerEl, 'hidden', 'evHidden', true);
      const label = state.isHoldingP1
        ? '⬇ 下席压杯中… 松手即停！'
        : state.phase === 'tease'
        ? '推杯试探中… 先比比手劲！'
        : state.phase === 'cue'
        ? '起杯！准备开喊！'
        : state.duelMessage || `下席 ${state.duelP1Wins} : ${state.duelP2Wins} 上席 · 按住下半屏压杯`;
      this.setText(this.pressLabelEl, 'pressLbl', label);
      this.setText(this.playerRankEl, 'playerRank', '三局两胜 · 勿压过头挥空');
    } else {
      this.setText(this.depthNumEl, 'depthNum', Math.max(1, state.playerDepthCm).toFixed(1));
      this.setText(this.locEl, 'loc', state.zone.name);
      this.setText(this.tolEl, 'tol', `容差 ${state.toleranceCm.toFixed(1)}cm`);
      this.setText(this.rankEl, 'rank', state.visualBossRank.fullTitle);
      this.setText(this.bubbleEl, 'bubble', state.bossSpeech);
      this.setText(this.playerRankEl, 'playerRank', `己方：${state.playerRank.grade}·${state.playerRank.title}（已胜 ${state.wins} 轮）`);

      const pardonKey = state.hasPardon ? 'pardon:on' : `pardon:${state.pardonCharge}`;
      if (this.cache.pardonKey !== pardonKey) {
        this.cache.pardonKey = pardonKey;
        if (state.hasPardon) {
          this.pardonRowEl.innerHTML = `<span class="pardon-badge">免罪金牌就绪</span>`;
        } else {
          const pips = [0, 1, 2]
            .map((i) => `<span class="pardon-pip ${i < state.pardonCharge ? 'filled' : ''}"></span>`)
            .join('');
          this.pardonRowEl.innerHTML = `${pips}<span style="font-size:11px;font-weight:800;margin-left:3px;">绝妙${state.pardonCharge}/3</span>`;
        }
      }

      if (state.eventKind === 'inspector') {
        this.toggleClass(this.eventBannerEl, 'hidden', 'evHidden', false);
        this.setText(this.eventBannerEl, 'evText', '钦差巡宴 · 成功连升两级！');
      } else if (state.eventKind === 'emperor_disguise' && state.eventRevealed) {
        this.toggleClass(this.eventBannerEl, 'hidden', 'evHidden', false);
        this.setText(this.eventBannerEl, 'evText', '圣上微服私访！接稳赏 25cm！');
      } else {
        this.toggleClass(this.eventBannerEl, 'hidden', 'evHidden', true);
      }

      let label: string;
      if (state.phase === 'success') {
        label = `承让！比上官低 ${state.lastDiffCm.toFixed(1)}cm`;
      } else if (state.phase === 'pardon') {
        label = '丹书铁券生效！罚酒三杯继续！';
      } else if (state.phase === 'cue') {
        label = '要喊「敬大人」了！稳住！';
      } else if (state.inPerfectZone) {
        label = '绝妙位置！快松手稳住！';
      } else if (state.inZone) {
        label = '好位置！稳住别松错！';
      } else if (state.tooLow) {
        label = '压太低了！赌大人跟下来！';
      } else if (state.isHoldingP1) {
        label = '正在压杯… 松手即停！';
      } else if (state.phase === 'tease') {
        label = '推杯试探中… 按住或下拉可先压杯';
      } else {
        label = '按住 或 下拉 压低酒杯';
      }
      this.setText(this.pressLabelEl, 'pressLbl', label);
    }

    this.setText(this.chantBigEl, 'chantBig', state.chantText);
    const scaleKey = `${state.theme}:${(1 + state.chantPulse * 0.22).toFixed(2)}`;
    if (this.cache.chantScale !== scaleKey) {
      this.cache.chantScale = scaleKey;
      const scale = 1 + state.chantPulse * 0.22;
      this.chantBigEl.style.transform = state.theme === 'toy' ? `rotate(-3deg) scale(${scale})` : `scale(${scale})`;
    }
    const subText = state.phase === 'success' && state.judgeGrade === 'perfect'
      ? `紧贴杯底 · 差 ${state.lastDiffCm.toFixed(1)}cm`
      : state.phase === 'success' && state.judgeGrade === 'close'
      ? `惊险压线 · 差 ${state.lastDiffCm.toFixed(1)}cm`
      : '';
    this.setText(this.chantSubEl, 'chantSub', subText);
  }

  showResult(summary: EndSummary): void {
    this.lastSummary = summary;
    this.lastPosterUrl = '';
    this.lastAiCritique = '';
    const token = ++this.lastResultToken;
    const isDuel = summary.mode === 'duel';
    const isXhs = platform.isXhs;
    const targetBoard: RankBoardId = summary.mode === 'daily' ? BOARD_DAILY : BOARD_CAREER;
    const showRankBadge = isXhs && !isDuel && xhsSocial.isRankAvailable();
    const showAiBtn = isXhs && xhsSocial.isAiAvailable();
    const showCommentPk = isXhs && xhsSocial.isCommentAvailable();
    const newAchHtml = summary.newlyUnlocked.length > 0
      ? `<div class="new-badge-strip">${summary.newlyUnlocked.map((a) => `<span class="ach-toast">新印章：${escapeHtml(a.name)}</span>`).join('')}</div>`
      : '';

    this.resultOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div class="theme-switcher" data-el="resultThemes"></div>
          <button class="icon-btn" data-action="home">大厅</button>
        </div>

        <div class="result-header">
          <div>
            <div style="font-size:12px;font-weight:800;opacity:0.8;">${
              isDuel ? '双人同屏对决结束' : summary.mode === 'daily' ? `每日御宴 · ${escapeHtml(summary.dailySeed)}` : '散席结算'
            }${summary.isNewBest ? ' · 刷新纪录!' : ''}</div>
            <div class="result-depth">${isDuel ? escapeHtml(summary.duelScore || '') : `${summary.depthCm}cm`}</div>
            <div class="result-title-tag">${escapeHtml(summary.endTitle)}</div>
          </div>
          ${summary.snapshotUrl ? `<img class="result-thumb" src="${summary.snapshotUrl}" alt="定格画面" />` : ''}
        </div>

        ${
          showRankBadge
            ? `<div class="rank-live-bar" data-el="resultRankBar">
                <span data-el="resultRankText">正在同步全民榜成绩…</span>
                <div style="display:flex;gap:8px;align-items:center;flex-shrink:0;">
                  ${xhsSocial.isFriendRankAvailable() ? `<button class="rank-mini-link" data-action="openFriendRank" type="button">好友榜</button>` : ''}
                  <button class="rank-mini-link" data-action="openLeaderboard" type="button">看全榜 →</button>
                </div>
              </div>`
            : ''
        }

        <div class="result-quote">
          ${isDuel ? escapeHtml(summary.bossLine) : `${summary.reason === 'high' ? '大不敬' : '落空'}（差 ${summary.diffCm}cm）：「${escapeHtml(summary.bossLine)}」`}
        </div>

        ${
          showAiBtn
            ? `<div class="ai-critique-box hidden" data-el="aiCritiqueBox">
                <div class="ai-critique-head">礼部尚书赐评</div>
                <div class="ai-critique-text" data-el="aiCritiqueText"></div>
                <div class="ai-critique-note" data-el="aiCritiqueNote"></div>
              </div>`
            : ''
        }

        <div class="result-stats">
          <div class="stat-cell"><div class="stat-val">${escapeHtml(summary.zone.name)}</div><div class="stat-lbl">到达深度</div></div>
          <div class="stat-cell"><div class="stat-val">${isDuel ? (summary.duelWinner === 'p1' ? '下席' : '上席') : escapeHtml(summary.maxRank.title)}</div><div class="stat-lbl">${isDuel ? '获胜方' : '最高上官'}</div></div>
          <div class="stat-cell"><div class="stat-val">${summary.wins}</div><div class="stat-lbl">成功敬酒</div></div>
        </div>

        ${newAchHtml}

        <div class="mode-btn-group">
          <button class="primary-btn" data-start="${summary.mode}">再来一局</button>
          <div class="secondary-row">
            <button class="secondary-btn" data-action="openPoster">战绩海报${isXhs ? '/发笔记' : ''}</button>
            <button class="secondary-btn" data-action="openAch">仕途图鉴</button>
          </div>
          ${
            showAiBtn || showCommentPk
              ? `<div class="secondary-row">
                  ${showAiBtn ? `<button class="secondary-btn" data-action="askAiCritique">听大人赐评(AI)</button>` : `<button class="secondary-btn" data-action="openLeaderboard">全民排行</button>`}
                  ${showCommentPk ? `<button class="secondary-btn" data-action="commentPk">发评论喊人PK</button>` : `<button class="secondary-btn" data-action="openLeaderboard">全民排行</button>`}
                </div>`
              : ''
          }
          ${summary.mode === 'daily' ? `<button class="text-link-btn" data-action="copyDaily">邀请好友挑战今日御宴</button>` : ''}
          ${isXhs && xhsSocial.isRewardAvailable() ? `<button class="reward-cta-btn" data-action="rewardAuthor" type="button">♥ 请作者喝杯茶 · 赞赏支持</button>` : ''}
        </div>
      </div>
    `;
    this.buildThemeSwitchers();
    this.setTheme(this.currentTheme);
    this.resultOverlay.classList.remove('hidden');

    if (isXhs && xhsSocial.isRewardAvailable()) {
      void xhsSocial.setCloseRetention(true);
    }

    // 小红书端自动上报成绩并回填当前全民排名（仅单人且深度 >= 1）
    if (showRankBadge && summary.depthCm >= 1) {
      this.syncResultRank(token, targetBoard, summary.depthCm);
    }
  }

  private async syncResultRank(token: number, board: RankBoardId, depthCm: number): Promise<void> {
    void xhsSocial.submitFriendRankScore(depthCm);
    const subRes = await xhsSocial.submitDepthScore(board, depthCm);
    if (token !== this.lastResultToken) return;
    const bar = this.resultOverlay.querySelector('[data-el="resultRankText"]') as HTMLElement | null;
    const linkBtn = this.resultOverlay.querySelector('.rank-mini-link') as HTMLElement | null;
    if (!bar) return;
    if (subRes.unauthorized) {
      bar.textContent = '未授权排行榜，点击右侧重新授权上榜';
      if (linkBtn) linkBtn.textContent = '去授权 →';
      return;
    }
    if (!subRes.ok) {
      bar.textContent = subRes.message || '成绩暂未同步至榜单';
      return;
    }
    const lbRes = await xhsSocial.fetchLeaderboard(board, 'day', true);
    if (token !== this.lastResultToken) return;
    if (lbRes.unauthorized) {
      bar.textContent = '未授权排行榜，点击右侧重新授权上榜';
      if (linkBtn) linkBtn.textContent = '去授权 →';
      return;
    }
    if (!lbRes.ok) {
      bar.textContent = `已入榜！最佳 ${subRes.bestScore ?? depthCm}cm`;
      return;
    }
    this.activeBoard = board;
    if (lbRes.my.status === 'EXACT' && lbRes.my.rank !== null) {
      bar.textContent = `今日全民第 ${lbRes.my.rank} 名 · 最佳 ${(lbRes.my.score ?? depthCm).toFixed(1)}cm`;
    } else if (lbRes.my.status === 'OVER_LIMIT') {
      bar.textContent = `已上榜（今日 500+ 名）· 最佳 ${(subRes.bestScore ?? depthCm).toFixed(1)}cm`;
    } else {
      bar.textContent = `已上报！总榜最佳 ${(subRes.bestScore ?? depthCm).toFixed(1)}cm`;
    }
  }

  private async handleAskAiCritique(btn: HTMLButtonElement): Promise<void> {
    if (!this.lastSummary) return;
    const token = this.lastResultToken;
    btn.disabled = true;
    const origText = btn.textContent || '听大人赐评(AI)';
    btn.textContent = '大人斟酌中…';

    const box = this.resultOverlay.querySelector('[data-el="aiCritiqueBox"]') as HTMLElement | null;
    const textEl = this.resultOverlay.querySelector('[data-el="aiCritiqueText"]') as HTMLElement | null;
    const noteEl = this.resultOverlay.querySelector('[data-el="aiCritiqueNote"]') as HTMLElement | null;

    const res = await xhsSocial.requestAiCritique(this.lastSummary);
    if (token !== this.lastResultToken) return;

    this.lastAiCritique = res.text;
    if (box && textEl) {
      textEl.textContent = `「${res.text}」`;
      if (noteEl) noteEl.textContent = res.notice || '';
      box.classList.remove('hidden');
    }
    btn.textContent = res.ok ? '再听大人赐评' : origText;
    btn.disabled = false;
  }

  private async ensurePosterReady(): Promise<string> {
    if (this.lastPosterUrl) return this.lastPosterUrl;
    if (!this.lastSummary) return '';
    const url = await generateShareCard(this.lastSummary, this.currentTheme);
    this.lastPosterUrl = url;
    platform.preparePosterTempFile(url);
    return url;
  }

  private async handleCommentPk(btn: HTMLButtonElement): Promise<void> {
    if (!this.lastSummary) return;
    btn.disabled = true;
    btn.textContent = '准备战书海报…';
    const url = await this.ensurePosterReady();
    const res = await xhsSocial.postCommentChallenge(this.lastSummary, url, this.lastAiCritique);
    btn.textContent = res.message;
    btn.disabled = false;
  }

  private async handlePostNote(btn: HTMLButtonElement): Promise<void> {
    if (!this.lastSummary) return;
    btn.disabled = true;
    btn.textContent = '正在准备笔记…';
    const url = await this.ensurePosterReady();
    const res = await xhsSocial.publishResultNote(this.lastSummary, url, this.lastAiCritique);
    btn.textContent = res.message;
    btn.disabled = false;
  }

  private async openLeaderboard(board: RankBoardId, period: RankPeriod, force: boolean): Promise<void> {
    this.activeBoard = board;
    this.activePeriod = period;
    const reqId = ++this.leaderboardReqSeq;
    const hasFriend = xhsSocial.isFriendRankAvailable();

    const renderFrame = (bodyHtml: string, myHtml: string) => {
      this.leaderboardOverlay.innerHTML = `
        <div class="panel-card lb-panel">
          <div class="lb-head">
            <div class="lb-title-wrap">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="#ffd84d" stroke="#8a4b00" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17" fill="none" stroke="#8a4b00" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M12 14v4M8.5 18h7" stroke="#8a4b00" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <h2 class="lb-title">全民排行</h2>
            </div>
            <div class="lb-head-actions">
              ${hasFriend ? `<button class="lb-friend-pill" data-action="openFriendRank" type="button"><span>好友榜</span></button>` : ''}
              <button class="icon-btn" data-action="refreshLeaderboard" type="button">刷新</button>
              <button class="icon-btn" data-action="closeLeaderboard" type="button">关闭</button>
            </div>
          </div>

          <div class="lb-tabs">
            <button class="lb-tab ${board === BOARD_CAREER ? 'active' : ''}" data-action="lbBoard" data-board="${BOARD_CAREER}" type="button">仕途深度榜</button>
            <button class="lb-tab ${board === BOARD_DAILY ? 'active' : ''}" data-action="lbBoard" data-board="${BOARD_DAILY}" type="button">每日御宴榜</button>
          </div>

          <div class="lb-periods">
            ${RANK_PERIOD_TABS.map((t) => `<button class="lb-period ${period === t.id ? 'active' : ''}" data-action="lbPeriod" data-period="${t.id}" type="button">${t.label}</button>`).join('')}
          </div>

          <div class="lb-my-card">${myHtml}</div>
          <div class="lb-list">${bodyHtml}</div>
        </div>
      `;
      this.leaderboardOverlay.classList.remove('hidden');
    };

    const renderAvatarSvg = (nickname: string, rank: number): string => {
      let h = 2166136261;
      for (let i = 0; i < nickname.length; i++) {
        h ^= nickname.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const idx = Math.abs(h >>> 0) % 8;
      const palettes = [
        { bg: '#fde8c8', robe: '#9f2a22', hat: '#2c1e16', trim: '#f2c14e' },
        { bg: '#d9f0ef', robe: '#1f6a66', hat: '#243433', trim: '#e8c468' },
        { bg: '#fde2e6', robe: '#b23b5e', hat: '#3d1e2b', trim: '#ffd166' },
        { bg: '#e6e0f8', robe: '#4f3a8c', hat: '#241b3d', trim: '#f4c95d' },
        { bg: '#e4f1d8', robe: '#3d6e35', hat: '#1f331c', trim: '#f2cc6b' },
        { bg: '#fff0c7', robe: '#b56e18', hat: '#3a2208', trim: '#ffe48c' },
        { bg: '#dce9fa', robe: '#26538d', hat: '#16283f', trim: '#f3c65f' },
        { bg: '#f7e0d4', robe: '#7a3e2e', hat: '#331c15', trim: '#e8b654' },
      ];
      const pal = palettes[idx];
      const ringCls = rank === 1 ? 'r1' : rank === 2 ? 'r2' : rank === 3 ? 'r3' : '';
      const hasWings = idx % 2 === 0;
      const hasMustache = idx === 1 || idx === 5;
      return `<div class="lb-avatar ${ringCls}" style="background:${pal.bg}">
        <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
          <path d="M8 38c1.5-7 6-10 12-10s10.5 3 12 10Z" fill="${pal.robe}"/>
          <path d="M16 28.5l4 4.5 4-4.5" fill="none" stroke="${pal.trim}" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="20" cy="21" r="8.8" fill="#ffe1c4" stroke="#5a351e" stroke-width="1.2"/>
          ${hasWings ? `<rect x="2" y="12.5" width="9" height="3.2" rx="1.6" fill="${pal.hat}"/><rect x="29" y="12.5" width="9" height="3.2" rx="1.6" fill="${pal.hat}"/>` : ''}
          <path d="M11 16c0-5 4-8.2 9-8.2s9 3.2 9 8.2v1.2H11V16Z" fill="${pal.hat}"/>
          <rect x="16.5" y="11" width="7" height="2.4" rx="1.2" fill="${pal.trim}"/>
          <circle cx="16.8" cy="21.4" r="1.4" fill="#2f1c11"/>
          <circle cx="23.2" cy="21.4" r="1.4" fill="#2f1c11"/>
          <circle cx="14.2" cy="23.8" r="1.6" fill="rgba(235,112,112,0.5)"/>
          <circle cx="25.8" cy="23.8" r="1.6" fill="rgba(235,112,112,0.5)"/>
          ${hasMustache ? `<path d="M16 25.2q2-1.4 4 0q2-1.4 4 0" fill="none" stroke="#3b2618" stroke-width="1.3" stroke-linecap="round"/>` : `<path d="M17.4 25q2.6 2 5.2 0" fill="none" stroke="#8a4430" stroke-width="1.3" stroke-linecap="round"/>`}
        </svg>
      </div>`;
    };

    const renderCrownSvg = (rank: number): string => {
      const fill = rank === 1 ? '#ffd84d' : rank === 2 ? '#e3ebf5' : '#eab07b';
      const stroke = rank === 1 ? '#9d5e00' : rank === 2 ? '#61748d' : '#854b1f';
      return `<svg viewBox="0 0 28 22" width="26" height="20" aria-hidden="true">
        <path d="M3 18L1.5 6l7 5L14 2l5.5 9 7-5L25 18Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <text x="14" y="15.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="${stroke}">${rank}</text>
      </svg>`;
    };

    renderFrame(`<div class="lb-empty">正在查阅礼部名册…</div>`, `<span>我的名次：读取中…</span>`);

    const res: LeaderboardResult = await xhsSocial.requestRankWithPendingRetry(board, period, force, (attempt) => {
      if (reqId !== this.leaderboardReqSeq) return;
      renderFrame(`<div class="lb-empty">榜单正在生成，正在重试（${attempt}/3）…</div>`, `<span>我的名次：同步中…</span>`);
    });
    if (reqId !== this.leaderboardReqSeq) return;

    if (res.unauthorized) {
      renderFrame(
        `<div class="lb-empty"><div style="margin-bottom:14px;line-height:1.6;">需要授权小红书头像和昵称后，才能查看全民排行并上传战绩。</div><button class="primary-btn" data-action="refreshLeaderboard" type="button">重新授权并查看榜单</button></div>`,
        `<span>暂未授权排行榜</span><span>点击下方授权</span>`,
      );
      return;
    }

    if (!res.ok) {
      renderFrame(`<div class="lb-empty">${escapeHtml(res.message || '暂时无法获取榜单')}</div>`, `<span>我的名次：暂不可用</span>`);
      return;
    }

    let myHtml = '';
    if (res.my.status === 'EXACT' && res.my.rank !== null) {
      myHtml = `<span>我的名次：<b>第 ${res.my.rank} 名</b></span><span><b>${(res.my.score ?? 0).toFixed(1)} cm</b></span>`;
    } else if (res.my.status === 'OVER_LIMIT') {
      myHtml = `<span>我的名次：<b>500+</b>（未进前 500）</span><span>继续冲榜</span>`;
    } else if (res.my.status === 'NO_SCORE') {
      myHtml = `<span>本期暂未上榜</span><span>去敬一杯</span>`;
    } else {
      myHtml = `<span>尚未入席上榜</span><span>开一局试试</span>`;
    }

    const bodyHtml =
      res.list.length === 0
        ? `<div class="lb-empty">虚位以待，快来抢占榜首！</div>`
        : res.list
            .map((item) => {
              const medalCls = item.rank === 1 ? 'top1' : item.rank === 2 ? 'top2' : item.rank === 3 ? 'top3' : '';
              const rankBadge = item.rank <= 3 ? renderCrownSvg(item.rank) : `#${item.rank}`;
              return `
                <div class="lb-row ${medalCls}">
                  <span class="lb-rank-num">${rankBadge}</span>
                  ${renderAvatarSvg(item.nickname, item.rank)}
                  <span class="lb-name">${escapeHtml(item.nickname)}</span>
                  <span class="lb-score">${item.score.toFixed(1)} cm</span>
                </div>
              `;
            })
            .join('');

    renderFrame(bodyHtml, myHtml);
  }

  private openAchievements(): void {
    const unlocked = this.actions.getUnlockedIds();
    this.achOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">仕途图鉴（${unlocked.size}/${ACHIEVEMENTS.length}）</h2>
          <button class="icon-btn" data-action="closeAch">关闭</button>
        </div>
        <div class="ach-grid">
          ${ACHIEVEMENTS.map((a) => {
            const ok = unlocked.has(a.id);
            return `
              <div class="ach-item ${ok ? 'unlocked' : ''}">
                <div class="ach-stamp">${ok ? a.stamp : '未得'}</div>
                <div>
                  <div class="ach-name">${a.name}</div>
                  <div class="ach-desc">${a.desc}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    this.achOverlay.classList.remove('hidden');
  }

  private openRanks(): void {
    this.rankOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">九品十八阶 · 官阶谱</h2>
          <button class="icon-btn" data-action="closeRanks">关闭</button>
        </div>
        <div class="rank-list">
          ${OFFICIAL_RANKS.map((r) => `
            <div class="rank-list-item">
              <div style="display:flex;align-items:center;gap:9px;">
                <span class="rank-swatch" style="background:${r.sleeveMain};box-shadow:inset 0 0 0 2px ${r.sleeveTrim};"></span>
                <div>
                  <div style="font-weight:900;">第${r.id}轮 · ${r.fullTitle}</div>
                  <div style="font-size:11px;opacity:0.78;">延迟 ${r.reactionDelay.toFixed(2)}s · 假动作 ${Math.round(r.feintChance * 100)}%</div>
                </div>
              </div>
              <span style="font-size:11px;font-weight:900;opacity:0.85;">${
                r.tempo === 'fast' ? '急躁' : r.tempo === 'slow' ? '老谋' : '稳健'
              }</span>
            </div>
          `).join('')}
          <div class="rank-list-item">
            <div style="font-weight:900;">第20轮+ · 太上皇 / 玉帝 / 酒仙</div>
            <span style="font-size:11px;font-weight:900;">无尽</span>
          </div>
        </div>
      </div>
    `;
    this.rankOverlay.classList.remove('hidden');
  }

  private openHelp(): void {
    this.helpOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:19px;font-weight:900;">敬酒礼数 · 玩法说明</h2>
          <button class="icon-btn" data-action="closeHelp">知道了</button>
        </div>
        <div class="help-list">
          <div class="help-step">
            <span class="help-num">1</span>
            <span><b>按住屏幕 / 底部大按钮</b>，或<b>用手指往下拖拽</b>，均可压低你的酒杯；松手即刻停住，<b>不能往上抬高</b>。</span>
          </div>
          <div class="help-step">
            <span class="help-num">2</span>
            <span>听三拍鼓声<b>「敬・大・人！」</b>，在第三拍落下前把酒杯停在上官杯底的<b>金色发光带</b>里。进入金带会响起「叮」的玉磬提示。</span>
          </div>
          <div class="help-step">
            <span class="help-num">3</span>
            <span>贴近杯底可得<b>「绝妙」</b>，攒满 3 次自动获赐<b>【免罪金牌】</b>抵消一次失误！官阶越高，上官反应越快，还会假谦让与假动作。</span>
          </div>
        </div>
      </div>
    `;
    this.helpOverlay.classList.remove('hidden');
  }

  private async openPoster(summary: EndSummary): Promise<void> {
    this.posterOverlay.innerHTML = `
      <div class="panel-card" style="text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <div style="padding:24px 0;font-weight:800;">正在绘制专属风格海报…</div>
      </div>
    `;
    this.posterOverlay.classList.remove('hidden');
    const url = await this.ensurePosterReady();
    const isXhs = platform.isXhs;
    const showPostNote = isXhs && xhsSocial.isPostNoteAvailable();
    const showCommentPk = isXhs && xhsSocial.isCommentAvailable();
    const showShareImg = isXhs && xhsSocial.isShareAvailable();
    this.posterOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <img class="poster-preview-img" src="${url}" alt="战绩海报" />
        <button class="primary-btn" data-action="savePoster">保存海报至相册</button>
        ${
          showPostNote || showCommentPk
            ? `<div class="secondary-row">
                ${showPostNote ? `<button class="secondary-btn" data-action="postNote">发笔记晒战绩</button>` : ''}
                ${showCommentPk ? `<button class="secondary-btn" data-action="commentPk">发评论喊人PK</button>` : ''}
              </div>`
            : ''
        }
        ${showShareImg ? `<button class="secondary-btn" data-action="sharePosterImage">发给好友拼酒</button>` : ''}
        <div style="text-align:center;font-size:12px;opacity:0.75;">手机端也可长按图片直接保存</div>
      </div>
    `;
    const saveBtn = this.posterOverlay.querySelector('[data-action="savePoster"]') as HTMLButtonElement | null;
    if (saveBtn) {
      platform.bindSavePosterButton(
        saveBtn,
        () => this.lastPosterUrl,
        `jing-daren-${summary.depthCm}cm.png`,
        (msg) => {
          saveBtn.textContent = msg;
        },
      );
    }
  }
}
