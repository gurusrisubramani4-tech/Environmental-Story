const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GROUND_Y = 420;

const LEVELS = [
  {
    id: 1,
    name: "Sunken Courtyard",
    subtitle: "Overgrown pillars & first echoes",
    skyTop: "#0b131e",
    skyMid: "#172a33",
    skyBot: "#2a413e",
    colliders: [
      { type: "wall", x: 355, y: GROUND_Y - 36, w: 34, h: 36 },
      { type: "furniture", x: 430, y: GROUND_Y - 24, w: 58, h: 24 },
      { type: "block", x: 645, y: GROUND_Y - 32, w: 46, h: 32 },
    ],
    interactables: [
      {
        id: "table",
        x: 262,
        y: GROUND_Y - 48,
        category: "HIDDEN FRAGMENT",
        title: "Keeper's Study Table",
        text: "Tucked inside the leather-bound journal is a torn page: 'The stars shifted three nights ago. We sealed the lower gate before the tide rose.'",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "photos",
        x: 548,
        y: GROUND_Y - 140,
        category: "HIDDEN FRAGMENT",
        title: "Faded Photographs",
        text: "On the back of the sepia portrait, faded ink reads: 'Last expedition, Autumn. Only three of us returned from the Sunken Courtyard.'",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "amphora",
        x: 604,
        y: GROUND_Y - 18,
        category: "HIDDEN FRAGMENT",
        title: "Shattered Amphora",
        text: "Among the terracotta shards lies a folded wax-sealed ribbon—an offering meant for safe passage across the silent halls.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "idol",
        x: 758,
        y: GROUND_Y - 44,
        category: "HIDDEN FRAGMENT",
        title: "Cyan Stone Idol",
        text: "As your fingers brush the warm stone, a faint whisper echoes: 'Remember our names, traveler, and the ruins will guide you home.'",
        prompt: "Press E to inspect",
        discovered: false,
      },
    ],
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
  },
  {
    id: 2,
    name: "Whispering Aqueduct",
    subtitle: "Mist-veiled arches & fallen cisterns",
    timeLimit: 60,
    skyTop: "#0e1120",
    skyMid: "#1d263b",
    skyBot: "#2b3d47",
    colliders: [
      { type: "block", x: 200, y: GROUND_Y - 44, w: 64, h: 44 },
      { type: "wall", x: 310, y: GROUND_Y - 88, w: 46, h: 88 },
      { type: "furniture", x: 430, y: GROUND_Y - 52, w: 80, h: 52, motion: { axis: "y", range: 34, speed: 1.6, phase: 0 } },
      { type: "block", x: 580, y: GROUND_Y - 96, w: 72, h: 96 },
      { type: "wall", x: 720, y: GROUND_Y - 56, w: 44, h: 56, motion: { axis: "x", range: 48, speed: 1.3, phase: 1.2 } },
    ],
    interactables: [
      {
        id: "cistern",
        x: 232,
        y: GROUND_Y - 48,
        category: "HIDDEN FRAGMENT",
        title: "Sunken Cistern",
        text: "Watermarks ring the stone basin—proof that the aqueduct once carried mountain snowmelt to the entire valley.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "floodgate",
        x: 333,
        y: GROUND_Y - 92,
        category: "HIDDEN FRAGMENT",
        title: "Mossy Floodgate",
        text: "The iron lever is fused with rust. Someone locked the sluice from the inside to hold back a flood.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "sundial",
        x: 616,
        y: GROUND_Y - 100,
        requiresClueId: "floodgate",
        clueHint: "The sundial's dial is locked. Inspect the Mossy Floodgate on the lower wall first.",
        category: "STRATEGIC DISCOVERY",
        title: "Broken Sundial",
        text: "Using the floodgate's rusted key, the dial clicks open—revealing a hidden map of the Root-Bound Sanctum.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "plaque",
        x: 742,
        y: GROUND_Y - 60,
        attachedColliderIndex: 4,
        category: "HIDDEN FRAGMENT",
        title: "Aqueduct Plaque",
        text: "Chiseled in weathered bronze: 'Built by the Seventh Guild so no traveler would thirst.'",
        prompt: "Press E to inspect",
        discovered: false,
      },
    ],
    memories: [
      {
        id: 1,
        x: 240,
        y: GROUND_Y - 24,
        title: "Dry Basin",
        text: "Silver coins rest in the dust, offerings for rains that never returned.",
        discovered: false,
      },
      {
        id: 2,
        x: 520,
        y: GROUND_Y - 24,
        title: "Gatekeeper's Niche",
        text: "A rusted key hangs beside a ledger of names washed away by time.",
        discovered: false,
      },
      {
        id: 3,
        x: 790,
        y: GROUND_Y - 24,
        title: "Echoing Conduit",
        text: "Pressing an ear to the stone, you hear distant water—or distant voices.",
        discovered: false,
      },
    ],
  },
  {
    id: 3,
    name: "Root-Bound Sanctum",
    subtitle: "Heart of the ancient temple",
    skyTop: "#130f1c",
    skyMid: "#231e33",
    skyBot: "#2e3638",
    colliders: [
      { type: "block", x: 190, y: GROUND_Y - 46, w: 60, h: 46 },
      { type: "wall", x: 320, y: GROUND_Y - 94, w: 50, h: 94 },
      { type: "block", x: 460, y: GROUND_Y - 58, w: 70, h: 58, motion: { axis: "y", range: 38, speed: 1.8, phase: 0.7 } },
      { type: "wall", x: 620, y: GROUND_Y - 104, w: 54, h: 104, motion: { axis: "x", range: 52, speed: 1.4, phase: 2.1 } },
    ],
    interactables: [
      {
        id: "brazier",
        x: 220,
        y: GROUND_Y - 50,
        category: "HIDDEN FRAGMENT",
        title: "Unlit Brazier",
        text: "Ash and dried resin still sit in the bowl, waiting for a spark that never came.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "roots",
        x: 345,
        y: GROUND_Y - 98,
        category: "HIDDEN FRAGMENT",
        title: "Ancient Canopy Roots",
        text: "Thick roots have grown around the fallen pillars, holding the sanctum ceiling together.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "tablet",
        x: 495,
        y: GROUND_Y - 62,
        category: "HIDDEN FRAGMENT",
        title: "Cracked Stone Tablet",
        text: "A list of keepers' names, each followed by the year they passed the lantern onward.",
        prompt: "Press E to inspect",
        discovered: false,
      },
      {
        id: "seal",
        x: 647,
        y: GROUND_Y - 108,
        requiresClueId: "roots",
        clueHint: "The Sanctum Seal is bound by ancient roots. Investigate the Ancient Canopy Roots first.",
        category: "STRATEGIC DISCOVERY",
        title: "Sanctum Seal",
        text: "With the keepers' secret spoken, the seal parts—your journey has rekindled the memory of the ruins.",
        prompt: "Press E to inspect",
        discovered: false,
      },
    ],
    memories: [
      {
        id: 1,
        x: 260,
        y: GROUND_Y - 24,
        title: "The First Seal",
        text: "Roots of the great canopy cradle the shattered seal of the founders.",
        discovered: false,
      },
      {
        id: 2,
        x: 540,
        y: GROUND_Y - 24,
        title: "Hall of Lanterns",
        text: "Hundreds of unlit braziers wait for a single spark to remember.",
        discovered: false,
      },
      {
        id: 3,
        x: 840,
        y: GROUND_Y - 24,
        title: "Heartstone",
        text: "The final memory hums softly: 'Nothing is truly lost while someone seeks it.'",
        discovered: false,
      },
    ],
  },
];

const game = {
  width: canvas.width,
  height: canvas.height,
  lastTime: 0,
  elapsed: 0,
  running: false,
  screen: "title", // "title" | "levels" | "instructions" | "credits" | "playing"
  selectedIndex: 0,
  currentLevelIndex: 0,
  unlockedLevels: 1,
  levelCompleted: false,
  levelFailed: false,
  timeRemaining: null,
  score: 0,
  transitionAlpha: 1,
  muted: false,
  burstParticles: [],
  notification: null,
  journalOpen: false,
  keys: new Set(),
  activeMemory: null,
  buttons: [],
  player: {
    x: 90,
    y: GROUND_Y - 48,
    vx: 0,
    vy: 0,
    width: 28,
    height: 48,
    speed: 210,
    sprintSpeed: 310,
    jumpForce: -380,
    gravity: 980,
    grounded: true,
    facing: 1,
    walking: false,
    animTime: 0,
  },
  particles: [],
  memories: [],
  interactables: [],
  colliders: [],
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

function loadLevel(index) {
  game.currentLevelIndex = index;
  const level = LEVELS[index];
  game.memories = level.memories.map((m) => ({ ...m, discovered: false }));
  game.interactables = level.interactables.map((o) => ({ ...o, discovered: false }));
  game.colliders = level.colliders.map((c) => ({
    ...c,
    baseX: c.x,
    baseY: c.y,
    dx: 0,
    dy: 0,
  }));
  game.activeMemory = null;
  game.journalOpen = false;
  game.levelCompleted = false;
  game.levelFailed = false;
  game.timeRemaining = level.timeLimit ?? null;
  game.score = 0;
  game.transitionAlpha = 1;
  game.burstParticles = [];
  game.notification = null;
  game.player.x = 90;
  game.player.y = GROUND_Y - game.player.height;
  game.player.vx = 0;
  game.player.vy = 0;
  game.player.grounded = true;
  game.player.facing = 1;
  game.player.animTime = 0;
  game.screen = "playing";
}

function getScreenButtons() {
  const cx = game.width / 2;

  if (game.screen === "title") {
    const w = 240;
    const h = 44;
    const startY = 230;
    const gap = 14;
    return [
      { label: "Start Game", x: cx - w / 2, y: startY, w, h, action: () => loadLevel(0) },
      { label: "Level Selection", x: cx - w / 2, y: startY + (h + gap), w, h, action: () => switchScreen("levels") },
      { label: "Instructions", x: cx - w / 2, y: startY + (h + gap) * 2, w, h, action: () => switchScreen("instructions") },
      { label: "Credits", x: cx - w / 2, y: startY + (h + gap) * 3, w, h, action: () => switchScreen("credits") },
    ];
  }

  if (game.screen === "levels") {
    const w = 360;
    const h = 54;
    const startY = 165;
    const gap = 16;
    const list = LEVELS.map((lvl, idx) => {
      const unlocked = idx < game.unlockedLevels;
      return {
        label: unlocked ? `${lvl.id}. ${lvl.name}` : `${lvl.id}. ${lvl.name} (Locked)`,
        sublabel: unlocked ? lvl.subtitle : "Complete the previous region to unlock",
        x: cx - w / 2,
        y: startY + idx * (h + gap),
        w,
        h,
        disabled: !unlocked,
        action: () => {
          if (unlocked) loadLevel(idx);
        },
      };
    });
    list.push({
      label: "Back to Title",
      x: cx - 100,
      y: startY + LEVELS.length * (h + gap) + 12,
      w: 200,
      h: 40,
      action: () => switchScreen("title"),
    });
    return list;
  }

  if (game.screen === "instructions" || game.screen === "credits") {
    return [
      {
        label: "Back to Title",
        x: cx - 100,
        y: 410,
        w: 200,
        h: 42,
        action: () => switchScreen("title"),
      },
    ];
  }

  return [];
}

function switchScreen(screenName) {
  game.screen = screenName;
  game.selectedIndex = 0;
  game.transitionAlpha = 0.85;
  game.buttons = getScreenButtons();
}

// --- Web Audio API: Ambient Adventure Music & Sound Effects ---
const audio = {
  ctx: null,
  musicTimer: null,
  step: 0,
};

function initAudio() {
  if (!audio.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audio.ctx = new AudioCtx();
    startAmbientMusic();
  } else if (audio.ctx.state === "suspended") {
    audio.ctx.resume();
  }
}

function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
  if (!audio.ctx || game.muted) return;
  const now = audio.ctx.currentTime + delay;
  const osc = audio.ctx.createOscillator();
  const gain = audio.ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(audio.ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playSound(kind) {
  if (kind === "memory") {
    playTone(523.25, 0.35, "sine", 0.09, 0);
    playTone(659.25, 0.45, "sine", 0.08, 0.09);
  } else if (kind === "fragment") {
    playTone(587.33, 0.25, "triangle", 0.08, 0);
    playTone(880, 0.35, "sine", 0.06, 0.07);
  } else if (kind === "clue") {
    playTone(196, 0.22, "triangle", 0.08, 0);
  } else if (kind === "complete") {
    playTone(440, 0.3, "sine", 0.09, 0);
    playTone(554.37, 0.3, "sine", 0.09, 0.12);
    playTone(659.25, 0.55, "sine", 0.1, 0.24);
  } else if (kind === "jump") {
    playTone(260, 0.12, "sine", 0.04, 0);
  }
}

function startAmbientMusic() {
  if (audio.musicTimer) return;
  const notes = [146.83, 220.0, 261.63, 293.66, 329.63, 261.63, 220.0, 174.61];
  audio.musicTimer = setInterval(() => {
    if (!audio.ctx || game.muted || audio.ctx.state !== "running") return;
    const freq = notes[audio.step % notes.length];
    playTone(freq, 1.4, "sine", 0.03, 0);
    if (audio.step % 4 === 0) {
      playTone(freq * 0.5, 2.2, "triangle", 0.025, 0);
    }
    audio.step++;
  }, 950);
}

function spawnBurst(x, y, color) {
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
    const speed = 35 + Math.random() * 65;
    game.burstParticles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      life: 0.7 + Math.random() * 0.4,
      maxLife: 1.1,
      color,
    });
  }
}

function getNearbyInteractable() {
  const playerCenter = game.player.x + game.player.width / 2;

  const nearbyMemory = game.memories.find((m) => Math.abs(playerCenter - m.x) < 44);
  if (nearbyMemory) return { item: nearbyMemory, isMemory: true };

  const nearbyObject = game.interactables.find((obj) => Math.abs(playerCenter - obj.x) < 42);
  if (nearbyObject) return { item: nearbyObject, isMemory: false };

  return null;
}

function handleKeyDown(event) {
  initAudio();
  game.keys.add(event.code);

  if (event.code === "KeyM") {
    game.muted = !game.muted;
    return;
  }

  if (game.screen !== "playing") {
    const buttons = game.buttons;
    if (buttons.length === 0) return;

    if (event.code === "ArrowDown" || event.code === "KeyS") {
      game.selectedIndex = (game.selectedIndex + 1) % buttons.length;
    } else if (event.code === "ArrowUp" || event.code === "KeyW") {
      game.selectedIndex = (game.selectedIndex - 1 + buttons.length) % buttons.length;
    } else if (event.code === "Enter" || event.code === "Space") {
      buttons[game.selectedIndex]?.action();
    } else if (event.code === "Escape" && game.screen !== "title") {
      switchScreen("title");
    }
    return;
  }

  if (event.code === "Escape") {
    if (game.journalOpen) {
      game.journalOpen = false;
    } else {
      switchScreen("title");
    }
    return;
  }

  if (event.code === "KeyJ") {
    game.journalOpen = !game.journalOpen;
    return;
  }

  if (game.journalOpen) return;

  if (game.levelFailed && (event.code === "Enter" || event.code === "KeyR")) {
    loadLevel(game.currentLevelIndex);
    return;
  }

  if (game.levelFailed) return;

  if (game.levelCompleted) {
    if (event.code === "Enter") {
      if (game.currentLevelIndex + 1 < LEVELS.length) {
        loadLevel(game.currentLevelIndex + 1);
      } else {
        switchScreen("title");
      }
      return;
    }
    if (event.code === "KeyR") {
      loadLevel(game.currentLevelIndex);
      return;
    }
  }

  if (event.code === "KeyE" || event.code === "Space") {
    const nearby = getNearbyInteractable();
    if (nearby) {
      if (game.activeMemory === nearby.item) {
        game.activeMemory = null;
      } else {
        const item = nearby.item;
        // Multi-step clue check for sealed fragments
        if (item.requiresClueId) {
          const clue = game.interactables.find((o) => o.id === item.requiresClueId);
          if (clue && !clue.discovered) {
            game.activeMemory = {
              category: "CLUE REQUIRED",
              title: `${item.title} (Sealed)`,
              text: item.clueHint,
            };
            playSound("clue");
            return;
          }
        }

        if (!item.discovered) {
          item.discovered = true;
          const bonus = item.requiresClueId ? 150 : nearby.isMemory ? 100 : 50;
          game.score += bonus;
          game.notification = {
            text: `Discovered: ${item.title} (+${bonus} pts)`,
            timer: 2.6,
          };

          playSound(nearby.isMemory ? "memory" : "fragment");
          spawnBurst(item.x, item.y - 10, nearby.isMemory ? "242, 193, 102" : "109, 227, 214");

          const allMemories = game.memories.every((m) => m.discovered);
          const allFragments = game.interactables.every((o) => o.discovered);
          if (allMemories && allFragments) {
            game.levelCompleted = true;
            game.unlockedLevels = Math.max(game.unlockedLevels, game.currentLevelIndex + 2);
            playSound("complete");
          }
        }
        game.activeMemory = item;
      }
    } else if (game.activeMemory) {
      game.activeMemory = null;
    }
  }
}

function handleKeyUp(event) {
  game.keys.delete(event.code);
}

function getCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function handleMouseMove(event) {
  if (game.screen === "playing") {
    canvas.style.cursor = "default";
    return;
  }

  const pos = getCanvasCoords(event);
  let hovering = false;
  game.buttons.forEach((btn, idx) => {
    if (pos.x >= btn.x && pos.x <= btn.x + btn.w && pos.y >= btn.y && pos.y <= btn.y + btn.h) {
      game.selectedIndex = idx;
      hovering = true;
    }
  });
  canvas.style.cursor = hovering ? "pointer" : "default";
}

function handleMouseClick(event) {
  initAudio();
  if (game.screen === "playing") return;

  const pos = getCanvasCoords(event);
  for (const btn of game.buttons) {
    if (pos.x >= btn.x && pos.x <= btn.x + btn.w && pos.y >= btn.y && pos.y <= btn.y + btn.h) {
      btn.action();
      break;
    }
  }
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function update(dt) {
  game.elapsed += dt;
  if (game.notification) {
    game.notification.timer -= dt;
    if (game.notification.timer <= 0) game.notification = null;
  }
    game.transitionAlpha = Math.max(0, game.transitionAlpha - dt * 1.8);
  }

  for (let i = game.burstParticles.length - 1; i >= 0; i--) {
    const bp = game.burstParticles[i];
    bp.x += bp.vx * dt;
    bp.y += bp.vy * dt;
    bp.life -= dt;
    if (bp.life <= 0) game.burstParticles.splice(i, 1);
  }

  // Update floating spores / dust motes on all screens
  for (const p of game.particles) {
    p.x += (p.vx + Math.sin(game.elapsed * 0.8 + p.phase) * 6) * dt;
    p.y += p.vy * dt;

    if (p.y < -10) {
      p.y = GROUND_Y - 4;
      p.x = Math.random() * game.width;
    }
    if (p.x < 0) p.x = game.width;
    if (p.x > game.width) p.x = 0;
  }

  if (game.screen !== "playing" || game.journalOpen || game.levelFailed) return;

  if (game.timeRemaining !== null && !game.levelCompleted) {
    game.timeRemaining = Math.max(0, game.timeRemaining - dt);
    if (game.timeRemaining <= 0) {
      game.levelFailed = true;
      return;
    }
  }

  const { player, keys, width, colliders } = game;

  // Update moving platforms & shifting walls
  for (const obj of colliders) {
    if (!obj.motion) continue;
    const prevX = obj.x;
    const prevY = obj.y;
    const offset = Math.sin(game.elapsed * obj.motion.speed + obj.motion.phase) * obj.motion.range;

    if (obj.motion.axis === "x") {
      obj.x = obj.baseX + offset;
    } else if (obj.motion.axis === "y") {
      obj.y = obj.baseY + offset;
    }

    obj.dx = obj.x - prevX;
    obj.dy = obj.y - prevY;

    // Carry player if standing on top of this moving platform
    const onTop =
      Math.abs(player.y + player.height - prevY) <= 4 &&
      player.x + player.width > prevX &&
      player.x < prevX + obj.w;

    if (onTop) {
      player.x += obj.dx;
      player.y += obj.dy;
    }
  }

  // Update environmental objects attached to moving geometry
  for (const item of game.interactables) {
    if (item.attachedColliderIndex !== undefined) {
      const host = colliders[item.attachedColliderIndex];
      if (host) {
        item.x += host.dx;
        item.y += host.dy;
      }
    }
  }

  let move = 0;
  if (keys.has("ArrowLeft") || keys.has("KeyA")) move -= 1;
  if (keys.has("ArrowRight") || keys.has("KeyD")) move += 1;

  const isSprinting = keys.has("ShiftLeft") || keys.has("ShiftRight");
  const targetSpeed = isSprinting ? player.sprintSpeed : player.speed;

  player.walking = move !== 0;
  if (move !== 0) {
    player.facing = move;
    player.vx = move * targetSpeed;
    player.x += player.vx * dt;
    player.animTime += dt * (isSprinting ? 12 : 8.5);
  } else {
    player.vx = 0;
    player.animTime += dt * 2.2;
  }

  // Horizontal boundary detection
  player.x = Math.max(20, Math.min(width - player.width - 20, player.x));

  // Horizontal collision with walls, furniture, and objects
  for (const obj of colliders) {
    const pRect = { x: player.x, y: player.y, w: player.width, h: player.height };
    if (rectsOverlap(pRect, obj)) {
      if (player.vx > 0) {
        player.x = obj.x - player.width;
      } else if (player.vx < 0) {
        player.x = obj.x + obj.w;
      }
    }
  }

  // Jump & gravity
  if ((keys.has("ArrowUp") || keys.has("KeyW")) && player.grounded) {
    player.vy = player.jumpForce;
    player.grounded = false;
    playSound("jump");
  }

  player.vy += player.gravity * dt;
  player.y += player.vy * dt;
  player.grounded = false;

  // Vertical collision with environmental objects
  for (const obj of colliders) {
    const pRect = { x: player.x, y: player.y, w: player.width, h: player.height };
    if (rectsOverlap(pRect, obj)) {
      if (player.vy > 0) {
        player.y = obj.y - player.height;
        player.vy = 0;
        player.grounded = true;
      } else if (player.vy < 0) {
        player.y = obj.y + obj.h;
        player.vy = 0;
      }
    }
  }

  // Ground & top boundary detection
  if (player.y >= GROUND_Y - player.height) {
    player.y = GROUND_Y - player.height;
    player.vy = 0;
    player.grounded = true;
  } else if (player.y < 0) {
    player.y = 0;
    player.vy = 0;
  }

  const nearby = getNearbyInteractable();
  if (game.activeMemory && (!nearby || nearby.item !== game.activeMemory)) {
    game.activeMemory = null;
  }
}

function drawSkyAndBackdrop() {
  const { width, height } = game;
  const level = LEVELS[game.currentLevelIndex];

  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  skyGrad.addColorStop(0, level.skyTop);
  skyGrad.addColorStop(0.55, level.skyMid);
  skyGrad.addColorStop(1, level.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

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
      ctx.fillStyle = "#3a4f4c";
      ctx.fillRect(r.x, GROUND_Y - r.h, 6, r.h);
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
      ctx.fillStyle = "#2f4341";
      ctx.fillRect(r.x - 10, GROUND_Y - r.h - 24, r.w + 20, 28);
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

function drawGroundAndMist() {
  const { width, height } = game;

  const groundGrad = ctx.createLinearGradient(0, GROUND_Y, 0, height);
  groundGrad.addColorStop(0, "#1d2c27");
  groundGrad.addColorStop(1, "#0d1512");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, GROUND_Y, width, height - GROUND_Y);

  ctx.fillStyle = "#345240";
  ctx.fillRect(0, GROUND_Y, width, 4);

  const mistGrad = ctx.createLinearGradient(0, GROUND_Y - 36, 0, GROUND_Y + 12);
  mistGrad.addColorStop(0, "rgba(126, 179, 174, 0)");
  mistGrad.addColorStop(1, "rgba(126, 179, 174, 0.14)");
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, GROUND_Y - 36, width, 48);
}

function drawParticles() {
  for (const p of game.particles) {
    ctx.fillStyle = `rgba(214, 238, 224, ${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const bp of game.burstParticles) {
    const alpha = Math.max(0, bp.life / bp.maxLife);
    ctx.fillStyle = `rgba(${bp.color}, ${alpha})`;
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawButtons() {
  ctx.textAlign = "center";
  game.buttons.forEach((btn, idx) => {
    const selected = idx === game.selectedIndex && !btn.disabled;

    ctx.fillStyle = btn.disabled
      ? "rgba(15, 22, 26, 0.55)"
      : selected
        ? "rgba(38, 59, 54, 0.92)"
        : "rgba(15, 25, 32, 0.82)";
    ctx.fillRect(btn.x, btn.y, btn.w, btn.h);

    ctx.strokeStyle = btn.disabled
      ? "rgba(126, 179, 174, 0.2)"
      : selected
        ? "#f2c166"
        : "rgba(126, 179, 174, 0.45)";
    ctx.lineWidth = selected ? 2 : 1;
    ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);

    ctx.fillStyle = btn.disabled ? "#62756e" : selected ? "#f2c166" : "#e8f0eb";
    ctx.font = "600 16px Georgia, serif";
    const textY = btn.sublabel ? btn.y + 23 : btn.y + btn.h / 2 + 6;
    ctx.fillText(btn.label, btn.x + btn.w / 2, textY);

    if (btn.sublabel) {
      ctx.fillStyle = "#9cb3a8";
      ctx.font = "12px system-ui, sans-serif";
      ctx.fillText(btn.sublabel, btn.x + btn.w / 2, btn.y + 42);
    }
  });
  ctx.textAlign = "left";
}

function drawMenuOverlay() {
  const cx = game.width / 2;

  // Subtle dark vignette for menu readability
  ctx.fillStyle = "rgba(8, 14, 20, 0.45)";
  ctx.fillRect(0, 0, game.width, game.height);

  ctx.textAlign = "center";

  if (game.screen === "title") {
    ctx.fillStyle = "#f2c166";
    ctx.font = "700 42px Georgia, serif";
    ctx.fillText("ENVIRONMENTAL STORY", cx, 130);

    ctx.fillStyle = "#9cb3a8";
    ctx.font = "italic 16px Georgia, serif";
    ctx.fillText("Echoes of an Abandoned Ancient World", cx, 165);

    ctx.fillStyle = "rgba(156, 179, 168, 0.7)";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText("Navigate with Arrow Keys / Mouse  •  Enter or Click to Select", cx, 495);
  } else if (game.screen === "levels") {
    ctx.fillStyle = "#f2c166";
    ctx.font = "700 30px Georgia, serif";
    ctx.fillText("Select Region", cx, 105);

    ctx.fillStyle = "#9cb3a8";
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("Choose a forgotten ruin to explore", cx, 135);
  } else if (game.screen === "instructions") {
    ctx.fillStyle = "#f2c166";
    ctx.font = "700 30px Georgia, serif";
    ctx.fillText("Instructions", cx, 110);

    ctx.fillStyle = "rgba(15, 25, 32, 0.85)";
    ctx.fillRect(cx - 260, 145, 520, 225);
    ctx.strokeStyle = "rgba(126, 179, 174, 0.45)";
    ctx.strokeRect(cx - 260, 145, 520, 225);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "16px system-ui, sans-serif";
    const lines = [
      "Move Left / Right:  A / D  or  Left / Right Arrows",
      "Recall Hidden Memory:  E  or  Space (near glowing pedestals)",
      "Return to Title Menu:  Escape",
      "",
      "Explore the ruins and uncover all 3 memories in each region.",
    ];
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, 195 + i * 34);
    });
  } else if (game.screen === "credits") {
    ctx.fillStyle = "#f2c166";
    ctx.font = "700 30px Georgia, serif";
    ctx.fillText("Credits", cx, 110);

    ctx.fillStyle = "rgba(15, 25, 32, 0.85)";
    ctx.fillRect(cx - 240, 155, 480, 200);
    ctx.strokeStyle = "rgba(126, 179, 174, 0.45)";
    ctx.strokeRect(cx - 240, 155, 480, 200);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "16px Georgia, serif";
    ctx.fillText("Environmental Story", cx, 205);
    ctx.fillStyle = "#9cb3a8";
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("Built with HTML5 Canvas & Vanilla JavaScript", cx, 240);
    ctx.fillText("Design, Atmosphere & Worldbuilding", cx, 280);
    ctx.fillText("2026", cx, 315);
  }

  ctx.textAlign = "left";
  drawButtons();
}

function drawRoomDetails() {
  const { width } = game;

  // Back stone wall with arched window opening
  ctx.fillStyle = "rgba(18, 28, 32, 0.72)";
  ctx.fillRect(0, 120, width, GROUND_Y - 120);

  // Tall arched window revealing the moonlit sky
  ctx.save();
  ctx.beginPath();
  ctx.arc(760, 210, 56, Math.PI, 0);
  ctx.lineTo(816, 360);
  ctx.lineTo(704, 360);
  ctx.closePath();
  ctx.clip();
  ctx.clearRect(700, 150, 120, 215);
  drawSkyAndBackdrop();
  drawLightShafts();
  ctx.restore();

  // Window frame
  ctx.strokeStyle = "#3a4f4c";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(760, 210, 56, Math.PI, 0);
  ctx.lineTo(816, 360);
  ctx.lineTo(704, 360);
  ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 1;

  // Framed Paintings on the back wall
  // Painting 1: Ancient Star Chart
  ctx.fillStyle = "#3b2c22";
  ctx.fillRect(195, 190, 84, 62);
  ctx.fillStyle = "#162630";
  ctx.fillRect(201, 196, 72, 50);
  ctx.fillStyle = "#f2c166";
  ctx.beginPath();
  ctx.arc(237, 221, 12, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(242, 193, 102, 0.5)";
  ctx.stroke();
  ctx.fillRect(220, 208, 2, 2);
  ctx.fillRect(254, 232, 2, 2);

  // Painting 2: Slightly tilted landscape
  ctx.save();
  ctx.translate(340, 205);
  ctx.rotate(-0.05);
  ctx.fillStyle = "#3b2c22";
  ctx.fillRect(0, 0, 72, 54);
  ctx.fillStyle = "#223832";
  ctx.fillRect(5, 5, 62, 44);
  ctx.fillStyle = "#486b5a";
  ctx.beginPath();
  ctx.moveTo(5, 49);
  ctx.lineTo(25, 24);
  ctx.lineTo(44, 38);
  ctx.lineTo(67, 20);
  ctx.lineTo(67, 49);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Faded Photographs pinned to a wooden board
  ctx.fillStyle = "#2e241d";
  ctx.fillRect(500, 210, 96, 68);
  ctx.fillStyle = "#c9b38c"; // Sepia photo 1
  ctx.fillRect(510, 220, 32, 40);
  ctx.fillStyle = "#6e5a44";
  ctx.fillRect(515, 226, 22, 24);
  ctx.fillStyle = "#d4c098"; // Sepia photo 2
  ctx.fillRect(552, 224, 34, 32);
  ctx.fillStyle = "#7a634b";
  ctx.fillRect(557, 229, 24, 18);

  // Study Table (foreground-left) with Books & Photographs
  const tableX = 210;
  const tableY = GROUND_Y - 38;
  ctx.fillStyle = "#4a3525";
  ctx.fillRect(tableX, tableY, 105, 8);
  ctx.fillStyle = "#362519";
  ctx.fillRect(tableX + 8, tableY + 8, 8, 30);
  ctx.fillRect(tableX + 89, tableY + 8, 8, 30);

  // Stacked Books on the table
  ctx.fillStyle = "#7a3b3b";
  ctx.fillRect(tableX + 14, tableY - 7, 26, 7);
  ctx.fillStyle = "#3b5949";
  ctx.fillRect(tableX + 16, tableY - 13, 22, 6);
  ctx.fillStyle = "#8c6d3b";
  ctx.fillRect(tableX + 18, tableY - 18, 18, 5);

  // Ancient Artifact: Brass Astrolabe on the table
  ctx.strokeStyle = "#f2c166";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(tableX + 74, tableY - 12, 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tableX + 74, tableY - 2);
  ctx.lineTo(tableX + 74, tableY + 1);
  ctx.stroke();
  ctx.lineWidth = 1;

  // Broken Objects: Shattered Amphora & Rubble on the floor
  ctx.fillStyle = "#6e4b3a";
  ctx.beginPath();
  ctx.moveTo(590, GROUND_Y);
  ctx.lineTo(598, GROUND_Y - 14);
  ctx.lineTo(610, GROUND_Y - 10);
  ctx.lineTo(616, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  // Scattered shards
  ctx.fillRect(622, GROUND_Y - 4, 7, 4);
  ctx.fillRect(578, GROUND_Y - 3, 6, 3);

  // Ancient Artifact: Stone Idol on a side pedestal
  ctx.fillStyle = "#3a4f4c";
  ctx.fillRect(745, GROUND_Y - 26, 26, 26);
  ctx.fillStyle = "#6de3d6";
  ctx.beginPath();
  ctx.arc(758, GROUND_Y - 34, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawColliders() {
  for (const obj of game.colliders) {
    if (obj.type === "wall") {
      ctx.fillStyle = "#2b3b3a";
      ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
      ctx.fillStyle = "#3f5754";
      ctx.fillRect(obj.x, obj.y, obj.w, 6);
      ctx.fillStyle = "#3c5e49";
      ctx.fillRect(obj.x + 4, obj.y + 16, obj.w - 8, 5);
    } else if (obj.type === "furniture") {
      // Ancient stone bench / altar
      ctx.fillStyle = "#364744";
      ctx.fillRect(obj.x, obj.y, obj.w, 8);
      ctx.fillStyle = "#283634";
      ctx.fillRect(obj.x + 6, obj.y + 8, 10, obj.h - 8);
      ctx.fillRect(obj.x + obj.w - 16, obj.y + 8, 10, obj.h - 8);
    } else {
      // Weathered stone block
      ctx.fillStyle = "#2d3e3c";
      ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
      ctx.strokeStyle = obj.motion ? "rgba(109, 227, 214, 0.7)" : "#415956";
      ctx.strokeRect(obj.x, obj.y, obj.w, obj.h);
    }

    if (obj.motion) {
      ctx.fillStyle = "rgba(109, 227, 214, 0.55)";
      ctx.fillRect(obj.x + 4, obj.y + 2, obj.w - 8, 2);
    }
  }
}

function drawInteractableHighlights() {
  for (const obj of game.interactables) {
    if (obj.discovered) continue;
    const pulse = 0.45 + Math.sin(game.elapsed * 3.2 + obj.x) * 0.25;
    const color = obj.requiresClueId ? "242, 193, 102" : "109, 227, 214";
    const glow = ctx.createRadialGradient(obj.x, obj.y, 2, obj.x, obj.y, 28);
    glow.addColorStop(0, `rgba(${color}, ${0.5 * pulse})`);
    glow.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(obj.x, obj.y, 28, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMemories() {
  const nearby = getNearbyInteractable();

  for (const m of game.memories) {
    const pulse = 0.75 + Math.sin(game.elapsed * 3 + m.id) * 0.25;
    const color = m.discovered ? "109, 227, 214" : "242, 193, 102";

    ctx.fillStyle = "#314442";
    ctx.fillRect(m.x - 12, GROUND_Y - 18, 24, 18);

    const glow = ctx.createRadialGradient(m.x, m.y - 14, 2, m.x, m.y - 14, 34);
    glow.addColorStop(0, `rgba(${color}, ${0.7 * pulse})`);
    glow.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(m.x, m.y - 14, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(${color}, 0.95)`;
    ctx.beginPath();
    ctx.arc(m.x, m.y - 14 + Math.sin(game.elapsed * 2.5 + m.id) * 3, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Display interaction prompt for any nearby memory or environmental object
  if (nearby && game.activeMemory !== nearby.item) {
    const target = nearby.item;
    const label = nearby.isMemory ? "Press E to recall" : target.prompt;
    const promptY = nearby.isMemory ? target.y - 58 : target.y - 26;

    ctx.fillStyle = "rgba(11, 19, 30, 0.85)";
    ctx.fillRect(target.x - 62, promptY, 124, 24);
    ctx.strokeStyle = nearby.isMemory ? "rgba(242, 193, 102, 0.7)" : "rgba(109, 227, 214, 0.7)";
    ctx.strokeRect(target.x - 62, promptY, 124, 24);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, target.x, promptY + 16);
    ctx.textAlign = "left";
  }
}

function drawPlayer() {
  const { player, elapsed } = game;
  const centerX = player.x + player.width / 2;
  const baseY = player.y + player.height;

  // Idle breathing vs. walking stride bob
  const idleBob = Math.sin(player.animTime) * 1.4;
  const walkBob = Math.abs(Math.sin(player.animTime)) * 3;
  const bodyBob = player.walking && player.grounded ? walkBob : idleBob;

  // Leg stride & lantern swing angles
  const stride = player.walking ? Math.sin(player.animTime) * 6 : 0;
  const lanternSwing = player.walking ? Math.sin(player.animTime) * 4 : Math.sin(elapsed * 2) * 1.2;
  const capeSway = player.walking
    ? -6 - Math.sin(player.animTime * 1.5) * 3
    : -2 + Math.sin(elapsed * 1.8) * 1.5;

  // Ground shadow
  const shadowScale = player.grounded ? 1 : Math.max(0.45, 1 - (GROUND_Y - baseY) / 140);
  ctx.fillStyle = "rgba(8, 12, 14, 0.45)";
  ctx.beginPath();
  ctx.ellipse(centerX, GROUND_Y + 2, 13 * shadowScale, 4 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(centerX, baseY - bodyBob);
  ctx.scale(player.facing, 1);

  // Back leg
  ctx.strokeStyle = "#162024";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-2, -14);
  ctx.lineTo(-2 - stride, 0);
  ctx.stroke();

  // Front leg
  ctx.strokeStyle = "#223036";
  ctx.beginPath();
  ctx.moveTo(2, -14);
  ctx.lineTo(2 + stride, 0);
  ctx.stroke();

  // Flowing cloak / cape
  ctx.fillStyle = "#1b2a2e";
  ctx.beginPath();
  ctx.moveTo(-4, -36);
  ctx.quadraticCurveTo(-13 + capeSway, -20, -11 + capeSway, -8);
  ctx.lineTo(9, -10);
  ctx.lineTo(6, -34);
  ctx.closePath();
  ctx.fill();

  // Scarf / collar accent
  ctx.fillStyle = "#8c5a3c";
  ctx.fillRect(-6, -35, 14, 5);

  // Hood / head
  ctx.fillStyle = "#223338";
  ctx.beginPath();
  ctx.arc(1, -40, 8, 0, Math.PI * 2);
  ctx.fill();

  // Subtle glowing eye
  ctx.fillStyle = "#f2c166";
  ctx.fillRect(4, -41, 2, 2);

  // Extended arm & lantern
  const handX = 11 + lanternSwing * 0.4;
  const handY = -22;
  ctx.strokeStyle = "#223036";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(3, -30);
  ctx.lineTo(handX, handY);
  ctx.stroke();

  // Lantern aura
  const lanternX = handX + lanternSwing * 0.3;
  const lanternY = handY + 5;
  const flicker = 0.9 + Math.sin(elapsed * 9) * 0.1;
  const aura = ctx.createRadialGradient(lanternX, lanternY, 3, lanternX, lanternY, 85 * flicker);
  aura.addColorStop(0, "rgba(242, 193, 102, 0.34)");
  aura.addColorStop(1, "rgba(242, 193, 102, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 85 * flicker, 0, Math.PI * 2);
  ctx.fill();

  // Lantern body
  ctx.fillStyle = "#f2c166";
  ctx.beginPath();
  ctx.arc(lanternX, lanternY, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function wrapText(text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawHUD() {
  const level = LEVELS[game.currentLevelIndex];
  const discoveredMemories = game.memories.filter((m) => m.discovered).length;
  const discoveredFragments = game.interactables.filter((o) => o.discovered).length;
  const totalItems = game.memories.length + game.interactables.length;
  const discoveredTotal = discoveredMemories + discoveredFragments;
  const completionPct = Math.round((discoveredTotal / totalItems) * 100);

  ctx.fillStyle = "#e8f0eb";
  ctx.font = "600 18px Georgia, serif";
  ctx.fillText(`${level.name}`, 24, 32);

  // Countdown timer & low-time warning effects (Level 2)
  if (game.timeRemaining !== null) {
    const secs = Math.ceil(game.timeRemaining);
    const isLow = secs <= 15 && secs > 0;
    const pulse = 0.55 + Math.abs(Math.sin(game.elapsed * 6)) * 0.45;

    if (isLow) {
      ctx.save();
      ctx.strokeStyle = `rgba(255, 92, 92, ${0.45 * pulse})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, game.width - 10, game.height - 10);
      ctx.restore();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = isLow ? `rgba(255, 107, 107, ${pulse})` : "#f2c166";
    ctx.font = "700 18px Georgia, serif";
    ctx.fillText(`Time: ${secs}s`, game.width / 2, 32);
    ctx.textAlign = "left";
  }

  // Score & Completion Progress Bar (top right)
  ctx.textAlign = "right";
  ctx.fillStyle = "#f2c166";
  ctx.font = "600 15px Georgia, serif";
  ctx.fillText(`Score: ${game.score} pts`, game.width - 24, 30);

  const barW = 160;
  const barH = 8;
  const barX = game.width - 24 - barW;
  const barY = 40;
  ctx.fillStyle = "rgba(15, 25, 32, 0.85)";
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = "#6de3d6";
  ctx.fillRect(barX, barY, (barW * completionPct) / 100, barH);
  ctx.strokeStyle = "rgba(126, 179, 174, 0.5)";
  ctx.strokeRect(barX, barY, barW, barH);

  ctx.fillStyle = "#9cb3a8";
  ctx.font = "12px system-ui, sans-serif";
  ctx.fillText(`Completion: ${completionPct}%`, game.width - 24, 64);
  ctx.textAlign = "left";

  ctx.fillStyle = "#9cb3a8";
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText(
    `Memories: ${discoveredMemories}/${game.memories.length}  •  Fragments: ${discoveredFragments}/${game.interactables.length}  |  Move: A/D  •  Interact: E  •  Journal: J  •  Menu: Esc`,
    24,
    54
  );

  if (game.activeMemory && !game.journalOpen) {
    const boxW = 600;
    const boxX = (game.width - boxW) / 2;
    const boxY = 78;

    ctx.font = "14px system-ui, sans-serif";
    const lines = wrapText(game.activeMemory.text, boxW - 40);
    const boxH = 74 + lines.length * 20;

    // Panel background & border
    ctx.fillStyle = "rgba(10, 17, 26, 0.92)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "rgba(242, 193, 102, 0.75)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.lineWidth = 1;

    // Category badge
    const badge = game.activeMemory.category || "ANCIENT MEMORY";
    ctx.fillStyle = "#6de3d6";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.fillText(badge, boxX + 20, boxY + 22);

    // Title
    ctx.fillStyle = "#f2c166";
    ctx.font = "600 16px Georgia, serif";
    ctx.fillText(game.activeMemory.title, boxX + 20, boxY + 44);

    // Wrapped story text
    ctx.fillStyle = "#e8f0eb";
    ctx.font = "14px system-ui, sans-serif";
    lines.forEach((line, i) => {
      ctx.fillText(line, boxX + 20, boxY + 68 + i * 20);
    });

    // Close hint
    ctx.fillStyle = "rgba(156, 179, 168, 0.8)";
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("Press E or walk away to close", boxX + boxW - 16, boxY + boxH - 10);
    ctx.textAlign = "left";
  }

  if (game.levelCompleted && !game.journalOpen) {
    const cx = game.width / 2;
    const boxW = 520;
    const boxH = 210;
    const boxX = cx - boxW / 2;
    const boxY = game.height / 2 - boxH / 2;

    ctx.fillStyle = "rgba(8, 12, 18, 0.72)";
    ctx.fillRect(0, 0, game.width, game.height);

    ctx.fillStyle = "rgba(10, 18, 26, 0.96)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "#6de3d6";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.lineWidth = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = "#6de3d6";
    ctx.font = "700 22px Georgia, serif";
    ctx.fillText(`${level.name} — Victory!`, cx, boxY + 38);

    ctx.fillStyle = "#f2c166";
    ctx.font = "600 16px Georgia, serif";
    ctx.fillText(`Final Score: ${game.score} pts`, cx, boxY + 70);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText(
      `Collected: ${discoveredMemories}/${game.memories.length} Memories  •  ${discoveredFragments}/${game.interactables.length} Story Fragments`,
      cx,
      boxY + 100
    );

    const hasNext = game.currentLevelIndex + 1 < LEVELS.length;
    ctx.fillStyle = "#9cb3a8";
    ctx.font = "13px system-ui, sans-serif";
    ctx.fillText(
      hasNext
        ? `Unlocked: ${LEVELS[game.currentLevelIndex + 1].name}`
        : "All ancient ruins explored!",
      cx,
      boxY + 132
    );

    ctx.fillStyle = "#f2c166";
    ctx.font = "600 13px system-ui, sans-serif";
    ctx.fillText(
      hasNext
        ? "Press Enter to Continue  •  R to Retry  •  Esc for Menu"
        : "Press Enter for Title  •  R to Retry",
      cx,
      boxY + 178
    );
    ctx.textAlign = "left";
  }

  if (game.levelFailed) {
    const cx = game.width / 2;
    const boxW = 500;
    const boxH = 190;
    const boxX = cx - boxW / 2;
    const boxY = game.height / 2 - boxH / 2;

    ctx.fillStyle = "rgba(8, 12, 18, 0.72)";
    ctx.fillRect(0, 0, game.width, game.height);

    ctx.fillStyle = "rgba(18, 14, 18, 0.96)";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = "#ff6b6b";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.lineWidth = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = "#ff6b6b";
    ctx.font = "700 22px Georgia, serif";
    ctx.fillText("Time Expired — Lost in the Ruins", cx, boxY + 40);

    ctx.fillStyle = "#f2c166";
    ctx.font = "600 15px Georgia, serif";
    ctx.fillText(`Final Score: ${game.score} pts`, cx, boxY + 72);

    ctx.fillStyle = "#e8f0eb";
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText(
      `Collected: ${discoveredMemories}/${game.memories.length} Memories  •  ${discoveredFragments}/${game.interactables.length} Story Fragments`,
      cx,
      boxY + 102
    );

    ctx.fillStyle = "#f2c166";
    ctx.font = "600 13px system-ui, sans-serif";
    ctx.fillText("Press R or Enter to Retry  •  Esc for Menu", cx, boxY + 154);
    ctx.textAlign = "left";
  }
  if (game.notification && !game.journalOpen) {
    const alpha = Math.min(1, game.notification.timer);
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = `rgba(10, 18, 26, ${0.88 * alpha})`;
    ctx.fillRect(game.width / 2 - 190, game.height - 46, 380, 28);
    ctx.strokeStyle = `rgba(109, 227, 214, ${0.75 * alpha})`;
    ctx.strokeRect(game.width / 2 - 190, game.height - 46, 380, 28);
    ctx.fillStyle = `rgba(232, 240, 235, ${alpha})`;
    ctx.font = "600 13px system-ui, sans-serif";
    ctx.fillText(game.notification.text, game.width / 2, game.height - 27);
    ctx.restore();
  }
}

function drawJournal() {
  const cx = game.width / 2;
  const panelW = 720;
  const panelH = 420;
  const panelX = cx - panelW / 2;
  const panelY = 60;

  ctx.fillStyle = "rgba(8, 14, 20, 0.78)";
  ctx.fillRect(0, 0, game.width, game.height);

  ctx.fillStyle = "rgba(13, 21, 28, 0.96)";
  ctx.fillRect(panelX, panelY, panelW, panelH);
  ctx.strokeStyle = "rgba(242, 193, 102, 0.75)";
  ctx.lineWidth = 2;
  ctx.strokeRect(panelX, panelY, panelW, panelH);
  ctx.lineWidth = 1;

  ctx.fillStyle = "#f2c166";
  ctx.font = "700 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Story Journal", cx, panelY + 38);

  const entries = [
    ...game.memories.filter((m) => m.discovered).map((m) => ({ ...m, category: "ANCIENT MEMORY" })),
    ...game.interactables.filter((o) => o.discovered),
  ];

  ctx.textAlign = "left";
  if (entries.length === 0) {
    ctx.fillStyle = "#9cb3a8";
    ctx.font = "italic 15px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("No memories or story fragments discovered yet. Explore the ruins!", cx, panelY + 180);
  } else {
    let yOffset = panelY + 72;
    for (const entry of entries.slice(0, 5)) {
      ctx.fillStyle = "#6de3d6";
      ctx.font = "600 10px system-ui, sans-serif";
      ctx.fillText(entry.category, panelX + 28, yOffset);

      ctx.fillStyle = "#f2c166";
      ctx.font = "600 14px Georgia, serif";
      ctx.fillText(entry.title, panelX + 145, yOffset);

      ctx.fillStyle = "#d4e0da";
      ctx.font = "12px system-ui, sans-serif";
      const snippet = entry.text.length > 92 ? `${entry.text.slice(0, 89)}...` : entry.text;
      ctx.fillText(snippet, panelX + 28, yOffset + 18);

      yOffset += 56;
    }
    if (entries.length > 5) {
      ctx.fillStyle = "#9cb3a8";
      ctx.font = "italic 12px system-ui, sans-serif";
      ctx.fillText(`+ ${entries.length - 5} more entries recorded`, panelX + 28, yOffset + 6);
    }
  }

  ctx.fillStyle = "rgba(156, 179, 168, 0.85)";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Press J or Esc to close Journal", cx, panelY + panelH - 16);
  ctx.textAlign = "left";
}

function render() {
  drawSkyAndBackdrop();
  drawLightShafts();
  drawRuins();
  drawGroundAndMist();
  drawParticles();

  if (game.screen === "playing") {
    drawRoomDetails();
    drawColliders();
    drawInteractableHighlights();
    drawMemories();
    drawPlayer();
    drawHUD();
    if (game.journalOpen) {
      drawJournal();
    }
  } else {
    drawMenuOverlay();
  }

  if (game.notification) {
    game.notification.timer -= dt;
    if (game.notification.timer <= 0) game.notification = null;
  }
    ctx.fillStyle = `rgba(8, 14, 20, ${game.transitionAlpha})`;
    ctx.fillRect(0, 0, game.width, game.height);
  }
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
  switchScreen("title");

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  canvas.addEventListener("mousemove", handleMouseMove);
  canvas.addEventListener("click", handleMouseClick);

  game.running = true;
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("DOMContentLoaded", init);
