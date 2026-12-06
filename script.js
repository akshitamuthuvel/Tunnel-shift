(() => {
  "use strict";

  const canvas = document.getElementById("tunnel-canvas");
  const ctx = canvas.getContext("2d");
  const shell = document.getElementById("game-shell");
  const intro = document.getElementById("intro-screen");
  const startButton = document.getElementById("start-button");
  const hud = document.getElementById("game-hud");
  const scoreValue = document.getElementById("score-value");
  const laneMarkers = Array.from(document.querySelectorAll(".lane-indicator i"));
  const velocityReadout = document.getElementById("velocity-readout");
  const modalLayer = document.getElementById("modal-layer");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");
  const gameOverLayer = document.getElementById("game-over-layer");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const random = (min, max) => min + Math.random() * (max - min);

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let lastTime = 0;
  let elapsed = 0;
  let state = "intro";
  let lane = 1;
  let score = 0;
  let speed = 0.00026;
  let spawnClock = 0;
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
    particles = Array.from({ length: 38 }, () => ({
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
    const gameSpeed = state === "playing" ? speed * 1.6 : .00022;
    const tunnelRate = (reducedMotion ? .00007 : gameSpeed) * dt;
    const bg = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * .75);
    bg.addColorStop(0, "#121631");
    bg.addColorStop(.38, "#0b1024");
    bg.addColorStop(1, "#060611");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(centerX, centerY, minSide * .02, centerX, centerY, minSide * .72);
    glow.addColorStop(0, "rgba(54, 59, 160, .11)");
    glow.addColorStop(.48, "rgba(15, 138, 187, .08)");
    glow.addColorStop(1, "rgba(193, 46, 206, .02)");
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
      const drift = (now * .012 * particle.depth + particle.phase * 30) % (height + 40);
      const pY = (particle.y + drift) % (height + 40) - 20;
      const pX = particle.x + Math.sin(now * .0007 + particle.phase) * 18;
      const alpha = .18 + .44 * particle.depth;
      ctx.fillStyle = `rgba(94, 238, 255, ${alpha})`;
      ctx.shadowColor = "#48eaff";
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
    const phase = (elapsed * (state === "playing" ? speed : .00017)) % 1;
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

    const streakCount = state === "playing" ? 22 : 13;
    for (let i = 0; i < streakCount; i++) {
      const angle = (i / streakCount) * Math.PI * 2;
      const speedFactor = state === "playing" ? 1.7 : .75;
      const progress = ((elapsed * speedFactor * .00042 + i * .137) % 1);
      const start = minSide * (.12 + progress * .07);
      const end = start + 10 + progress * (state === "playing" ? 140 : 75);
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

    if (state === "playing") drawObstacles(centerX, centerY, minSide);
    ctx.globalAlpha = 1;
  }

  function laneX(index, y, centerX) {
    const spread = Math.min(width * .12, 120) * (y / height);
    return centerX + (index - 1) * spread;
  }

  function drawObstacles(centerX, centerY, minSide) {
    const playerY = height * .79;
    const playerScale = Math.min(1, minSide / 650);
    for (const obstacle of obstacles) {
      const perspective = obstacle.progress;
      const y = centerY + (playerY - centerY) * perspective;
      const x = laneX(obstacle.lane, y, centerX);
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
    }

    const x = laneX(lane, playerY, centerX);
    const shipSize = 21 * playerScale;
    ctx.save();
    ctx.translate(x, playerY);
    ctx.shadowColor = "#65f8ff";
    ctx.shadowBlur = 24;
    ctx.fillStyle = "rgba(76, 241, 255, .22)";
    ctx.strokeStyle = "#a3ffff";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(0, -shipSize * 1.3);
    ctx.lineTo(shipSize * .78, shipSize * .75);
    ctx.lineTo(0, shipSize * .35);
    ctx.lineTo(-shipSize * .78, shipSize * .75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ff6bdf";
    ctx.beginPath();
    ctx.ellipse(0, shipSize * .75, shipSize * .2, shipSize * .55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function setLane(nextLane) {
    lane = Math.max(0, Math.min(2, nextLane));
    laneMarkers.forEach((marker, index) => marker.classList.toggle("active", index === lane));
    playTone(440 + lane * 90, .055, "sine", .035);
  }

  function beginGame() {
    if (state === "entering" || state === "playing") return;
    state = "entering";
    gameOverLayer.hidden = true;
    shell.classList.add("is-entering");
    startButton.disabled = true;
    playTone(180, .35, "sawtooth", .05);
    window.setTimeout(() => {
      if (state !== "entering") return;
      state = "playing";
      score = 0;
      lane = 1;
      spawnClock = 0;
      obstacles = [];
      speed = difficulty === "relaxed" ? .0002 : difficulty === "expert" ? .00034 : .00026;
      shell.classList.remove("is-entering");
      shell.classList.add("is-playing");
      intro.hidden = true;
      hud.hidden = false;
      gameOverLayer.hidden = true;
      scoreValue.textContent = "0000";
      setLane(1);
      lastTime = performance.now();
    }, reducedMotion ? 20 : 850);
  }

  function finishGame() {
    if (state !== "playing") return;
    state = "over";
    document.getElementById("final-score").textContent = `${Math.floor(score)} m`;
    gameOverLayer.hidden = false;
    playTone(100, .45, "triangle", .08);
  }

  function returnToTitle() {
    state = "intro";
    obstacles = [];
    score = 0;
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
          <li><span class="instruction-key">← →</span><span>Shift between the three tunnel lanes.</span></li>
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
    if (state !== "playing") return;
    const intensity = difficulty === "relaxed" ? .0002 : difficulty === "expert" ? .00035 : .00026;
    speed = Math.min(intensity + score * .000000012, intensity * 2.2);
    score += dt * speed * 17;
    scoreValue.textContent = String(Math.floor(score)).padStart(4, "0");
    velocityReadout.textContent = `${(1 + score / 2400).toFixed(2)} C`;
    spawnClock += dt;
    if (spawnClock > 1150) {
      spawnClock = 0;
      obstacles.push({ lane: Math.floor(random(0, 3)), progress: 0 });
    }
    for (const obstacle of obstacles) {
      obstacle.progress += dt * speed * 2.15;
      if (obstacle.progress > .91 && obstacle.progress < 1.03 && obstacle.lane === lane) {
        finishGame();
        return;
      }
    }
    obstacles = obstacles.filter((obstacle) => obstacle.progress < 1.12);
  }

  function frame(now) {
    const dt = Math.min(now - (lastTime || now), 50);
    lastTime = now;
    elapsed += dt;
    updateGame(dt);
    drawBackground(now, dt);
    requestAnimationFrame(frame);
  }

  startButton.addEventListener("click", beginGame);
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
      else if (state === "playing") returnToTitle();
      else if (state === "over") returnToTitle();
      return;
    }
    if (state !== "playing") return;
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
      event.preventDefault();
      setLane(lane - 1);
    } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
      event.preventDefault();
      setLane(lane + 1);
    }
  });
  window.addEventListener("resize", resize);
  resize();
  laneMarkers[1].classList.add("active");
  requestAnimationFrame(frame);
})();