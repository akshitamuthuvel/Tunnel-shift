(() => {
  "use strict";

  const canvas = document.getElementById("tunnel-canvas");
  const ctx = canvas.getContext("2d");
  const shell = document.getElementById("game-shell");
  const intro = document.getElementById("intro-screen");
  const startButton = document.getElementById("start-button");
  const hud = document.getElementById("game-hud");
  const scorePanel = document.getElementById("score-panel");
  const infiniteHud = document.getElementById("infinite-hud");
  const infiniteStageToast = document.getElementById("infinite-stage-toast");
  const infiniteAchievement = document.getElementById("infinite-achievement");
  const infiniteIntroLayer = document.getElementById("infinite-intro-layer");
  const infiniteIntroBest = document.getElementById("infinite-intro-best");
  const infiniteEnterButton = document.getElementById("infinite-enter-button");
  const infiniteMenuButton = document.getElementById("infinite-menu-button");
  const infiniteGameOverStats = document.getElementById("infinite-game-over-stats");
  const infiniteRecordNotice = document.getElementById("infinite-record-notice");
  const infiniteScoreValue = document.getElementById("infinite-score");
  const infiniteObstaclesValue = document.getElementById("infinite-obstacles");
  const infiniteSwitchesValue = document.getElementById("infinite-switches");
  const infiniteTimeValue = document.getElementById("infinite-time");
  const infiniteStageValue = document.getElementById("infinite-stage");
  const infiniteBestValue = document.getElementById("infinite-best");
  const infiniteLivesValue = document.getElementById("infinite-lives");
  const victoryInfiniteButton = document.getElementById("victory-infinite-button");
  const gameVictoryLayer = document.getElementById("game-victory-layer");
  const victoryScoreDetails = document.getElementById("victory-score-details");
  const victoryViewScoreButton = document.getElementById("victory-view-score");
  const victoryStorageNotice = document.getElementById("victory-storage-notice");
  const ultimatePanel = document.getElementById("ultimate-panel");
  const ultimateSectionLabel = document.getElementById("ultimate-section-label");
  const ultimateSectionNumber = document.getElementById("ultimate-section-number");
  const ultimateObstacleProgress = document.getElementById("ultimate-obstacle-progress");
  const ultimateProgressBar = document.getElementById("ultimate-progress-bar");
  const ultimateProgressFill = document.getElementById("ultimate-progress-fill");
  const ultimateObstacleCount = document.getElementById("ultimate-obstacle-count");
  const ultimateScoreValue = document.getElementById("ultimate-score-value");
  const ultimateLivesValue = document.getElementById("ultimate-lives-value");
  const ultimateSwitchCount = document.getElementById("ultimate-switch-count");
  const scoreValue = document.getElementById("score-value");
  const previousScoreMetric = document.getElementById("previous-score-metric");
  const previousScoreValue = document.getElementById("previous-score-value");
  const lifeCount = document.getElementById("life-count");
  const avoidedCount = document.getElementById("avoided-count");
  const avoidedLabel = document.getElementById("avoided-label");
  const avoidedUnit = document.getElementById("avoided-unit");
  const phaseValue = document.getElementById("phase-value");
  const phaseProgressBar = document.getElementById("phase-progress-bar");
  const phaseProgressFill = document.getElementById("phase-progress-fill");
  const phaseProgressValue = document.getElementById("phase-progress-value");
  const levelProgressBar = document.getElementById("level-progress-bar");
  const levelProgressFill = document.getElementById("level-progress-fill");
  const levelProgressValue = document.getElementById("level-progress-value");
  const levelProgress = document.getElementById("level-progress");
  const speedIndicator = document.getElementById("speed-indicator");
  const speedValue = document.getElementById("speed-value");
  const challengeBanner = document.getElementById("challenge-banner");
  const advancedModeLabel = document.getElementById("advanced-mode-label");
  const level2IntroLayer = document.getElementById("level2-intro-layer");
  const level2IntroContinue = document.getElementById("level2-intro-continue");
  const level2IntroScore = document.getElementById("level2-intro-score");
  const level2IntroProgress = document.getElementById("level2-intro-progress");
  const levelCompleteLayer = document.getElementById("level-complete-layer");
  const level2Button = document.getElementById("level2-button");
  const introStorageNotice = document.getElementById("intro-storage-notice");
  const completionNotice = document.getElementById("completion-notice");
  const hudStatus = document.getElementById("hud-status");
  const challengeAlert = document.getElementById("challenge-alert");
  const challengeAlertText = document.getElementById("challenge-alert-text");
  const challengeReward = document.getElementById("challenge-reward");
  const hazardZoneAlert = document.getElementById("hazard-zone-alert");
  const hazardZoneLabel = document.getElementById("hazard-zone-label");
  const hazardZoneCountdown = document.getElementById("hazard-zone-countdown");
  const hazardZoneHint = document.getElementById("hazard-zone-hint");
  const comboAlert = document.getElementById("combo-alert");
  const comboIndicator = document.getElementById("combo-indicator");
  const comboIndicatorMultiplier = document.getElementById("combo-indicator-multiplier");
  const comboIndicatorStreak = document.getElementById("combo-indicator-streak");
  const precisionScoreMetric = document.getElementById("precision-score-metric");
  const precisionScoreValue = document.getElementById("precision-score-value");
  const precisionPanel = document.getElementById("precision-panel");
  const precisionSafeLane = document.getElementById("precision-safe-lane");
  const precisionSignal = document.getElementById("precision-signal");
  const precisionHint = document.getElementById("precision-hint");
  const precisionTrack = document.getElementById("precision-track");
  const precisionFill = document.getElementById("precision-fill");
  const sequenceAlert = document.getElementById("sequence-alert");
  const targetTracker = document.getElementById("target-tracker");
  const targetSequenceValue = document.getElementById("target-sequence-value");
  const targetSafeRoute = document.getElementById("target-safe-route");
  const targetLaneIndicators = Array.from(document.querySelectorAll(".target-lane-indicator"));
  const laneMarkers = Array.from(document.querySelectorAll(".lane-tag"));
  const orientationPanel = document.getElementById("orientation-panel");
  const tutorialLanes = document.getElementById("tutorial-lanes");
  const tutorialContinue = document.getElementById("tutorial-continue");
  const tutorialArrowGlyph = document.getElementById("tutorial-arrow-glyph");
  const tutorialStep = document.getElementById("tutorial-step");
  const tutorialFeedback = document.getElementById("tutorial-feedback");
  const laneStates = Array.from(document.querySelectorAll(".lane-state"));
  const velocityReadout = document.getElementById("velocity-readout");
  const modalLayer = document.getElementById("modal-layer");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");
  const gameOverLayer = document.getElementById("game-over-layer");
  const levelTarget = 66;
  const progressStorageKey = "tunnelShift.progress";
  const infiniteBestStorageKey = "tunnelShift.infiniteBest";
  const infiniteAchievementMilestones = new Map([
    [10, "BEGINNER SURVIVOR"],
    [25, "TUNNEL EXPLORER"],
    [50, "SPEED MASTER"],
    [100, "ULTIMATE SURVIVOR"]
  ]);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const random = (min, max) => min + Math.random() * (max - min);
  const obstaclePattern = ["block", "cube", "barrier", "barrier-pair", "cube", "barrier", "block", "barrier-pair"];
  const levelTwoObstaclePattern = [
    "tall-barrier", "moving-barrier-slow", "cube", "energy-wall", "barrier-pair", "moving-barrier-reversing",
    "wide-block", "energy-wall", "tall-barrier", "moving-barrier-slow", "barrier", "moving-barrier-reversing"
  ];
  const fastSwitchObstaclePattern = [
    "moving-barrier-reversing", "wide-block", "moving-barrier-slow", "barrier-pair",
    "moving-barrier-reversing", "energy-wall", "moving-barrier-slow", "tall-barrier"
  ];
  const precisionObstaclePattern = [
    "barrier", "moving-barrier-reversing", "barrier-pair", "moving-barrier-slow",
    "cube", "energy-wall", "moving-barrier-reversing", "block",
    "tall-barrier", "moving-barrier-slow", "wide-block", "barrier-pair"
  ];
  const precisionSpawnIntervals = [1320, 1080, 1260, 1040, 1380, 1120, 1300, 1060];
  const ultimateStart = 42;
  const ultimateSectionSize = 6;
  const ultimateTarget = 30;
  const laterLevelTwoPhaseCount = 11;
  const laterLevelTwoPhaseSize = 4;
  const phase19Start = ultimateStart + ultimateTarget + laterLevelTwoPhaseCount * laterLevelTwoPhaseSize;
  const phase19Target = 8;
  const phase20Start = phase19Start + phase19Target;
  const phase20Target = 8;
  const levelTwoCompletionTarget = phase20Start + phase20Target;
  const ultimateSections = [
    {
      key: "static",
      label: "SECTION A · STATIC BARRIER TEST",
      pattern: ["barrier", "cube", "block", "wide-block", "energy-wall", "barrier-pair", "block", "cube"],
      spawnIntervals: [1260, 1190, 1320, 1160, 1250, 1210, 1300, 1180],
      background: ["#102b52", "#0c1839"],
      glow: ["rgba(38, 206, 255, .16)", "rgba(54, 117, 255, .1)"],
      hues: [188, 215, 198, 226],
      wallColors: ["#4deeff", "#438bff", "#83e7ff", "#547dff"],
      particleTints: ["74, 236, 255", "74, 145, 255", "180, 214, 255"],
      streakColors: ["rgba(87, 240, 255, .52)", "rgba(91, 147, 255, .48)"]
    },
    {
      key: "moving",
      label: "SECTION B · MOVING HAZARD TEST",
      pattern: ["moving-barrier-slow", "moving-barrier-reversing", "barrier", "moving-barrier-reversing", "moving-barrier-slow", "tall-barrier", "moving-barrier-reversing", "wide-block"],
      spawnIntervals: [1160, 1120, 1080, 1050, 1100, 1020, 1060, 1000],
      background: ["#261344", "#11143b"],
      glow: ["rgba(174, 76, 255, .18)", "rgba(255, 66, 207, .1)"],
      hues: [274, 316, 255, 222],
      wallColors: ["#b977ff", "#ff62d8", "#857bff", "#48ceff"],
      particleTints: ["193, 113, 255", "255, 91, 217", "109, 140, 255"],
      streakColors: ["rgba(187, 110, 255, .55)", "rgba(255, 88, 216, .5)"]
    },
    {
      key: "targets",
      label: "SECTION C · DUAL TARGET TEST",
      pattern: ["barrier-pair", "energy-wall", "cube", "moving-barrier-reversing", "tall-barrier", "moving-barrier-slow", "wide-block", "barrier-pair"],
      spawnIntervals: [1080, 1040, 1010, 980, 1020, 960, 990, 950],
      background: ["#0b3049", "#1a1747"],
      glow: ["rgba(40, 236, 255, .18)", "rgba(156, 80, 255, .12)"],
      hues: [184, 268, 210, 302],
      wallColors: ["#50eeff", "#b07aff", "#438bff", "#ff65d5"],
      particleTints: ["78, 239, 255", "174, 120, 255", "255, 103, 217"],
      streakColors: ["rgba(68, 238, 255, .56)", "rgba(194, 109, 255, .5)"]
    },
    {
      key: "danger",
      label: "SECTION D · DYNAMIC DANGER TEST",
      pattern: ["moving-barrier-reversing", "energy-wall", "barrier-pair", "moving-barrier-slow", "wide-block", "moving-barrier-reversing", "tall-barrier", "barrier"],
      spawnIntervals: [1020, 980, 960, 930, 960, 910, 940, 900],
      background: ["#351b23", "#211331"],
      glow: ["rgba(255, 91, 47, .2)", "rgba(255, 53, 119, .12)"],
      hues: [22, 350, 8, 320],
      wallColors: ["#ff8b45", "#ff465c", "#ffbd55", "#ec58bd"],
      particleTints: ["255, 133, 69", "255, 72, 94", "255, 190, 92"],
      streakColors: ["rgba(255, 131, 69, .58)", "rgba(255, 66, 101, .5)"]
    },
    {
      key: "survival",
      label: "SECTION E · FINAL SURVIVAL TEST",
      pattern: ["moving-barrier-reversing", "wide-block", "barrier-pair", "energy-wall", "moving-barrier-slow", "tall-barrier", "cube", "moving-barrier-reversing", "block", "barrier-pair"],
      spawnIntervals: [960, 920, 900, 880, 910, 860, 890, 840],
      background: ["#32123c", "#101d43"],
      glow: ["rgba(255, 65, 195, .19)", "rgba(52, 198, 255, .14)"],
      hues: [318, 190, 272, 228],
      wallColors: ["#ff5fd0", "#49e9ff", "#a778ff", "#478fff"],
      particleTints: ["255, 94, 210", "78, 229, 255", "170, 116, 255"],
      streakColors: ["rgba(255, 83, 207, .58)", "rgba(73, 226, 255, .56)"]
    }
  ];
  const combinedChallengeObstaclePattern = [
    "block", "moving-barrier-reversing", "cube", "barrier-pair",
    "energy-wall", "moving-barrier-slow", "wide-block", "barrier",
    "tall-barrier", "moving-barrier-reversing", "cube", "energy-wall",
    "barrier-pair", "moving-barrier-slow", "block", "wide-block"
  ];
  const phase19ObstaclePattern = [
    "moving-barrier-reversing", "barrier-pair", "energy-wall", "moving-barrier-slow",
    "wide-block", "cube", "tall-barrier", "moving-barrier-reversing", "block", "barrier-pair"
  ];
  const phase19SpawnIntervals = [900, 860, 880, 820, 850, 800, 830, 780];
  const phase20ObstaclePattern = [
    "barrier-pair", "moving-barrier-reversing", "energy-wall", "wide-block",
    "moving-barrier-slow", "tall-barrier", "moving-barrier-reversing", "energy-wall"
  ];
  const phase20SpawnIntervals = [850, 830, 810, 790, 820, 780, 800, 760];
  const infiniteStaticPattern = ["barrier", "cube", "block", "tall-barrier"];
  const infiniteMovingPattern = ["moving-barrier-slow", "barrier", "moving-barrier-reversing", "cube"];
  const infiniteMixedPattern = [
    "barrier", "moving-barrier-slow", "barrier-pair", "energy-wall",
    "moving-barrier-reversing", "wide-block", "cube", "tall-barrier"
  ];
  const infiniteObstacleKinds = [
    "barrier", "cube", "block", "tall-barrier", "wide-block", "barrier-pair",
    "energy-wall", "moving-barrier-slow", "moving-barrier-reversing"
  ];
  const infiniteThemes = [
    {
      background: ["#09264c", "#081432"],
      glow: ["rgba(33, 166, 255, .22)", "rgba(36, 221, 255, .12)"],
      hues: [190, 211, 224, 202],
      wallColors: ["#42cfff", "#50f4ff", "#507dff", "#83dcff"],
      particleTints: ["70, 203, 255", "74, 236, 255", "88, 140, 255"],
      streakColors: ["rgba(65, 225, 255, .58)", "rgba(69, 134, 255, .52)"]
    },
    {
      background: ["#28104a", "#11163c"],
      glow: ["rgba(179, 66, 255, .2)", "rgba(255, 68, 208, .12)"],
      hues: [274, 302, 322, 250],
      wallColors: ["#b56bff", "#ff5fd6", "#7d80ff", "#d179ff"],
      particleTints: ["181, 91, 255", "255, 82, 212", "115, 128, 255"],
      streakColors: ["rgba(183, 91, 255, .58)", "rgba(255, 81, 212, .52)"]
    },
    {
      background: ["#371a24", "#1a1230"],
      glow: ["rgba(255, 95, 55, .19)", "rgba(255, 54, 117, .12)"],
      hues: [12, 340, 26, 355],
      wallColors: ["#ff9149", "#ff4f63", "#ffc058", "#f06aa7"],
      particleTints: ["255, 130, 62", "255, 73, 91", "255, 190, 82"],
      streakColors: ["rgba(255, 125, 62, .59)", "rgba(255, 68, 105, .52)"]
    }
  ];
  const infiniteGoldTheme = {
    background: ["#49361a", "#231631"],
    glow: ["rgba(255, 210, 78, .23)", "rgba(255, 142, 49, .15)"],
    hues: [42, 28, 54, 340],
    wallColors: ["#ffe36f", "#ffad45", "#ff77cd", "#77eaff"],
    particleTints: ["255, 219, 94", "255, 145, 57", "255, 116, 218"],
    streakColors: ["rgba(255, 222, 93, .6)", "rgba(255, 132, 59, .54)"]
  };
  const particleTints = ["94, 238, 255", "168, 126, 255", "255, 112, 224"];
  const phaseSpacing = [
    { min: 2050, max: 2450 },
    { min: 1750, max: 2100 },
    { min: 1400, max: 1750 }
  ];
  const levelTwoSpacing = [
    { min: 1700, max: 1900 },
    { min: 1400, max: 1600 },
    { min: 1200, max: 1350 },
    { min: 1080, max: 1220 },
    { min: 960, max: 1260 },
    { min: 930, max: 1200 },
    { min: 900, max: 1140 }
  ];

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let lastTime = 0;
  let elapsed = 0;
  let state = "intro";
  let activeLevel = 1;
  let levelTwoUnlocked = false;
  let infiniteUnlocked = false;
  let infiniteSurvival = false;
  let previousLevelOneScore = null;
  let previousLevelOneResult = null;
  let level2IntroRemaining = 0;
  let playerEntranceProgress = 1;
  let lane = 0;
  let visualLane = 0;
  let laneTransition = null;
  let laneTwoExplored = false;
  let laneOneReturned = false;
  let score = 0;
  let lives = 3;
  let successfulLaneSwitches = 0;
  let speed = 0.00026;
  let spawnClock = 0;
  let obstaclesAvoided = 0;
  let nextObstacleLane = 0;
  let obstaclePatternIndex = 0;
  let nextSpawnDelay = 0;
  let challengeAlertRemaining = 0;
  let currentPhase = 1;
  let consecutiveAvoidances = 0;
  let infiniteSurvivalMs = 0;
  let infiniteStage = 1;
  let infiniteHighestCombo = 0;
  let infiniteBestScore = 0;
  let infiniteGoldenRemaining = 0;
  let infiniteStageToastRemaining = 0;
  const infiniteAchievementsShown = new Set();
  let comboToastRemaining = 0;
  let precisionScore = 0;
  let precisionTarget = null;
  let sequenceToastRemaining = 0;
  let speedAnimationTimer = 0;
  let obstacles = [];
  let targetSequences = new Map();
  let targetTrackerKey = "";
  let hazardZone = null;
  let hazardZoneCycle = 0;
  let nextHazardZoneAt = 4;
  let soundEnabled = false;
  let audioContext = null;
  let ultimateMusicTimer = 0;
  let ultimateMusicStep = 0;
  let mutedMusic = false;
  let difficulty = "normal";
  let stars = [];
  let particles = [];
  let confettiPieces = [];

  function resize() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    stars = Array.from({ length: Math.max(50, Math.floor(width * height / 8500)) }, () => ({
      x: random(0, width), y: random(0, height), radius: random(.35, 1.4),
      phase: random(0, Math.PI * 2), speed: random(.4, 1.5)
    }));
    particles = Array.from({ length: 52 }, () => ({
      x: random(0, width), y: random(0, height), size: random(.7, 2.4),
      depth: random(.2, 1), phase: random(0, Math.PI * 2)
    }));
    if (state === "completed") createVictoryConfetti();
  }

  function roundedRectPath(x, y, w, h, radius) {
    const r = Math.min(radius, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawBackground(now, dt) {
    ctx.clearRect(0, 0, width, height);
    const centerX = width * .5;
    const centerY = height * .48;
    const minSide = Math.min(width, height);
    const ultimateSectionIndex = getUltimateSectionIndex();
    const infiniteTheme = infiniteSurvival || state === "infiniteReady" ? getInfiniteTheme() : null;
    const tunnelTheme = infiniteTheme || (ultimateSectionIndex >= 0 ? ultimateSections[ultimateSectionIndex] : null);
    if (state === "completed") {
      drawCompletionBackground(now, dt);
      return;
    }
    const bg = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * .75);
    const advanced = activeLevel === 2 && state !== "intro" && state !== "completed";
    const activeRun = state === "playing" || state === "level2Intro";
    bg.addColorStop(0, tunnelTheme ? tunnelTheme.background[0] : advanced ? "#17123c" : "#17142f");
    bg.addColorStop(.38, tunnelTheme ? tunnelTheme.background[1] : advanced ? "#101744" : "#0c1028");
    bg.addColorStop(1, advanced ? "#09091c" : "#060611");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(centerX, centerY, minSide * .02, centerX, centerY, minSide * .72);
    glow.addColorStop(0, tunnelTheme ? tunnelTheme.glow[0] : "rgba(100, 67, 195, .14)");
    glow.addColorStop(.48, tunnelTheme ? tunnelTheme.glow[1] : "rgba(15, 138, 187, .08)");
    glow.addColorStop(1, "rgba(193, 46, 206, .04)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (const star of stars) {
      const twinkle = .35 + (Math.sin(now * .001 * star.speed + star.phase) + 1) * .32;
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = star.phase > 3 ? "#78eaff" : "#e6c8ff";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const particle of particles) {
      const particleSpeed = .012 + (activeRun ? speed * (tunnelTheme ? 32 : 24) : 0);
      const drift = (now * particleSpeed * particle.depth + particle.phase * 30) % (height + 40);
      const pY = (particle.y + drift) % (height + 40) - 20;
      const pX = particle.x + Math.sin(now * .0007 + particle.phase) * 18;
      const alpha = (advanced ? .23 + .5 * particle.depth : .18 + .44 * particle.depth)
        + (tunnelTheme ? .1 : 0);
      const tints = tunnelTheme ? tunnelTheme.particleTints : particleTints;
      const tint = tints[Math.floor((now * .001 + particle.phase) % tints.length)];
      ctx.fillStyle = `rgba(${tint}, ${alpha})`;
      ctx.shadowColor = `rgb(${tint})`;
      ctx.shadowBlur = particle.size * (advanced ? 8 : 5);
      ctx.beginPath();
      ctx.arc(pX, pY, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    const tunnelInset = minSide * .055;
    const maxW = Math.min(width * .86, minSide * 1.12);
    const maxH = Math.min(height * .85, minSide * 1.02);
    const aspect = maxW / maxH;
    const count = advanced ? 19 : 15;
    const tunnelSpeed = activeRun ? speed : state === "tutorial" ? .000035 : .00017;
    const phase = (elapsed * tunnelSpeed) % 1;
    const advancedHues = tunnelTheme ? tunnelTheme.hues : [190, 216, 267, 315];
    for (let i = count - 1; i >= 0; i--) {
      const z = ((i / count + phase) % 1);
      const depth = .035 + z * .965;
      const curve = Math.pow(depth, 1.5);
      const boxW = tunnelInset * 1.5 + maxW * curve;
      const boxH = boxW / aspect;
      const y = centerY + Math.sin(elapsed * .00045 + z * 4) * depth * 8;
      const alpha = .12 + depth * .62;
      const hue = advanced
        ? advancedHues[(i + Math.floor(elapsed * .00025)) % advancedHues.length] + Math.sin(i + elapsed * .0005) * 5
        : 184 + Math.sin(i * .49 + elapsed * .0002) * 54;
      ctx.strokeStyle = `hsla(${hue}, 95%, ${55 + depth * 16}%, ${alpha})`;
      ctx.lineWidth = .7 + depth * 2.2;
      ctx.shadowColor = i % 3 === 0 ? "#cf4dff" : "#43eaff";
      ctx.shadowBlur = depth * 15;
      roundedRectPath(centerX - boxW / 2, y - boxH / 2, boxW, boxH, 10 + depth * 32);
      ctx.stroke();
      if (i % 3 === 0) {
        ctx.strokeStyle = `rgba(250, 87, 220, ${alpha * .36})`;
        ctx.lineWidth = 1;
        roundedRectPath(centerX - boxW / 2 - 5, y - boxH / 2 - 3, boxW + 10, boxH + 6, 14 + depth * 32);
        ctx.stroke();
      }
    }
    ctx.shadowBlur = 0;
    if (advanced) drawAdvancedTunnelEffects(centerX, centerY, minSide, now, maxW, maxH, tunnelInset, phase, tunnelTheme);

    const streakCount = activeRun ? (advanced ? 34 + (tunnelTheme ? 10 : 0) : 22) : state === "tutorial" ? 3 : 13;
    const speedRatio = activeRun ? speed / .00021 : 1;
    const activeStreakCount = activeRun ? Math.min(46, streakCount + Math.floor(Math.max(0, speedRatio - 1) * 12)) : streakCount;
    for (let i = 0; i < activeStreakCount; i++) {
      const angle = (i / activeStreakCount) * Math.PI * 2;
      const speedFactor = activeRun ? 1.7 * speedRatio : state === "tutorial" ? .12 : .75;
      const progress = ((elapsed * speedFactor * .00042 + i * .137) % 1);
      const start = minSide * (.12 + progress * .07);
      const end = start + 10 + progress * (activeRun ? 140 * speedRatio : 75);
      const x1 = centerX + Math.cos(angle) * start;
      const y1 = centerY + Math.sin(angle) * start;
      const x2 = centerX + Math.cos(angle) * end;
      const y2 = centerY + Math.sin(angle) * end;
      const streakGradient = ctx.createLinearGradient(x1, y1, x2, y2);
      streakGradient.addColorStop(0, "rgba(111, 240, 255, 0)");
      streakGradient.addColorStop(1, tunnelTheme
        ? tunnelTheme.streakColors[i % 4 === 0 ? 1 : 0]
        : i % 4 === 0 ? "rgba(250, 86, 223, .46)" : "rgba(85, 227, 255, .4)");
      ctx.strokeStyle = streakGradient;
      ctx.lineWidth = i % 3 === 0 ? 1.5 : .8;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    if (state === "tutorial" || state === "playing" || state === "level2Intro" || state === "infiniteReady") {
      drawLaneGuides(centerX, centerY, minSide);
      if (state === "playing") {
        drawHazardZone(centerX, minSide, now);
        drawObstacles(centerX, centerY, minSide);
      }
      drawPlayer(centerX, minSide);
    }
    ctx.globalAlpha = 1;
  }

  function drawAdvancedTunnelEffects(centerX, centerY, minSide, now, maxW, maxH, tunnelInset, phase, theme) {
    const wallColors = theme ? theme.wallColors : ["#4deeff", "#438bff", "#aa77ff", "#ff5bd8"];
    ctx.save();
    for (const side of [-1, 1]) {
      for (let index = 0; index < 9; index++) {
        const progress = (index / 9 + phase * 1.3 + (side > 0 ? .12 : 0)) % 1;
        const depth = .04 + progress * .96;
        const curve = Math.pow(depth, 1.5);
        const wallWidth = tunnelInset * 1.5 + maxW * curve;
        const panelWidth = 7 + depth * 25;
        const panelHeight = 8 + depth * 38;
        const panelX = centerX + side * (wallWidth / 2 - panelWidth * .4);
        const panelY = centerY + (progress - .5) * maxH * .84
          + Math.sin(elapsed * .00055 + progress * 7) * depth * 11;
        const color = wallColors[(index + (side > 0 ? 1 : 0)) % wallColors.length];
        ctx.shadowColor = color;
        ctx.shadowBlur = 7 + depth * 18;
        roundedRectPath(panelX - panelWidth / 2, panelY - panelHeight / 2, panelWidth, panelHeight, 3 + depth * 4);
        ctx.fillStyle = `rgba(9, 17, 47, ${.55 + depth * .25})`;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.globalAlpha = .25 + depth * .65;
        ctx.lineWidth = .7 + depth * 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(228, 249, 255, .46)";
        ctx.lineWidth = .7;
        ctx.beginPath();
        ctx.moveTo(panelX - panelWidth * .24, panelY);
        ctx.lineTo(panelX + panelWidth * .24, panelY);
        ctx.stroke();
      }
    }

    for (let index = 0; index < 22; index++) {
      const progress = (now * (.000025 + speed * .012) + index * .047) % 1;
      const side = index % 2 === 0 ? -1 : 1;
      const x = centerX + side * minSide * (.12 + progress * .46);
      const y = centerY + (progress - .5) * maxH * 1.28;
      const radius = .8 + progress * 2.2;
      const color = wallColors[index % wallColors.length];
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 7 + progress * 10;
      ctx.globalAlpha = .35 + progress * .55;
      ctx.beginPath();
      ctx.arc(x + Math.sin(now * .001 + index) * 8, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  function createVictoryConfetti() {
    const colors = ["#6ef6ff", "#aa86ff", "#ff79dd", "#5c92ff", "#ffe893", "#ffb84d", "#fff4b0"];
    confettiPieces = Array.from({ length: 150 }, () => ({
      x: random(0, width),
      y: random(-height, height),
      size: random(3, 8),
      speed: random(.06, .2),
      drift: random(-.045, .045),
      rotation: random(0, Math.PI * 2),
      spin: random(-.008, .008),
      color: colors[Math.floor(random(0, colors.length))]
    }));
  }

  function drawCompletionBackground(now, dt) {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#21104d");
    gradient.addColorStop(.28, "#123a72");
    gradient.addColorStop(.56, "#4a1b72");
    gradient.addColorStop(.82, "#7a285e");
    gradient.addColorStop(1, "#102d63");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    const glowX = width * (.5 + Math.sin(now * .00022) * .13);
    const glow = ctx.createRadialGradient(glowX, height * .42, 0, glowX, height * .42, Math.max(width, height) * .68);
    glow.addColorStop(0, "rgba(70, 235, 255, .24)");
    glow.addColorStop(.38, "rgba(170, 86, 255, .16)");
    glow.addColorStop(.74, "rgba(255, 75, 211, .13)");
    glow.addColorStop(1, "rgba(15, 20, 66, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (const star of stars) {
      ctx.globalAlpha = .35 + (Math.sin(now * .0014 * star.speed + star.phase) + 1) * .32;
      ctx.fillStyle = star.phase > 3 ? "#91f7ff" : "#f1d4ff";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius * 1.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const particle of particles) {
      const drift = (now * .022 * particle.depth + particle.phase * 30) % (height + 40);
      const y = (particle.y + drift) % (height + 40) - 20;
      const x = particle.x + Math.sin(now * .0009 + particle.phase) * 24;
      const tint = particleTints[Math.floor((now * .0015 + particle.phase) % particleTints.length)];
      ctx.fillStyle = `rgba(${tint}, ${.25 + .5 * particle.depth})`;
      ctx.shadowColor = `rgb(${tint})`;
      ctx.shadowBlur = particle.size * 7;
      ctx.beginPath();
      ctx.arc(x, y, particle.size * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    if (!confettiPieces.length) createVictoryConfetti();
    for (const piece of confettiPieces) {
      piece.x += piece.drift * dt;
      piece.y += piece.speed * dt;
      piece.rotation += piece.spin * dt;
      if (piece.y > height + 12) {
        piece.y = -12;
        piece.x = random(0, width);
      }
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rotation);
      ctx.fillStyle = piece.color;
      ctx.shadowColor = piece.color;
      ctx.shadowBlur = 9;
      ctx.fillRect(-piece.size / 2, -piece.size * .8, piece.size, piece.size * 1.6);
      ctx.restore();
    }
    const fireworkColors = ["#ffdc76", "#6ef6ff", "#ff79dd"];
    for (let burstIndex = 0; burstIndex < fireworkColors.length; burstIndex += 1) {
      const progress = (now * .00012 + burstIndex / fireworkColors.length) % 1;
      if (progress > .82) continue;
      const radius = progress * Math.min(width, height) * .16;
      const x = width * (.2 + burstIndex * .3) + Math.sin(now * .0004 + burstIndex) * 22;
      const y = height * (.2 + (burstIndex % 2) * .15);
      ctx.save();
      ctx.globalAlpha = (1 - progress / .82) * .8;
      ctx.strokeStyle = fireworkColors[burstIndex];
      ctx.shadowColor = fireworkColors[burstIndex];
      ctx.shadowBlur = 12;
      ctx.lineWidth = 1.5;
      for (let ray = 0; ray < 14; ray += 1) {
        const angle = (Math.PI * 2 * ray) / 14 + now * .00015;
        const inner = radius * .35;
        const outer = radius * (ray % 2 ? .82 : 1);
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
        ctx.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.shadowBlur = 0;
  }

  function laneX(index, y, centerX) {
    const totalLaneWidth = Math.min(width * .64, 680) * (y / height);
    return centerX + (index - .5) * .5 * totalLaneWidth;
  }

  function isMovingBarrier(obstacle) {
    return obstacle.kind === "moving-barrier-slow" || obstacle.kind === "moving-barrier-reversing";
  }

  function drawLaneGuides(centerX, centerY, minSide) {
    const horizonY = centerY + height * .035;
    const foregroundY = height * .97;
    const laneWidth = Math.min(width * .64, 680);
    const advanced = activeLevel === 2;
    const activeRun = state === "playing" || state === "level2Intro";
    ctx.save();
    ctx.lineWidth = Math.max(advanced ? 1.8 : 1, minSide / (advanced ? 470 : 700));
    ctx.shadowColor = advanced ? "#8f6fff" : "#4deeff";
    ctx.shadowBlur = advanced ? 21 : 12;

    for (const boundary of [-.5, 0, .5]) {
      const laneGlow = advanced ? "81, 247, 255" : "80, 227, 255";
      const gradient = ctx.createLinearGradient(0, horizonY, 0, foregroundY);
      gradient.addColorStop(0, `rgba(${laneGlow}, ${advanced ? .12 : .05})`);
      gradient.addColorStop(.52, `rgba(${laneGlow}, ${advanced ? .48 : boundary === 0 ? .3 : .25})`);
      gradient.addColorStop(1, `rgba(${laneGlow}, ${advanced ? .95 : boundary === 0 ? .8 : .67})`);
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(centerX + boundary * laneWidth * .12, horizonY);
      ctx.lineTo(centerX + boundary * laneWidth, foregroundY);
      ctx.stroke();
    }

    const rungPhase = (elapsed * (activeRun ? speed : state === "tutorial" ? .000025 : .00014)) % 1;
    for (let index = 0; index < 6; index++) {
      const progress = (index / 6 + rungPhase) % 1;
      const perspective = progress * progress;
      const y = horizonY + (foregroundY - horizonY) * perspective;
      const halfWidth = laneWidth * (.12 + perspective * .38);
      ctx.strokeStyle = advanced
        ? `rgba(${index % 2 ? "197, 128, 255" : "80, 230, 255"}, ${.1 + perspective * .22})`
        : `rgba(91, 223, 255, ${.06 + perspective * .14})`;
      ctx.lineWidth = (advanced ? 1.1 : .7) + perspective;
      ctx.shadowBlur = advanced ? 8 * perspective : 0;
      ctx.beginPath();
      ctx.moveTo(centerX - halfWidth, y);
      ctx.lineTo(centerX + halfWidth, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHazardZone(centerX, minSide, now) {
    if (!hazardZone || activeLevel !== 2) return;
    const approach = hazardZone.phase === "warning"
      ? 1 - hazardZone.remaining / hazardZone.warningDuration : 1;
    const zoneY = hazardZone.phase === "warning"
      ? height * (.56 + .21 * Math.max(0, Math.min(1, approach)))
      : height * .79;
    const laneSpan = Math.min(width * .64, 680) * (zoneY / height) * .5;
    const zoneX = laneX(hazardZone.lane, zoneY, centerX);
    const zoneWidth = laneSpan * .9;
    const zoneHeight = Math.max(16, Math.min(42, minSide * .07)) * (.65 + approach * .35);
    const flash = .5 + Math.sin(now * (hazardZone.phase === "active" ? .025 : .012)) * .5;
    ctx.save();
    ctx.shadowBlur = hazardZone.phase === "active" ? 22 : 12;
    if (hazardZone.phase === "active") {
      ctx.shadowColor = "#ff8c35";
      roundedRectPath(zoneX - zoneWidth / 2, zoneY - zoneHeight / 2, zoneWidth, zoneHeight, 5);
      ctx.fillStyle = `rgba(255, 115, 34, ${.34 + flash * .24})`;
      ctx.strokeStyle = `rgba(255, ${158 + Math.floor(flash * 65)}, 62, .98)`;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.save();
      roundedRectPath(zoneX - zoneWidth / 2, zoneY - zoneHeight / 2, zoneWidth, zoneHeight, 5);
      ctx.clip();
      ctx.strokeStyle = `rgba(255, 213, 112, ${.34 + flash * .3})`;
      ctx.lineWidth = 3;
      for (let stripeX = zoneX - zoneWidth; stripeX < zoneX + zoneWidth; stripeX += 16) {
        ctx.beginPath();
        ctx.moveTo(stripeX + (now * .08) % 16, zoneY + zoneHeight / 2);
        ctx.lineTo(stripeX + zoneHeight + (now * .08) % 16, zoneY - zoneHeight / 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (hazardZone.phase === "warning") {
      ctx.shadowColor = "#ff9a3e";
      roundedRectPath(zoneX - zoneWidth / 2, zoneY - zoneHeight / 2, zoneWidth, zoneHeight, 5);
      ctx.fillStyle = `rgba(255, 107, 39, ${.1 + flash * .12})`;
      ctx.strokeStyle = `rgba(255, 174, 76, ${.45 + flash * .42})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.lineDashOffset = -now * .025;
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.shadowColor = "#57ffd0";
      roundedRectPath(zoneX - zoneWidth / 2, zoneY - zoneHeight / 2, zoneWidth, zoneHeight, 5);
      ctx.fillStyle = "rgba(70, 255, 195, .09)";
      ctx.strokeStyle = "rgba(105, 255, 213, .38)";
      ctx.lineWidth = 1.5;
      ctx.fill();
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = hazardZone.phase === "safe" ? "rgba(155, 255, 224, .78)" : "#fff0d4";
    ctx.shadowColor = hazardZone.phase === "safe" ? "#57ffd0" : "#ff9b40";
    ctx.shadowBlur = 8;
    ctx.font = "700 7px Orbitron, sans-serif";
    ctx.fillText(
      hazardZone.phase === "safe" ? "SAFE WINDOW" : `LANE ${hazardZone.lane + 1} // ${hazardZone.phase === "active" ? "ACTIVE" : "WARNING"}`,
      zoneX,
      zoneY - zoneHeight / 2 - 7
    );
    ctx.restore();
  }

  function getObstacleBounds(obstacle, centerX, centerY, minSide) {
    const playerY = height * .79;
    const y = centerY + (playerY - centerY) * obstacle.progress;
    let x = laneX(obstacle.lane, y, centerX);
    const scale = Math.min(1, minSide / 650);
    if (obstacle.kind) {
      const laneSpan = Math.min(width * .64, 680) * (y / height) * .5;
      if (isMovingBarrier(obstacle)) x += (obstacle.lateralOffset || 0) * laneSpan;
      const isBarrier = obstacle.kind === "barrier" || obstacle.kind === "barrier-pair";
      const obstacleWidth = obstacle.kind === "cube"
        ? Math.max(16, laneSpan * (.34 + obstacle.progress * .22))
        : isMovingBarrier(obstacle)
          ? laneSpan * .48
          : obstacle.kind === "tall-barrier"
            ? laneSpan * (.42 + obstacle.progress * .04)
            : laneSpan * (obstacle.kind === "wide-block" ? .9 : obstacle.kind === "energy-wall" ? .94 : isBarrier ? .9 : .76);
      const obstacleHeight = obstacle.kind === "cube"
        ? obstacleWidth
        : isMovingBarrier(obstacle)
          ? (18 + obstacle.progress * 22) * scale
          : obstacle.kind === "tall-barrier"
            ? (42 + obstacle.progress * 42) * scale
            : obstacle.kind === "wide-block"
              ? (21 + obstacle.progress * 26) * scale
              : obstacle.kind === "energy-wall"
                ? (25 + obstacle.progress * 30) * scale
                : (isBarrier ? 16 + obstacle.progress * 24 : 12 + obstacle.progress * 22)
                  * scale * (obstacle.kind === "barrier-pair" ? 2.4 : 1);
      return {
        x, y, width: obstacleWidth, height: obstacleHeight,
        left: x - obstacleWidth / 2, right: x + obstacleWidth / 2,
        top: y - obstacleHeight / 2, bottom: y + obstacleHeight / 2
      };
    }

    const size = (9 + obstacle.progress * 33) * scale * Math.SQRT2;
    return {
      x, y, width: size, height: size,
      left: x - size / 2, right: x + size / 2,
      top: y - size / 2, bottom: y + size / 2
    };
  }

  function getPlayerBounds(centerX, minSide) {
    const playerY = height * .79;
    const shipSize = 21 * Math.min(1, minSide / 650);
    const x = laneX(visualLane, playerY, centerX);
    return {
      left: x - shipSize * .78, right: x + shipSize * .78,
      top: playerY - shipSize * 1.3, bottom: playerY + shipSize * .75
    };
  }

  function getHazardZoneBounds(centerX, minSide) {
    const y = height * .79;
    const laneSpan = Math.min(width * .64, 680) * (y / height) * .5;
    const zoneWidth = laneSpan * .9;
    const zoneHeight = Math.max(16, Math.min(42, minSide * .07));
    const x = laneX(hazardZone.lane, y, centerX);
    return {
      left: x - zoneWidth / 2, right: x + zoneWidth / 2,
      top: y - zoneHeight / 2, bottom: y + zoneHeight / 2
    };
  }

  function boundsOverlap(first, second) {
    return first.left < second.right && first.right > second.left
      && first.top < second.bottom && first.bottom > second.top;
  }

  function drawMovingBarrierTrail(obstacle, bounds, playerScale) {
    const trailLength = Math.max(12, Math.min(36, bounds.width * .58));
    const trailEndX = bounds.x - obstacle.motionDirection * trailLength;
    const trailStart = ctx.createLinearGradient(trailEndX, bounds.y, bounds.x, bounds.y);
    trailStart.addColorStop(0, "rgba(159, 83, 255, 0)");
    trailStart.addColorStop(.55, "rgba(169, 102, 255, .36)");
    trailStart.addColorStop(1, "rgba(222, 189, 255, .94)");
    ctx.save();
    ctx.strokeStyle = trailStart;
    ctx.lineCap = "round";
    ctx.shadowColor = "#a85cff";
    ctx.shadowBlur = 9;
    for (let streak = -1; streak <= 1; streak++) {
      ctx.globalAlpha = streak === 0 ? .9 : .5;
      ctx.lineWidth = Math.max(1, (streak === 0 ? 2 : 1) * playerScale);
      ctx.beginPath();
      ctx.moveTo(trailEndX, bounds.y + streak * bounds.height * .24);
      ctx.lineTo(bounds.x - obstacle.motionDirection * 2, bounds.y + streak * bounds.height * .24);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawObstacles(centerX, centerY, minSide) {
    const playerScale = Math.min(1, minSide / 650);
    for (const obstacle of obstacles) {
      if (obstacle.kind) {
        const bounds = getObstacleBounds(obstacle, centerX, centerY, minSide);
        const closeHazard = obstacle.progress >= .72;
        const movingBarrier = isMovingBarrier(obstacle);
        const combinedChallenge = activeLevel === 2 && currentPhase >= 5;
        let dangerColor = "#ff304f";
        if (activeLevel === 2) dangerColor = combinedChallenge || closeHazard ? "#ff493d" : "#ff9f43";
        if (movingBarrier) dangerColor = "#b977ff";
        ctx.save();
        ctx.shadowColor = dangerColor;
        ctx.shadowBlur = 13 + obstacle.progress * 15;
        if (movingBarrier) {
          drawMovingBarrierTrail(obstacle, bounds, playerScale);
          const gradient = ctx.createLinearGradient(bounds.left, bounds.top, bounds.right, bounds.bottom);
          gradient.addColorStop(0, "rgba(129, 68, 213, .72)");
          gradient.addColorStop(.5, "rgba(176, 102, 255, .92)");
          gradient.addColorStop(1, "rgba(121, 62, 207, .76)");
          roundedRectPath(bounds.left, bounds.top, bounds.width, bounds.height, Math.max(3, bounds.height * .2));
          ctx.fillStyle = gradient;
          ctx.strokeStyle = closeHazard ? "#d29aff" : "#a86bff";
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = "rgba(239, 218, 255, .94)";
          ctx.lineWidth = Math.max(1, playerScale * 1.4);
          ctx.beginPath();
          ctx.moveTo(bounds.left + bounds.width * .16, bounds.y);
          ctx.lineTo(bounds.right - bounds.width * .16, bounds.y);
          ctx.stroke();
        } else if (obstacle.kind === "cube") {
          const face = bounds.width * .66;
          ctx.fillStyle = activeLevel === 2 && !combinedChallenge && !closeHazard
            ? "rgba(255, 135, 47, .63)" : "rgba(255, 43, 68, .76)";
          ctx.strokeStyle = dangerColor;
          ctx.lineWidth = 1.5;
          ctx.fillRect(bounds.x - face / 2, bounds.y - face / 2, face, face);
          ctx.strokeRect(bounds.x - face / 2, bounds.y - face / 2, face, face);
          ctx.beginPath();
          ctx.moveTo(bounds.x - face / 2, bounds.y - face / 2);
          ctx.lineTo(bounds.x, bounds.y - face * .78);
          ctx.lineTo(bounds.x + face / 2, bounds.y - face / 2);
          ctx.moveTo(bounds.x + face / 2, bounds.y - face / 2);
          ctx.lineTo(bounds.x + face / 2, bounds.y + face / 2);
          ctx.lineTo(bounds.x + face * .78, bounds.y + face * .72);
          ctx.stroke();
        } else if (obstacle.kind === "tall-barrier") {
          const gradient = ctx.createLinearGradient(bounds.left, bounds.top, bounds.right, bounds.bottom);
          gradient.addColorStop(0, "rgba(255, 114, 46, .74)");
          gradient.addColorStop(.5, "rgba(255, 47, 55, .8)");
          gradient.addColorStop(1, "rgba(255, 155, 54, .72)");
          roundedRectPath(bounds.left, bounds.top, bounds.width, bounds.height, Math.max(3, bounds.width * .12));
          ctx.fillStyle = gradient;
          ctx.strokeStyle = dangerColor;
          ctx.lineWidth = 1.8;
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = "rgba(255, 228, 185, .8)";
          ctx.lineWidth = 1;
          for (let stripe = .25; stripe < 1; stripe += .25) {
            ctx.beginPath();
            ctx.moveTo(bounds.left + bounds.width * stripe, bounds.top + bounds.height * .08);
            ctx.lineTo(bounds.left + bounds.width * stripe, bounds.bottom - bounds.height * .08);
            ctx.stroke();
          }
        } else if (obstacle.kind === "energy-wall") {
          const gradient = ctx.createLinearGradient(bounds.left, bounds.top, bounds.right, bounds.bottom);
          gradient.addColorStop(0, "rgba(255, 151, 54, .42)");
          gradient.addColorStop(.48, "rgba(255, 54, 43, .76)");
          gradient.addColorStop(1, "rgba(255, 173, 59, .42)");
          roundedRectPath(bounds.left, bounds.top, bounds.width, bounds.height, Math.max(3, bounds.height * .18));
          ctx.fillStyle = gradient;
          ctx.strokeStyle = closeHazard ? "#ff493d" : "#ffb14d";
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = "rgba(255, 239, 194, .82)";
          ctx.lineWidth = 1;
          for (let stripe = .12; stripe < .96; stripe += .16) {
            const stripeX = bounds.left + bounds.width * stripe;
            ctx.beginPath();
            ctx.moveTo(stripeX, bounds.top + bounds.height * .2);
            ctx.lineTo(stripeX, bounds.bottom - bounds.height * .2);
            ctx.stroke();
          }
        } else if (obstacle.kind === "barrier" || obstacle.kind === "barrier-pair") {
          const barrierCount = obstacle.kind === "barrier-pair" ? 2 : 1;
          const barrierHeight = barrierCount === 1 ? bounds.height : bounds.height * .3;
          for (let barrier = 0; barrier < barrierCount; barrier++) {
            const offset = (barrier - (barrierCount - 1) / 2) * bounds.height * .42;
            const barrierY = bounds.y + offset;
            const barrierTop = barrierY - barrierHeight / 2;
            roundedRectPath(bounds.left, barrierTop, bounds.width, barrierHeight, Math.max(2, barrierHeight * .14));
            ctx.fillStyle = activeLevel === 2 && !combinedChallenge
              ? "rgba(255, 94, 48, .42)" : "rgba(255, 40, 76, .5)";
            ctx.strokeStyle = dangerColor;
            ctx.lineWidth = 1.5;
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = "#ffc2ca";
            ctx.lineWidth = Math.max(1.5, barrierHeight * .12);
            ctx.beginPath();
            ctx.moveTo(bounds.left + bounds.width * .12, barrierY);
            ctx.lineTo(bounds.right - bounds.width * .12, barrierY);
            ctx.stroke();
            ctx.strokeStyle = activeLevel === 2 ? "rgba(255, 190, 94, .9)" : "rgba(255, 94, 125, .85)";
            ctx.lineWidth = 1;
            for (let post = .2; post < 1; post += .2) {
              ctx.beginPath();
              ctx.moveTo(bounds.left + bounds.width * post, barrierTop);
              ctx.lineTo(bounds.left + bounds.width * post, barrierTop + barrierHeight);
              ctx.stroke();
            }
          }
        } else {
          roundedRectPath(bounds.left, bounds.top, bounds.width, bounds.height, Math.max(2, bounds.height * .18));
          ctx.fillStyle = activeLevel === 2 && !combinedChallenge && obstacle.kind === "wide-block"
            ? "rgba(255, 91, 48, .78)" : "rgba(255, 42, 69, .78)";
          ctx.strokeStyle = dangerColor;
          ctx.lineWidth = 1.5;
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = "rgba(255, 216, 223, .72)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(bounds.left + bounds.width * .15, bounds.y);
          ctx.lineTo(bounds.right - bounds.width * .15, bounds.y);
          ctx.stroke();
        }
        ctx.restore();
        drawObstacleWarnings(obstacle, bounds, centerX);
        continue;
      }

      const perspective = obstacle.progress;
      const { x, y } = getObstacleBounds(obstacle, centerX, centerY, minSide);
      const size = (9 + perspective * 33) * playerScale;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "rgba(255, 58, 171, .2)";
      ctx.strokeStyle = `rgba(255, 104, 221, ${.55 + perspective * .4})`;
      ctx.lineWidth = 1 + perspective * 1.5;
      ctx.shadowColor = "#ff4fd2";
      ctx.shadowBlur = 13 + perspective * 18;
      ctx.fillRect(-size / 2, -size / 2, size, size);
      ctx.strokeRect(-size / 2, -size / 2, size, size);
      ctx.restore();
      drawObstacleWarnings(obstacle, getObstacleBounds(obstacle, centerX, centerY, minSide), centerX);
    }
  }

  function drawObstacleWarnings(obstacle, bounds, centerX) {
    const warningY = Math.max(38, bounds.top - 22);
    const warningLaneSpan = Math.min(width * .64, 680) * (warningY / height) * .5;
    const dangerX = laneX(obstacle.lane, warningY, centerX)
      + (isMovingBarrier(obstacle) ? obstacle.lateralOffset * warningLaneSpan : 0);
    const safeX = laneX(obstacle.safeLane === undefined ? 1 - obstacle.lane : obstacle.safeLane, warningY, centerX);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (activeLevel === 2) {
      const dangerColor = obstacle.progress >= .72 ? "#ff493d" : "#ff9f43";
      ctx.globalAlpha = .78 + Math.sin(elapsed * .012) * .2;
      ctx.translate(dangerX, warningY);
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(9, 7);
      ctx.lineTo(-9, 7);
      ctx.closePath();
      ctx.fillStyle = dangerColor;
      ctx.shadowColor = dangerColor;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff8ef";
      ctx.font = "800 9px Orbitron, sans-serif";
      ctx.shadowBlur = 0;
      ctx.fillText("!", 0, 2);
      ctx.translate(-dangerX, -warningY);
      if (isMovingBarrier(obstacle) && obstacle.directionChangeRemaining > 0) {
        const arrowY = Math.max(16, warningY - 16);
        const nudge = Math.sin(elapsed * .025) * 2;
        ctx.save();
        ctx.globalAlpha = .72 + Math.sin(elapsed * .02) * .28;
        ctx.fillStyle = "#e0c3ff";
        ctx.shadowColor = "#a64cff";
        ctx.shadowBlur = 12;
        ctx.font = "900 12px Orbitron, sans-serif";
        ctx.fillText(obstacle.motionDirection > 0 ? "→" : "←", dangerX + nudge, arrowY);
        ctx.restore();
      }
      ctx.strokeStyle = "#61f4ff";
      ctx.fillStyle = "rgba(12, 47, 68, .92)";
      ctx.shadowColor = "#48eaff";
      ctx.shadowBlur = 10;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(safeX, warningY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#baffff";
      ctx.font = "700 8px Orbitron, sans-serif";
      ctx.shadowBlur = 0;
      ctx.fillText("✓", safeX, warningY + .5);
      ctx.font = "600 5px Orbitron, sans-serif";
      ctx.fillStyle = "#78f7ff";
      ctx.fillText("SAFE", safeX, warningY + 13);
      ctx.restore();
      return;
    }

    ctx.font = "700 9px Orbitron, sans-serif";

    ctx.fillStyle = "rgba(255, 48, 77, .88)";
    ctx.shadowColor = "#ff3a59";
    ctx.shadowBlur = 13;
    ctx.beginPath();
    ctx.arc(dangerX, warningY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff4f5";
    ctx.shadowBlur = 0;
    ctx.fillText("!", dangerX, warningY + .5);

    ctx.fillStyle = "rgba(48, 255, 169, .85)";
    ctx.shadowColor = "#46ffb2";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(safeX, warningY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#062216";
    ctx.shadowBlur = 0;
    ctx.fillText("✓", safeX, warningY + .5);
    ctx.restore();
  }

  function drawPlayer(centerX, minSide) {
    const arriving = state === "level2Intro" || state === "infiniteReady";
    const entranceProgress = arriving ? Math.min(playerEntranceProgress, 1) : 1;
    const entranceEase = entranceProgress * entranceProgress * (3 - 2 * entranceProgress);
    const playerY = height * (arriving ? .74 + .05 * entranceEase : .79);
    const playerScale = Math.min(1, minSide / 650);
    const x = laneX(visualLane, playerY, centerX);
    const shipSize = 21 * playerScale * (arriving ? .55 + entranceEase * .45 : 1);
    const trailLength = (31 + Math.sin(elapsed * .012) * 5) * playerScale
      * (arriving ? .55 + entranceEase * .45 : 1);
    if (arriving) {
      ctx.save();
      ctx.globalAlpha = .3 + (1 - entranceProgress) * .35;
      ctx.strokeStyle = entranceProgress < .5 ? "#ff62dc" : "#62edff";
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 20;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, playerY, shipSize * (2.1 + (1 - entranceProgress) * .7), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x, playerY);
    const trail = ctx.createLinearGradient(0, shipSize * .45, 0, shipSize * .45 + trailLength);
    trail.addColorStop(0, "rgba(69, 244, 255, .65)");
    trail.addColorStop(.35, "rgba(46, 156, 255, .3)");
    trail.addColorStop(1, "rgba(52, 124, 255, 0)");
    ctx.fillStyle = trail;
    ctx.shadowColor = "#48dfff";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.moveTo(-shipSize * .2, shipSize * .38);
    ctx.lineTo(shipSize * .2, shipSize * .38);
    ctx.lineTo(shipSize * .34, shipSize * .45 + trailLength);
    ctx.lineTo(-shipSize * .34, shipSize * .45 + trailLength);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "#65f8ff";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "rgba(54, 194, 255, .48)";
    ctx.strokeStyle = "#a3faff";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(0, -shipSize * 1.3);
    ctx.lineTo(shipSize * .78, shipSize * .75);
    ctx.lineTo(0, shipSize * .35);
    ctx.lineTo(-shipSize * .78, shipSize * .75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#7ffbff";
    ctx.shadowColor = "#48eaff";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.ellipse(0, shipSize * .53, shipSize * .13, shipSize * .24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (laneTransition) {
      const progress = Math.min(laneTransition.elapsed / laneTransition.duration, 1);
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.fillStyle = laneTransition.to === 1 ? "#c396ff" : "#66faff";
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 14;
      ctx.textAlign = "center";
      ctx.font = `700 ${Math.max(18, shipSize * 1.15)}px Rajdhani, sans-serif`;
      ctx.fillText(laneTransition.to > laneTransition.from ? "→" : "←", x, playerY - shipSize * 1.6 - progress * 15);
      ctx.restore();
    }
  }

  function setLane(nextLane) {
    lane = Math.max(0, Math.min(1, nextLane));
    laneMarkers.forEach((marker, index) => marker.classList.toggle("active", index === lane));
    tutorialLanes.dataset.currentLane = String(lane);
    tutorialLanes.querySelectorAll(".tutorial-lane").forEach((marker, index) => {
      marker.classList.toggle("is-current", index === lane);
    });
    laneStates.forEach((status, index) => {
      const occupied = index === lane;
      status.classList.toggle("is-occupied", occupied);
      status.classList.toggle("is-open", !occupied);
      status.querySelector("span").textContent = occupied ? "OCCUPIED" : "OPEN SPACE";
    });
    tutorialArrowGlyph.textContent = lane === 0 ? "→" : "←";
    playTone(440 + lane * 90, .055, "sine", .035);
  }

  function requestLaneChange(direction) {
    if ((state !== "tutorial" && state !== "playing") || laneTransition) return;
    const destination = Math.max(0, Math.min(1, lane + direction));
    if (destination === lane) return;

    if (activeLevel === 2 && currentPhase === 6 && precisionTarget
      && precisionTarget.signal === "switch" && destination === precisionTarget.safeLane) {
      precisionTarget.obstacle.precisionSwitch = true;
    }

    const origin = lane;
    setLane(destination);
    laneTransition = { from: origin, to: destination, elapsed: 0, duration: 230 };
  }

  function updateLaneTransition(dt) {
    if (!laneTransition) return;
    laneTransition.elapsed += dt;
    const progress = Math.min(laneTransition.elapsed / laneTransition.duration, 1);
    const eased = progress < .5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    visualLane = laneTransition.from + (laneTransition.to - laneTransition.from) * eased;
    if (progress < 1) return;

    visualLane = laneTransition.to;
    const completed = laneTransition;
    laneTransition = null;
    if (state === "playing") {
      successfulLaneSwitches += 1;
      updateUltimateHUD();
      if (infiniteSurvival) updateInfiniteHUD();
      return;
    }
    if (state !== "tutorial") return;

    if (completed.from === 0 && completed.to === 1 && !laneTwoExplored) {
      laneTwoExplored = true;
      tutorialStep.textContent = "PRESS LEFT ARROW TO SWITCH BACK TO LANE 1.";
      tutorialFeedback.innerHTML = "<span>GREAT MOVE!</span><span>TRY SWITCHING BACK!</span>";
      tutorialFeedback.hidden = false;
    } else if (completed.from === 1 && completed.to === 0 && laneTwoExplored && !laneOneReturned) {
      laneOneReturned = true;
      tutorialStep.textContent = "BOTH LANES EXPLORED — NICE WORK!";
      tutorialFeedback.innerHTML = "<span>LANE SWITCHING MASTERED!</span>";
      tutorialContinue.hidden = false;
    }
  }

  function beginGame() {
    if (state === "entering" || state === "tutorial" || state === "playing") return;
    state = "entering";
    activeLevel = 1;
    infiniteSurvival = false;
    targetSequences.clear();
    targetTracker.hidden = true;
    sequenceAlert.hidden = true;
    sequenceToastRemaining = 0;
    targetTrackerKey = "";
    hazardZone = null;
    hazardZoneCycle = 0;
    nextHazardZoneAt = 4;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    shell.classList.remove("is-level-two");
    shell.classList.remove("is-infinite", "is-infinite-arriving");
    level2IntroLayer.hidden = true;
    infiniteIntroLayer.hidden = true;
    infiniteHud.hidden = true;
    infiniteStageToast.hidden = true;
    infiniteAchievement.hidden = true;
    advancedModeLabel.hidden = true;
    gameOverLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    gameVictoryLayer.hidden = true;
    completionNotice.hidden = true;
    shell.classList.add("is-entering");
    startButton.disabled = true;
    playTone(180, .35, "sawtooth", .05);
    window.setTimeout(() => {
      if (state !== "entering") return;
      state = "tutorial";
      score = 0;
      resetPrecisionState();
      lane = 0;
      visualLane = 0;
      laneTransition = null;
      spawnClock = 0;
      laneTwoExplored = false;
      laneOneReturned = false;
      obstacles = [];
      speed = difficulty === "relaxed" ? .0002 : difficulty === "expert" ? .00034 : .00026;
      shell.classList.remove("is-entering");
      shell.classList.add("is-playing");
      intro.hidden = true;
      hud.hidden = false;
      gameOverLayer.hidden = true;
      scoreValue.textContent = "0000";
      scorePanel.hidden = true;
      speedIndicator.hidden = true;
      challengeAlert.hidden = true;
      challengeAlertRemaining = 0;
      comboAlert.hidden = true;
      updateComboIndicator(0, 1);
      shell.classList.remove("is-hit");
      hudStatus.textContent = "TWO-LANE FLIGHT TUTORIAL";
      orientationPanel.hidden = false;
      tutorialLanes.hidden = false;
      tutorialContinue.hidden = true;
      tutorialStep.textContent = "PRESS RIGHT ARROW TO SWITCH TO LANE 2.";
      tutorialFeedback.textContent = "";
      tutorialFeedback.hidden = true;
      setLane(0);
      lastTime = performance.now();
    }, reducedMotion ? 20 : 850);
  }

  function beginRun() {
    if (state !== "tutorial" || !laneOneReturned || laneTransition) return;
    state = "playing";
    activeLevel = 1;
    shell.classList.remove("is-level-two");
    advancedModeLabel.hidden = true;
    orientationPanel.hidden = true;
    tutorialLanes.hidden = true;
    scorePanel.hidden = false;
    levelProgress.hidden = false;
    speedIndicator.hidden = false;
    previousScoreMetric.hidden = true;
    avoidedLabel.textContent = "AVOIDED";
    avoidedUnit.hidden = true;
    score = 0;
    resetPrecisionState();
    lives = 3;
    obstaclesAvoided = 0;
    successfulLaneSwitches = 0;
    currentPhase = 1;
    nextObstacleLane = 0;
    obstaclePatternIndex = 0;
    consecutiveAvoidances = 0;
    comboToastRemaining = 0;
    comboAlert.hidden = true;
    updateComboIndicator(0, 1);
    scoreValue.textContent = "0000";
    lifeCount.textContent = String(lives);
    avoidedCount.textContent = `0 / ${levelTarget}`;
    hudStatus.textContent = "PHASE 1 // PATTERN ACTIVE";
    challengeBanner.textContent = "FINAL LEVEL 1 CHALLENGE!";
    spawnClock = 0;
    challengeAlertRemaining = 0;
    challengeAlert.hidden = true;
    currentPhase = 1;
    updatePhaseDisplay();
    speed = getBaseSpeed();
    window.clearTimeout(speedAnimationTimer);
    speedIndicator.classList.remove("is-boosting");
    updateSpeed();
    updateLevelProgress();
    obstacles = [];
    spawnObstacle();
  }

  function getUltimateSectionIndex() {
    if (activeLevel !== 2 || obstaclesAvoided < ultimateStart
      || obstaclesAvoided >= ultimateStart + ultimateTarget) return -1;
    return Math.min(Math.floor((obstaclesAvoided - ultimateStart) / ultimateSectionSize), ultimateSections.length - 1);
  }

  function updateUltimateHUD() {
    const ultimatePhase = activeLevel === 2 && currentPhase === 7
      && (state === "playing" || state === "over");
    ultimatePanel.hidden = !ultimatePhase;
    if (!ultimatePhase) {
      delete shell.dataset.ultimateSection;
      return;
    }

    const sectionIndex = getUltimateSectionIndex();
    const section = ultimateSections[sectionIndex];
    const obstacleCount = Math.min(ultimateTarget, Math.max(0, obstaclesAvoided - ultimateStart));
    const progress = Math.round(obstacleCount / ultimateTarget * 100);
    ultimateSectionLabel.textContent = section.label;
    ultimateSectionNumber.textContent = `${sectionIndex + 1} / ${ultimateSections.length}`;
    ultimateObstacleProgress.textContent = `${obstacleCount} / ${ultimateTarget}`;
    ultimateProgressFill.style.width = `${progress}%`;
    ultimateProgressBar.setAttribute("aria-valuenow", String(obstacleCount));
    ultimateObstacleCount.textContent = String(obstacleCount);
    ultimateScoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    ultimateLivesValue.textContent = String(lives);
    ultimateSwitchCount.textContent = String(successfulLaneSwitches);
    shell.dataset.ultimateSection = section.key;
    hudStatus.textContent = `ULTIMATE // ${section.label}`;
    challengeBanner.textContent = "ULTIMATE CHALLENGE – SURVIVE THE TUNNEL!";
  }

  function getPhaseState() {
    if (infiniteSurvival) return { phase: 21, progress: 0 };
    if (activeLevel === 2) {
      if (obstaclesAvoided >= phase20Start) {
        return { phase: 20, progress: Math.min((obstaclesAvoided - phase20Start) / phase20Target, 1) };
      }
      if (obstaclesAvoided >= phase19Start) {
        return { phase: 19, progress: Math.min((obstaclesAvoided - phase19Start) / phase19Target, 1) };
      }
      if (obstaclesAvoided >= ultimateStart + ultimateTarget) {
        const laterAvoidances = obstaclesAvoided - ultimateStart - ultimateTarget;
        return {
          phase: 8 + Math.floor(laterAvoidances / laterLevelTwoPhaseSize),
          progress: (laterAvoidances % laterLevelTwoPhaseSize) / laterLevelTwoPhaseSize
        };
      }
      if (obstaclesAvoided >= ultimateStart) {
        const progress = Math.min((obstaclesAvoided - ultimateStart) / ultimateTarget, 1);
        return { phase: 7, progress };
      }
      if (obstaclesAvoided < 4) return { phase: 1, progress: obstaclesAvoided / 4 };
      if (obstaclesAvoided < 10) return { phase: 2, progress: (obstaclesAvoided - 4) / 6 };
      const laterAvoidances = obstaclesAvoided - 10;
      const phase = 3 + Math.floor(laterAvoidances / 8);
      return {
        phase: Math.min(phase, 6),
        progress: (laterAvoidances % 8) / 8
      };
    }

    if (obstaclesAvoided < 4) return { phase: 1, progress: obstaclesAvoided / 4 };
    if (obstaclesAvoided < 10) return { phase: 2, progress: (obstaclesAvoided - 4) / 6 };
    const laterAvoidances = obstaclesAvoided - 10;
    const phase = 3 + Math.floor(laterAvoidances / 8);
    return {
      phase: Math.min(phase, 9),
      progress: phase >= 9 ? Math.min((laterAvoidances - 48) / 8, 1) : (laterAvoidances % 8) / 8
    };
  }

  function getInfiniteTheme() {
    if (infiniteGoldenRemaining > 0) return infiniteGoldTheme;
    return infiniteThemes[infiniteStage <= 2 ? 0 : infiniteStage <= 4 ? 1 : 2];
  }

  function formatSurvivalTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const hours = Math.floor(minutes / 60);
    return hours > 0
      ? `${String(hours).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function updateInfiniteHUD() {
    infiniteScoreValue.textContent = String(Math.floor(score));
    infiniteObstaclesValue.textContent = String(obstaclesAvoided);
    infiniteSwitchesValue.textContent = String(successfulLaneSwitches);
    infiniteTimeValue.textContent = formatSurvivalTime(infiniteSurvivalMs);
    infiniteStageValue.textContent = `STAGE ${infiniteStage}`;
    infiniteBestValue.textContent = String(infiniteBestScore);
    infiniteLivesValue.textContent = String(lives);
    infiniteIntroBest.textContent = String(infiniteBestScore);
  }

  function showInfiniteStageToast() {
    infiniteStageToast.textContent = `STAGE ${infiniteStage} // ${infiniteStage <= 2
      ? "STATIC BARRIER TEST"
      : infiniteStage === 3 ? "MOVING HAZARDS" : infiniteStage === 4 ? "DUAL TARGETS"
        : infiniteStage === 5 ? "DYNAMIC DANGER ZONES" : "ALL SYSTEMS HOSTILE"}`;
    infiniteStageToast.hidden = false;
    infiniteStageToast.classList.remove("is-playing");
    void infiniteStageToast.offsetWidth;
    infiniteStageToast.classList.add("is-playing");
    infiniteStageToastRemaining = 1800;
  }

  function showInfiniteAchievement(label) {
    infiniteAchievement.textContent = label;
    infiniteAchievement.hidden = false;
    infiniteAchievement.classList.remove("is-playing");
    void infiniteAchievement.offsetWidth;
    infiniteAchievement.classList.add("is-playing");
    infiniteGoldenRemaining = 3200;
    playTone(1040, .22, "sine", .055);
  }

  function advanceInfiniteSurvival(dt) {
    infiniteSurvivalMs += dt;
    infiniteGoldenRemaining = Math.max(0, infiniteGoldenRemaining - dt);
    if (infiniteStageToastRemaining > 0) {
      infiniteStageToastRemaining -= dt;
      if (infiniteStageToastRemaining <= 0) {
        infiniteStageToast.hidden = true;
        infiniteStageToast.classList.remove("is-playing");
      }
    }

    const nextStage = Math.floor(infiniteSurvivalMs / 30000) + 1;
    if (nextStage !== infiniteStage) {
      const previousStage = infiniteStage;
      infiniteStage = nextStage;
      if (infiniteStage === 4 && obstaclePatternIndex % 2 !== 0) obstaclePatternIndex += 1;
      if (infiniteStage === 4) targetSequences.clear();
      if (infiniteStage === 5 && previousStage < 5) nextHazardZoneAt = obstaclesAvoided;
      updatePhaseDisplay();
      showInfiniteStageToast();
    }
    updateInfiniteHUD();
  }

  function getLevelOneBaseSpeed() {
    return difficulty === "relaxed" ? .0002 : difficulty === "expert" ? .00024 : .00022;
  }

  function getBaseSpeed() {
    return getLevelOneBaseSpeed() + (activeLevel === 2 ? .00005 : 0);
  }

  function getTargetSpeed() {
    if (infiniteSurvival) {
      return Math.min(.00047, getBaseSpeed() + Math.min(infiniteSurvivalMs / 60000, 4) * .00005);
    }
    const phaseState = getPhaseState();
    if (activeLevel === 2 && phaseState.phase === 19) {
      return .00039 + phaseState.progress * .000035;
    }
    if (activeLevel === 2 && phaseState.phase === 20) {
      return .00041 + phaseState.progress * .00003;
    }
    if (activeLevel === 2 && phaseState.phase === 7) {
      return .00037 + phaseState.progress * .00004;
    }
    const fastSwitchPhase = activeLevel === 2 && phaseState.phase >= 4;
    const combinedChallenge = activeLevel === 2 && phaseState.phase >= 5;
    const phaseAcceleration = combinedChallenge ? .000012 : fastSwitchPhase ? .000011 : .000008;
    const speedLimit = combinedChallenge ? .00037 : fastSwitchPhase ? .00036 : .00032;
    return Math.min(getBaseSpeed() + ((phaseState.phase - 1 + phaseState.progress) * phaseAcceleration), speedLimit);
  }

  function updatePhaseDisplay() {
    if (infiniteSurvival) {
      currentPhase = 21;
      hudStatus.textContent = "PHASE 21 // ENDLESS TUNNEL";
      challengeBanner.textContent = `INFINITE SURVIVAL // STAGE ${infiniteStage}`;
      phaseValue.textContent = "PHASE 21";
      phaseProgressValue.textContent = "∞";
      phaseProgressFill.style.width = "100%";
      phaseProgressBar.setAttribute("aria-valuenow", "100");
      updateUltimateHUD();
      syncUltimateMusic();
      return;
    }
    const phaseState = getPhaseState();
    if (phaseState.phase !== currentPhase) {
      currentPhase = phaseState.phase;
      if (activeLevel === 2) {
        const ultimatePhase = currentPhase === 7;
        const finalPhase = currentPhase === 20;
        const precisionPhase = currentPhase === 6;
        const combinedChallenge = currentPhase >= 5;
        const fastSwitchPhase = currentPhase >= 4;
        hudStatus.textContent = ultimatePhase
          ? "ULTIMATE CHALLENGE // SECTION A"
          : finalPhase
            ? "PHASE 20 // FINAL SURVIVAL TEST"
          : currentPhase >= 8
            ? `SURVIVAL SEQUENCE // PHASE ${currentPhase}`
          : precisionPhase
            ? `PRECISION RUN // PHASE ${currentPhase}`
          : combinedChallenge
            ? `COMBINED THREAT // PHASE ${currentPhase}`
            : fastSwitchPhase ? `FAST SWITCH // PHASE ${currentPhase}` : `ADVANCED MODE // PHASE ${currentPhase}`;
        challengeBanner.textContent = ultimatePhase
          ? "ULTIMATE CHALLENGE – SURVIVE THE TUNNEL!"
          : finalPhase
            ? "PHASE 20 // FINAL SURVIVAL TEST"
          : currentPhase >= 8
            ? `LEVEL 2 // PHASE ${currentPhase}`
          : precisionPhase
            ? `PRECISION CHALLENGE // PHASE ${currentPhase}`
          : combinedChallenge
            ? `COMBINED CHALLENGE // PHASE ${currentPhase}`
            : fastSwitchPhase ? `FAST SWITCH // PHASE ${currentPhase}` : "LEVEL 2 // ADVANCED MODE";
      } else {
        hudStatus.textContent = `PHASE ${currentPhase} // OBSTACLES CLOSER`;
      }
    }
    phaseValue.textContent = `PHASE ${currentPhase}`;
    const percent = Math.floor(phaseState.progress * 100);
    phaseProgressValue.textContent = `${percent}%`;
    phaseProgressFill.style.width = `${percent}%`;
    phaseProgressBar.setAttribute("aria-valuenow", String(percent));
    updateUltimateHUD();
    syncUltimateMusic();
  }

  function updateLevelProgress() {
    if (activeLevel === 2) {
      avoidedLabel.textContent = "L2 PROGRESS";
      avoidedCount.textContent = String(obstaclesAvoided);
      avoidedUnit.hidden = false;
      level2IntroProgress.textContent = `${obstaclesAvoided} OBSTACLES`;
      levelProgress.hidden = true;
      return;
    }
    avoidedLabel.textContent = "AVOIDED";
    avoidedUnit.hidden = true;
    const percent = Math.floor(obstaclesAvoided / levelTarget * 100);
    const progressText = `${obstaclesAvoided} / ${levelTarget}`;
    avoidedCount.textContent = progressText;
    levelProgressValue.textContent = progressText;
    levelProgressFill.style.width = `${percent}%`;
    levelProgressBar.setAttribute("aria-valuenow", String(obstaclesAvoided));
  }

  function updateSpeed() {
    const targetSpeed = getTargetSpeed();
    const speedIncreased = targetSpeed > speed + .0000000001;
    speed = targetSpeed;
    speedValue.textContent = `${(speed / getLevelOneBaseSpeed()).toFixed(3)}x`;
    if (!speedIncreased) return;
    speedIndicator.classList.remove("is-boosting");
    void speedIndicator.offsetWidth;
    speedIndicator.classList.add("is-boosting");
    window.clearTimeout(speedAnimationTimer);
    speedAnimationTimer = window.setTimeout(() => speedIndicator.classList.remove("is-boosting"), 750);
  }

  function spawnObstacle() {
    // Alternating one-lane hazards and the minimum gap preserve a switch window between impacts.
    const hazardLane = nextObstacleLane;
    const ultimatePhase = activeLevel === 2 && currentPhase === 7;
    const ultimateSectionIndex = ultimatePhase ? getUltimateSectionIndex() : -1;
    const phase19 = activeLevel === 2 && currentPhase === 19;
    const finalPhase = activeLevel === 2 && currentPhase === 20;
    const precisionPhase = activeLevel === 2 && currentPhase === 6;
    const combinedChallenge = activeLevel === 2 && currentPhase >= 5;
    const fastSwitchPhase = activeLevel === 2 && currentPhase >= 4;
    let pattern = obstaclePattern;
    if (infiniteSurvival) {
      if (infiniteStage <= 2) pattern = infiniteStaticPattern;
      else if (infiniteStage === 3) pattern = infiniteMovingPattern;
      else pattern = infiniteMixedPattern;
    } else if (finalPhase) pattern = phase20ObstaclePattern;
    else if (phase19) pattern = phase19ObstaclePattern;
    else if (ultimatePhase) pattern = ultimateSections[ultimateSectionIndex].pattern;
    else if (precisionPhase) pattern = precisionObstaclePattern;
    else if (combinedChallenge) pattern = combinedChallengeObstaclePattern;
    else if (fastSwitchPhase) pattern = fastSwitchObstaclePattern;
    else if (activeLevel === 2) pattern = levelTwoObstaclePattern;
    const obstacle = {
      lane: hazardLane,
      safeLane: 1 - hazardLane,
      kind: infiniteSurvival && infiniteStage >= 7
        ? infiniteObstacleKinds[Math.floor(random(0, infiniteObstacleKinds.length))]
        : pattern[obstaclePatternIndex % pattern.length],
      progress: 0
    };
    if (activeLevel === 2 && (!infiniteSurvival || infiniteStage >= 4)) {
      obstacle.sequenceId = Math.floor(obstaclePatternIndex / 2);
      obstacle.sequenceStep = obstaclePatternIndex % 2 + 1;
      if (obstacle.sequenceStep === 1) {
        targetSequences.set(obstacle.sequenceId, { remaining: 2, avoided: 0, failed: false });
      }
    }
    if (isMovingBarrier(obstacle)) {
      const phaseSpeed = infiniteSurvival
        ? 1 + Math.min(infiniteStage - 1, 12) * .035
        : 1 + Math.min(currentPhase - 1, 8) * .04;
      const startOffsets = [-.14, .1, .17, -.07];
      obstacle.lateralOffset = startOffsets[obstaclePatternIndex % startOffsets.length];
      obstacle.lateralAmplitude = .21;
      obstacle.motionDirection = Math.abs(obstacle.lateralOffset) > .1
        ? -Math.sign(obstacle.lateralOffset)
        : obstaclePatternIndex % 2 === 0 ? 1 : -1;
      const fastMotionMultiplier = ultimatePhase
        ? 1.3 + ultimateSectionIndex * .08
        : infiniteSurvival ? Math.min(1.15 + infiniteStage * .04, 1.7)
          : finalPhase ? 1.55 : phase19 ? 1.45 : fastSwitchPhase ? 1.18 : 1;
      obstacle.motionSpeed = (obstacle.kind === "moving-barrier-slow" ? .00016 : .00042)
        * phaseSpeed * fastMotionMultiplier;
      obstacle.directionChangeRemaining = 0;
    }
    obstacles.push(obstacle);
    nextObstacleLane = 1 - nextObstacleLane;
    obstaclePatternIndex += 1;
    const spacingByLevel = activeLevel === 2 ? levelTwoSpacing : phaseSpacing;
    const spacing = spacingByLevel[Math.min(currentPhase - 1, spacingByLevel.length - 1)];
    if (infiniteSurvival) {
      const baseInterval = infiniteStage === 1 ? 2050
        : infiniteStage === 2 ? 1650
          : infiniteStage === 3 ? 1500
            : infiniteStage === 4 ? 1370
              : infiniteStage === 5 ? 1220
                : infiniteStage === 6 ? 1100
                  : Math.max(650, 1020 - (infiniteStage - 7) * 48);
      nextSpawnDelay = random(baseInterval * .92, baseInterval * 1.08);
    } else if (ultimatePhase) {
      const intervals = ultimateSections[ultimateSectionIndex].spawnIntervals;
      const interval = intervals[(obstaclePatternIndex - 1) % intervals.length];
      nextSpawnDelay = random(interval - 40, interval + 40);
    } else if (precisionPhase) {
      const interval = precisionSpawnIntervals[(obstaclePatternIndex - 1) % precisionSpawnIntervals.length];
      nextSpawnDelay = random(interval - 40, interval + 40);
    } else if (phase19) {
      const interval = phase19SpawnIntervals[(obstaclePatternIndex - 1) % phase19SpawnIntervals.length];
      nextSpawnDelay = random(interval - 35, interval + 35);
    } else if (finalPhase) {
      const interval = phase20SpawnIntervals[(obstaclePatternIndex - 1) % phase20SpawnIntervals.length];
      nextSpawnDelay = random(interval - 35, interval + 35);
    } else {
      nextSpawnDelay = random(spacing.min, spacing.max);
    }
  }

  function updateObstacleMotion(obstacle, dt) {
    if (!isMovingBarrier(obstacle)) return;
    if (activeLevel === 2 && currentPhase >= 6 && obstacle.progress >= .55 && !obstacle.precisionShiftTriggered) {
      obstacle.motionDirection *= -1;
      obstacle.precisionShiftTriggered = true;
      obstacle.directionChangeRemaining = 720;
    }
    obstacle.directionChangeRemaining = Math.max(0, obstacle.directionChangeRemaining - dt);
    const nextOffset = obstacle.lateralOffset + obstacle.motionDirection * obstacle.motionSpeed * dt;
    if (nextOffset >= obstacle.lateralAmplitude) {
      obstacle.lateralOffset = obstacle.lateralAmplitude;
      obstacle.motionDirection = -1;
      obstacle.directionChangeRemaining = 720;
    } else if (nextOffset <= -obstacle.lateralAmplitude) {
      obstacle.lateralOffset = -obstacle.lateralAmplitude;
      obstacle.motionDirection = 1;
      obstacle.directionChangeRemaining = 720;
    } else {
      obstacle.lateralOffset = nextOffset;
    }
  }

  function updateHazardZoneAlert(zone) {
    hazardZoneAlert.hidden = false;
    if (hazardZoneAlert.dataset.phase !== zone.phase) {
      hazardZoneAlert.dataset.phase = zone.phase;
      hazardZoneAlert.className = `hazard-zone-alert is-${zone.phase}`;
      if (zone.phase === "warning") {
        hazardZoneLabel.textContent = "DANGER ZONE AHEAD!";
        hazardZoneHint.textContent = `SWITCH TO LANE ${zone.safeLane + 1} BEFORE ACTIVATION`;
      } else if (zone.phase === "active") {
        hazardZoneLabel.textContent = "DANGER ZONE ACTIVE!";
        hazardZoneHint.textContent = `LANE ${zone.lane + 1} UNSAFE — LANE ${zone.safeLane + 1} IS SAFE`;
      } else {
        hazardZoneLabel.textContent = "TEMPORARY SAFE PERIOD";
        hazardZoneHint.textContent = "ZONE INACTIVE — PREPARE FOR THE NEXT CYCLE";
      }
    }

    const seconds = Math.max(0, Math.ceil(zone.remaining / 1000));
    if (zone.displayedSecond !== seconds) {
      zone.displayedSecond = seconds;
      hazardZoneCountdown.textContent = String(seconds);
      if (zone.phase === "warning" && seconds === 1 && !zone.lastWarningBeep) {
        zone.lastWarningBeep = true;
        playTone(820, .12, "square", .055);
      }
    }
  }

  function startHazardZone() {
    const cycle = hazardZoneCycle;
    const phaseAdjustment = Math.min(currentPhase - 1, 7) * 110;
    const warningDuration = Math.max(2000, 2800 - phaseAdjustment);
    const lane = cycle % 2;
    hazardZone = {
      lane,
      safeLane: 1 - lane,
      phase: "warning",
      remaining: warningDuration,
      warningDuration,
      activeDuration: cycle % 3 === 2 ? 760 : 1050,
      safeDuration: cycle % 2 === 0 ? 1600 : 1250,
      displayedSecond: null,
      lastWarningBeep: false,
      hit: false
    };
    hazardZoneCycle += 1;
    nextHazardZoneAt += 4;
    updateHazardZoneAlert(hazardZone);
    playTone(560, .16, "square", .05);
  }

  function updateHazardZone(dt) {
    if (activeLevel !== 2 || state !== "playing" || (infiniteSurvival && infiniteStage < 5)) {
      hazardZone = null;
      hazardZoneAlert.hidden = true;
      return;
    }

    if (!hazardZone) {
      if (obstaclesAvoided >= nextHazardZoneAt && obstacles.length === 0) startHazardZone();
      return;
    }

    hazardZone.remaining = Math.max(0, hazardZone.remaining - dt);
    if (hazardZone.remaining === 0) {
      if (hazardZone.phase === "warning") {
        hazardZone.phase = "active";
        hazardZone.remaining = hazardZone.activeDuration;
        hazardZone.hit = false;
        playTone(240, .2, "sawtooth", .06);
      } else if (hazardZone.phase === "active") {
        hazardZone.phase = "safe";
        hazardZone.remaining = hazardZone.safeDuration;
        playTone(680, .12, "sine", .035);
      } else {
        hazardZone = null;
        hazardZoneAlert.hidden = true;
        return;
      }
      hazardZone.displayedSecond = null;
    }
    updateHazardZoneAlert(hazardZone);
  }

  function updateTargetTracker() {
    if (activeLevel !== 2 || state !== "playing" || (infiniteSurvival && infiniteStage < 4)) {
      targetTracker.hidden = true;
      targetTrackerKey = "";
      return;
    }
    targetTracker.hidden = false;

    const currentTarget = obstacles.reduce((closest, obstacle) => {
      if (obstacle.sequenceId === undefined) return closest;
      return !closest || obstacle.progress > closest.progress ? obstacle : closest;
    }, null);
    const sequenceStep = currentTarget ? currentTarget.sequenceStep : obstaclePatternIndex % 2 + 1;
    const sequenceId = currentTarget ? currentTarget.sequenceId : Math.floor(obstaclePatternIndex / 2);
    const firstTargetLane = currentTarget
      ? sequenceStep === 1 ? currentTarget.lane : 1 - currentTarget.lane
      : sequenceStep === 1 ? nextObstacleLane : 1 - nextObstacleLane;
    const trackerKey = `${sequenceId}:${sequenceStep}:${firstTargetLane}`;
    if (trackerKey === targetTrackerKey) return;
    targetTrackerKey = trackerKey;

    targetSequenceValue.textContent = `SEQ ${String(sequenceId + 1).padStart(2, "0")} · STEP ${sequenceStep}/2`;
    targetSafeRoute.textContent = `LANE ${2 - firstTargetLane} → LANE ${firstTargetLane + 1}`;
    for (const indicator of targetLaneIndicators) {
      const laneIndex = Number(indicator.dataset.lane);
      for (const stepIndicator of indicator.querySelectorAll(".target-step")) {
        const step = Number(stepIndicator.dataset.targetStep);
        const targetLane = step === 1 ? firstTargetLane : 1 - firstTargetLane;
        const isTarget = laneIndex === targetLane;
        stepIndicator.classList.toggle("is-target", isTarget);
        stepIndicator.classList.toggle("is-safe-route", !isTarget);
        stepIndicator.classList.toggle("is-current", step === sequenceStep);
        stepIndicator.querySelector("strong").textContent = isTarget ? `TARGET ${step}` : "SAFE";
      }
    }
  }

  function setPrecisionSignal(signal, hint, targetKey) {
    const updateKey = `${targetKey}:${signal}:${hint}`;
    if (precisionSignal.dataset.key !== updateKey) {
      precisionSignal.dataset.key = updateKey;
      precisionSignal.textContent = signal === "ready" ? "GET READY"
        : signal === "switch" ? "SWITCH NOW!"
          : signal === "hold" ? "HOLD POSITION"
            : signal === "late" ? "TOO LATE" : "WAIT";
      precisionHint.textContent = hint;
    }
    precisionPanel.dataset.signal = signal;
  }

  function updatePrecisionIndicator() {
    const precisionPhase = activeLevel === 2 && state === "playing" && currentPhase === 6;
    precisionScoreMetric.hidden = !precisionPhase;
    if (!precisionPhase) {
      precisionPanel.hidden = true;
      precisionTarget = null;
      laneMarkers.forEach((marker) => marker.classList.remove("is-precision-safe"));
      return;
    }

    if (hazardZone) {
      precisionPanel.hidden = true;
      precisionTarget = null;
      const zoneIsDangerous = hazardZone.phase === "warning" || hazardZone.phase === "active";
      laneMarkers.forEach((marker, index) => {
        marker.classList.toggle("is-precision-safe", zoneIsDangerous && index === hazardZone.safeLane);
      });
      return;
    }

    precisionPanel.hidden = false;
    const target = obstacles.reduce((closest, obstacle) => (
      !closest || obstacle.progress > closest.progress ? obstacle : closest
    ), null);
    if (!target) {
      precisionTarget = null;
      precisionSafeLane.textContent = "SAFE LANE --";
      setPrecisionSignal("wait", "WAIT FOR THE NEXT BARRIER", "none");
      precisionFill.style.width = "0%";
      precisionTrack.setAttribute("aria-valuenow", "0");
      laneMarkers.forEach((marker) => marker.classList.remove("is-precision-safe"));
      return;
    }

    const safeLane = target.safeLane === undefined ? 1 - target.lane : target.safeLane;
    let signal = "wait";
    if (lane === safeLane) {
      if (target.progress >= .15) signal = "hold";
    } else if (target.progress >= .56) {
      signal = "late";
    } else if (target.progress >= .24) {
      signal = "switch";
    } else if (target.progress >= .15) {
      signal = "ready";
    }

    const hint = signal === "ready" ? `PREPARE TO MOVE TO LANE ${safeLane + 1}`
      : signal === "switch" ? `MOVE TO LANE ${safeLane + 1} NOW`
        : signal === "hold" ? `LANE ${safeLane + 1} IS CLEAR`
          : signal === "late" ? `DANGER IN LANE ${target.lane + 1}`
            : `TRACK THE BARRIER // LANE ${safeLane + 1} IS SAFE`;
    const targetKey = `${target.sequenceId === undefined ? obstaclePatternIndex : target.sequenceId}:${target.sequenceStep || 0}:${safeLane}`;
    precisionTarget = { obstacle: target, safeLane, signal };
    precisionSafeLane.textContent = `SAFE LANE ${safeLane + 1}`;
    setPrecisionSignal(signal, hint, targetKey);

    const progress = Math.max(0, Math.min(1, target.progress / .77));
    precisionFill.style.width = `${Math.round(progress * 100)}%`;
    precisionTrack.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    const shouldPulseLane = signal === "ready" || signal === "switch";
    laneMarkers.forEach((marker, index) => {
      marker.classList.toggle("is-precision-safe", shouldPulseLane && index === safeLane);
    });
  }

  function resetPrecisionState() {
    precisionScore = 0;
    precisionScoreValue.textContent = "0000";
    precisionScoreMetric.hidden = true;
    precisionPanel.hidden = true;
    precisionPanel.dataset.signal = "wait";
    precisionSignal.dataset.key = "";
    precisionTarget = null;
    laneMarkers.forEach((marker) => marker.classList.remove("is-precision-safe"));
  }

  function recordTargetSequenceOutcome(obstacle, avoided) {
    if (activeLevel !== 2 || obstacle.sequenceId === undefined) return 0;
    const sequence = targetSequences.get(obstacle.sequenceId);
    if (!sequence) return 0;
    sequence.remaining -= 1;
    if (avoided) sequence.avoided += 1;
    else sequence.failed = true;
    if (sequence.remaining > 0) return 0;
    targetSequences.delete(obstacle.sequenceId);
    return !sequence.failed && sequence.avoided === 2 ? 25 : 0;
  }

  function showTargetSequenceComplete() {
    sequenceAlert.hidden = false;
    sequenceAlert.classList.remove("is-playing");
    void sequenceAlert.offsetWidth;
    sequenceAlert.classList.add("is-playing");
    sequenceToastRemaining = 1600;
  }

  function updateComboIndicator(streak, multiplier, isMilestone = false) {
    if (multiplier < 3) {
      comboIndicator.hidden = true;
      comboIndicator.className = "combo-indicator";
      return;
    }

    comboIndicator.hidden = false;
    comboIndicator.className = `combo-indicator is-${multiplier}x`;
    comboIndicatorMultiplier.textContent = `${multiplier}X`;
    comboIndicatorStreak.textContent = `${streak} SUCCESSFUL AVOIDANCES`;
    if (isMilestone) {
      void comboIndicator.offsetWidth;
      comboIndicator.classList.add("is-playing");
    }
  }

  function rewardAvoidance(obstacle) {
    obstaclesAvoided += 1;
    consecutiveAvoidances += 1;
    if (infiniteSurvival) {
      infiniteHighestCombo = Math.max(infiniteHighestCombo, consecutiveAvoidances);
      const achievement = infiniteAchievementMilestones.get(obstaclesAvoided);
      if (achievement && !infiniteAchievementsShown.has(obstaclesAvoided)) {
        infiniteAchievementsShown.add(obstaclesAvoided);
        showInfiniteAchievement(`${obstaclesAvoided} // ${achievement}`);
      }
    }
    const comboMultiplier = consecutiveAvoidances >= 5 ? 5 : consecutiveAvoidances >= 3 ? 3 : 1;
    const avoidancePoints = 10 * comboMultiplier;
    const comboMilestone = consecutiveAvoidances === 3 || consecutiveAvoidances === 5;
    const sequenceBonus = recordTargetSequenceOutcome(obstacle, true);
    const precisionAward = activeLevel === 2 && currentPhase === 6 && obstacle.precisionSwitch ? 100 : 0;
    const precisionBonus = precisionAward > 0 ? 25 : 0;
    score += avoidancePoints + sequenceBonus + precisionBonus;
    precisionScore += precisionAward;
    precisionScoreValue.textContent = String(precisionScore).padStart(4, "0");
    scoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    challengeAlertText.textContent = precisionAward > 0
      ? "PERFECT TIMING!"
      : consecutiveAvoidances === 1 ? "OBSTACLE AVOIDED!" : `${comboMultiplier}X AVOIDED!`;
    challengeReward.textContent = `+${avoidancePoints + precisionBonus} POINTS`
      + (precisionAward > 0 ? ` // +${precisionAward} PRECISION` : "");
    challengeAlert.className = "challenge-alert is-success";
    challengeReward.hidden = false;
    challengeAlert.hidden = false;
    challengeAlertRemaining = 800;
    updateLevelProgress();
    updatePhaseDisplay();
    if (infiniteSurvival) updateInfiniteHUD();
    if (sequenceBonus > 0) showTargetSequenceComplete();
    updateComboIndicator(consecutiveAvoidances, comboMultiplier, comboMilestone);
    if (comboMilestone) {
      comboAlert.textContent = `${comboMultiplier}X COMBO! +${avoidancePoints} PTS`;
      comboAlert.hidden = false;
      comboAlert.classList.remove("is-playing");
      void comboAlert.offsetWidth;
      comboAlert.classList.add("is-playing");
      comboToastRemaining = 1500;
    }
    playTone(740, .18, "sine", .06);
    if (activeLevel === 1 && obstaclesAvoided >= levelTarget) completeLevelOne();
    if (activeLevel === 2 && !infiniteSurvival && obstaclesAvoided >= levelTwoCompletionTarget) completeGame();
  }

  function registerCollision(message = "COLLISION!") {
    lives = Math.max(0, lives - 1);
    lifeCount.textContent = String(lives);
    if (infiniteSurvival) updateInfiniteHUD();
    updateUltimateHUD();
    consecutiveAvoidances = 0;
    comboToastRemaining = 0;
    comboAlert.hidden = true;
    updateComboIndicator(0, 1);
    challengeAlertText.textContent = message;
    challengeAlert.className = "challenge-alert is-collision";
    challengeReward.hidden = true;
    challengeAlert.hidden = false;
    challengeAlertRemaining = 1050;
    shell.classList.remove("is-hit");
    void shell.offsetWidth;
    shell.classList.add("is-hit");
    window.setTimeout(() => shell.classList.remove("is-hit"), 450);
    playTone(100, .45, "triangle", .08);
  }

  function saveInfiniteBestScore() {
    const finalScore = Math.floor(score);
    if (finalScore <= infiniteBestScore) return;
    infiniteBestScore = finalScore;
    try {
      window.localStorage.setItem(infiniteBestStorageKey, String(infiniteBestScore));
    } catch (error) {
      console.error("Unable to save the Infinite Survival record.", error);
      infiniteRecordNotice.textContent = "The new record is shown, but could not be saved in this browser.";
      infiniteRecordNotice.hidden = false;
    }
  }

  function finishGame() {
    if (state !== "playing") return;
    state = "over";
    syncUltimateMusic();
    obstacles = [];
    challengeAlert.hidden = true;
    comboAlert.hidden = true;
    updateComboIndicator(0, 1);
    sequenceAlert.hidden = true;
    targetTracker.hidden = true;
    hazardZone = null;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    infiniteHud.hidden = true;
    infiniteGameOverStats.hidden = !infiniteSurvival;
    infiniteRecordNotice.hidden = true;
    if (infiniteSurvival) {
      saveInfiniteBestScore();
      document.getElementById("game-over-kicker").textContent = "PHASE 21 // ENDLESS RUN COMPLETE";
      document.getElementById("game-over-title").textContent = "INFINITE";
      document.getElementById("game-over-emphasis").textContent = "SURVIVAL OVER";
      document.getElementById("game-over-summary").textContent = `SURVIVED ${formatSurvivalTime(infiniteSurvivalMs)}`;
      document.getElementById("infinite-final-obstacles").textContent = String(obstaclesAvoided);
      document.getElementById("infinite-final-time").textContent = formatSurvivalTime(infiniteSurvivalMs);
      document.getElementById("infinite-final-combo").textContent = String(infiniteHighestCombo);
      document.getElementById("infinite-final-best").textContent = String(infiniteBestScore);
      document.querySelector("#retry-button span:first-child").textContent = "PLAY AGAIN";
    } else {
      const ultimateAttempt = activeLevel === 2 && currentPhase === 7;
      const finalPhaseAttempt = activeLevel === 2 && currentPhase === 20;
      document.getElementById("game-over-kicker").textContent = finalPhaseAttempt
        ? "PHASE 20 // RUN COMPLETE"
        : ultimateAttempt ? "ULTIMATE CHALLENGE // RUN COMPLETE" : "SIGNAL LOST // RUN COMPLETE";
      document.getElementById("game-over-title").textContent = "RUN";
      document.getElementById("game-over-emphasis").textContent =
        ultimateAttempt || finalPhaseAttempt ? "INCOMPLETE" : "ENDED";
      document.getElementById("game-over-summary").textContent = finalPhaseAttempt
        ? `FINAL PHASE ${Math.max(0, obstaclesAvoided - phase20Start)} / ${phase20Target} // ${lives} LIVES`
        : ultimateAttempt
          ? `ULTIMATE ${Math.max(0, obstaclesAvoided - ultimateStart)} / ${ultimateTarget} // ${lives} LIVES // ${successfulLaneSwitches} SWITCHES`
          : "Final score";
      document.querySelector("#retry-button span:first-child").textContent = "RUN IT BACK";
    }
    document.getElementById("final-score").textContent = `${Math.floor(score)} pts`;
    gameOverLayer.hidden = false;
    playTone(100, .45, "triangle", .08);
  }

  function completeGame() {
    if (state !== "playing" || activeLevel !== 2 || currentPhase !== 20
      || obstaclesAvoided < levelTwoCompletionTarget) return;
    state = "completed";
    obstacles = [];
    hazardZone = null;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    challengeAlert.hidden = true;
    comboAlert.hidden = true;
    targetTracker.hidden = true;
    precisionPanel.hidden = true;
    gameOverLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    hud.hidden = true;
    gameVictoryLayer.hidden = false;
    infiniteUnlocked = true;
    infiniteMenuButton.hidden = false;
    victoryInfiniteButton.hidden = false;
    document.querySelector("#victory-title span").textContent = "– PHASE 20 COMPLETED!";
    document.querySelector(".game-victory-card .victory-kicker").textContent = "NEXUS ARCADE // PHASE 20 CLEARED";
    const levelOne = previousLevelOneResult || {
      score: previousLevelOneScore || 0,
      obstaclesAvoided: 0,
      successfulLaneSwitches: 0,
      remainingLives: 0
    };
    const levelTwo = {
      score: Math.floor(score),
      obstaclesAvoided,
      successfulLaneSwitches,
      remainingLives: lives
    };
    const totalScore = levelOne.score + levelTwo.score;
    const totalAvoided = levelOne.obstaclesAvoided + levelTwo.obstaclesAvoided;
    const totalSwitches = levelOne.successfulLaneSwitches + levelTwo.successfulLaneSwitches;
    const achievement = lives === 3
      ? "TUNNEL MASTER!"
      : totalScore >= 5000 ? "NEON LEGEND!" : "TUNNEL SURVIVOR!";
    document.getElementById("victory-total-score").textContent = String(totalScore);
    document.getElementById("victory-level-one-score").textContent = String(levelOne.score);
    document.getElementById("victory-level-two-score").textContent = String(levelTwo.score);
    document.getElementById("victory-obstacles").textContent = String(totalAvoided);
    document.getElementById("victory-switches").textContent = String(totalSwitches);
    document.getElementById("victory-phases").textContent = "29 / 29";
    document.getElementById("victory-lives").textContent = String(lives);
    document.getElementById("victory-completion").textContent = "100%";
    document.getElementById("victory-achievement").textContent = achievement;
    document.getElementById("victory-level-one-breakdown").textContent =
      `${levelOne.score} PTS · ${levelOne.obstaclesAvoided} AVOIDS · ${levelOne.successfulLaneSwitches} SWITCHES`;
    document.getElementById("victory-level-two-breakdown").textContent =
      `${levelTwo.score} PTS · ${levelTwo.obstaclesAvoided} AVOIDS · ${levelTwo.successfulLaneSwitches} SWITCHES`;
    victoryScoreDetails.hidden = true;
    victoryViewScoreButton.setAttribute("aria-expanded", "false");
    victoryViewScoreButton.textContent = "VIEW SCORE";
    victoryStorageNotice.hidden = true;
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify({
        level2Unlocked: true,
        infiniteUnlocked: true,
        level1Result: levelOne,
        gameResult: {
          score: totalScore,
          obstaclesAvoided: totalAvoided,
          successfulLaneSwitches: totalSwitches,
          remainingLives: lives,
          phasesCompleted: 29,
          completionPercentage: 100,
          completedAt: new Date().toISOString()
        }
      }));
    } catch (error) {
      console.error("Unable to save the completed game result.", error);
      victoryStorageNotice.textContent = "Your score is shown, but could not be saved in this browser.";
      victoryStorageNotice.hidden = false;
    }
    createVictoryConfetti();
    syncUltimateMusic();
    playTone(880, .45, "sine", .07);
  }

  function completeLevelOne() {
    if (state !== "playing" || activeLevel !== 1) return;
    state = "completed";
    obstacles = [];
    hud.hidden = true;
    gameOverLayer.hidden = true;
    completionNotice.hidden = true;
    document.getElementById("completion-score").textContent = String(Math.floor(score));
    document.getElementById("completion-obstacles").textContent = String(obstaclesAvoided);
    document.getElementById("completion-switches").textContent = String(successfulLaneSwitches);
    document.getElementById("completion-lives").textContent = String(lives);
    document.getElementById("completion-percentage").textContent = "100%";
    levelCompleteLayer.hidden = false;
    createVictoryConfetti();
    playTone(880, .45, "sine", .07);
  }

  function continueToLevelTwo() {
    if (state !== "completed") return;
    const levelOneResult = {
      score: Math.floor(score),
      obstaclesAvoided,
      successfulLaneSwitches,
      remainingLives: lives,
      completionPercentage: 100,
      completedAt: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify({
        level2Unlocked: true,
        infiniteUnlocked,
        level1Result: levelOneResult
      }));
    } catch (error) {
      console.error("Unable to save Level 1 progress.", error);
      completionNotice.textContent = "Progress could not be saved. Level 2 remains locked in this browser.";
      completionNotice.hidden = false;
      return;
    }
    levelTwoUnlocked = true;
    previousLevelOneScore = levelOneResult.score;
    previousLevelOneResult = levelOneResult;
    level2Button.hidden = false;
    completionNotice.hidden = true;
    beginLevelTwo();
  }

  function beginLevelTwo() {
    if (!levelTwoUnlocked) return;
    activeLevel = 2;
    infiniteSurvival = false;
    targetSequences.clear();
    targetTracker.hidden = true;
    sequenceAlert.hidden = true;
    sequenceToastRemaining = 0;
    targetTrackerKey = "";
    hazardZone = null;
    hazardZoneCycle = 0;
    nextHazardZoneAt = 4;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    state = "level2Intro";
    window.scrollTo(0, 0);
    intro.hidden = true;
    hud.hidden = false;
    gameOverLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    gameVictoryLayer.hidden = true;
    infiniteIntroLayer.hidden = true;
    infiniteHud.hidden = true;
    infiniteStageToast.hidden = true;
    infiniteAchievement.hidden = true;
    level2IntroLayer.hidden = false;
    level2IntroLayer.classList.remove("is-arriving");
    void level2IntroLayer.offsetWidth;
    level2IntroLayer.classList.add("is-arriving");
    shell.classList.remove("is-entering");
    shell.classList.add("is-playing");
    shell.classList.add("is-level-two");
    shell.classList.remove("is-infinite", "is-infinite-arriving");
    orientationPanel.hidden = true;
    tutorialLanes.hidden = true;
    scorePanel.hidden = false;
    speedIndicator.hidden = false;
    advancedModeLabel.hidden = false;
    levelProgress.hidden = true;
    challengeBanner.textContent = "LEVEL 2 // ADVANCED MODE";
    hudStatus.textContent = "LEVEL 2 // ADVANCED MODE";
    score = 0;
    resetPrecisionState();
    lives = 3;
    obstaclesAvoided = 0;
    successfulLaneSwitches = 0;
    consecutiveAvoidances = 0;
    comboToastRemaining = 0;
    comboAlert.hidden = true;
    updateComboIndicator(0, 1);
    scoreValue.textContent = "0000";
    previousScoreMetric.hidden = false;
    const previousScoreText = previousLevelOneScore === null ? "--" : String(previousLevelOneScore);
    previousScoreValue.textContent = previousScoreText;
    level2IntroScore.textContent = previousScoreText;
    lifeCount.textContent = String(lives);
    currentPhase = 1;
    updatePhaseDisplay();
    updateLevelProgress();
    spawnClock = 0;
    challengeAlertRemaining = 0;
    challengeAlert.hidden = true;
    lane = 0;
    visualLane = 0;
    laneTransition = null;
    setLane(0);
    speed = getBaseSpeed();
    window.clearTimeout(speedAnimationTimer);
    speedIndicator.classList.remove("is-boosting");
    updateSpeed();
    obstacles = [];
    nextObstacleLane = 0;
    obstaclePatternIndex = 0;
    spawnClock = 0;
    nextSpawnDelay = 0;
    playerEntranceProgress = 0;
    level2IntroRemaining = reducedMotion ? 700 : 2800;
    level2IntroContinue.focus({ preventScroll: true });
    lastTime = performance.now();
  }

  function beginInfiniteIntro() {
    if (!infiniteUnlocked) return;
    state = "infiniteReady";
    activeLevel = 2;
    infiniteSurvival = true;
    infiniteStage = 1;
    infiniteGoldenRemaining = 0;
    intro.hidden = true;
    hud.hidden = true;
    scorePanel.hidden = true;
    infiniteHud.hidden = true;
    gameOverLayer.hidden = true;
    gameVictoryLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    level2IntroLayer.hidden = true;
    infiniteIntroLayer.hidden = false;
    infiniteIntroLayer.classList.remove("is-arriving");
    void infiniteIntroLayer.offsetWidth;
    infiniteIntroLayer.classList.add("is-arriving");
    shell.classList.remove("is-level-two", "is-entering", "is-infinite-arriving");
    shell.classList.add("is-playing", "is-infinite");
    advancedModeLabel.hidden = true;
    orientationPanel.hidden = true;
    tutorialLanes.hidden = true;
    scorePanel.hidden = true;
    speedIndicator.hidden = true;
    infiniteIntroBest.textContent = String(infiniteBestScore);
    lane = 0;
    visualLane = 0;
    laneTransition = null;
    setLane(0);
    infiniteEnterButton.focus({ preventScroll: true });
    shell.classList.add("is-infinite-arriving");
    window.setTimeout(() => shell.classList.remove("is-infinite-arriving"), reducedMotion ? 20 : 1200);
    lastTime = performance.now();
  }

  function startInfiniteSurvival() {
    if (!infiniteUnlocked || !infiniteSurvival
      || (state !== "infiniteReady" && state !== "over")) return;
    state = "playing";
    activeLevel = 2;
    score = 0;
    lives = 3;
    obstaclesAvoided = 0;
    successfulLaneSwitches = 0;
    consecutiveAvoidances = 0;
    infiniteSurvivalMs = 0;
    infiniteStage = 1;
    infiniteHighestCombo = 0;
    infiniteGoldenRemaining = 0;
    infiniteStageToastRemaining = 0;
    infiniteAchievementsShown.clear();
    comboToastRemaining = 0;
    sequenceToastRemaining = 0;
    targetSequences.clear();
    targetTrackerKey = "";
    hazardZone = null;
    hazardZoneCycle = 0;
    nextHazardZoneAt = Number.MAX_SAFE_INTEGER;
    hazardZoneAlert.dataset.phase = "";
    obstacles = [];
    obstaclePatternIndex = 0;
    nextObstacleLane = Math.floor(random(0, 2));
    spawnClock = 0;
    nextSpawnDelay = 0;
    lane = 0;
    visualLane = 0;
    laneTransition = null;
    playerEntranceProgress = 1;
    resetPrecisionState();
    shell.classList.remove("is-infinite-arriving", "is-hit");
    shell.classList.add("is-playing", "is-infinite");
    intro.hidden = true;
    hud.hidden = false;
    scorePanel.hidden = true;
    infiniteHud.hidden = false;
    infiniteIntroLayer.hidden = true;
    gameOverLayer.hidden = true;
    gameVictoryLayer.hidden = true;
    level2IntroLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    advancedModeLabel.hidden = true;
    orientationPanel.hidden = true;
    tutorialLanes.hidden = true;
    speedIndicator.hidden = false;
    challengeAlert.hidden = true;
    challengeAlertRemaining = 0;
    comboAlert.hidden = true;
    sequenceAlert.hidden = true;
    targetTracker.hidden = true;
    hazardZoneAlert.hidden = true;
    infiniteAchievement.hidden = true;
    infiniteStageToast.hidden = true;
    infiniteRecordNotice.hidden = true;
    infiniteGameOverStats.hidden = true;
    scoreValue.textContent = "0000";
    lifeCount.textContent = String(lives);
    currentPhase = 21;
    updatePhaseDisplay();
    speed = getBaseSpeed();
    window.clearTimeout(speedAnimationTimer);
    speedIndicator.classList.remove("is-boosting");
    updateSpeed();
    updateInfiniteHUD();
    spawnObstacle();
    showInfiniteStageToast();
    lastTime = performance.now();
  }

  function startLevelTwoRun() {
    if (state !== "level2Intro") return;
    state = "playing";
    level2IntroRemaining = 0;
    playerEntranceProgress = 1;
    level2IntroLayer.hidden = true;
    hudStatus.textContent = "LEVEL 2 // ADVANCED MODE";
    spawnClock = 0;
    nextObstacleLane = 0;
    obstaclePatternIndex = 0;
    obstacles = [];
    targetSequences.clear();
    hazardZone = null;
    hazardZoneCycle = 0;
    nextHazardZoneAt = 4;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    spawnObstacle();
    updateTargetTracker();
    lastTime = performance.now();
  }

  function loadSavedProgress() {
    try {
      const saved = window.localStorage.getItem(progressStorageKey);
      if (!saved) return;
      const progress = JSON.parse(saved);
      if (!progress || typeof progress.level2Unlocked !== "boolean") {
        throw new Error("Saved progress has an invalid format.");
      }
      if (progress.level2Unlocked) {
        const result = progress.level1Result;
        if (!result || !Number.isFinite(result.score)
          || !Number.isFinite(result.obstaclesAvoided)
          || !Number.isFinite(result.successfulLaneSwitches)
          || !Number.isFinite(result.remainingLives)) {
          throw new Error("Saved Level 1 result is incomplete.");
        }
        previousLevelOneResult = {
          score: result.score,
          obstaclesAvoided: result.obstaclesAvoided,
          successfulLaneSwitches: result.successfulLaneSwitches,
          remainingLives: result.remainingLives,
          completionPercentage: Number.isFinite(result.completionPercentage) ? result.completionPercentage : 100
        };
        previousLevelOneScore = result.score;
      }
      levelTwoUnlocked = progress.level2Unlocked;
      infiniteUnlocked = progress.infiniteUnlocked === true;
      level2Button.hidden = !levelTwoUnlocked;
      infiniteMenuButton.hidden = !infiniteUnlocked;
    } catch (error) {
      console.error("Unable to load saved game progress.", error);
      introStorageNotice.textContent = "Saved progress could not be read. Level 2 may be unavailable.";
      introStorageNotice.hidden = false;
    }
  }

  function loadInfiniteBestScore() {
    try {
      const savedScore = window.localStorage.getItem(infiniteBestStorageKey);
      if (savedScore === null) return;
      const parsedScore = Number(savedScore);
      if (!Number.isSafeInteger(parsedScore) || parsedScore < 0) {
        throw new Error("Saved Infinite Survival score has an invalid format.");
      }
      infiniteBestScore = parsedScore;
      updateInfiniteHUD();
    } catch (error) {
      console.error("Unable to load the Infinite Survival record.", error);
      introStorageNotice.textContent = "The saved Infinite Survival record could not be read.";
      introStorageNotice.hidden = false;
    }
  }

  function returnToTitle() {
    state = "intro";
    syncUltimateMusic();
    activeLevel = 1;
    infiniteSurvival = false;
    level2IntroRemaining = 0;
    playerEntranceProgress = 1;
    obstacles = [];
    targetSequences.clear();
    targetTracker.hidden = true;
    sequenceAlert.hidden = true;
    sequenceToastRemaining = 0;
    targetTrackerKey = "";
    hazardZone = null;
    hazardZoneAlert.hidden = true;
    hazardZoneAlert.dataset.phase = "";
    score = 0;
    resetPrecisionState();
    scorePanel.hidden = true;
    infiniteHud.hidden = true;
    speedIndicator.hidden = true;
    window.clearTimeout(speedAnimationTimer);
    speedIndicator.classList.remove("is-boosting");
    challengeAlert.hidden = true;
    infiniteStageToast.hidden = true;
    infiniteAchievement.hidden = true;
    infiniteRecordNotice.hidden = true;
    challengeAlertRemaining = 0;
    comboAlert.hidden = true;
    updateComboIndicator(0, 1);
    shell.classList.remove("is-hit");
    shell.classList.remove("is-entering", "is-playing");
    shell.classList.remove("is-level-two");
    shell.classList.remove("is-infinite", "is-infinite-arriving");
    intro.hidden = false;
    hud.hidden = true;
    gameOverLayer.hidden = true;
    levelCompleteLayer.hidden = true;
    gameVictoryLayer.hidden = true;
    level2IntroLayer.hidden = true;
    infiniteIntroLayer.hidden = true;
    advancedModeLabel.hidden = true;
    ultimatePanel.hidden = true;
    delete shell.dataset.ultimateSection;
    previousScoreMetric.hidden = true;
    infiniteMenuButton.hidden = !infiniteUnlocked;
    startButton.disabled = false;
  }

  function openModal(kind) {
    modalLayer.hidden = false;
    if (kind === "instructions") {
      modalTitle.textContent = "HOW TO PLAY";
      modalContent.innerHTML = `
        <ul class="instructions-list">
          <li><span class="instruction-key">← →</span><span>Shift between the two tunnel lanes.</span></li>
          <li><span class="instruction-key">A / D</span><span>Use the left and right keys as an alternative.</span></li>
          <li><span class="instruction-key">PLAN</span><span>Red/orange markers flag hazards; cyan SAFE marks the open lane.</span></li>
          <li><span class="instruction-key">TARGETS</span><span>In Level 2, follow both target markers and use the safe route to clear each two-step sequence for +25 points.</span></li>
          <li><span class="instruction-key">MOVERS</span><span>Level 2 barriers slide within their lane; follow the direction arrows and use the opposite safe lane.</span></li>
          <li><span class="instruction-key">ZONES</span><span>Watch the countdown, switch lanes before danger activates, and use the temporary safe periods.</span></li>
          <li><span class="instruction-key">COMBO</span><span>Successful avoids earn 10 points; 3 in a row earns 3× points and 5 earns 5×. A collision resets the streak.</span></li>
          <li><span class="instruction-key">FAST PHASE</span><span>Level 2 Phase 4 increases speed, closes obstacle gaps and adds moving barriers.</span></li>
          <li><span class="instruction-key">COMBINED</span><span>Level 2 Phase 5 mixes static, moving and timed hazards; follow the cyan targets and warning markers.</span></li>
          <li><span class="instruction-key">TIMING</span><span>Level 2 Phase 6 uses WAIT, GET READY and SWITCH NOW signals. Switch in the window for precision points.</span></li>
          <li><span class="instruction-key">ULTIMATE</span><span>Phase 7 has five six-obstacle tests. Survive all 30 barriers and danger zones to clear the tunnel; enable sound for the challenge soundtrack.</span></li>
          <li><span class="instruction-key">FINAL RUN</span><span>Clear Phases 8–19, then survive the eight-obstacle Phase 20 finale to unlock the endless tunnel.</span></li>
          <li><span class="instruction-key">INFINITE</span><span>Phase 21 has no finish line. Stages introduce static barriers, moving hazards, dual targets and danger zones; your best score is saved.</span></li>
          <li><span class="instruction-key">DODGE</span><span>Switch before the obstacle reaches the player.</span></li>
          <li><span class="instruction-key">SURVIVE</span><span>The tunnel gets faster the farther you travel.</span></li>
        </ul>`;
    } else {
      modalTitle.textContent = "SETTINGS";
      modalContent.innerHTML = `
        <div class="setting-row"><label for="difficulty-select">Run intensity</label>
          <select id="difficulty-select">
            <option value="relaxed"${difficulty === "relaxed" ? " selected" : ""}>RELAXED</option>
            <option value="normal"${difficulty === "normal" ? " selected" : ""}>STANDARD</option>
            <option value="expert"${difficulty === "expert" ? " selected" : ""}>EXPERT</option>
          </select>
        </div>
        <div class="setting-row"><span>Sound effects &amp; music</span>
          <button class="toggle-button" id="sound-setting" type="button" role="switch" aria-checked="${soundEnabled}">${soundEnabled ? "ON" : "OFF"}</button>
        </div>`;
      document.getElementById("difficulty-select").addEventListener("change", (event) => {
        difficulty = event.target.value;
      });
      document.getElementById("sound-setting").addEventListener("click", (event) => {
        setSoundEnabled(!soundEnabled);
        event.currentTarget.setAttribute("aria-checked", String(soundEnabled));
        event.currentTarget.textContent = soundEnabled ? "ON" : "OFF";
      });
    }
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    modalLayer.hidden = true;
  }

  function setSoundEnabled(enabled) {
    soundEnabled = enabled;
    const button = document.getElementById("sound-button");
    button.setAttribute("aria-pressed", String(enabled));
    button.querySelector("span:last-child").textContent = enabled ? "SOUND ON" : "SOUND OFF";
    button.querySelector(".sound-glyph").textContent = enabled ? ")))" : "◖";
    if (enabled && !audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioContext = new AudioContextClass();
    }
    if (audioContext && audioContext.state === "suspended" && enabled) audioContext.resume();
    syncUltimateMusic();
  }

  function playMusicNote(frequency, type, duration, volume) {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + .018);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }

  function syncUltimateMusic() {
    const shouldPlay = soundEnabled && audioContext && activeLevel === 2
      && (currentPhase === 7 || currentPhase === 19) && state === "playing";
    if (!shouldPlay) {
      window.clearTimeout(ultimateMusicTimer);
      ultimateMusicTimer = 0;
      ultimateMusicStep = 0;
      return;
    }
    if (ultimateMusicTimer) return;

    const notes = currentPhase === 19
      ? [164.81, 246.94, 329.63, 392, 246.94, 369.99, 493.88, 392]
      : [146.83, 220, 293.66, 369.99, 220, 329.63, 440, 369.99];
    const step = ultimateMusicStep;
    playMusicNote(notes[step], step % 2 === 0 ? "triangle" : "sine", .2, .018);
    if (step % 4 === 0) playMusicNote(notes[step] / 2, "sine", .38, .025);
    ultimateMusicStep = (step + 1) % notes.length;
    ultimateMusicTimer = window.setTimeout(() => {
      ultimateMusicTimer = 0;
      syncUltimateMusic();
    }, currentPhase === 19 ? 160 : 190);
  }

  function playTone(frequency, duration, type, volume) {
    if (!soundEnabled || !audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  }

  function updateGame(dt) {
    if (comboToastRemaining > 0) {
      comboToastRemaining -= dt;
      if (comboToastRemaining <= 0) {
        comboAlert.hidden = true;
        comboAlert.classList.remove("is-playing");
      }
    }

    if (sequenceToastRemaining > 0) {
      sequenceToastRemaining -= dt;
      if (sequenceToastRemaining <= 0) {
        sequenceAlert.hidden = true;
        sequenceAlert.classList.remove("is-playing");
      }
    }

    if (challengeAlertRemaining > 0) {
      challengeAlertRemaining -= dt;
      if (challengeAlertRemaining <= 0) challengeAlert.hidden = true;
    }

    if (state === "level2Intro") {
      level2IntroRemaining -= dt;
      playerEntranceProgress = Math.min(1, playerEntranceProgress + dt / 1600);
      if (level2IntroRemaining <= 0) startLevelTwoRun();
      return;
    }
    if (state !== "playing") return;
    if (infiniteSurvival) advanceInfiniteSurvival(dt);
    updateSpeed();
    score += dt * speed * 17;
    scoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    if (activeLevel === 2 && currentPhase === 7) {
      ultimateScoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    }
    velocityReadout.textContent = `${(1 + score / 2400).toFixed(2)} C`;
    updateHazardZone(dt);
    const zoneSequenceDue = activeLevel === 2 && obstaclesAvoided >= nextHazardZoneAt;
    if (hazardZone || zoneSequenceDue) {
      spawnClock = 0;
    } else {
      spawnClock += dt;
      if (spawnClock >= nextSpawnDelay) {
        spawnClock = 0;
        spawnObstacle();
      }
    }
    const centerX = width * .5;
    const centerY = height * .48;
    const minSide = Math.min(width, height);
    const playerBounds = getPlayerBounds(centerX, minSide);
    const remainingObstacles = [];
    let collided = false;
    let zoneCollision = false;
    for (const obstacle of obstacles) {
      obstacle.progress += dt * speed * 2.15;
      updateObstacleMotion(obstacle, dt);
      if (boundsOverlap(getObstacleBounds(obstacle, centerX, centerY, minSide), playerBounds)) {
        collided = true;
        recordTargetSequenceOutcome(obstacle, false);
        continue;
      }
      if (obstacle.progress > 1.12) {
        rewardAvoidance(obstacle);
        if (state !== "playing") break;
      } else {
        remainingObstacles.push(obstacle);
      }
    }
    if (hazardZone && hazardZone.phase === "active" && !hazardZone.hit
      && boundsOverlap(getHazardZoneBounds(centerX, minSide), playerBounds)) {
      hazardZone.hit = true;
      zoneCollision = true;
      collided = true;
      hazardZoneLabel.textContent = "DANGER ZONE HIT!";
      hazardZoneHint.textContent = `SWITCH TO LANE ${hazardZone.safeLane + 1}`;
    }
    obstacles = state === "playing" ? remainingObstacles : [];
    if (collided && state === "playing") {
      registerCollision(zoneCollision ? "DANGER ZONE HIT!" : "COLLISION!");
      if (lives === 0) finishGame();
    }
  }

  function frame(now) {
    const dt = Math.min(now - (lastTime || now), 50);
    lastTime = now;
    elapsed += dt;
    updateGame(dt);
    updateLaneTransition(dt);
    updateTargetTracker();
    updatePrecisionIndicator();
    drawBackground(now, dt);
    requestAnimationFrame(frame);
  }

  startButton.addEventListener("click", beginGame);
  level2Button.addEventListener("click", beginLevelTwo);
  level2IntroContinue.addEventListener("click", startLevelTwoRun);
  tutorialContinue.addEventListener("click", beginRun);
  document.getElementById("continue-level-two").addEventListener("click", continueToLevelTwo);
  document.getElementById("replay-level-one").addEventListener("click", beginGame);
  document.getElementById("victory-play-again").addEventListener("click", beginGame);
  document.getElementById("victory-main-menu").addEventListener("click", returnToTitle);
  victoryInfiniteButton.addEventListener("click", beginInfiniteIntro);
  infiniteMenuButton.addEventListener("click", beginInfiniteIntro);
  infiniteEnterButton.addEventListener("click", startInfiniteSurvival);
  victoryViewScoreButton.addEventListener("click", () => {
    const expanded = victoryViewScoreButton.getAttribute("aria-expanded") !== "true";
    victoryViewScoreButton.setAttribute("aria-expanded", String(expanded));
    victoryScoreDetails.hidden = !expanded;
    victoryViewScoreButton.textContent = expanded ? "HIDE SCORE" : "VIEW SCORE";
  });
  document.getElementById("retry-button").addEventListener("click", () => {
    if (infiniteSurvival) startInfiniteSurvival();
    else if (activeLevel === 2) beginLevelTwo();
    else beginGame();
  });
  document.getElementById("return-title").addEventListener("click", returnToTitle);
  document.getElementById("exit-game").addEventListener("click", returnToTitle);
  document.getElementById("instructions-button").addEventListener("click", () => openModal("instructions"));
  document.getElementById("settings-button").addEventListener("click", () => openModal("settings"));
  document.getElementById("sound-button").addEventListener("click", () => setSoundEnabled(!soundEnabled));
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalLayer.addEventListener("click", (event) => {
    if (event.target === modalLayer) closeModal();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modalLayer.hidden) closeModal();
      else if (state === "playing" || state === "tutorial" || state === "completed"
        || state === "level2Intro" || state === "infiniteReady") returnToTitle();
      else if (state === "over") returnToTitle();
      return;
    }
    if (state !== "playing" && state !== "tutorial") return;
    if (event.repeat) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") event.preventDefault();
      return;
    }
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
      event.preventDefault();
      requestLaneChange(-1);
    } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
      event.preventDefault();
      requestLaneChange(1);
    }
  });
  window.addEventListener("resize", resize);
  loadSavedProgress();
  loadInfiniteBestScore();
  resize();
  laneMarkers[0].classList.add("active");
  requestAnimationFrame(frame);
})();