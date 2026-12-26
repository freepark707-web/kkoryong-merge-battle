(() => {
  "use strict";

  // =========================================================================
  // 1. Evolution Tiers (100% Official Kkoryong 4 Brothers + Lv.5~6 Super Forms)
  // =========================================================================
  const TIERS = [
    null,
    {
      lv: 1, sprite: "kkoryong",
      nameKo: "꼬룡이", nameVi: "Kkoryong",
      color: "#38bdf8", tileBg: "#0c4a6e", badgeBg: "#0284c7",
      hp: 58, dmg: 13, range: 92, atkCd: 0.72, speed: 68, deployCd: 4.2,
      scale: 0.86, projType: "bubble", aoe: 0, slow: 0, aura: null, crown: false
    },
    {
      lv: 2, sprite: "gwiryeong",
      nameKo: "귀룡이", nameVi: "Gwiryeong",
      color: "#f472b6", tileBg: "#701a49", badgeBg: "#db2777",
      hp: 98, dmg: 22, range: 118, atkCd: 0.65, speed: 74, deployCd: 4.5,
      scale: 0.94, projType: "twin_star", aoe: 0, slow: 0, aura: null, crown: false
    },
    {
      lv: 3, sprite: "naryong",
      nameKo: "나룡이", nameVi: "Naryong",
      color: "#c084fc", tileBg: "#3b1d6b", badgeBg: "#9333ea",
      hp: 155, dmg: 38, range: 145, atkCd: 0.95, speed: 56, deployCd: 5.0,
      scale: 1.02, projType: "meteor", aoe: 48, slow: 0.48, aura: null, crown: false
    },
    {
      lv: 4, sprite: "ttungryong",
      nameKo: "뚱룡이", nameVi: "Ttungryong",
      color: "#fb923c", tileBg: "#7c2d12", badgeBg: "#ea580c",
      hp: 310, dmg: 64, range: 76, atkCd: 0.88, speed: 62, deployCd: 5.3,
      scale: 1.12, projType: "donut_slam", aoe: 58, slow: 0, aura: null, crown: false
    },
    {
      lv: 5, sprite: "kkoryong",
      nameKo: "썬더 꼬룡이", nameVi: "Kkoryong Sấm Sét",
      color: "#facc15", tileBg: "#713f12", badgeBg: "#eab308",
      hp: 460, dmg: 96, range: 142, atkCd: 0.52, speed: 88, deployCd: 5.0,
      scale: 1.18, projType: "thunder3", aoe: 28, slow: 0, aura: "#fde047", crown: false
    },
    {
      lv: 6, sprite: "ttungryong",
      nameKo: "드래곤 킹", nameVi: "Vua Rồng Béo",
      color: "#fde047", tileBg: "#7f1d1d", badgeBg: "#dc2626",
      hp: 860, dmg: 168, range: 108, atkCd: 0.78, speed: 70, deployCd: 5.6,
      scale: 1.32, projType: "royal_donut", aoe: 78, slow: 0.25, aura: "#f97316", crown: true
    }
  ];

  const MAX_LV = 6;
  const COLS = 4;
  const ROWS = 3;
  const TOTAL_SLOTS = COLS * ROWS;
  const SPRITE_FRAMES = 12;
  const SPRITE_CELL = 256;
  const SAVE_KEY = "kkoryong_merge_battle_save_v1";

  const I18N = {
    ko: {
      boardTitle: "🐉 드래그해서 같은 용 합체!",
      summon: "꼬룡이 소환",
      rush: "전원 돌격!",
      rushReady: "터치! 2배속 돌격!",
      install: "앱설치",
      startTitle: "🐉 꼬룡이 머지 배틀",
      startDesc: "같은 꼬룡이를 드래그해 합체하면<br><strong>진짜 두 발로 뛰어나가</strong> 몬스터를 격파해요!",
      playBtn: "⚔️ 출격 시작! (PLAY)",
      goTitle: "💥 성벽이 무너졌어요!",
      reviveBtn: "🛡️ 성벽 복구 & 이어하기!",
      restartBtn: "🔄 처음부터 다시",
      waveClear: (w) => `🎉 WAVE ${w} 클리어! +${25 + w * 8}🪙`,
      bossWarn: (w) => `⚠️ WAVE ${w} 거대 보스 출현!!`,
      rushBanner: "🔥 전원 돌격! FEVER MODE!!",
      evolved: (lv, name) => `✨ 진화 성공! Lv.${lv} ${name} 즉시 출격!`,
      boardFull: "보드가 가득 찼어요! 먼저 합체하세요!",
      noGold: "골드가 부족해요!",
      mergeHint: "합체!",
      goStats: (w, m) => `도달 웨이브: WAVE ${w} · 총 합체: ${m}회`,
      bossName: (w) => (w % 6 === 0 ? "다크 드래곤 로드" : "암흑 골렘 킹"),
      iosInstallHint: "브라우저 메뉴의 [공유 → 홈 화면에 추가]로 앱처럼 설치할 수 있어요!"
    },
    vi: {
      boardTitle: "🐉 Kéo ghép 2 rồng giống nhau!",
      summon: "Triệu hồi Rồng",
      rush: "Tổng tấn công!",
      rushReady: "CHẠM! X2 TỐC ĐỘ!",
      install: "Cài App",
      startTitle: "🐉 Rồng Kkoryong Hợp Nhất",
      startDesc: "Kéo ghép 2 chú rồng giống nhau để tiến hóa,<br><strong>chạy bộ thật xông ra</strong> đánh bại Trùm!",
      playBtn: "⚔️ RA TRẬN NGAY!",
      goTitle: "💥 Tường thành đã vỡ!",
      reviveBtn: "🛡️ Hồi phục tường & Chơi tiếp!",
      restartBtn: "🔄 Chơi lại từ đầu",
      waveClear: (w) => `🎉 QUA MÀN ${w}! +${25 + w * 8}🪙`,
      bossWarn: (w) => `⚠️ MÀN ${w} TRÙM KHỔNG LỒ XUẤT HIỆN!!`,
      rushBanner: "🔥 TỔNG TẤN CÔNG! SIÊU TỐC!!",
      evolved: (lv, name) => `✨ TIẾN HÓA! Lv.${lv} ${name} XÔNG LÊN!`,
      boardFull: "Đầy ô rồi! Hãy ghép rồng trước nhé!",
      noGold: "Không đủ vàng!",
      mergeHint: "GHÉP!",
      goStats: (w, m) => `Đạt màn: WAVE ${w} · Tổng ghép: ${m} lần`,
      bossName: (w) => (w % 6 === 0 ? "Chúa Tể Hắc Long" : "Vua Golem Bóng Tối"),
      iosInstallHint: "Nhấn [Chia sẻ → Thêm vào Màn hình chính] để cài như ứng dụng!"
    }
  };

  // =========================================================================
  // 2. Studio Audio Engine
  // =========================================================================
  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.started = false;
      this.bgm = null;
      this.pools = {};
      this.lastPlay = {};
      const files = {
        pop: "asmr_pop_clean.mp3",
        summon: "boarding_chime.mp3",
        shoot: "shoot_toy.mp3",
        hit: "hit_wood.mp3",
        boom: "line_clear_boom.mp3",
        firework: "firework_pop.mp3",
        victory: "victory_fanfare.mp3",
        danger: "danger_beep.mp3",
        oops: "oops_boing.mp3"
      };
      for (const [k, fn] of Object.entries(files)) {
        this.pools[k] = [0, 1, 2].map(() => {
          const a = new Audio(`./assets/audio/${fn}`);
          a.preload = "auto";
          return a;
        });
      }
      this.bgm = new Audio("./assets/audio/puzzle_bgm.mp3");
      this.bgm.loop = true;
      this.bgm.volume = 0.22;
    }

    unlock() {
      if (this.started) return;
      this.started = true;
      if (this.enabled && this.bgm) {
        this.bgm.play().catch(() => {});
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.bgm) {
        if (this.enabled && this.started) this.bgm.play().catch(() => {});
        else this.bgm.pause();
      }
      return this.enabled;
    }

    play(key, vol = 0.55, minGapMs = 65, rate = 1.0) {
      if (!this.enabled || !this.started) return;
      const now = performance.now();
      if (now - (this.lastPlay[key] || 0) < minGapMs) return;
      this.lastPlay[key] = now;
      const pool = this.pools[key];
      if (!pool) return;
      const a = pool.find((el) => el.paused || el.ended) || pool[0];
      try {
        a.currentTime = 0;
        a.volume = Math.max(0, Math.min(1, vol));
        a.playbackRate = rate;
        a.play().catch(() => {});
      } catch (_) {}
    }
  }

  // =========================================================================
  // 3. Real fal.ai Sprite Sheet Loader (12-frame RGBA sheets)
  // =========================================================================
  const SPRITES = {};
  const FALLBACK_ICONS = {};
  const SPRITE_KEYS = ["kkoryong", "gwiryeong", "naryong", "ttungryong"];

  function loadAllSprites() {
    for (const k of SPRITE_KEYS) {
      const img = new Image();
      img.src = `./assets/sprites/${k}_walk_sheet.webp?v=1`;
      img.onerror = () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = "1";
          img.src = `./assets/sprites/${k}_walk_sheet.png?v=1`;
        }
      };
      SPRITES[k] = img;

      const ic = new Image();
      ic.src = `./assets/icons/${k}.png`;
      FALLBACK_ICONS[k] = ic;
    }
  }

  function drawDragonSprite(ctx, tier, cx, footY, drawSize, frameFloat, timeSec, flashAlpha = 0) {
    const sh = SPRITES[tier.sprite];
    const ready = sh && sh.complete && sh.naturalWidth >= SPRITE_CELL * 2;
    const frameIdx = ((Math.floor(frameFloat) % SPRITE_FRAMES) + SPRITE_FRAMES) % SPRITE_FRAMES;

    ctx.save();
    // Golden / Flame Hero Aura for Lv.5 & Lv.6
    if (tier.aura) {
      const pulse = 0.78 + 0.22 * Math.sin(timeSec * 9);
      const grad = ctx.createRadialGradient(cx, footY - drawSize * 0.44, 6, cx, footY - drawSize * 0.44, drawSize * 0.62 * pulse);
      grad.addColorStop(0, tier.aura + "88");
      grad.addColorStop(0.6, tier.aura + "28");
      grad.addColorStop(1, tier.aura + "00");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, footY - drawSize * 0.44, drawSize * 0.62 * pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft elliptical ground contact shadow under stepping feet
    ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
    ctx.beginPath();
    ctx.ellipse(cx, footY - 2, drawSize * 0.30, drawSize * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();

    if (ready) {
      const fw = sh.naturalWidth / SPRITE_FRAMES;
      const fh = sh.naturalHeight;
      if (flashAlpha > 0.05) {
        ctx.filter = `brightness(${(1 + flashAlpha * 1.4).toFixed(2)})`;
      }
      ctx.drawImage(
        sh,
        frameIdx * fw, 0, fw, fh,
        cx - drawSize * 0.5, footY - drawSize * 0.96,
        drawSize, drawSize
      );
      ctx.filter = "none";
    } else {
      const ic = FALLBACK_ICONS[tier.sprite];
      if (ic && ic.complete && ic.naturalWidth > 0) {
        ctx.drawImage(ic, cx - drawSize * 0.45, footY - drawSize * 0.90, drawSize * 0.9, drawSize * 0.9);
      }
    }

    // Floating Royal Crown for Lv.6 Dragon King!
    if (tier.crown) {
      const cy = footY - drawSize * 0.94 + Math.sin(timeSec * 7) * 2.5;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-12, 5);
      ctx.lineTo(-14, -7);
      ctx.lineTo(-5, -1);
      ctx.lineTo(0, -11);
      ctx.lineTo(5, -1);
      ctx.lineTo(14, -7);
      ctx.lineTo(12, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 4. Game State & DOM References
  // =========================================================================
  const battleCanvas = document.getElementById("battle-canvas");
  const bctx = battleCanvas.getContext("2d");
  const boardCanvas = document.getElementById("board-canvas");
  const gctx = boardCanvas.getContext("2d");

  const elWave = document.getElementById("wave-label");
  const elGold = document.getElementById("gold-num");
  const elCastleTxt = document.getElementById("castle-hp-txt");
  const elCastleFill = document.getElementById("castle-hp-fill");
  const elBossBox = document.getElementById("boss-hp-box");
  const elBossName = document.getElementById("boss-name");
  const elBossTxt = document.getElementById("boss-hp-txt");
  const elBossFill = document.getElementById("boss-hp-fill");
  const elCenterBanner = document.getElementById("center-banner");
  const elEvoToast = document.getElementById("evo-toast");
  const elBestBadge = document.getElementById("best-badge");
  const elTierStrip = document.getElementById("tier-strip");
  const elBoardTitle = document.getElementById("board-title");
  const elSummonBtn = document.getElementById("btn-summon");
  const elSummonTxt = document.getElementById("summon-txt");
  const elSummonCost = document.getElementById("summon-cost");
  const elRushBtn = document.getElementById("btn-rush");
  const elRushTxt = document.getElementById("rush-txt");
  const elRushPct = document.getElementById("rush-pct");
  const elRushFill = document.getElementById("rush-fill");
  const elSpeedBtn = document.getElementById("btn-speed");
  const elLangBtn = document.getElementById("btn-lang");
  const elSoundBtn = document.getElementById("btn-sound");
  const elInstallBtn = document.getElementById("btn-install");
  const elInstallTxt = document.getElementById("install-txt");
  const elStartOverlay = document.getElementById("start-overlay");
  const elGameoverOverlay = document.getElementById("gameover-overlay");

  const sound = new SoundEngine();

  const state = {
    lang: "ko",
    playing: false,
    gameOver: false,
    speedMult: 1,
    time: 0,
    gold: 65,
    summonCount: 0,
    wave: 1,
    bestWave: 1,
    totalMerges: 0,
    maxUnlockedLv: 1,
    castleHp: 100,
    castleMaxHp: 100,
    rushCharge: 35,
    rushTimer: 0,
    screenShake: 0,
    // 12-slot merge board: null or { lv, anim, deployTimer, popScale }
    slots: new Array(TOTAL_SLOTS).fill(null),
    // Drag state
    drag: null, // { fromIdx, lv, x, y, hoverIdx }
    // Battlefield entities
    allies: [],
    enemies: [],
    projectiles: [],
    particles: [],
    floats: [],
    // Wave spawning
    waveEnemiesLeft: 0,
    waveBossPending: false,
    enemySpawnTimer: 0.8,
    waveClearDelay: 0,
    bannerTimer: 0,
    evoToastTimer: 0,
    uidCounter: 1,
    // Geometry cache for board slots
    slotRects: []
  };

  function t() {
    return I18N[state.lang] || I18N.ko;
  }

  function summonCost() {
    return Math.min(180, 12 + state.summonCount * 3);
  }

  function saveGame() {
    try {
      const payload = {
        gold: Math.floor(state.gold),
        wave: state.wave,
        bestWave: state.bestWave,
        totalMerges: state.totalMerges,
        maxUnlockedLv: state.maxUnlockedLv,
        summonCount: state.summonCount,
        lang: state.lang,
        slots: state.slots.map((s) => (s ? s.lv : 0))
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const d = JSON.parse(raw);
      if (!d || typeof d !== "object") return false;
      state.gold = Math.max(30, Number(d.gold || 65));
      state.wave = Math.max(1, Number(d.wave || 1));
      state.bestWave = Math.max(state.wave, Number(d.bestWave || 1));
      state.totalMerges = Math.max(0, Number(d.totalMerges || 0));
      state.maxUnlockedLv = Math.max(1, Math.min(MAX_LV, Number(d.maxUnlockedLv || 1)));
      state.summonCount = Math.max(0, Number(d.summonCount || 0));
      if (d.lang === "vi" || d.lang === "ko") state.lang = d.lang;
      if (Array.isArray(d.slots) && d.slots.length === TOTAL_SLOTS) {
        let count = 0;
        for (let i = 0; i < TOTAL_SLOTS; i++) {
          const lv = Number(d.slots[i] || 0);
          if (lv >= 1 && lv <= MAX_LV) {
            state.slots[i] = makeSlotUnit(lv);
            count++;
          } else {
            state.slots[i] = null;
          }
        }
        return count > 0;
      }
    } catch (_) {}
    return false;
  }

  function makeSlotUnit(lv) {
    const tier = TIERS[lv];
    return {
      lv,
      anim: Math.random() * SPRITE_FRAMES,
      deployTimer: tier.deployCd * (0.25 + Math.random() * 0.45),
      popScale: 1.35
    };
  }

  function initFreshBoard() {
    state.slots.fill(null);
    // Start with 3 Lv.1 Kkoryong so player can IMMEDIATELY drag-merge on second 1!
    state.slots[0] = makeSlotUnit(1);
    state.slots[1] = makeSlotUnit(1);
    state.slots[4] = makeSlotUnit(1);
    state.gold = 65;
    state.summonCount = 0;
    state.wave = 1;
    state.castleMaxHp = 100;
    state.castleHp = 100;
    state.rushCharge = 40;
    state.rushTimer = 0;
  }

  // =========================================================================
  // 5. Wave & Entity Spawning
  // =========================================================================
  function startWave(waveNum) {
    state.wave = waveNum;
    if (waveNum > state.bestWave) state.bestWave = waveNum;
    const isBossWave = waveNum % 3 === 0;
    state.waveEnemiesLeft = 5 + Math.min(14, waveNum * 2);
    state.waveBossPending = isBossWave;
    state.enemySpawnTimer = 0.65;
    state.waveClearDelay = 0;
    if (isBossWave) {
      showCenterBanner(t().bossWarn(waveNum), "boss", 2.4);
      sound.play("danger", 0.65, 200);
    }
    refreshHUD();
    saveGame();
  }

  function laneY(laneIdx, h) {
    const top = h * 0.56;
    const bot = h * 0.88;
    const frac = laneIdx === 0 ? 0.15 : laneIdx === 1 ? 0.55 : 0.92;
    return top + (bot - top) * frac;
  }

  function spawnAllyFromTier(lv, boosted = false) {
    const tier = TIERS[lv];
    const h = battleCanvas.clientHeight || 300;
    const lane = Math.floor(Math.random() * 3);
    const y = laneY(lane, h) + (Math.random() - 0.5) * 10;
    const hpMult = boosted ? 1.25 : 1.0;
    const dmgMult = boosted ? 1.2 : 1.0;
    const unit = {
      id: state.uidCounter++,
      lv,
      tier,
      x: 44 + Math.random() * 14,
      y,
      hp: Math.round(tier.hp * hpMult),
      maxHp: Math.round(tier.hp * hpMult),
      dmg: Math.round(tier.dmg * dmgMult),
      atkTimer: 0.15,
      anim: Math.random() * SPRITE_FRAMES,
      flash: boosted ? 0.85 : 0,
      boosted,
      dustTimer: 0
    };
    state.allies.push(unit);
    spawnBurst(unit.x, unit.y - 24, tier.color, boosted ? 14 : 6);
  }

  function spawnEnemy(isBoss = false) {
    const w = battleCanvas.clientWidth || 400;
    const h = battleCanvas.clientHeight || 300;
    const lane = isBoss ? 1 : Math.floor(Math.random() * 3);
    const y = laneY(lane, h) + (isBoss ? 0 : (Math.random() - 0.5) * 12);
    const wScale = 1 + (state.wave - 1) * 0.32 + Math.pow(Math.max(0, state.wave - 3), 1.35) * 0.14;

    let kind = "slime";
    if (isBoss) kind = "boss";
    else if (state.wave >= 4 && Math.random() < 0.25) kind = "golem";
    else if (state.wave >= 2 && Math.random() < 0.45) kind = "goblin";

    const specs = {
      slime:  { hp: 42,  dmg: 9,  speed: 38, size: 32, col: "#a855f7", reward: 8,  range: 34, atkCd: 1.05 },
      goblin: { hp: 68,  dmg: 14, speed: 50, size: 36, col: "#22c55e", reward: 12, range: 36, atkCd: 0.90 },
      golem:  { hp: 145, dmg: 22, speed: 27, size: 44, col: "#64748b", reward: 20, range: 40, atkCd: 1.35 },
      boss:   { hp: 420, dmg: 36, speed: 22, size: 68, col: "#e11d48", reward: 65, range: 52, atkCd: 1.25 }
    }[kind];

    const maxHp = Math.round(specs.hp * wScale);
    state.enemies.push({
      id: state.uidCounter++,
      kind,
      isBoss,
      x: w - 34,
      y,
      hp: maxHp,
      maxHp,
      dmg: Math.round(specs.dmg * (1 + (state.wave - 1) * 0.16)),
      speed: specs.speed,
      size: specs.size,
      col: specs.col,
      reward: Math.round(specs.reward + state.wave * (isBoss ? 8 : 1.5)),
      range: specs.range,
      atkCd: specs.atkCd,
      atkTimer: 0.4,
      phase: Math.random() * 6.28,
      flash: 0,
      slowTimer: 0
    });
  }

  function spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 35 + Math.random() * 125;
      state.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 2.5 + Math.random() * 4.5,
        color,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7
      });
    }
  }

  function spawnFloat(x, y, text, color = "#ffffff", big = false) {
    state.floats.push({
      x, y, text, color, big,
      vy: big ? -52 : -36,
      life: big ? 0.95 : 0.72,
      maxLife: big ? 0.95 : 0.72
    });
  }

  function showCenterBanner(text, cls = "", dur = 1.9) {
    elCenterBanner.textContent = text;
    elCenterBanner.className = cls || "";
    elCenterBanner.classList.remove("hidden");
    state.bannerTimer = dur;
  }

  function showEvoToast(text) {
    elEvoToast.textContent = text;
    elEvoToast.classList.remove("hidden");
    state.evoToastTimer = 2.0;
  }

  // =========================================================================
  // 6. Merge Mechanics (Drag & Drop + Summon + Fever Rush)
  // =========================================================================
  function summonDragon() {
    if (!state.playing || state.gameOver) return;
    sound.unlock();
    const cost = summonCost();
    if (state.gold < cost) {
      showEvoToast(t().noGold);
      sound.play("oops", 0.5, 120);
      return;
    }
    const emptyIdx = state.slots.findIndex((s) => s === null);
    if (emptyIdx < 0) {
      showEvoToast(t().boardFull);
      sound.play("oops", 0.5, 120);
      return;
    }
    state.gold -= cost;
    state.summonCount += 1;
    // Slight lucky bonus: once Lv.4+ unlocked, 15% chance to summon Lv.2 directly!
    const lv = (state.maxUnlockedLv >= 4 && Math.random() < 0.15) ? 2 : 1;
    state.slots[emptyIdx] = makeSlotUnit(lv);
    // Immediately sprint one onto the battlefield for instant gratification!
    spawnAllyFromTier(lv, false);
    sound.play("summon", 0.55, 50, 1.0 + Math.random() * 0.1);
    refreshHUD();
    saveGame();
  }

  function triggerRush() {
    if (!state.playing || state.gameOver || state.rushCharge < 100) return;
    sound.unlock();
    state.rushCharge = 0;
    state.rushTimer = 6.5;
    state.screenShake = 8;
    showCenterBanner(t().rushBanner, "rush-mode", 2.0);
    sound.play("boom", 0.72, 100);
    // Instantly deploy EVERY dragon on the merge board as a super-charged runner!
    for (const s of state.slots) {
      if (s) {
        spawnAllyFromTier(s.lv, true);
        s.popScale = 1.4;
      }
    }
    refreshHUD();
  }

  function tryMergeSlots(fromIdx, toIdx) {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0) return false;
    const src = state.slots[fromIdx];
    const dst = state.slots[toIdx];
    if (!src) return false;

    if (!dst) {
      state.slots[toIdx] = src;
      state.slots[fromIdx] = null;
      src.popScale = 1.18;
      return true;
    }

    if (dst.lv === src.lv && dst.lv < MAX_LV) {
      const newLv = dst.lv + 1;
      state.slots[toIdx] = makeSlotUnit(newLv);
      state.slots[toIdx].popScale = 1.55;
      state.slots[fromIdx] = null;
      state.totalMerges += 1;
      if (newLv > state.maxUnlockedLv) state.maxUnlockedLv = newLv;

      // Instant SUPER-CHARGED running dragon leaps onto the battlefield!
      spawnAllyFromTier(newLv, true);
      state.rushCharge = Math.min(100, state.rushCharge + 10 + newLv * 3);
      state.screenShake = Math.max(state.screenShake, newLv >= 4 ? 7 : 3.5);

      const tier = TIERS[newLv];
      const name = state.lang === "vi" ? tier.nameVi : tier.nameKo;
      showEvoToast(t().evolved(newLv, name));
      sound.play(newLv >= 4 ? "boom" : "pop", 0.7, 40, 0.95 + newLv * 0.08);
      refreshHUD();
      saveGame();
      return true;
    }

    // Swap positions
    state.slots[toIdx] = src;
    state.slots[fromIdx] = dst;
    src.popScale = 1.15;
    dst.popScale = 1.15;
    return true;
  }

  // =========================================================================
  // 7. Combat Simulation Loop
  // =========================================================================
  function updateSimulation(rawDt) {
    const dt = Math.min(0.05, rawDt) * state.speedMult;
    state.time += dt;

    if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - rawDt * 24);
    if (state.bannerTimer > 0) {
      state.bannerTimer -= rawDt;
      if (state.bannerTimer <= 0) elCenterBanner.classList.add("hidden");
    }
    if (state.evoToastTimer > 0) {
      state.evoToastTimer -= rawDt;
      if (state.evoToastTimer <= 0) elEvoToast.classList.add("hidden");
    }

    // Animate board units (always alive!) + periodic auto-deploy onto battlefield
    const rushSpeed = state.rushTimer > 0 ? 1.85 : 1.0;
    if (state.rushTimer > 0) state.rushTimer = Math.max(0, state.rushTimer - dt);

    for (let i = 0; i < TOTAL_SLOTS; i++) {
      const s = state.slots[i];
      if (!s) continue;
      s.anim = (s.anim + dt * 7.5 * rushSpeed) % SPRITE_FRAMES;
      if (s.popScale > 1.0) s.popScale = Math.max(1.0, s.popScale - rawDt * 2.6);

      if (state.playing && !state.gameOver) {
        s.deployTimer -= dt * rushSpeed;
        if (s.deployTimer <= 0) {
          const tier = TIERS[s.lv];
          s.deployTimer = tier.deployCd;
          if (state.allies.length < 28) {
            spawnAllyFromTier(s.lv, state.rushTimer > 0);
            s.popScale = 1.22;
          }
        }
      }
    }

    if (!state.playing || state.gameOver) return;

    // Wave spawning
    if (state.waveEnemiesLeft > 0 || state.waveBossPending) {
      state.enemySpawnTimer -= dt;
      if (state.enemySpawnTimer <= 0) {
        if (state.waveEnemiesLeft > 0) {
          spawnEnemy(false);
          state.waveEnemiesLeft -= 1;
          state.enemySpawnTimer = Math.max(0.55, 1.55 - state.wave * 0.06);
        } else if (state.waveBossPending) {
          spawnEnemy(true);
          state.waveBossPending = false;
        }
      }
    } else if (state.enemies.length === 0) {
      state.waveClearDelay += dt;
      if (state.waveClearDelay === dt) {
        const bonus = 25 + state.wave * 8;
        state.gold += bonus;
        state.castleHp = Math.min(state.castleMaxHp, state.castleHp + 15);
        showCenterBanner(t().waveClear(state.wave), "wave-clear", 2.0);
        sound.play("victory", 0.65, 200);
        refreshHUD();
      }
      if (state.waveClearDelay >= 1.8) {
        startWave(state.wave + 1);
      }
    }

    const arenaW = battleCanvas.clientWidth || 400;

    // Update Allies (Real fal.ai Running -> Attacking!)
    for (let i = state.allies.length - 1; i >= 0; i--) {
      const a = state.allies[i];
      if (a.flash > 0) a.flash = Math.max(0, a.flash - dt * 3.5);
      a.atkTimer -= dt * rushSpeed;

      // Find nearest alive enemy ahead
      let target = null;
      let bestDist = Infinity;
      for (const e of state.enemies) {
        if (e.hp <= 0) continue;
        const d = Math.hypot(e.x - a.x, (e.y - a.y) * 1.45);
        if (d < bestDist) {
          bestDist = d;
          target = e;
        }
      }

      if (target && bestDist <= a.tier.range) {
        // Combat stance (lively animated steps in place!)
        a.anim = (a.anim + dt * 10.5 * rushSpeed) % SPRITE_FRAMES;
        if (a.atkTimer <= 0) {
          a.atkTimer = a.tier.atkCd;
          fireAllyAttack(a, target);
        }
      } else {
        // SPRINT FORWARD using real fal.ai running cycle!
        const moveSpd = a.tier.speed * (state.rushTimer > 0 ? 1.45 : 1.0);
        a.x += moveSpd * dt;
        a.anim = (a.anim + dt * (11.5 + moveSpd * 0.065)) % SPRITE_FRAMES;
        // Cute dust puff behind stepping feet
        a.dustTimer -= dt;
        if (a.dustTimer <= 0) {
          a.dustTimer = 0.28;
          state.particles.push({
            x: a.x - 14, y: a.y - 3,
            vx: -18 - Math.random() * 14, vy: -8 - Math.random() * 10,
            r: 3 + Math.random() * 2.5,
            color: "#e2e8f0", life: 0.32, maxLife: 0.32
          });
        }
        // Reached enemy dark portal -> deal bonus gold & despawn cleanly!
        if (a.x > arenaW - 38) {
          state.gold += 3 + a.lv;
          spawnFloat(arenaW - 55, a.y - 36, `+${3 + a.lv}🪙`, "#fde047", false);
          spawnBurst(arenaW - 36, a.y - 24, "#fde047", 8);
          state.allies.splice(i, 1);
          refreshHUD();
          continue;
        }
      }

      if (a.hp <= 0) {
        spawnBurst(a.x, a.y - 24, a.tier.color, 10);
        state.allies.splice(i, 1);
      }
    }

    // Update Enemies
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.flash > 0) e.flash = Math.max(0, e.flash - dt * 4.5);
      if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
      e.phase += dt * (e.slowTimer > 0 ? 4.5 : 8.5);
      e.atkTimer -= dt;

      // Find nearest blocking ally
      let targetAlly = null;
      let bestDist = Infinity;
      for (const a of state.allies) {
        if (a.hp <= 0) continue;
        const d = Math.hypot(e.x - a.x, (e.y - a.y) * 1.45);
        if (d < bestDist) {
          bestDist = d;
          targetAlly = a;
        }
      }

      if (targetAlly && bestDist <= e.range) {
        if (e.atkTimer <= 0) {
          e.atkTimer = e.atkCd;
          targetAlly.hp -= e.dmg;
          targetAlly.flash = 0.7;
          spawnBurst(targetAlly.x, targetAlly.y - 20, "#fb7185", 5);
          sound.play("hit", 0.32, 110);
        }
      } else if (e.x <= 58) {
        // Attack Castle Gate!
        if (e.atkTimer <= 0) {
          e.atkTimer = e.atkCd;
          state.castleHp = Math.max(0, state.castleHp - e.dmg);
          state.screenShake = Math.max(state.screenShake, 6);
          spawnBurst(44, e.y - 24, "#ef4444", 10);
          spawnFloat(62, e.y - 44, `-${e.dmg}🏰`, "#fda4af", true);
          sound.play("danger", 0.55, 220);
          refreshHUD();
          if (state.castleHp <= 0) {
            triggerGameOver();
            return;
          }
        }
      } else {
        const slowFactor = e.slowTimer > 0 ? 0.52 : 1.0;
        e.x -= e.speed * slowFactor * dt;
      }

      if (e.hp <= 0) {
        state.gold += e.reward;
        state.rushCharge = Math.min(100, state.rushCharge + (e.isBoss ? 45 : 7));
        spawnBurst(e.x, e.y - 24, e.isBoss ? "#fde047" : e.col, e.isBoss ? 26 : 12);
        spawnFloat(e.x, e.y - 44, `+${e.reward}🪙`, "#fde047", e.isBoss);
        if (e.isBoss) {
          state.screenShake = 11;
          sound.play("firework", 0.75, 100);
        } else {
          sound.play("pop", 0.42, 70, 1.15);
        }
        state.enemies.splice(i, 1);
        refreshHUD();
      }
    }

    // Update Projectiles
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.arc) p.vy += 260 * dt;

      let hit = false;
      for (const e of state.enemies) {
        if (e.hp <= 0) continue;
        if (p.hitIds && p.hitIds.has(e.id)) continue;
        const d = Math.hypot(e.x - p.x, (e.y - 20) - p.y);
        if (d <= e.size * 0.65 + p.r) {
          applyDamageToEnemy(e, p.dmg, p.color, p.slow, p.aoe, p.x, p.y);
          if (p.pierce > 0) {
            p.pierce -= 1;
            p.hitIds = p.hitIds || new Set();
            p.hitIds.add(e.id);
          } else {
            hit = true;
            break;
          }
        }
      }
      if (hit || p.life <= 0) {
        state.projectiles.splice(i, 1);
      }
    }

    // Update Particles & Floats
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 220 * dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.floats.length - 1; i >= 0; i--) {
      const fl = state.floats[i];
      fl.life -= rawDt;
      fl.y += fl.vy * rawDt;
      if (fl.life <= 0) state.floats.splice(i, 1);
    }
  }

  function fireAllyAttack(ally, target) {
    const tInfo = ally.tier;
    const sx = ally.x + 18;
    const sy = ally.y - 26;
    const dx = target.x - sx;
    const dy = (target.y - 20) - sy;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const ux = dx / dist;
    const uy = dy / dist;

    sound.play("shoot", 0.25, 110, 0.95 + ally.lv * 0.06);

    if (tInfo.projType === "bubble") {
      state.projectiles.push({
        x: sx, y: sy, vx: ux * 310, vy: uy * 310,
        r: 7, dmg: ally.dmg, color: "#38bdf8", aoe: 0, slow: 0, pierce: 0, life: 0.7
      });
    } else if (tInfo.projType === "twin_star") {
      for (const off of [-9, 9]) {
        state.projectiles.push({
          x: sx, y: sy + off, vx: ux * 340, vy: uy * 340,
          r: 6.5, dmg: Math.round(ally.dmg * 0.62), color: "#f472b6", aoe: 0, slow: 0, pierce: 0, life: 0.75
        });
      }
    } else if (tInfo.projType === "meteor") {
      state.projectiles.push({
        x: sx, y: sy - 10, vx: ux * 260, vy: uy * 260 - 65, arc: true,
        r: 10, dmg: ally.dmg, color: "#c084fc", aoe: tInfo.aoe, slow: tInfo.slow, pierce: 0, life: 0.9
      });
    } else if (tInfo.projType === "donut_slam") {
      // Heavy Donut Shockwave Slam!
      applyDamageToEnemy(target, ally.dmg, "#fb923c", 0, tInfo.aoe, target.x, target.y - 18);
      spawnBurst(target.x, target.y - 18, "#fb923c", 12);
      state.screenShake = Math.max(state.screenShake, 3);
    } else if (tInfo.projType === "thunder3") {
      for (const angOff of [-0.18, 0, 0.18]) {
        const ang = Math.atan2(uy, ux) + angOff;
        state.projectiles.push({
          x: sx, y: sy, vx: Math.cos(ang) * 390, vy: Math.sin(ang) * 390,
          r: 8, dmg: Math.round(ally.dmg * 0.65), color: "#fde047", aoe: tInfo.aoe, slow: 0, pierce: 2, life: 0.8
        });
      }
    } else if (tInfo.projType === "royal_donut") {
      state.projectiles.push({
        x: sx, y: sy - 12, vx: ux * 290, vy: uy * 290 - 55, arc: true,
        r: 14, dmg: ally.dmg, color: "#f97316", aoe: tInfo.aoe, slow: tInfo.slow, pierce: 0, life: 0.95
      });
      state.screenShake = Math.max(state.screenShake, 4.5);
    }
  }

  function applyDamageToEnemy(primary, dmg, color, slow, aoe, cx, cy) {
    const isCrit = Math.random() < 0.18;
    const finalDmg = isCrit ? Math.round(dmg * 1.5) : dmg;
    const hitList = aoe > 0
      ? state.enemies.filter((e) => e.hp > 0 && Math.hypot(e.x - cx, (e.y - 18) - cy) <= aoe + e.size * 0.5)
      : [primary];

    for (const e of hitList) {
      e.hp -= finalDmg;
      e.flash = 0.85;
      if (slow > 0) e.slowTimer = Math.max(e.slowTimer, 2.2);
      if (!e.isBoss) e.x += 4.5;
    }
    spawnBurst(cx, cy, color, aoe > 0 ? 11 : 5);
    spawnFloat(cx + (Math.random() - 0.5) * 14, cy - 16, isCrit ? `💥${finalDmg}!` : `-${finalDmg}`, isCrit ? "#fde047" : "#ffffff", isCrit);
    sound.play("hit", 0.30, 75, isCrit ? 1.2 : 1.0);
  }

  function triggerGameOver() {
    state.gameOver = true;
    document.getElementById("go-title").textContent = t().goTitle;
    document.getElementById("go-stats").textContent = t().goStats(state.wave, state.totalMerges);
    document.getElementById("btn-revive").textContent = t().reviveBtn;
    document.getElementById("btn-restart").textContent = t().restartBtn;
    elGameoverOverlay.classList.remove("hidden");
    sound.play("oops", 0.7, 100);
  }

  // =========================================================================
  // 8. Battlefield Canvas Rendering
  // =========================================================================
  function renderBattlefield() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = battleCanvas.clientWidth;
    const h = battleCanvas.clientHeight;
    if (w <= 0 || h <= 0) return;
    if (battleCanvas.width !== Math.floor(w * dpr) || battleCanvas.height !== Math.floor(h * dpr)) {
      battleCanvas.width = Math.floor(w * dpr);
      battleCanvas.height = Math.floor(h * dpr);
    }

    bctx.save();
    bctx.scale(dpr, dpr);

    // Subtle camera screen shake on bosses & big merges
    if (state.screenShake > 0.2) {
      const sx = (Math.random() - 0.5) * state.screenShake;
      const sy = (Math.random() - 0.5) * state.screenShake;
      bctx.translate(sx, sy);
    }

    // Sky gradient (turns dramatic golden-orange during FEVER RUSH!)
    const sky = bctx.createLinearGradient(0, 0, 0, h * 0.58);
    if (state.rushTimer > 0) {
      sky.addColorStop(0, "#7c2d12");
      sky.addColorStop(0.55, "#ea580c");
      sky.addColorStop(1, "#fde047");
    } else {
      sky.addColorStop(0, "#1d4ed8");
      sky.addColorStop(0.55, "#38bdf8");
      sky.addColorStop(1, "#bae6fd");
    }
    bctx.fillStyle = sky;
    bctx.fillRect(0, 0, w, h * 0.58);

    // Soft drifting clouds
    bctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 135 + state.time * (8 + i * 2.5)) % (w + 90)) - 45;
      const cy = 42 + (i % 2) * 26;
      bctx.beginPath();
      bctx.arc(cx, cy, 18, 0, Math.PI * 2);
      bctx.arc(cx + 18, cy - 5, 22, 0, Math.PI * 2);
      bctx.arc(cx + 38, cy, 16, 0, Math.PI * 2);
      bctx.fill();
    }

    // Distant Emerald Hills
    bctx.fillStyle = "#16a34a";
    bctx.beginPath();
    bctx.moveTo(0, h * 0.56);
    bctx.quadraticCurveTo(w * 0.25, h * 0.38, w * 0.55, h * 0.53);
    bctx.quadraticCurveTo(w * 0.82, h * 0.40, w, h * 0.55);
    bctx.lineTo(w, h);
    bctx.lineTo(0, h);
    bctx.closePath();
    bctx.fill();

    // Sunlit Grass Battle Meadow
    const grass = bctx.createLinearGradient(0, h * 0.50, 0, h);
    grass.addColorStop(0, "#4ade80");
    grass.addColorStop(0.35, "#22c55e");
    grass.addColorStop(1, "#15803d");
    bctx.fillStyle = grass;
    bctx.fillRect(0, h * 0.50, w, h * 0.50);

    // Cobblestone Battle Road across the 3 lanes
    const roadTop = h * 0.56;
    const roadH = h * 0.36;
    const roadGrad = bctx.createLinearGradient(0, roadTop, 0, roadTop + roadH);
    roadGrad.addColorStop(0, "#fef3c7");
    roadGrad.addColorStop(0.5, "#fde68a");
    roadGrad.addColorStop(1, "#f59e0b");
    bctx.fillStyle = roadGrad;
    bctx.globalAlpha = 0.48;
    bctx.fillRect(0, roadTop, w, roadH);
    bctx.globalAlpha = 1;

    // Subtle lane divider dashes
    bctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    bctx.lineWidth = 1.5;
    bctx.setLineDash([10, 12]);
    for (const frac of [0.35, 0.72]) {
      const ly = roadTop + roadH * frac;
      bctx.beginPath();
      bctx.moveTo(46, ly);
      bctx.lineTo(w - 42, ly);
      bctx.stroke();
    }
    bctx.setLineDash([]);

    // Left: Dragon Kingdom Castle Gate
    drawCastleGate(bctx, 8, h * 0.46, 44, h * 0.44);

    // Right: Enemy Dark Portal
    drawEnemyPortal(bctx, w - 28, h * 0.72, state.time);

    // Depth-sorted entities (Allies + Enemies sorted by Y!)
    const drawList = [];
    for (const a of state.allies) drawList.push({ y: a.y, kind: "ally", obj: a });
    for (const e of state.enemies) drawList.push({ y: e.y, kind: "enemy", obj: e });
    drawList.sort((u, v) => u.y - v.y);

    for (const item of drawList) {
      if (item.kind === "ally") {
        const a = item.obj;
        const size = 66 * a.tier.scale;
        drawDragonSprite(bctx, a.tier, a.x, a.y, size, a.anim, state.time, a.flash);
        // Tiny mini HP bar if damaged
        if (a.hp < a.maxHp) {
          const bw = 34;
          bctx.fillStyle = "rgba(15,23,42,0.75)";
          bctx.fillRect(a.x - bw / 2, a.y - size * 0.94, bw, 4);
          bctx.fillStyle = "#4ade80";
          bctx.fillRect(a.x - bw / 2, a.y - size * 0.94, bw * Math.max(0, a.hp / a.maxHp), 4);
        }
      } else {
        drawEnemy(bctx, item.obj);
      }
    }

    // Projectiles
    for (const p of state.projectiles) {
      bctx.save();
      bctx.fillStyle = p.color;
      bctx.shadowColor = p.color;
      bctx.shadowBlur = 10;
      bctx.beginPath();
      bctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      bctx.fill();
      bctx.fillStyle = "#ffffff";
      bctx.beginPath();
      bctx.arc(p.x - p.r * 0.28, p.y - p.r * 0.28, p.r * 0.36, 0, Math.PI * 2);
      bctx.fill();
      bctx.restore();
    }

    // Particles
    for (const pt of state.particles) {
      bctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      bctx.fillStyle = pt.color;
      bctx.beginPath();
      bctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      bctx.fill();
    }
    bctx.globalAlpha = 1;

    // Floating Damage / Gold Numbers
    for (const fl of state.floats) {
      bctx.save();
      bctx.globalAlpha = Math.min(1, (fl.life / fl.maxLife) * 1.4);
      bctx.font = fl.big ? "900 17px Pretendard, sans-serif" : "800 13px Pretendard, sans-serif";
      bctx.textAlign = "center";
      bctx.lineWidth = 3.5;
      bctx.strokeStyle = "#0f172a";
      bctx.strokeText(fl.text, fl.x, fl.y);
      bctx.fillStyle = fl.color;
      bctx.fillText(fl.text, fl.x, fl.y);
      bctx.restore();
    }

    bctx.restore();
  }

  function drawCastleGate(ctx, x, y, w, h) {
    ctx.save();
    // Stone tower body
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    ctx.stroke();

    // Battlements
    ctx.fillStyle = "#e2e8f0";
    for (let i = 0; i < 3; i++) {
      ctx.fillRect(x + i * 15, y - 9, 11, 12);
      ctx.strokeRect(x + i * 15, y - 9, 11, 12);
    }

    // Blue Royal Flag waving
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y - 9);
    ctx.lineTo(x + w * 0.5, y - 34);
    ctx.stroke();
    const waveOff = Math.sin(state.time * 6) * 3;
    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y - 34);
    ctx.lineTo(x + w * 0.5 + 22, y - 27 + waveOff);
    ctx.lineTo(x + w * 0.5, y - 20);
    ctx.closePath();
    ctx.fill();

    // Archway door
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(x + 12, y + h - 42, w - 16, 42, [14, 14, 0, 0]);
    ctx.fill();
    ctx.restore();
  }

  function drawEnemyPortal(ctx, cx, cy, tSec) {
    ctx.save();
    const pulse = 1 + 0.08 * Math.sin(tSec * 5);
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34 * pulse);
    g.addColorStop(0, "#1e1b4b");
    g.addColorStop(0.55, "#7e22ce");
    g.addColorStop(0.85, "#c026d3");
    g.addColorStop(1, "rgba(192,38,211,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 24 * pulse, 44 * pulse, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rotating rune ring
    ctx.strokeStyle = "rgba(244, 114, 182, 0.75)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 18, 34, 0, tSec * 2, tSec * 2 + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawEnemy(ctx, e) {
    const bounce = Math.abs(Math.sin(e.phase)) * (e.isBoss ? 7 : 5);
    const footY = e.y;
    const cy = footY - e.size * 0.48 - bounce;
    const r = e.size * 0.48;

    ctx.save();
    // Shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.38)";
    ctx.beginPath();
    ctx.ellipse(e.x, footY - 2, r * 0.85, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stepping little feet
    const step = Math.sin(e.phase) * 5;
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(e.x - r * 0.35 + step, footY - 4, r * 0.22, 0, Math.PI * 2);
    ctx.arc(e.x + r * 0.35 - step, footY - 4, r * 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = e.flash > 0.15 ? "#ffffff" : (e.slowTimer > 0 ? "#60a5fa" : e.col);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = e.isBoss ? 3 : 2;
    ctx.beginPath();
    ctx.arc(e.x, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Horns for goblin/boss
    if (e.kind === "goblin" || e.isBoss) {
      ctx.fillStyle = e.isBoss ? "#fde047" : "#f8fafc";
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(e.x + s * r * 0.45, cy - r * 0.72);
        ctx.lineTo(e.x + s * r * 0.82, cy - r * 1.25);
        ctx.lineTo(e.x + s * r * 0.18, cy - r * 0.88);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Angry glowing eyes facing left
    ctx.fillStyle = e.isBoss ? "#fef08a" : "#ffffff";
    ctx.beginPath();
    ctx.arc(e.x - r * 0.38, cy - r * 0.10, r * 0.20, 0, Math.PI * 2);
    ctx.arc(e.x - r * 0.02, cy - r * 0.10, r * 0.20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(e.x - r * 0.43, cy - r * 0.10, r * 0.10, 0, Math.PI * 2);
    ctx.arc(e.x - r * 0.07, cy - r * 0.10, r * 0.10, 0, Math.PI * 2);
    ctx.fill();

    // Angry eyebrows
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(e.x - r * 0.56, cy - r * 0.34);
    ctx.lineTo(e.x - r * 0.24, cy - r * 0.22);
    ctx.moveTo(e.x + r * 0.16, cy - r * 0.34);
    ctx.lineTo(e.x - r * 0.14, cy - r * 0.22);
    ctx.stroke();

    // HP Bar above enemy
    const bw = e.isBoss ? 58 : 34;
    const bh = e.isBoss ? 6 : 4;
    const bx = e.x - bw / 2;
    const by = cy - r - (e.isBoss ? 18 : 10);
    ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = e.isBoss ? "#f43f5e" : "#ef4444";
    ctx.fillRect(bx, by, bw * Math.max(0, e.hp / e.maxHp), bh);
    ctx.restore();
  }

  // =========================================================================
  // 9. Merge Board Rendering (4x3 Alive Animated Slots + Drag Preview)
  // =========================================================================
  function computeBoardLayout(w, h) {
    const padX = 10;
    const padY = 8;
    const gap = 8;
    const cellW = (w - padX * 2 - gap * (COLS - 1)) / COLS;
    const cellH = (h - padY * 2 - gap * (ROWS - 1)) / ROWS;
    const rects = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        rects.push({
          idx: r * COLS + c,
          x: padX + c * (cellW + gap),
          y: padY + r * (cellH + gap),
          w: cellW,
          h: cellH
        });
      }
    }
    state.slotRects = rects;
    return rects;
  }

  function renderMergeBoard() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = boardCanvas.clientWidth;
    const h = boardCanvas.clientHeight;
    if (w <= 0 || h <= 0) return;
    if (boardCanvas.width !== Math.floor(w * dpr) || boardCanvas.height !== Math.floor(h * dpr)) {
      boardCanvas.width = Math.floor(w * dpr);
      boardCanvas.height = Math.floor(h * dpr);
    }

    const rects = computeBoardLayout(w, h);
    gctx.save();
    gctx.scale(dpr, dpr);
    gctx.clearRect(0, 0, w, h);

    const drag = state.drag;

    for (const rc of rects) {
      const unit = state.slots[rc.idx];
      const isDraggedSource = drag && drag.fromIdx === rc.idx;
      const canMergeHere = drag && !isDraggedSource && unit && unit.lv === drag.lv && unit.lv < MAX_LV;
      const isHover = drag && drag.hoverIdx === rc.idx && !isDraggedSource;

      // Tile socket
      gctx.save();
      gctx.fillStyle = unit && !isDraggedSource ? TIERS[unit.lv].tileBg : "rgba(30, 41, 59, 0.72)";
      gctx.strokeStyle = canMergeHere
        ? "#fde047"
        : isHover
          ? "#38bdf8"
          : unit && !isDraggedSource
            ? TIERS[unit.lv].color + "99"
            : "rgba(148, 163, 184, 0.25)";
      gctx.lineWidth = canMergeHere ? 3.2 : isHover ? 2.5 : 1.5;
      gctx.beginPath();
      gctx.roundRect(rc.x, rc.y, rc.w, rc.h, 12);
      gctx.fill();
      gctx.stroke();

      // Pulsing golden MERGE ring when dragging matching dragon!
      if (canMergeHere) {
        const pulse = 0.45 + 0.45 * Math.sin(state.time * 12);
        gctx.fillStyle = `rgba(250, 204, 21, ${(0.18 * pulse).toFixed(2)})`;
        gctx.fill();
        gctx.font = "900 10px Pretendard, sans-serif";
        gctx.fillStyle = "#fef08a";
        gctx.textAlign = "right";
        gctx.fillText(t().mergeHint, rc.x + rc.w - 6, rc.y + 13);
      }

      if (unit && !isDraggedSource) {
        const tier = TIERS[unit.lv];
        // Deploy charge progress bar along bottom edge of tile
        const frac = 1 - Math.max(0, Math.min(1, unit.deployTimer / tier.deployCd));
        gctx.fillStyle = "rgba(15, 23, 42, 0.55)";
        gctx.fillRect(rc.x + 6, rc.y + rc.h - 6, rc.w - 12, 3.5);
        gctx.fillStyle = tier.color;
        gctx.fillRect(rc.x + 6, rc.y + rc.h - 6, (rc.w - 12) * frac, 3.5);

        // Alive real fal.ai dragon sprite!
        const sz = Math.min(rc.w * 0.84, rc.h * 0.84) * unit.popScale;
        drawDragonSprite(gctx, tier, rc.x + rc.w * 0.5, rc.y + rc.h - 9, sz, unit.anim, state.time, 0);

        // Level pill top-left
        gctx.fillStyle = tier.badgeBg;
        gctx.beginPath();
        gctx.roundRect(rc.x + 4, rc.y + 4, 28, 15, 6);
        gctx.fill();
        gctx.fillStyle = "#ffffff";
        gctx.font = "900 9.5px Pretendard, sans-serif";
        gctx.textAlign = "center";
        gctx.fillText(`Lv.${unit.lv}`, rc.x + 18, rc.y + 14.5);
      }
      gctx.restore();
    }

    // Floating dragged dragon under finger/cursor
    if (drag) {
      const tier = TIERS[drag.lv];
      const sz = 78;
      drawDragonSprite(gctx, tier, drag.x, drag.y + 24, sz, (state.time * 13) % SPRITE_FRAMES, state.time, 0.15);
    }

    gctx.restore();
  }

  // =========================================================================
  // 10. Pointer / Touch Input for 1:1 Smooth Drag-and-Drop Merging
  // =========================================================================
  function getBoardCoords(ev) {
    const rect = boardCanvas.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  }

  function hitSlotIndex(x, y) {
    for (const rc of state.slotRects) {
      if (x >= rc.x && x <= rc.x + rc.w && y >= rc.y && y <= rc.y + rc.h) {
        return rc.idx;
      }
    }
    return -1;
  }

  boardCanvas.addEventListener("pointerdown", (ev) => {
    if (!state.playing || state.gameOver) return;
    sound.unlock();
    const { x, y } = getBoardCoords(ev);
    const idx = hitSlotIndex(x, y);
    if (idx >= 0 && state.slots[idx]) {
      boardCanvas.setPointerCapture(ev.pointerId);
      state.drag = {
        fromIdx: idx,
        lv: state.slots[idx].lv,
        x, y,
        hoverIdx: idx
      };
      sound.play("pop", 0.3, 40, 1.25);
    }
  });

  boardCanvas.addEventListener("pointermove", (ev) => {
    if (!state.drag) return;
    const { x, y } = getBoardCoords(ev);
    state.drag.x = x;
    state.drag.y = y;
    state.drag.hoverIdx = hitSlotIndex(x, y);
  });

  function finishDrag(ev) {
    if (!state.drag) return;
    const { x, y } = getBoardCoords(ev);
    const toIdx = hitSlotIndex(x, y);
    const fromIdx = state.drag.fromIdx;
    state.drag = null;
    if (toIdx >= 0 && toIdx !== fromIdx) {
      tryMergeSlots(fromIdx, toIdx);
    }
  }

  boardCanvas.addEventListener("pointerup", finishDrag);
  boardCanvas.addEventListener("pointercancel", () => { state.drag = null; });

  // =========================================================================
  // 11. HUD, Language, Controls & PWA Install Handler
  // =========================================================================
  function refreshHUD() {
    elWave.textContent = `WAVE ${state.wave}`;
    elGold.textContent = Math.floor(state.gold);
    elCastleTxt.textContent = `${Math.ceil(state.castleHp)}/${state.castleMaxHp}`;
    elCastleFill.style.width = `${Math.max(0, (state.castleHp / state.castleMaxHp) * 100)}%`;

    const boss = state.enemies.find((e) => e.isBoss && e.hp > 0);
    if (boss) {
      elBossBox.classList.remove("hidden");
      elBossName.textContent = t().bossName(state.wave);
      elBossTxt.textContent = `${Math.max(0, Math.ceil(boss.hp))}/${boss.maxHp}`;
      elBossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    } else {
      elBossBox.classList.add("hidden");
    }

    elBestBadge.textContent = `BEST W${state.bestWave}`;
    elBoardTitle.textContent = t().boardTitle;
    elSummonTxt.textContent = t().summon;
    elSummonCost.textContent = summonCost();
    elSummonBtn.disabled = state.gold < summonCost() || state.slots.every((s) => s !== null);

    const pct = Math.min(100, Math.floor(state.rushCharge));
    elRushFill.style.width = `${pct}%`;
    elRushBtn.disabled = pct < 100;
    if (pct >= 100) {
      elRushBtn.classList.add("ready");
      elRushTxt.textContent = t().rushReady;
      elRushPct.textContent = "100% READY!";
    } else {
      elRushBtn.classList.remove("ready");
      elRushTxt.textContent = t().rush;
      elRushPct.textContent = `${pct}%`;
    }

    elSpeedBtn.textContent = `${state.speedMult}×`;
    elSpeedBtn.classList.toggle("active", state.speedMult > 1);
    elLangBtn.textContent = state.lang === "ko" ? "KR" : "VN";
    elSoundBtn.textContent = sound.enabled ? "🔊" : "🔇";
    elInstallTxt.textContent = t().install;

    // Tier progress dots
    elTierStrip.innerHTML = "";
    for (let lv = 1; lv <= MAX_LV; lv++) {
      const d = document.createElement("span");
      d.className = "tier-dot" + (lv <= state.maxUnlockedLv ? " unlocked" : "");
      d.textContent = lv;
      if (lv <= state.maxUnlockedLv) d.style.background = TIERS[lv].badgeBg;
      elTierStrip.appendChild(d);
    }

    // Start overlay strings
    document.getElementById("start-title").textContent = t().startTitle;
    document.getElementById("start-desc").innerHTML = t().startDesc;
    document.getElementById("btn-play").textContent = t().playBtn;
  }

  elSummonBtn.addEventListener("click", summonDragon);
  elRushBtn.addEventListener("click", triggerRush);

  elSpeedBtn.addEventListener("click", () => {
    state.speedMult = state.speedMult === 1 ? 2 : 1;
    refreshHUD();
  });

  elLangBtn.addEventListener("click", () => {
    state.lang = state.lang === "ko" ? "vi" : "ko";
    refreshHUD();
    saveGame();
  });

  elSoundBtn.addEventListener("click", () => {
    sound.toggle();
    refreshHUD();
  });

  document.getElementById("btn-play").addEventListener("click", () => {
    sound.unlock();
    elStartOverlay.classList.add("hidden");
    state.playing = true;
    state.gameOver = false;
    startWave(state.wave);
    // Deploy opening squad right away so user sees real running dragons on second 1!
    for (const s of state.slots) {
      if (s) spawnAllyFromTier(s.lv, false);
    }
    refreshHUD();
  });

  document.getElementById("btn-revive").addEventListener("click", () => {
    elGameoverOverlay.classList.add("hidden");
    state.gameOver = false;
    state.castleHp = state.castleMaxHp;
    state.enemies = [];
    state.rushCharge = 100;
    startWave(state.wave);
    refreshHUD();
  });

  document.getElementById("btn-restart").addEventListener("click", () => {
    elGameoverOverlay.classList.add("hidden");
    state.gameOver = false;
    state.allies = [];
    state.enemies = [];
    state.projectiles = [];
    initFreshBoard();
    startWave(1);
    for (const s of state.slots) if (s) spawnAllyFromTier(s.lv, false);
    refreshHUD();
    saveGame();
  });

  // PWA Service Worker + Install Prompt
  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstall = e;
    elInstallBtn.classList.remove("hidden");
  });
  // Show install button on iOS Safari too so user can easily add to home screen
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (isIOS && !isStandalone) {
    elInstallBtn.classList.remove("hidden");
  }
  elInstallBtn.addEventListener("click", async () => {
    if (deferredInstall) {
      deferredInstall.prompt();
      await deferredInstall.userChoice;
      deferredInstall = null;
      elInstallBtn.classList.add("hidden");
    } else {
      showEvoToast(t().iosInstallHint);
    }
  });
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // =========================================================================
  // 12. Boot & Main 60fps Loop + Debug Hook
  // =========================================================================
  loadAllSprites();
  if (!loadGame()) {
    initFreshBoard();
  }
  refreshHUD();

  let lastTs = performance.now();
  function loop(ts) {
    const rawDt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    updateSimulation(rawDt);
    renderBattlefield();
    renderMergeBoard();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.__KMB_DEBUG__ = {
    state,
    TIERS,
    SPRITES,
    summonDragon,
    tryMergeSlots,
    triggerRush,
    spawnAllyFromTier,
    spawnEnemy,
    startWave,
    refreshHUD
  };
})();
