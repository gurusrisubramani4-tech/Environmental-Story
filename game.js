const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const game = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  running: false,
  keys: new Set(),
  player: {
    x: 120,
    y: 380,
    width: 36,
    height: 48,
    speed: 220,
  },
};

function handleKeyDown(event) {
  game.keys.add(event.code);
}

function handleKeyUp(event) {
  game.keys.delete(event.code);
}

function update(dt) {
  const { player, keys, width } = game;

  if (keys.has("ArrowLeft") || keys.has("KeyA")) {
    player.x -= player.speed * dt;
  }
  if (keys.has("ArrowRight") || keys.has("KeyD")) {
    player.x += player.speed * dt;
  }

  // Keep player within canvas bounds
  player.x = Math.max(0, Math.min(width - player.width, player.x));
}

function render() {
  const { width, height, player } = game;

  // Sky / background
  ctx.fillStyle = "#1e2b24";
  ctx.fillRect(0, 0, width, height);

  // Ground
  const groundY = 428;
  ctx.fillStyle = "#2d4035";
  ctx.fillRect(0, groundY, width, height - groundY);

  // Placeholder player
  ctx.fillStyle = "#7bc96f";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  // HUD / Title
  ctx.fillStyle = "#e8f0eb";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.fillText("Environmental Story", 24, 36);

  ctx.fillStyle = "#a3b8ac";
  ctx.font = "14px system-ui, sans-serif";
  ctx.fillText("Use A/D or Left/Right arrows to move", 24, 60);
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
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  game.running = true;
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", init);
