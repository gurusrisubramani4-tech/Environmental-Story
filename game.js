const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GROUND_Y = 420;

const game = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  elapsed: 0,
  running: false,
  keys: new Set(),
  activeMemory: null,
  player: {
    x: 110,
    y: GROUND_Y - 46,
    width: 26,
    height: 46,
    speed: 200,
    facing: 1,
    walking: false,
  },
  particles: [],
  memories: [
    {
      id: 1,
      x: 280,
      y: GROUND_Y - 24,
      title: "Sunken Observatory",
      text: "The astrolabe still points to a constellation that vanished centuries ago.",
      discovered: false,
    },
    {
      id: 2,
      x: 560,
      y: GROUND_Y - 24,
      title: "Whispering Arch",
      text: "Carved into the lintel: 'We leave our lanterns lit for those who walk after.'",
      discovered: false,
    },
    {
      id: 3,
      x: 820,
      y: GROUND_Y - 24,
      title: "Root-Bound Altar",
      text: "A faint warmth lingers in the stone—an echo of the last keeper's vow.",
      discovered: false,
    },
  ],
  ruins: [
    { type: "pillar", x: 170, w: 34, h: 190, broken: true },
    { type: "arch", x: 470, w: 150, h: 210 },
    { type: "pillar", x: 710, w: 38, h: 230, broken: false },
    { type: "obelisk", x: 870, w: 28, h: 160 },
  ],
};

function createParticles(count) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push({
      x: Math.random() * game.width,
      y: Math.random() * GROUND_Y,
      radius: 1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 14,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return list;
}

function getNearbyMemory() {
  const playerCenter = game.player.x + game.player.width / 2;
  return game.memories.find((m) => Math.abs(playerCenter - m.x) < 48) || null;
}

function handleKeyDown(event) {
  game.keys.add(event.code);

  if (event.code === "KeyE" || event.code === "Space") {
    const nearby = getNearbyMemory();
    if (nearby) {
      nearby.discovered = true;
      game.activeMemory = nearby;
    } else if (game.activeMemory) {
      game.activeMemory = null;
    }
  }
}

function handleKeyUp(event) {
  game.keys.delete(event.code);
}

function update(dt) {
  game.elapsed += dt;
  const { player, keys, width, particles } = game;

  let move = 0;
  if (keys.has("ArrowLeft") || keys.has("KeyA")) move -= 1;
  if (keys.has("ArrowRight") || keys.has("KeyD")) move += 1;

  player.walking = move !== 0;
  if (move !== 0) {
    player.facing = move;
    player.x += move * player.speed * dt;
    player.x = Math.max(20, Math.min(width - player.width - 20, player.x));
  }

  // Close memory prompt if player walks away
  if (game.activeMemory && getNearbyMemory() !== game.activeMemory) {
    game.activeMemory = null;
  }

  // Update floating spores / dust motes
  for (const p of particles) {
    p.x += (p.vx + Math.sin(game.elapsed * 0.8 + p.phase) * 6) * dt;
    p.y += p.vy * dt;

    if (p.y < -10) {
      p.y = GROUND_Y - 4;
      p.x = Math.random() * width;
    }
    if (p.x < 0) p.x = width;
    if (p.x > width) p.x = 0;
  }
}

function drawSkyAndBackdrop() {
  const { width, height } = game;

  // Deep twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  skyGrad.addColorStop(0, "#0b131e");
  skyGrad.addColorStop(0.55, "#172a33");
  skyGrad.addColorStop(1, "#2a413e");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Pale moon / celestial glow
  const moonX = 760;
  const moonY = 105;
  const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 130);
  moonGlow.addColorStop(0, "rgba(232, 240, 224, 0.35)");
  moonGlow.addColorStop(0.4, "rgba(126, 179, 174, 0.12)");
  moonGlow.addColorStop(1, "rgba(11, 19, 30, 0)");
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(236, 244, 232, 0.85)";
  ctx.beginPath();
  ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
  ctx.fill();

  // Distant temple silhouettes
  ctx.fillStyle = "#132229";
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.lineTo(0, 310);
  ctx.lineTo(90, 270);
  ctx.lineTo(150, 310);
  ctx.lineTo(260, 255);
  ctx.lineTo(310, 255);
  ctx.lineTo(360, 320);
  ctx.lineTo(480, 285);
  ctx.lineTo(540, 230);
  ctx.lineTo(600, 285);
  ctx.lineTo(740, 305);
  ctx.lineTo(840, 250);
  ctx.lineTo(960, 295);
  ctx.lineTo(960, GROUND_Y);
  ctx.closePath();
  ctx.fill();
}

function drawLightShafts() {
  ctx.save();
  const shafts = [
    { x: 220, w: 95, alpha: 0.06 },
    { x: 520, w: 130, alpha: 0.075 },
    { x: 780, w: 80, alpha: 0.05 },
  ];

  for (const s of shafts) {
    const grad = ctx.createLinearGradient(s.x, 0, s.x - 60, GROUND_Y);
    grad.addColorStop(0, `rgba(242, 193, 102, ${s.alpha})`);
    grad.addColorStop(1, "rgba(242, 193, 102, 0)");
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(s.x, 0);
    ctx.lineTo(s.x + s.w, 0);
    ctx.lineTo(s.x + s.w - 90, GROUND_Y);
    ctx.lineTo(s.x - 90, GROUND_Y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawRuins() {
  for (const r of game.ruins) {
    if (r.type === "pillar") {
      ctx.fillStyle = "#273736";
      ctx.fillRect(r.x, GROUND_Y - r.h, r.w, r.h);

      // Stone highlight edge
      ctx.fillStyle = "#3a4f4c";
      ctx.fillRect(r.x, GROUND_Y - r.h, 6, r.h);

      // Cracks / moss
      ctx.fillStyle = "#3c5e49";
      ctx.fillRect(r.x - 2, GROUND_Y - r.h + 18, r.w + 4, 8);
      if (r.broken) {
        ctx.fillStyle = "#172a33";
        ctx.beginPath();
        ctx.moveTo(r.x, GROUND_Y - r.h);
        ctx.lineTo(r.x + r.w, GROUND_Y - r.h + 22);
        ctx.lineTo(r.x + r.w, GROUND_Y - r.h);
        ctx.closePath();
        ctx.fill();
      }
    } else if (r.type === "arch") {
      const pillarW = 28;
      ctx.fillStyle = "#243332";
      ctx.fillRect(r.x, GROUND_Y - r.h, pillarW, r.h);
      ctx.fillRect(r.x + r.w - pillarW, GROUND_Y - r.h, pillarW, r.h);
      // Lintel
      ctx.fillStyle = "#2f4341";
      ctx.fillRect(r.x - 10, GROUND_Y - r.h - 24, r.w + 20, 28);
      // Hanging moss
      ctx.fillStyle = "#3b5d47";
      ctx.fillRect(r.x + 12, GROUND_Y - r.h + 4, 14, 24);
      ctx.fillRect(r.x + r.w - 38, GROUND_Y - r.h + 4, 10, 32);
    } else if (r.type === "obelisk") {
      ctx.fillStyle = "#263635";
      ctx.beginPath();
      ctx.moveTo(r.x, GROUND_Y);
      ctx.lineTo(r.x + 4, GROUND_Y - r.h + 24);
      ctx.lineTo(r.x + r.w / 2, GROUND_Y - r.h);
      ctx.lineTo(r.x + r.w - 4, GROUND_Y - r.h + 24);
      ctx.lineTo(r.x + r.w, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawMemories() {
  const nearby = getNearbyMemory();

  for (const m of game.memories) {
    const pulse = 0.75 + Math.sin(game.elapsed * 3 + m.id) * 0.25;
    const color = m.discovered ? "109, 227, 214" : "242, 193, 102";

    // Pedestal
    ctx.fillStyle = "#314442";
    ctx.fillRect(m.x - 12, GROUND_Y - 18, 24, 18);

    // Ethereal glow
    const glow = ctx.createRadialGradient(m.x, m.y - 14, 2, m.x, m.y - 14, 34);
    glow.addColorStop(0, `rgba(${color}, ${0.7 * pulse})`);
    glow.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(m.x, m.y - 14, 34, 0, Math.PI * 2);
    ctx.fill();

    // Floating rune orb
    ctx.fillStyle = `rgba(${color}, 0.95)`;
    ctx.beginPath();
    ctx.arc(m.x, m.y - 14 + Math.sin(game.elapsed * 2.5 + m.id) * 3, 5, 0, Math.PI * 2);
    ctx.fill();

    // Interaction prompt
    if (nearby === m && game.activeMemory !== m) {
      ctx.fillStyle = "rgba(11, 19, 30, 0.8)";
      ctx.fillRect(m.x - 54, m.y - 58, 108, 24);
      ctx.strokeStyle = `rgba(${color}, 0.65)`;
      ctx.strokeRect(m.x - 54, m.y - 58, 108, 24);

      ctx.fillStyle = "#e8f0eb";
      ctx.font = "12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Press E to recall", m.x, m.y - 42);
      ctx.textAlign = "left";
    }
  }
}

function drawGroundAndMist() {
  const { width, height } = game;

  // Ground
  const groundGrad = ctx.createLinearGradient(0, GROUND_Y, 0, height);
  groundGrad.addColorStop(0, "#1d2c27");
  groundGrad.addColorStop(1, "#0d1512");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, GROUND_Y, width, height - GROUND_Y);

  // Mossy top edge
  ctx.fillStyle = "#345240";
  ctx.fillRect(0, GROUND_Y, width, 4);

  // Low ground mist
  const mistGrad = ctx.createLinearGradient(0, GROUND_Y - 36, 0, GROUND_Y + 12);
  mistGrad.addColorStop(0, "rgba(126, 179, 174, 0)");
  mistGrad.addColorStop(1, "rgba(126, 179, 174, 0.14)");
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, GROUND_Y - 36, width, 48);
}

function drawPlayer() {
  const { player, elapsed } = game;
  const bob = player.walking ? Math.abs(Math.sin(elapsed * 10)) * 2.5 : 0;
  const px = player.x;
  const py = player.y - bob;

  // Warm lantern aura
  const lanternX = px + (player.facing > 0 ? player.width + 4 : -4);
  const lanternY = py + 20;
  const aura = ctx.createRadialGradient(lanternX, lanternY, 4, lanternX, lanternY, 85);
  aura.addColorStop(0, "rgba(242, 193, 102, 0.32)");
  aura.addColorStop(1, "rgba(242, 193, 102, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 85, 0, Math.PI * 2);
  ctx.fill();

  // Cloaked explorer silhouette
  ctx.fillStyle = "#141d21";
  ctx.beginPath();
  ctx.moveTo(px + player.width / 2, py);
  ctx.lineTo(px + player.width, py + player.height);
  ctx.lineTo(px, py + player.height);
  ctx.closePath();
  ctx.fill();

  // Hood / head
  ctx.fillStyle = "#1d292e";
  ctx.beginPath();
  ctx.arc(px + player.width / 2, py + 9, 8, 0, Math.PI * 2);
  ctx.fill();

  // Lantern core
  ctx.fillStyle = "#f2c166";
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawParticles() {
  for (const p of game.particles) {
    ctx.fillStyle = `rgba(214, 238, 224, ${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHUD() {
  const discoveredCount = game.memories.filter((m) => m.discovered).length;

  ctx.fillStyle = "#e8f0eb";
  ctx.font = "600 18px Georgia, serif";
  ctx.fillText("Environmental Story", 24, 34);

  ctx.fillStyle = "#9cb3a8";
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText(
    `Memories recalled: ${discoveredCount} / ${game.memories.length}   |   Move: A/D or Arrows   |   Recall: E`,
    24,
    56
  );

  if (game.activeMemory) {
    const boxW = 540;
    const boxH = 84;
    const boxX = (game.width - boxW) / 2;
    const boxY = 82;

    ctx.fillStyle = "rgba(11, 19, 30, 0.86)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "rgba(242, 193, 102, 0.65)";
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.fillStyle = "#f2c166";
    ctx.font = "600 15px Georgia, serif";
    ctx.fillText(game.activeMemory.title, boxX + 18, boxY + 28);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText(game.activeMemory.text, boxX + 18, boxY + 54);
  }
}

function render() {
  drawSkyAndBackdrop();
  drawLightShafts();
  drawRuins();
  drawGroundAndMist();
  drawMemories();
  drawPlayer();
  drawParticles();
  drawHUD();
}

function gameLoop(timestamp) {
  if (!game.running) return;

  const dt = Math.min((timestamp - game.lastTime) / 1000, 0.1);
  game.lastTime = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

function init() {
  game.particles = createParticles(42);

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  game.running = true;
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", init);
