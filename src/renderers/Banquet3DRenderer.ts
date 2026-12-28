import * as THREE from 'three';
import { RenderState, VesselKind } from '../types';
import { StageRenderer } from './StageRenderer';
import { easeOutCubic } from './renderEffects';

const CM_TO_WORLD = 0.088;

/** 风格二：暖调 3D 潮玩 × 古代夜宴风（Three.js 高质感清漆材质 + 大厅全景 + 丝滑穿桌） */
export class Banquet3DRenderer implements StageRenderer {
  readonly theme = 'banquet3d' as const;
  private renderer: THREE.WebGLRenderer | null = null;
  private ownsRenderer = true;
  private contextLost = false;
  private fallbackCanvas: HTMLCanvasElement | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private playerGroup: THREE.Group;
  private bossGroup: THREE.Group;
  private playerSleeveMat: THREE.MeshStandardMaterial;
  private playerTrimMat: THREE.MeshStandardMaterial;
  private playerCupMat: THREE.MeshStandardMaterial;
  private bossSleeveMat: THREE.MeshStandardMaterial;
  private bossTrimMat: THREE.MeshStandardMaterial;
  private bossCupMat: THREE.MeshStandardMaterial;
  private bossJueExtras: THREE.Group;
  private tmpColor = new THREE.Color();
  private targetBandMesh: THREE.Mesh;
  private targetBandEdgeTop: THREE.Mesh;
  private targetBandEdgeBot: THREE.Mesh;
  private targetBandPerf: THREE.Mesh;
  private targetBandMat: THREE.MeshBasicMaterial;
  private clinkRingMesh: THREE.Mesh;
  private lanterns: THREE.Group[] = [];
  private lanternGlowLight: THREE.PointLight;
  private sparkMeshes: THREE.Mesh[] = [];
  private lastBossVessel: VesselKind = 'jade';
  private width = 390;
  private height = 844;

  constructor(container: HTMLElement | null, externalRenderer?: THREE.WebGLRenderer) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#2c170f');
    this.scene.fog = new THREE.Fog('#2c170f', 9, 26);

    this.camera = new THREE.PerspectiveCamera(44, 9 / 16, 0.1, 120);
    this.camera.position.set(0, 0.55, 8.2);

    if (externalRenderer) {
      this.renderer = externalRenderer;
      this.ownsRenderer = false;
    } else {
      try {
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.22;
        renderer.domElement.className = 'stage-canvas';
        renderer.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          this.contextLost = true;
        });
        renderer.domElement.addEventListener('webglcontextrestored', () => {
          this.contextLost = false;
        });
        if (container) container.appendChild(renderer.domElement);
        this.renderer = renderer;
      } catch {
        const c = document.createElement('canvas');
        c.className = 'stage-canvas';
        if (container) container.appendChild(c);
        this.fallbackCanvas = c;
      }
    }

    // 暖调立体三点光照 + 动态跟随灯笼点光源
    this.scene.add(new THREE.HemisphereLight('#ffebd0', '#4f2814', 1.25));
    const key = new THREE.DirectionalLight('#fff2d4', 1.65);
    key.position.set(3, 7, 6);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight('#ff9a52', 0.85);
    rim.position.set(-5, 2, -4);
    this.scene.add(rim);

    this.lanternGlowLight = new THREE.PointLight('#ffaa4a', 18, 18);
    this.lanternGlowLight.position.set(0, 2.2, -1.6);
    this.scene.add(this.lanternGlowLight);

    // 高性能标准 PBR 酒杯材质（移除高开销 clearcoat，确保移动端丝滑 60fps）
    this.playerSleeveMat = new THREE.MeshStandardMaterial({ color: '#3d825f', roughness: 0.72 });
    this.playerTrimMat = new THREE.MeshStandardMaterial({ color: '#b5dcc2', roughness: 0.35, metalness: 0.28 });
    this.playerCupMat = new THREE.MeshStandardMaterial({
      color: '#a3d4c7', roughness: 0.18, metalness: 0.15, transparent: true, opacity: 0.94,
    });

    this.bossSleeveMat = new THREE.MeshStandardMaterial({ color: '#a82a2a', roughness: 0.68 });
    this.bossTrimMat = new THREE.MeshStandardMaterial({ color: '#f5c754', roughness: 0.26, metalness: 0.72 });
    this.bossCupMat = new THREE.MeshStandardMaterial({
      color: '#f7f2e3', roughness: 0.20, metalness: 0.22,
    });

    // 酒杯放在前景 z = 0.45，与桌子（最前缘 z = -0.80）彻底物理分离，绝不穿模
    this.playerGroup = this.buildHandAndCup(false);
    this.playerGroup.position.set(-1.12, 0, 0.45);
    this.scene.add(this.playerGroup);

    this.bossJueExtras = new THREE.Group();
    this.bossGroup = this.buildHandAndCup(true);
    this.bossGroup.position.set(1.12, 0, 0.45);
    this.scene.add(this.bossGroup);

    // 发光目标带 + 绝妙子区条
    this.targetBandMat = new THREE.MeshBasicMaterial({
      color: '#ffd966', transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false,
    });
    this.targetBandMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), this.targetBandMat);
    this.targetBandMesh.position.set(-0.62, 0, 0.35);
    this.scene.add(this.targetBandMesh);

    this.targetBandPerf = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.16),
      new THREE.MeshBasicMaterial({ color: '#ffe86e', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
    );
    this.targetBandPerf.position.z = 0.37;
    this.scene.add(this.targetBandPerf);

    const edgeMat = new THREE.MeshBasicMaterial({ color: '#ffe985' });
    this.targetBandEdgeTop = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.045), edgeMat);
    this.targetBandEdgeBot = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.045), edgeMat);
    this.targetBandEdgeTop.position.z = 0.38;
    this.targetBandEdgeBot.position.z = 0.38;
    this.scene.add(this.targetBandEdgeTop, this.targetBandEdgeBot);

    // 碰杯扩散光环
    this.clinkRingMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.58, 32),
      new THREE.MeshBasicMaterial({ color: '#ffe266', transparent: true, opacity: 0, side: THREE.DoubleSide }),
    );
    this.scene.add(this.clinkRingMesh);

    this.buildWorld();

    const sparkGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true }));
      m.visible = false;
      this.scene.add(m);
      this.sparkMeshes.push(m);
    }
  }

  private buildHandAndCup(isBoss: boolean): THREE.Group {
    const g = new THREE.Group();
    const dir = isBoss ? 1 : -1;
    const sleeveMat = isBoss ? this.bossSleeveMat : this.playerSleeveMat;
    const trimMat = isBoss ? this.bossTrimMat : this.playerTrimMat;
    const cupMat = isBoss ? this.bossCupMat : this.playerCupMat;
    const skinMat = new THREE.MeshStandardMaterial({ color: '#f2c7a4', roughness: 0.62 });
    const innerMat = new THREE.MeshStandardMaterial({ color: '#f7f2e6', roughness: 0.8 });

    const sleeveGeo = new THREE.CylinderGeometry(0.58, 0.44, 3.2, 22);
    sleeveGeo.rotateZ(Math.PI / 2);
    const sleeve = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeve.position.set(dir * 2.45, -0.18, 0);
    g.add(sleeve);

    const drape = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.96, 0.72), sleeveMat);
    drape.position.set(dir * 2.25, -0.78, -0.02);
    g.add(drape);

    const trimGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.24, 22);
    trimGeo.rotateZ(Math.PI / 2);
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.set(dir * 0.96, -0.14, 0);
    g.add(trim);

    const innerGeo = new THREE.CylinderGeometry(0.40, 0.40, 0.16, 18);
    innerGeo.rotateZ(Math.PI / 2);
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.set(dir * 0.82, -0.14, 0);
    g.add(inner);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.30, 16, 14), skinMat);
    hand.scale.set(1.25, 0.85, 0.9);
    hand.position.set(dir * 0.56, -0.16, 0.08);
    g.add(hand);

    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 6, 10), skinMat);
    thumb.rotation.z = dir * 0.55;
    thumb.position.set(dir * 0.34, 0.04, 0.28);
    g.add(thumb);

    const pts = [
      new THREE.Vector2(0.01, -0.42), new THREE.Vector2(0.28, -0.42), new THREE.Vector2(0.24, -0.28),
      new THREE.Vector2(0.46, 0.08), new THREE.Vector2(0.54, 0.48), new THREE.Vector2(0.48, 0.48),
      new THREE.Vector2(0.42, 0.10), new THREE.Vector2(0.01, -0.24),
    ];
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 32), cupMat));

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.36, 0.24, 24),
      new THREE.MeshStandardMaterial({ color: '#f0a92e', roughness: 0.12, emissive: '#b56d0f', emissiveIntensity: 0.28 }),
    );
    liquid.position.y = 0.24;
    g.add(liquid);

    if (isBoss) {
      const goldMat = new THREE.MeshStandardMaterial({ color: '#f7cc54', roughness: 0.22, metalness: 0.82 });
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 10, 28), goldMat);
      belt.rotation.x = Math.PI / 2; belt.position.y = 0.06;
      this.bossJueExtras.add(belt);
      for (const [lx, lz] of [[-0.26, 0.16], [0.26, 0.16], [0, -0.28]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.025, 0.62, 10), goldMat);
        leg.position.set(lx, -0.66, lz); leg.rotation.z = -lx * 0.42;
        this.bossJueExtras.add(leg);
      }
      for (const px of [-0.15, 0.15]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.38, 10), goldMat);
        post.position.set(px, 0.62, 0.02);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), goldMat);
        cap.position.set(px, 0.82, 0.02);
        this.bossJueExtras.add(post, cap);
      }
      g.add(this.bossJueExtras);
    }
    return g;
  }

  private buildWorld(): void {
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 92), new THREE.MeshStandardMaterial({ color: '#3b1e13', roughness: 0.9 }));
    backWall.position.set(0, -34, -4.6);
    this.scene.add(backWall);

    // 暖黄透光窗棂面板
    const winMat = new THREE.MeshBasicMaterial({ color: '#d4954a', transparent: true, opacity: 0.28 });
    for (const wx of [-2.4, 2.4]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), winMat);
      win.position.set(wx, 1.0, -4.45);
      this.scene.add(win);
    }

    const pillarMat = new THREE.MeshStandardMaterial({ color: '#5c2618', roughness: 0.65 });
    for (const px of [-3.3, 3.3]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 88, 14), pillarMat);
      p.position.set(px, -33, -3.2);
      this.scene.add(p);
    }

    // 雕花红木八仙桌 + 暗红锦缎桌旗（整体后移至 z=-2.1、桌面顶 y=-3.45 ≈ 39cm，彻底远离前景酒杯）
    const woodMat = new THREE.MeshStandardMaterial({ color: '#783b21', roughness: 0.48 });
    const darkWood = new THREE.MeshStandardMaterial({ color: '#452010', roughness: 0.62 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.34, 2.6), woodMat);
    tableTop.position.set(0, -3.62, -2.1);
    this.scene.add(tableTop);

    const runner = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.04, 2.64),
      new THREE.MeshStandardMaterial({ color: '#9e261f', roughness: 0.72 }),
    );
    runner.position.set(0, -3.43, -2.1);
    this.scene.add(runner);

    for (const tx of [-2.9, 2.9]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.4, 0.32), darkWood);
      leg.position.set(tx, -5.9, -2.4);
      this.scene.add(leg);
    }

    const potMat = new THREE.MeshStandardMaterial({ color: '#f2f5f7', roughness: 0.22, metalness: 0.12 });
    const potBody = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), potMat);
    potBody.position.set(1.55, -3.15, -2.2);
    const potNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.36, 12), potMat);
    potNeck.position.set(1.55, -2.78, -2.2);
    this.scene.add(potBody, potNeck);

    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 0.08, 18), potMat);
    dish.position.set(-0.25, -3.40, -2.0);
    const nutMat = new THREE.MeshStandardMaterial({ color: '#cf8238', roughness: 0.68 });
    for (let i = 0; i < 5; i++) {
      const nut = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), nutMat);
      nut.position.set(-0.39 + i * 0.08, -3.31, -2.0 + (i % 2) * 0.1);
      this.scene.add(nut);
    }
    this.scene.add(dish);

    // 顶部暖灯笼适度内收并略高，避开手机竖屏左上深度数字
    const lanternPositions: Array<[number, number, number, string]> = [
      [-1.55, 2.35, -3.2, '#ff6830'], [1.55, 2.35, -3.2, '#ff6830'],
      [-0.78, 1.85, -3.9, '#ff8e38'], [0.78, 1.85, -3.9, '#ff8e38'],
      [-2.2, -12, -2.8, '#e89535'], [2.2, -16, -2.8, '#e89535'],
      [-2.3, -26, -2.8, '#5eb8d4'], [2.3, -31, -2.8, '#5eb8d4'],
      [-2.2, -41, -2.8, '#54c99b'], [2.2, -47, -2.8, '#54c99b'],
      [-2.1, -60, -2.6, '#ff3f63'], [2.1, -66, -2.6, '#ff3f63'],
    ];

    for (const [lx, ly, lz, color] of lanternPositions) {
      const lg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), new THREE.MeshBasicMaterial({ color }));
      body.scale.set(1, 1.25, 1);
      const capMat = new THREE.MeshStandardMaterial({ color: '#d49d35', metalness: 0.7 });
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.1, 12), capMat); top.position.y = 0.56;
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 12), capMat); bot.position.y = -0.56;
      lg.add(body, top, bot);
      lg.position.set(lx, ly, lz);
      this.scene.add(lg);
      this.lanterns.push(lg);
    }

    const jarMat = new THREE.MeshStandardMaterial({ color: '#5c3b27', roughness: 0.75 });
    const sealMat = new THREE.MeshStandardMaterial({ color: '#bf2e24', roughness: 0.6 });
    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -2.2 : 2.2;
      const y = -7.5 - i * 2.4;
      const jar = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), jarMat); jar.scale.set(1, 1.2, 1);
      jar.position.set(side, y, -2.2);
      const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.16, 12), sealMat);
      seal.position.set(side, y + 0.64, -2.2);
      this.scene.add(jar, seal);
    }
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    if (this.renderer && this.ownsRenderer) {
      this.renderer.setSize(this.width, this.height, false);
      this.renderer.domElement.style.width = `${this.width}px`;
      this.renderer.domElement.style.height = `${this.height}px`;
    } else if (!this.renderer && this.fallbackCanvas) {
      this.fallbackCanvas.width = this.width;
      this.fallbackCanvas.height = this.height;
    }
  }

  render(state: RenderState): void {
    if (!this.renderer || this.contextLost) {
      if (this.fallbackCanvas) {
        const g = this.fallbackCanvas.getContext('2d');
        if (g) {
          g.fillStyle = '#2d160e';
          g.fillRect(0, 0, this.width, this.height);
          g.fillStyle = '#ffd866';
          g.font = 'bold 16px sans-serif';
          g.textAlign = 'center';
          g.fillText('当前设备不支持 WebGL 3D，请切换水墨/像素/TOY风格', this.width / 2, this.height / 2);
        }
      }
      return;
    }

    const isLobby = state.phase === 'title';
    this.tmpColor.set(state.zone.bgMid);
    (this.scene.background as THREE.Color).lerp(this.tmpColor, 0.08);
    (this.scene.fog as THREE.Fog).color.lerp(this.tmpColor, 0.08);

    // 同步官袍与酒器
    const pRank = isLobby ? state.lobbyBestRank : state.playerRank;
    this.playerSleeveMat.color.set(pRank.sleeveMain);
    this.playerTrimMat.color.set(pRank.sleeveTrim);
    const br = state.visualBossRank;
    this.bossSleeveMat.color.set(br.sleeveMain);
    this.bossTrimMat.color.set(br.sleeveTrim);
    if (br.vessel !== this.lastBossVessel) {
      this.lastBossVessel = br.vessel;
      const vesselCol: Record<VesselKind, string> = {
        clay: '#b88d65', celadon: '#96cfc1', porcelain: '#f2f4f0',
        jade: '#f7f2e3', bronze: '#947e54', enamel: '#3a7c99', dragon: '#f5c63d',
      };
      this.bossCupMat.color.set(vesselCol[br.vessel]);
    }
    this.bossJueExtras.visible = br.vessel === 'jade' || br.vessel === 'bronze' || br.vessel === 'enamel' || br.vessel === 'dragon';

    const pY = -(state.playerDepthCm + state.playerVisualBounceCm) * CM_TO_WORLD;
    const bY = -(state.bossDepthCm + state.bossWobbleCm) * CM_TO_WORLD;
    const camY = -state.cameraDepthCm * CM_TO_WORLD;

    const cupSpread = this.camera.aspect < 0.6 ? 1.06 : 1.24;
    this.playerGroup.position.set(isLobby ? -cupSpread * 0.96 : -cupSpread, pY, 0.45);
    this.playerGroup.rotation.z = -state.playerTilt;

    // 新上官丝滑滑入 & 退场
    const enterT = easeOutCubic(state.bossEnterProgress);
    const exitT = state.bossExitProgress;
    const bxOffset = (1 - enterT) * 3.0 + exitT * 2.4;
    this.bossGroup.position.set((isLobby ? cupSpread * 0.96 : cupSpread) + bxOffset, bY, 0.45);
    this.bossGroup.rotation.z = -state.bossTilt;

    // 按实际竖屏宽高比自适应相机距离，确保左右宽袖与酒杯完整入镜
    const baseZ = Math.max(8.2, 4.9 / Math.max(0.42, this.camera.aspect));
    const sx = state.shakeIntensity > 0.2 ? (Math.random() - 0.5) * state.shakeIntensity * 0.012 : 0;
    const sy = state.shakeIntensity > 0.2 ? (Math.random() - 0.5) * state.shakeIntensity * 0.012 : 0;
    const lobbySwayX = isLobby ? Math.sin(state.time * 0.55) * 0.48 : 0;
    this.camera.position.set(lobbySwayX + sx, camY + (isLobby ? 0.85 : 0.35) + sy, isLobby ? baseZ + 0.5 : baseZ);
    this.camera.lookAt(0, camY - (isLobby ? 0.42 : 0.12), 0);

    this.lanternGlowLight.position.set(0, camY + 2.2, -1.6);
    this.lanternGlowLight.color.set(state.zone.lanternColor);

    // 大厅隐藏判定带，局内显示
    this.targetBandMesh.visible = !isLobby;
    this.targetBandEdgeTop.visible = !isLobby;
    this.targetBandEdgeBot.visible = !isLobby;
    this.targetBandPerf.visible = !isLobby && state.mode !== 'duel';

    if (!isLobby) {
      if (state.mode === 'duel') {
        const topY = Math.max(pY, bY);
        const botY = Math.min(pY, bY);
        const h = Math.max(0.08, topY - botY);
        const ok = h <= state.duelToleranceCm * CM_TO_WORLD;
        this.targetBandMesh.scale.set(1.2, h, 1);
        this.targetBandMesh.position.set(0, (topY + botY) * 0.5, 0.35);
        this.targetBandMat.color.set(ok ? '#ffd859' : '#ff5e4d');
        this.targetBandEdgeTop.position.set(0, topY, 0.38);
        this.targetBandEdgeBot.position.set(0, botY, 0.38);
      } else {
        const bandH = Math.max(0.28, state.toleranceCm * CM_TO_WORLD);
        const topY = bY - 0.02;
        const botY = topY - bandH;
        const perfH = Math.min(bandH * 0.35, Math.min(2.3, state.toleranceCm * 0.28) * CM_TO_WORLD);
        this.targetBandMesh.scale.set(1, bandH, 1);
        this.targetBandMesh.position.set(-0.62, (topY + botY) * 0.5, 0.35);
        this.targetBandPerf.scale.set(1, Math.max(0.08, perfH) / 0.16, 1);
        this.targetBandPerf.position.set(-0.62, topY - perfH * 0.5, 0.37);
        (this.targetBandPerf.material as THREE.MeshBasicMaterial).opacity = state.inPerfectZone ? 0.78 : 0.26;
        if (state.inZone) {
          this.targetBandMat.color.set('#ffe04d');
          this.targetBandMat.opacity = 0.50;
        } else if (state.tooLow) {
          this.targetBandMat.color.set('#e85c4a');
          this.targetBandMat.opacity = 0.28;
        } else {
          this.targetBandMat.color.set('#fff3c4');
          this.targetBandMat.opacity = 0.28;
        }
        this.targetBandEdgeTop.position.set(-0.62, topY, 0.38);
        this.targetBandEdgeBot.position.set(-0.62, botY, 0.38);
      }
    }

    // 碰杯扩散光环
    if (state.clinkRing > 0.02) {
      const s = 0.6 + (1 - state.clinkRing) * 3.8;
      this.clinkRingMesh.visible = true;
      this.clinkRingMesh.position.set(0, (pY + bY) * 0.5, 0.3);
      this.clinkRingMesh.scale.setScalar(s);
      (this.clinkRingMesh.material as THREE.MeshBasicMaterial).opacity = state.clinkRing * 0.8;
    } else {
      this.clinkRingMesh.visible = false;
    }

    this.lanterns.forEach((lg, i) => {
      lg.rotation.z = Math.sin(state.time * 1.4 + i) * 0.055;
    });

    for (let i = 0; i < this.sparkMeshes.length; i++) {
      const mesh = this.sparkMeshes[i];
      const pt = state.particles[i];
      if (!pt) { mesh.visible = false; continue; }
      mesh.visible = true;
      mesh.position.set((pt.x - 0.5) * 4.5, camY + (0.5 - pt.y) * 7.2, 0.5);
      mesh.rotation.x = pt.life * 7; mesh.rotation.y = pt.life * 5;
      mesh.scale.setScalar((pt.life / pt.maxLife) * 1.2 + 0.3);
      (mesh.material as THREE.MeshBasicMaterial).color.set(pt.color);
      (mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, pt.life / pt.maxLife);
    }

    if (this.ownsRenderer) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.22;
      this.renderer.render(this.scene, this.camera);
    }
  }

  captureSnapshot(): string {
    try {
      if (this.renderer) return this.renderer.domElement.toDataURL('image/png');
      if (this.fallbackCanvas) return this.fallbackCanvas.toDataURL('image/png');
    } catch { /* ignore */ }
    return '';
  }

  dispose(): void {
    this.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry && typeof mesh.geometry.dispose === 'function') mesh.geometry.dispose();
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (m && typeof m.dispose === 'function') m.dispose();
        }
      }
    });
    if (this.ownsRenderer && this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement.parentNode) this.renderer.domElement.remove();
    }
    if (this.fallbackCanvas && this.fallbackCanvas.parentNode) this.fallbackCanvas.remove();
  }
}
