import { ACHIEVEMENTS } from '../config/achievements';
import { OFFICIAL_RANKS } from '../config/ranks';
import { EndSummary, GameMode, RenderState, THEME_LIST, ThemeId } from '../types';
import { platform } from '../platform/PlatformAdapter';
import { generateShareCard } from './ShareCard';

export interface HudActions {
  onStartMode: (mode: GameMode) => void;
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
  private helpOverlay: HTMLElement;
  private posterOverlay: HTMLElement;
  private lastSummary: EndSummary | null = null;
  private lastPosterUrl = '';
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
          </div>

          <div class="lobby-bottom">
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
    this.helpOverlay = appRoot.querySelector('[data-el="helpOverlay"]')!;
    this.posterOverlay = appRoot.querySelector('[data-el="posterOverlay"]')!;

    const dateEl = appRoot.querySelector('[data-el="dailyDate"]');
    if (dateEl) dateEl.textContent = actions.getDailySeed().slice(5);

    this.buildThemeSwitchers();
    this.bindStaticEvents();
    this.syncSoundLabels();
    this.refreshLobbyMeta();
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
    const isDuel = summary.mode === 'duel';
    const newAchHtml = summary.newlyUnlocked.length > 0
      ? `<div class="new-badge-strip">${summary.newlyUnlocked.map((a) => `<span class="ach-toast">新印章：${a.name}</span>`).join('')}</div>`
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
              isDuel ? '双人同屏对决结束' : summary.mode === 'daily' ? `每日御宴 · ${summary.dailySeed}` : '散席结算'
            }${summary.isNewBest ? ' · 刷新纪录!' : ''}</div>
            <div class="result-depth">${isDuel ? (summary.duelScore || '') : `${summary.depthCm}cm`}</div>
            <div class="result-title-tag">${summary.endTitle}</div>
          </div>
          ${summary.snapshotUrl ? `<img class="result-thumb" src="${summary.snapshotUrl}" alt="定格画面" />` : ''}
        </div>

        <div class="result-quote">
          ${isDuel ? summary.bossLine : `${summary.reason === 'high' ? '大不敬' : '落空'}（差 ${summary.diffCm}cm）：「${summary.bossLine}」`}
        </div>

        <div class="result-stats">
          <div class="stat-cell"><div class="stat-val">${summary.zone.name}</div><div class="stat-lbl">到达深度</div></div>
          <div class="stat-cell"><div class="stat-val">${isDuel ? (summary.duelWinner === 'p1' ? '下席' : '上席') : summary.maxRank.title}</div><div class="stat-lbl">${isDuel ? '获胜方' : '最高上官'}</div></div>
          <div class="stat-cell"><div class="stat-val">${summary.wins}</div><div class="stat-lbl">成功敬酒</div></div>
        </div>

        ${newAchHtml}

        <div class="mode-btn-group">
          <button class="primary-btn" data-start="${summary.mode}">再来一局</button>
          <div class="secondary-row">
            <button class="secondary-btn" data-action="openPoster">生成战绩海报</button>
            <button class="secondary-btn" data-action="openAch">仕途图鉴</button>
          </div>
          ${summary.mode === 'daily' ? `<button class="text-link-btn" data-action="copyDaily">复制今日挑战链接</button>` : ''}
        </div>
      </div>
    `;
    this.buildThemeSwitchers();
    this.setTheme(this.currentTheme);
    this.resultOverlay.classList.remove('hidden');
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
    const url = await generateShareCard(summary, this.currentTheme);
    this.lastPosterUrl = url;
    this.posterOverlay.innerHTML = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:18px;font-weight:900;">《敬大人》战绩海报</h2>
          <button class="icon-btn" data-action="closePoster">关闭</button>
        </div>
        <img class="poster-preview-img" src="${url}" alt="战绩海报" />
        <button class="primary-btn" data-action="savePoster">保存海报至相册</button>
        <div style="text-align:center;font-size:12px;opacity:0.75;">手机端也可长按图片直接保存</div>
      </div>
    `;
    platform.preparePosterTempFile(url);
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
