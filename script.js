(() => {
  "use strict";

  const canvas = document.getElementById("tunnel-canvas");
  const ctx = canvas.getContext("2d");
  const shell = document.getElementById("game-shell");
  const intro = document.getElementById("intro-screen");
  const startButton = document.getElementById("start-button");
  const hud = document.getElementById("game-hud");
  const scorePanel = document.getElementById("score-panel");
  const scoreValue = document.getElementById("score-value");
  const lifeCount = document.getElementById("life-count");
  const avoidedCount = document.getElementById("avoided-count");
  const phaseValue = document.getElementById("phase-value");
  const phaseProgressBar = document.getElementById("phase-progress-bar");
  const phaseProgressFill = document.getElementById("phase-progress-fill");
  const phaseProgressValue = document.getElementById("phase-progress-value");
  const levelProgressBar = document.getElementById("level-progress-bar");
  const levelProgressFill = document.getElementById("level-progress-fill");
  const levelProgressValue = document.getElementById("level-progress-value");
  const speedIndicator = document.getElementById("speed-indicator");
  const speedValue = document.getElementById("speed-value");
  const hudStatus = document.getElementById("hud-status");
  const challengeAlert = document.getElementById("challenge-alert");
  const challengeAlertText = document.getElementById("challenge-alert-text");
  const challengeReward = document.getElementById("challenge-reward");
  const comboAlert = document.getElementById("combo-alert");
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
  const levelTarget = 18;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const random = (min, max) => min + Math.random() * (max - min);
  const obstaclePattern = ["block", "cube", "barrier", "barrier-pair", "cube", "barrier", "block", "barrier-pair"];
  const particleTints = ["94, 238, 255", "168, 126, 255", "255, 112, 224"];
  // Keep the alternating hazards separated by a safe lane-switch window at the speed cap.
  const phaseSpacing = [
    { min: 2050, max: 2450 },
    { min: 1750, max: 2100 },
    { min: 1400, max: 1750 }
  ];

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let lastTime = 0;
  let elapsed = 0;
  let state = "intro";
  let lane = 0;
  let visualLane = 0;
  let laneTransition = null;
  let laneTwoExplored = false;
  let laneOneReturned = false;
  let score = 0;
  let lives = 3;
  let speed = 0.00026;
  let spawnClock = 0;
  let obstaclesAvoided = 0;
  let nextObstacleLane = 0;
  let obstaclePatternIndex = 0;
  let nextSpawnDelay = 0;
  let collisionAlertRemaining = 0;
  let currentPhase = 1;
  let consecutiveAvoidances = 0;
  let comboToastRemaining = 0;
  let speedAnimationTimer = 0;
  let obstacles = [];
  let soundEnabled = false;
  let audioContext = null;
  let mutedMusic = false;
  let difficulty = "normal";
  let stars = [];
  let particles = [];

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
    const bg = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * .75);
    bg.addColorStop(0, "#17142f");
    bg.addColorStop(.38, "#0c1028");
    bg.addColorStop(1, "#060611");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(centerX, centerY, minSide * .02, centerX, centerY, minSide * .72);
    glow.addColorStop(0, "rgba(100, 67, 195, .14)");
    glow.addColorStop(.48, "rgba(15, 138, 187, .08)");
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
      const particleSpeed = .012 + (state === "playing" ? speed * 24 : 0);
      const drift = (now * particleSpeed * particle.depth + particle.phase * 30) % (height + 40);
      const pY = (particle.y + drift) % (height + 40) - 20;
      const pX = particle.x + Math.sin(now * .0007 + particle.phase) * 18;
      const alpha = .18 + .44 * particle.depth;
      const tint = particleTints[Math.floor((now * .001 + particle.phase) % particleTints.length)];
      ctx.fillStyle = `rgba(${tint}, ${alpha})`;
      ctx.shadowColor = `rgb(${tint})`;
      ctx.shadowBlur = particle.size * 5;
      ctx.beginPath();
      ctx.arc(pX, pY, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    const tunnelInset = minSide * .055;
    const maxW = Math.min(width * .86, minSide * 1.12);
    const maxH = Math.min(height * .85, minSide * 1.02);
    const aspect = maxW / maxH;
    const count = 15;
    const tunnelSpeed = state === "playing" ? speed : state === "tutorial" ? .000035 : .00017;
    const phase = (elapsed * tunnelSpeed) % 1;
    for (let i = count - 1; i >= 0; i--) {
      const z = ((i / count + phase) % 1);
      const depth = .035 + z * .965;
      const curve = Math.pow(depth, 1.5);
      const boxW = tunnelInset * 1.5 + maxW * curve;
      const boxH = boxW / aspect;
      const y = centerY + Math.sin(elapsed * .00045 + z * 4) * depth * 8;
      const alpha = .12 + depth * .62;
      const hue = 184 + Math.sin(i * .49 + elapsed * .0002) * 54;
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

    const streakCount = state === "playing" ? 22 : state === "tutorial" ? 3 : 13;
    const speedRatio = state === "playing" ? speed / .00021 : 1;
    const activeStreakCount = state === "playing" ? Math.min(34, streakCount + Math.floor(Math.max(0, speedRatio - 1) * 12)) : streakCount;
    for (let i = 0; i < activeStreakCount; i++) {
      const angle = (i / activeStreakCount) * Math.PI * 2;
      const speedFactor = state === "playing" ? 1.7 * speedRatio : state === "tutorial" ? .12 : .75;
      const progress = ((elapsed * speedFactor * .00042 + i * .137) % 1);
      const start = minSide * (.12 + progress * .07);
      const end = start + 10 + progress * (state === "playing" ? 140 * speedRatio : 75);
      const x1 = centerX + Math.cos(angle) * start;
      const y1 = centerY + Math.sin(angle) * start;
      const x2 = centerX + Math.cos(angle) * end;
      const y2 = centerY + Math.sin(angle) * end;
      const streakGradient = ctx.createLinearGradient(x1, y1, x2, y2);
      streakGradient.addColorStop(0, "rgba(111, 240, 255, 0)");
      streakGradient.addColorStop(1, i % 4 === 0 ? "rgba(250, 86, 223, .46)" : "rgba(85, 227, 255, .4)");
      ctx.strokeStyle = streakGradient;
      ctx.lineWidth = i % 3 === 0 ? 1.5 : .8;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    if (state === "tutorial" || state === "playing") {
      drawLaneGuides(centerX, centerY, minSide);
      if (state === "playing") drawObstacles(centerX, centerY, minSide);
      drawPlayer(centerX, minSide);
    }
    ctx.globalAlpha = 1;
  }

  function laneX(index, y, centerX) {
    const totalLaneWidth = Math.min(width * .64, 680) * (y / height);
    return centerX + (index - .5) * .5 * totalLaneWidth;
  }

  function drawLaneGuides(centerX, centerY, minSide) {
    const horizonY = centerY + height * .035;
    const foregroundY = height * .97;
    const laneWidth = Math.min(width * .64, 680);
    ctx.save();
    ctx.lineWidth = Math.max(1, minSide / 700);
    ctx.shadowColor = "#4deeff";
    ctx.shadowBlur = 12;

    for (const boundary of [-.5, 0, .5]) {
      const laneGlow = "80, 227, 255";
      const gradient = ctx.createLinearGradient(0, horizonY, 0, foregroundY);
      gradient.addColorStop(0, `rgba(${laneGlow}, .05)`);
      gradient.addColorStop(.52, boundary === 0 ? "rgba(118, 205, 255, .3)" : `rgba(${laneGlow}, .25)`);
      gradient.addColorStop(1, boundary === 0 ? "rgba(118, 205, 255, .8)" : `rgba(${laneGlow}, .67)`);
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(centerX + boundary * laneWidth * .12, horizonY);
      ctx.lineTo(centerX + boundary * laneWidth, foregroundY);
      ctx.stroke();
    }

    const rungPhase = (elapsed * (state === "playing" ? speed : state === "tutorial" ? .000025 : .00014)) % 1;
    for (let index = 0; index < 6; index++) {
      const progress = (index / 6 + rungPhase) % 1;
      const perspective = progress * progress;
      const y = horizonY + (foregroundY - horizonY) * perspective;
      const halfWidth = laneWidth * (.12 + perspective * .38);
      ctx.strokeStyle = `rgba(91, 223, 255, ${.06 + perspective * .14})`;
      ctx.lineWidth = .7 + perspective;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(centerX - halfWidth, y);
      ctx.lineTo(centerX + halfWidth, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function getObstacleBounds(obstacle, centerX, centerY, minSide) {
    const playerY = height * .79;
    const y = centerY + (playerY - centerY) * obstacle.progress;
    const x = laneX(obstacle.lane, y, centerX);
    const scale = Math.min(1, minSide / 650);
    if (obstacle.kind) {
      const laneSpan = Math.min(width * .64, 680) * (y / height) * .5;
      const isBarrier = obstacle.kind === "barrier" || obstacle.kind === "barrier-pair";
      const obstacleWidth = obstacle.kind === "cube"
        ? Math.max(16, laneSpan * (.34 + obstacle.progress * .22))
        : laneSpan * (isBarrier ? .9 : .76);
      const obstacleHeight = obstacle.kind === "cube"
        ? obstacleWidth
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

  function boundsOverlap(first, second) {
    return first.left < second.right && first.right > second.left
      && first.top < second.bottom && first.bottom > second.top;
  }

  function drawObstacles(centerX, centerY, minSide) {
    const playerScale = Math.min(1, minSide / 650);
    for (const obstacle of obstacles) {
      if (obstacle.kind) {
        const bounds = getObstacleBounds(obstacle, centerX, centerY, minSide);
        ctx.save();
        ctx.shadowColor = "#ff304f";
        ctx.shadowBlur = 13 + obstacle.progress * 15;
        if (obstacle.kind === "cube") {
          const face = bounds.width * .66;
          ctx.fillStyle = "rgba(255, 43, 68, .68)";
          ctx.strokeStyle = "#ff8491";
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
        } else if (obstacle.kind === "barrier" || obstacle.kind === "barrier-pair") {
          const barrierCount = obstacle.kind === "barrier-pair" ? 2 : 1;
          const barrierHeight = barrierCount === 1 ? bounds.height : bounds.height * .3;
          for (let barrier = 0; barrier < barrierCount; barrier++) {
            const offset = (barrier - (barrierCount - 1) / 2) * bounds.height * .42;
            const barrierY = bounds.y + offset;
            const barrierTop = barrierY - barrierHeight / 2;
            roundedRectPath(bounds.left, barrierTop, bounds.width, barrierHeight, Math.max(2, barrierHeight * .14));
            ctx.fillStyle = "rgba(255, 40, 76, .35)";
            ctx.strokeStyle = "#ff677c";
            ctx.lineWidth = 1.5;
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = "#ffc2ca";
            ctx.lineWidth = Math.max(1.5, barrierHeight * .12);
            ctx.beginPath();
            ctx.moveTo(bounds.left + bounds.width * .12, barrierY);
            ctx.lineTo(bounds.right - bounds.width * .12, barrierY);
            ctx.stroke();
            ctx.strokeStyle = "rgba(255, 94, 125, .85)";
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
          ctx.fillStyle = "rgba(255, 42, 69, .78)";
          ctx.strokeStyle = "#ff7787";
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
    const dangerX = laneX(obstacle.lane, warningY, centerX);
    const safeX = laneX(1 - obstacle.lane, warningY, centerX);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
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
    const playerY = height * .79;
    const playerScale = Math.min(1, minSide / 650);
    const x = laneX(visualLane, playerY, centerX);
    const shipSize = 21 * playerScale;
    const trailLength = (31 + Math.sin(elapsed * .012) * 5) * playerScale;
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
    gameOverLayer.hidden = true;
    shell.classList.add("is-entering");
    startButton.disabled = true;
    playTone(180, .35, "sawtooth", .05);
    window.setTimeout(() => {
      if (state !== "entering") return;
      state = "tutorial";
      score = 0;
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
      collisionAlertRemaining = 0;
      comboAlert.hidden = true;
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
    orientationPanel.hidden = true;
    tutorialLanes.hidden = true;
    scorePanel.hidden = false;
    speedIndicator.hidden = false;
    score = 0;
    lives = 3;
    obstaclesAvoided = 0;
    currentPhase = 1;
    nextObstacleLane = 0;
    obstaclePatternIndex = 0;
    consecutiveAvoidances = 0;
    comboToastRemaining = 0;
    comboAlert.hidden = true;
    scoreValue.textContent = "0000";
    lifeCount.textContent = String(lives);
    avoidedCount.textContent = `0 / ${levelTarget}`;
    hudStatus.textContent = "PHASE 1 // PATTERN ACTIVE";
    spawnClock = 0;
    collisionAlertRemaining = 0;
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

  function getPhaseState() {
    if (obstaclesAvoided < 4) return { phase: 1, progress: obstaclesAvoided / 4 };
    if (obstaclesAvoided < 10) return { phase: 2, progress: (obstaclesAvoided - 4) / 6 };
    return { phase: 3, progress: Math.min((obstaclesAvoided - 10) / (levelTarget - 10), 1) };
  }

  function getBaseSpeed() {
    return difficulty === "relaxed" ? .0002 : difficulty === "expert" ? .00024 : .00022;
  }

  function getTargetSpeed() {
    const phaseState = getPhaseState();
    return Math.min(getBaseSpeed() + ((phaseState.phase - 1 + phaseState.progress) * .000008), .00032);
  }

  function updatePhaseDisplay() {
    const phaseState = getPhaseState();
    if (phaseState.phase !== currentPhase) {
      currentPhase = phaseState.phase;
      hudStatus.textContent = `PHASE ${currentPhase} // OBSTACLES CLOSER`;
    }
    phaseValue.textContent = `PHASE ${currentPhase}`;
    const percent = Math.floor(phaseState.progress * 100);
    phaseProgressValue.textContent = `${percent}%`;
    phaseProgressFill.style.width = `${percent}%`;
    phaseProgressBar.setAttribute("aria-valuenow", String(percent));
  }

  function updateLevelProgress() {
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
    speedValue.textContent = `${(speed / getBaseSpeed()).toFixed(3)}x`;
    if (!speedIncreased) return;
    speedIndicator.classList.remove("is-boosting");
    void speedIndicator.offsetWidth;
    speedIndicator.classList.add("is-boosting");
    window.clearTimeout(speedAnimationTimer);
    speedAnimationTimer = window.setTimeout(() => speedIndicator.classList.remove("is-boosting"), 750);
  }

  function spawnObstacle() {
    obstacles.push({
      lane: nextObstacleLane,
      kind: obstaclePattern[obstaclePatternIndex % obstaclePattern.length],
      progress: 0
    });
    nextObstacleLane = 1 - nextObstacleLane;
    obstaclePatternIndex += 1;
    const spacing = phaseSpacing[Math.min(currentPhase - 1, phaseSpacing.length - 1)];
    nextSpawnDelay = random(spacing.min, spacing.max);
  }

  function rewardAvoidance() {
    obstaclesAvoided += 1;
    consecutiveAvoidances += 1;
    const comboBonus = consecutiveAvoidances >= 3 && consecutiveAvoidances % 3 === 0
      ? consecutiveAvoidances / 3 * 5 : 0;
    score += 10 + comboBonus;
    scoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    updateLevelProgress();
    updatePhaseDisplay();
    if (consecutiveAvoidances >= 3 && consecutiveAvoidances % 3 === 0) {
      comboAlert.textContent = `${consecutiveAvoidances}X COMBO! +${comboBonus} PTS`;
      comboAlert.hidden = false;
      comboAlert.classList.remove("is-playing");
      void comboAlert.offsetWidth;
      comboAlert.classList.add("is-playing");
      comboToastRemaining = 1500;
    }
    playTone(740, .18, "sine", .06);
    if (obstaclesAvoided >= levelTarget) finishGame(true);
  }

  function registerCollision() {
    lives = Math.max(0, lives - 1);
    lifeCount.textContent = String(lives);
    consecutiveAvoidances = 0;
    comboToastRemaining = 0;
    comboAlert.hidden = true;
    challengeAlertText.textContent = "COLLISION!";
    challengeAlert.className = "challenge-alert is-collision";
    challengeReward.hidden = true;
    challengeAlert.hidden = false;
    collisionAlertRemaining = 1050;
    shell.classList.remove("is-hit");
    void shell.offsetWidth;
    shell.classList.add("is-hit");
    window.setTimeout(() => shell.classList.remove("is-hit"), 450);
    playTone(100, .45, "triangle", .08);
  }

  function finishGame(levelCleared) {
    if (state !== "playing") return;
    state = "over";
    obstacles = [];
    challengeAlert.hidden = true;
    comboAlert.hidden = true;
    document.getElementById("game-over-kicker").textContent = levelCleared
      ? "LEVEL 1 // CHALLENGE COMPLETE" : "SIGNAL LOST // RUN COMPLETE";
    document.getElementById("game-over-title").textContent = levelCleared ? "LEVEL 1" : "RUN";
    document.getElementById("game-over-emphasis").textContent = levelCleared ? "CLEARED" : "ENDED";
    document.getElementById("game-over-summary").textContent = levelCleared
      ? `${obstaclesAvoided} obstacles avoided — final score` : "Final score";
    document.getElementById("final-score").textContent = `${Math.floor(score)} pts`;
    gameOverLayer.hidden = false;
    playTone(100, .45, "triangle", .08);
  }

  function returnToTitle() {
    state = "intro";
    obstacles = [];
    score = 0;
    scorePanel.hidden = true;
    speedIndicator.hidden = true;
    window.clearTimeout(speedAnimationTimer);
    speedIndicator.classList.remove("is-boosting");
    challengeAlert.hidden = true;
    collisionAlertRemaining = 0;
    comboAlert.hidden = true;
    shell.classList.remove("is-hit");
    shell.classList.remove("is-entering", "is-playing");
    intro.hidden = false;
    hud.hidden = true;
    gameOverLayer.hidden = true;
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
          <li><span class="instruction-key">DODGE</span><span>Keep clear of the glowing magenta gates.</span></li>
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
        <div class="setting-row"><span>Sound effects</span>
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

    if (collisionAlertRemaining > 0) {
      collisionAlertRemaining -= dt;
      if (collisionAlertRemaining <= 0) challengeAlert.hidden = true;
    }

    if (state !== "playing") return;
    updateSpeed();
    score += dt * speed * 17;
    scoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    velocityReadout.textContent = `${(1 + score / 2400).toFixed(2)} C`;
    spawnClock += dt;
    if (spawnClock >= nextSpawnDelay) {
      spawnClock = 0;
      spawnObstacle();
    }
    const centerX = width * .5;
    const centerY = height * .48;
    const minSide = Math.min(width, height);
    const playerBounds = getPlayerBounds(centerX, minSide);
    const remainingObstacles = [];
    let collided = false;
    for (const obstacle of obstacles) {
      obstacle.progress += dt * speed * 2.15;
      if (boundsOverlap(getObstacleBounds(obstacle, centerX, centerY, minSide), playerBounds)) {
        collided = true;
        continue;
      }
      if (obstacle.progress > 1.12) {
        rewardAvoidance();
        if (state !== "playing") break;
      } else {
        remainingObstacles.push(obstacle);
      }
    }
    obstacles = state === "playing" ? remainingObstacles : [];
    if (collided && state === "playing") {
      registerCollision();
      if (lives === 0) finishGame();
    }
  }

  function frame(now) {
    const dt = Math.min(now - (lastTime || now), 50);
    lastTime = now;
    elapsed += dt;
    updateGame(dt);
    updateLaneTransition(dt);
    drawBackground(now, dt);
    requestAnimationFrame(frame);
  }

  startButton.addEventListener("click", beginGame);
  tutorialContinue.addEventListener("click", beginRun);
  document.getElementById("retry-button").addEventListener("click", beginGame);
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
      else if (state === "playing" || state === "tutorial") returnToTitle();
      else if (state === "over") returnToTitle();
      return;
    }
    if (state !== "playing" && state !== "tutorial") return;
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
      event.preventDefault();
      requestLaneChange(-1);
    } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
      event.preventDefault();
      requestLaneChange(1);
    }
  });
  window.addEventListener("resize", resize);
  resize();
  laneMarkers[0].classList.add("active");
  requestAnimationFrame(frame);
})();