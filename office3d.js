// Three.js 3D Apple Park Daylight Studio + Reactive Survival HUD controller.
// 100% static client-side — reads and mutates exclusively via App.page.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { App } from "./app.js";

const STATUS_META = {
  survival_hunt: {
    label: "Revenue Hunt",
    color: "#FF6B4A",
    ink: "#d9411e",
    bg: "rgba(255, 107, 74, 0.14)",
    border: "rgba(255, 107, 74, 0.34)",
  },
  working: {
    label: "Executing",
    color: "#34C759",
    ink: "#178a39",
    bg: "rgba(52, 199, 89, 0.14)",
    border: "rgba(52, 199, 89, 0.32)",
  },
  thinking: {
    label: "Planning",
    color: "#007AFF",
    ink: "#0062cc",
    bg: "rgba(0, 122, 255, 0.12)",
    border: "rgba(0, 122, 255, 0.28)",
  },
  coding: {
    label: "Shipping",
    color: "#5856D6",
    ink: "#4340b8",
    bg: "rgba(88, 86, 214, 0.13)",
    border: "rgba(88, 86, 214, 0.3)",
  },
  idle: {
    label: "Standby",
    color: "#8E8E93",
    ink: "#636366",
    bg: "rgba(142, 142, 147, 0.14)",
    border: "rgba(142, 142, 147, 0.3)",
  },
};

const DESK_LAYOUT = {
  CEO: { pos: [0, 0, 0], rotY: 0, isCeo: true, color: "#007AFF" },
  BP1: { pos: [-7.2, 0, -5.2], rotY: 0.45, isCeo: false, color: "#00C7BE" },
  BP2: { pos: [0, 0, -6.8], rotY: 0, isCeo: false, color: "#34C759" },
  BP3: { pos: [7.2, 0, -5.2], rotY: -0.45, isCeo: false, color: "#5856D6" },
  BP4: { pos: [-7.2, 0, 5.2], rotY: Math.PI - 0.45, isCeo: false, color: "#FF9500" },
  BP5: { pos: [0, 0, 6.8], rotY: Math.PI, isCeo: false, color: "#FF2D55" },
  BP6: { pos: [7.2, 0, 5.2], rotY: Math.PI + 0.45, isCeo: false, color: "#AF52DE" },
};

let currentState = App.page.getState();
let scene, camera, renderer, controls;
const container = document.getElementById("canvas-container");
const labelsLayer = document.getElementById("labels-layer");
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clock = new THREE.Clock();

const workstationMap = new Map();
const clickableMeshes = [];
const labelElements = new Map();
const monitorCanvases = [];
const energyStreams = [];
let floorBorderMaterials = [];
let ceoHoloGroup = null;
let ceoOrbitRing2 = null;
let survivalAmbientLight = null;
let revenueBurstRing = null;
let burstProgress = 1;

let camTransition = null;
const keysPressed = new Set();

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2800);
}

function createScreenTexture(accentHex, isCeo) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 144;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  monitorCanvases.push({
    canvas,
    ctx,
    texture,
    accent: accentHex,
    isCeo,
    phase: Math.random() * Math.PI * 2,
  });
  return texture;
}

function updateMonitorTextures(elapsed) {
  for (const item of monitorCanvases) {
    const { ctx, canvas, texture, accent, isCeo, phase } = item;

    // Crisp macOS light studio wallpaper / UI background
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#eef4fc");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // macOS window top bar + traffic lights
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fillRect(0, 0, canvas.width, 20);
    ctx.fillStyle = "rgba(15, 23, 42, 0.06)";
    ctx.fillRect(0, 20, canvas.width, 1);

    const dots = ["#FF5F57", "#FEBC2E", "#28C840"];
    dots.forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(12 + idx * 10, 10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = accent;
    ctx.fillRect(52, 7, 46, 6);

    if (isCeo) {
      // Vibrant Apple-style analytics bar chart
      const palette = ["#007AFF", "#5856D6", "#34C759", "#FF9500", "#FF2D55", "#00C7BE"];
      for (let i = 0; i < 8; i++) {
        const h = 24 + Math.sin(elapsed * 2.0 + i * 0.65 + phase) * 20 + 30;
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(18 + i * 28, canvas.height - h - 14, 17, h);
      }
    } else {
      // Clean macOS card tiles & activity bars
      ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
      ctx.fillRect(12, 28, 72, 102);
      ctx.fillStyle = accent;
      ctx.fillRect(20, 38, 42, 10);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(20, 56, 52, 6);
      ctx.fillRect(20, 68, 44, 6);
      ctx.fillRect(20, 80, 48, 6);

      for (let row = 0; row < 5; row++) {
        const w = 48 + (Math.sin(elapsed * 1.7 + row * 1.2 + phase) + 1) * 48;
        ctx.fillStyle = row % 2 === 0 ? accent : "#94a3b8";
        ctx.fillRect(96, 34 + row * 19, Math.min(w, 142), 9);
      }
    }
    texture.needsUpdate = true;
  }
}

function buildArchitecture() {
  // Lower titanium-silver architectural plinth (2-tier Apple Park floor)
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(25.0, 0.34, 21.0),
    new THREE.MeshStandardMaterial({ color: "#d5dde8", roughness: 0.32, metalness: 0.45 })
  );
  plinth.position.set(0, -0.36, 0);
  plinth.receiveShadow = true;
  scene.add(plinth);

  // Main bright terrazzo light-stone floor
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.24, 20),
    new THREE.MeshStandardMaterial({ color: "#f8f9fc", roughness: 0.52, metalness: 0.05 })
  );
  floor.position.set(0, -0.12, 0);
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle architectural grid
  const grid = new THREE.GridHelper(24, 24, "#cbd5e1", "#e2e8f0");
  grid.position.y = 0.008;
  grid.material.transparent = true;
  grid.material.opacity = 0.42;
  scene.add(grid);

  // Perimeter light trim (subtle coral-amber when Survival ON, sleek Apple Blue when OFF)
  floorBorderMaterials = [];
  const stripSpecs = [
    { size: [24.08, 0.055, 0.1], pos: [0, 0.025, -10] },
    { size: [24.08, 0.055, 0.1], pos: [0, 0.025, 10] },
    { size: [0.1, 0.055, 20.08], pos: [-12, 0.025, 0] },
    { size: [0.1, 0.055, 20.08], pos: [12, 0.025, 0] },
  ];
  for (const s of stripSpecs) {
    const mat = new THREE.MeshStandardMaterial({
      color: "#FF6B4A",
      emissive: "#FF6B4A",
      emissiveIntensity: 0.75,
      roughness: 0.25,
    });
    floorBorderMaterials.push(mat);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(...s.size), mat);
    strip.position.set(...s.pos);
    scene.add(strip);
  }

  // CEO Chris raised circular light-oak platform + champagne-aluminum trim
  const dais = new THREE.Mesh(
    new THREE.CylinderGeometry(3.6, 3.9, 0.22, 48),
    new THREE.MeshStandardMaterial({ color: "#e8d5bd", roughness: 0.5, metalness: 0.06 })
  );
  dais.position.set(0, 0.11, 0);
  dais.receiveShadow = true;
  dais.castShadow = true;
  scene.add(dais);

  const daisRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.72, 0.045, 16, 72),
    new THREE.MeshStandardMaterial({
      color: "#d4b483",
      metalness: 0.82,
      roughness: 0.2,
      emissive: "#007AFF",
      emissiveIntensity: 0.18,
    })
  );
  daisRing.rotation.x = Math.PI / 2;
  daisRing.position.y = 0.225;
  scene.add(daisRing);

  // Expanding emerald shockwave ring for irreversible logRevenue bursts
  revenueBurstRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.08, 12, 64),
    new THREE.MeshBasicMaterial({ color: "#34C759", transparent: true, opacity: 0 })
  );
  revenueBurstRing.rotation.x = Math.PI / 2;
  revenueBurstRing.position.y = 0.32;
  revenueBurstRing.visible = false;
  scene.add(revenueBurstRing);

  // Tempered architectural glass partitions + anodized silver aluminum framing
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#e6f2ff",
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.05,
    reflectivity: 0.9,
    side: THREE.DoubleSide,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: "#c8d1de",
    metalness: 0.82,
    roughness: 0.2,
  });

  const walls = [
    { pos: [-11.8, 1.5, -4.6], size: [0.06, 3.0, 9.2] },
    { pos: [-11.8, 1.5, 4.6], size: [0.06, 3.0, 9.2] },
    { pos: [-5.6, 1.5, -9.8], size: [11.2, 3.0, 0.06] },
    { pos: [5.6, 1.5, -9.8], size: [11.2, 3.0, 0.06] },
    { pos: [-3.8, 0.95, -5.8], size: [0.05, 1.9, 4.0] },
    { pos: [3.8, 0.95, -5.8], size: [0.05, 1.9, 4.0] },
    { pos: [-3.8, 0.95, 5.8], size: [0.05, 1.9, 4.0] },
    { pos: [3.8, 0.95, 5.8], size: [0.05, 1.9, 4.0] },
  ];
  for (const w of walls) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(...w.size), glassMat);
    panel.position.set(...w.pos);
    scene.add(panel);

    const railSize = [
      w.size[0] > 0.2 ? w.size[0] + 0.04 : 0.09,
      0.055,
      w.size[2] > 0.2 ? w.size[2] + 0.04 : 0.09,
    ];
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(...railSize), frameMat);
    topRail.position.set(w.pos[0], w.pos[1] + w.size[1] / 2, w.pos[2]);
    scene.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(...railSize), frameMat);
    botRail.position.set(w.pos[0], 0.03, w.pos[2]);
    scene.add(botRail);
  }
}

function createPlant(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  // Matte white ceramic planter
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.19, 0.38, 20),
    new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.32, metalness: 0.05 })
  );
  pot.position.y = 0.19;
  pot.castShadow = true;
  pot.receiveShadow = true;
  g.add(pot);

  // Dark soil disc
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.03, 16),
    new THREE.MeshStandardMaterial({ color: "#4b3f35", roughness: 0.9 })
  );
  soil.position.y = 0.37;
  g.add(soil);

  // Layered vibrant Apple Park greenery
  const greens = ["#22c55e", "#16a34a", "#4ade80"];
  for (let i = 0; i < 6; i++) {
    const leafMat = new THREE.MeshStandardMaterial({
      color: greens[i % greens.length],
      roughness: 0.55,
    });
    const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 - (i % 2) * 0.02, 0), leafMat);
    const ang = (i / 6) * Math.PI * 2;
    const radius = i < 4 ? 0.1 : 0.04;
    leaf.position.set(
      Math.cos(ang) * radius,
      0.48 + (i % 3) * 0.1,
      Math.sin(ang) * radius
    );
    leaf.scale.set(1, 1.35, 1);
    leaf.castShadow = true;
    g.add(leaf);
  }
  return g;
}

function buildSingleWorkstation(code, cfg) {
  const group = new THREE.Group();
  const baseY = cfg.isCeo ? 0.22 : 0;
  group.position.set(cfg.pos[0], baseY, cfg.pos[2]);
  group.rotation.y = cfg.rotY;

  const accentColor = new THREE.Color(cfg.color);

  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(cfg.isCeo ? 4.4 : 3.2, 2.8, cfg.isCeo ? 3.2 : 2.6),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.set(0, 1.3, 0);
  hitBox.userData.agentCode = code;
  group.add(hitBox);
  clickableMeshes.push(hitBox);

  // Apple Studio Desk (light oak for CEO, crisp white-oak studio finish for teams)
  const deskW = cfg.isCeo ? 3.5 : 2.48;
  const deskD = cfg.isCeo ? 1.38 : 1.12;
  const deskMat = new THREE.MeshStandardMaterial({
    color: cfg.isCeo ? "#ebd7be" : "#ffffff",
    roughness: cfg.isCeo ? 0.42 : 0.28,
    metalness: 0.04,
  });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.09, deskD), deskMat);
  deskTop.position.set(0, 0.88, -0.32);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskTop.userData.agentCode = code;
  group.add(deskTop);
  clickableMeshes.push(deskTop);

  // Subtle department accent edge bar under desk
  const ledStrip = new THREE.Mesh(
    new THREE.BoxGeometry(deskW - 0.22, 0.03, 0.03),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  ledStrip.position.set(0, 0.825, -0.32 + deskD / 2 - 0.02);
  group.add(ledStrip);

  // Anodized silver aluminum legs
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: "#cbd5e1",
    metalness: 0.82,
    roughness: 0.2,
  });
  for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, deskD - 0.18), aluminumMat);
    leg.position.set(sx * (deskW / 2 - 0.16), 0.425, -0.32);
    leg.castShadow = true;
    group.add(leg);
  }

  // Magic Keyboard & Trackpad
  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.022, 0.18),
    new THREE.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.3, metalness: 0.2 })
  );
  kb.position.set(0, 0.935, -0.05);
  group.add(kb);

  // Apple Studio Displays (anodized aluminum chassis + bright macOS UI screen)
  const screenConfigs = cfg.isCeo
    ? [
        { x: 0, z: -0.62, ry: 0, w: 1.08 },
        { x: -1.1, z: -0.48, ry: 0.28, w: 0.9 },
        { x: 1.1, z: -0.48, ry: -0.28, w: 0.9 },
      ]
    : [
        { x: -0.53, z: -0.56, ry: 0.14, w: 0.9 },
        { x: 0.53, z: -0.56, ry: -0.14, w: 0.9 },
      ];

  for (const sc of screenConfigs) {
    const standFoot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.18), aluminumMat);
    standFoot.position.set(sc.x, 0.935, sc.z);
    group.add(standFoot);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.03), aluminumMat);
    stand.position.set(sc.x, 1.08, sc.z);
    group.add(stand);

    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(sc.w, 0.55, 0.042),
      aluminumMat
    );
    chassis.position.set(sc.x, 1.39, sc.z);
    chassis.rotation.y = sc.ry;
    chassis.castShadow = true;
    group.add(chassis);

    const bezel = new THREE.Mesh(
      new THREE.PlaneGeometry(sc.w - 0.03, 0.52),
      new THREE.MeshBasicMaterial({ color: "#111827" })
    );
    bezel.position.set(0, 0, 0.022);
    chassis.add(bezel);

    const screenTex = createScreenTexture(cfg.color, cfg.isCeo);
    const screenFace = new THREE.Mesh(
      new THREE.PlaneGeometry(sc.w - 0.07, 0.47),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screenFace.position.set(0, 0, 0.025);
    chassis.add(screenFace);
  }

  // Minimalist aluminum studio desk lamp
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 16), aluminumMat);
  lampBase.position.set(deskW / 2 - 0.24, 0.94, -0.56);
  group.add(lampBase);

  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 10), aluminumMat);
  lampStem.position.set(deskW / 2 - 0.24, 1.15, -0.56);
  group.add(lampStem);

  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 16, 16),
    new THREE.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#fff4e0",
      emissiveIntensity: 1.1,
      roughness: 0.2,
    })
  );
  lampHead.position.set(deskW / 2 - 0.24, 1.38, -0.53);
  group.add(lampHead);

  // Architectural ceramic plant next to desk
  group.add(createPlant(-deskW / 2 - 0.36, 0, -0.45));

  // Ergonomic White & Silver Studio Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0, 0, 0.52);
  const chairMat = new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.4, metalness: 0.06 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.7 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 0.6), cushionMat);
  seat.position.y = 0.52;
  seat.castShadow = true;
  chairGroup.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.72, 0.08), chairMat);
  backrest.position.set(0, 0.92, 0.27);
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.45, 12), aluminumMat);
  chairStem.position.y = 0.26;
  chairGroup.add(chairStem);
  group.add(chairGroup);

  // AI Agent Character — Porcelain White + Glossy Apple Vision Pro Visor
  const agentGroup = new THREE.Group();
  agentGroup.position.set(0, 0.56, 0.46);

  const porcelainMat = new THREE.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 0.22,
    metalness: 0.08,
  });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.58, 20), porcelainMat);
  torso.position.y = 0.32;
  torso.castShadow = true;
  agentGroup.add(torso);

  const chestBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.055, 0.035),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    })
  );
  chestBadge.position.set(0, 0.42, -0.22);
  agentGroup.add(chestBadge);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, 0);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 24, 24), porcelainMat);
  head.castShadow = true;
  headGroup.add(head);

  // Glossy black Vision Pro visor shell
  const visorShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.135, 0.14),
    new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.08, metalness: 0.85 })
  );
  visorShell.position.set(0, 0.02, -0.155);
  headGroup.add(visorShell);

  // Expressive department-colored Vision Pro LED lightbar
  const visorMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.8,
    roughness: 0.12,
  });
  const visorGlow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.045, 0.02), visorMat);
  visorGlow.position.set(0, 0.02, -0.226);
  headGroup.add(visorGlow);

  agentGroup.add(headGroup);

  const armMat = new THREE.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.32, metalness: 0.08 });
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 6, 12), armMat);
  leftArm.position.set(-0.28, 0.34, -0.22);
  leftArm.rotation.x = Math.PI / 2.4;
  leftArm.castShadow = true;
  agentGroup.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 6, 12), armMat);
  rightArm.position.set(0.28, 0.34, -0.22);
  rightArm.rotation.x = Math.PI / 2.4;
  rightArm.castShadow = true;
  agentGroup.add(rightArm);

  group.add(agentGroup);

  // Soft floor halo ring
  const haloMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.55,
    roughness: 0.25,
  });
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(cfg.isCeo ? 1.58 : 1.16, 0.03, 12, 56),
    haloMat
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.set(0, 0.03, 0.15);
  group.add(haloRing);

  const pLight = new THREE.PointLight(accentColor, cfg.isCeo ? 0.55 : 0.28, cfg.isCeo ? 8 : 5.5);
  pLight.position.set(0, 2.4, 0);
  group.add(pLight);

  // CEO Chris Crystalline Liquid-Glass Data Sculpture
  if (cfg.isCeo) {
    ceoHoloGroup = new THREE.Group();
    ceoHoloGroup.position.set(0, 2.75, -0.2);

    const holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.018, 14, 64),
      new THREE.MeshStandardMaterial({
        color: "#007AFF",
        metalness: 0.85,
        roughness: 0.15,
        emissive: "#007AFF",
        emissiveIntensity: 0.4,
      })
    );
    holoRing1.rotation.x = Math.PI / 2.3;
    ceoHoloGroup.add(holoRing1);

    ceoOrbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.014, 12, 56),
      new THREE.MeshStandardMaterial({
        color: "#d4af37",
        metalness: 0.9,
        roughness: 0.15,
      })
    );
    ceoOrbitRing2.rotation.x = Math.PI / 3;
    ceoOrbitRing2.rotation.y = Math.PI / 4;
    ceoHoloGroup.add(ceoOrbitRing2);

    const crystalCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.36, 0),
      new THREE.MeshPhysicalMaterial({
        color: "#bae6fd",
        roughness: 0.08,
        metalness: 0.1,
        transparent: true,
        opacity: 0.72,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
      })
    );
    ceoHoloGroup.add(crystalCore);

    const innerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshStandardMaterial({
        color: "#007AFF",
        emissive: "#5856D6",
        emissiveIntensity: 1.1,
        roughness: 0.2,
      })
    );
    ceoHoloGroup.add(innerCore);

    group.add(ceoHoloGroup);
  }

  scene.add(group);

  const labelEl = document.createElement("div");
  labelEl.className = "agent-label";
  labelEl.dataset.code = code;
  labelEl.addEventListener("click", (e) => {
    e.stopPropagation();
    App.page.focusDepartment(code);
  });
  labelsLayer.appendChild(labelEl);
  labelElements.set(code, labelEl);

  workstationMap.set(code, {
    code,
    group,
    headGroup,
    leftArm,
    rightArm,
    haloRing,
    haloMat,
    visorMat,
    pLight,
    anchorOffset: new THREE.Vector3(0, cfg.isCeo ? 3.55 : 2.35, 0),
    phase: Math.random() * Math.PI * 2,
  });
}

function buildEnergyStreams() {
  const ceoTarget = new THREE.Vector3(0, 2.95, -0.2);
  for (const [code, cfg] of Object.entries(DESK_LAYOUT)) {
    if (code === "CEO") continue;
    const start = new THREE.Vector3(cfg.pos[0], 1.75, cfg.pos[2]);
    const mid = start.clone().lerp(ceoTarget, 0.5);
    mid.y += 2.35;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, ceoTarget);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
    const lineMat = new THREE.LineBasicMaterial({
      color: "#FF8A5B",
      transparent: true,
      opacity: 0.32,
    });
    const line = new THREE.Line(lineGeo, lineMat);
    scene.add(line);

    const particles = [];
    for (let i = 0; i < 4; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 12, 12),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? "#FF9500" : "#FF6B4A",
          emissive: i % 2 === 0 ? "#FF9500" : "#FF3B30",
          emissiveIntensity: 1.2,
          roughness: 0.2,
        })
      );
      scene.add(orb);
      particles.push({ mesh: orb, offset: i * 0.25 });
    }
    energyStreams.push({ curve, line, lineMat, particles });
  }
}

function flyCameraTo(posVec, targetVec) {
  camTransition = {
    startPos: camera.position.clone(),
    endPos: posVec.clone(),
    startTarget: controls.target.clone(),
    endTarget: targetVec.clone(),
    progress: 0,
  };
}

function applyCameraPreset(preset) {
  document.querySelectorAll(".cam-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === preset);
  });
  if (preset === "overview") {
    flyCameraTo(new THREE.Vector3(16.5, 14.5, 17.5), new THREE.Vector3(0, 0.8, 0));
  } else if (preset === "ceo") {
    flyCameraTo(new THREE.Vector3(4.8, 5.2, 6.4), new THREE.Vector3(0, 1.3, 0));
  } else if (preset === "hunt") {
    flyCameraTo(new THREE.Vector3(-12.5, 9.2, 13.5), new THREE.Vector3(0, 1.6, 0));
  }
}

function focusAgentDesk(code) {
  const ws = workstationMap.get(code);
  if (!ws) return;
  const worldPos = new THREE.Vector3();
  ws.group.getWorldPosition(worldPos);
  const offset = code === "CEO" ? new THREE.Vector3(4.8, 5.0, 6.2) : new THREE.Vector3(4.2, 4.4, 5.2);
  flyCameraTo(worldPos.clone().add(offset), worldPos.clone().add(new THREE.Vector3(0, 1.1, 0)));
}

function buildScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#eef3fa");
  scene.fog = new THREE.FogExp2("#eef3fa", 0.011);

  const width = container.clientWidth || window.innerWidth * 0.66;
  const height = container.clientHeight || window.innerHeight - 84;

  camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
  camera.position.set(16.5, 14.5, 17.5);

  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.8, 0);
  controls.minDistance = 6;
  controls.maxDistance = 36;
  controls.maxPolarAngle = Math.PI / 2.18;

  // Apple Park 3-Point Daylight Studio Lighting
  scene.add(new THREE.HemisphereLight("#ffffff", "#d8e2f0", 1.35));

  const keyLight = new THREE.DirectionalLight("#fffaf0", 1.45);
  keyLight.position.set(15, 25, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 60;
  keyLight.shadow.camera.left = -18;
  keyLight.shadow.camera.right = 18;
  keyLight.shadow.camera.top = 18;
  keyLight.shadow.camera.bottom = -18;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  // Cool architectural rim light for crisp aluminum & porcelain highlights
  const rimLight = new THREE.DirectionalLight("#dbeafe", 0.65);
  rimLight.position.set(-14, 12, -14);
  scene.add(rimLight);

  survivalAmbientLight = new THREE.PointLight("#FF9500", 0.55, 24);
  survivalAmbientLight.position.set(0, 7.2, 0);
  scene.add(survivalAmbientLight);

  buildArchitecture();
  for (const [code, cfg] of Object.entries(DESK_LAYOUT)) {
    buildSingleWorkstation(code, cfg);
  }
  buildEnergyStreams();

  window.addEventListener("resize", () => {
    if (!renderer || !camera) return;
    const w = container.clientWidth || window.innerWidth * 0.66;
    const h = container.clientHeight || window.innerHeight - 84;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  renderer.domElement.addEventListener("pointerdown", (event) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.agentCode) {
      App.page.focusDepartment(hits[0].object.userData.agentCode);
    }
  });

  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    const k = e.key.toLowerCase();
    if (["w", "a", "s", "d"].includes(k)) {
      keysPressed.add(k);
      camTransition = null;
    }
  });
  window.addEventListener("keyup", (e) => keysPressed.delete(e.key.toLowerCase()));
}

function updateKeyboardPan(dt) {
  if (keysPressed.size === 0) return;
  const speed = 10 * dt;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
  const move = new THREE.Vector3();
  if (keysPressed.has("w")) move.add(forward);
  if (keysPressed.has("s")) move.sub(forward);
  if (keysPressed.has("d")) move.add(right);
  if (keysPressed.has("a")) move.sub(right);
  if (move.lengthSq() > 0) {
    move.normalize().multiplyScalar(speed);
    camera.position.add(move);
    controls.target.add(move);
  }
}

function updateFloatingLabels() {
  const width = container.clientWidth;
  const height = container.clientHeight;
  const tempV = new THREE.Vector3();

  for (const [code, ws] of workstationMap.entries()) {
    const el = labelElements.get(code);
    if (!el) continue;
    ws.group.getWorldPosition(tempV);
    tempV.add(ws.anchorOffset);
    tempV.project(camera);
    if (tempV.z > 1) {
      el.style.display = "none";
      continue;
    }
    el.style.display = "block";
    el.style.left = `${(tempV.x * 0.5 + 0.5) * width}px`;
    el.style.top = `${(-tempV.y * 0.5 + 0.5) * height}px`;
  }
}

let lastScreenUpdate = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  if (camTransition) {
    camTransition.progress = Math.min(1, camTransition.progress + dt * 2.2);
    const t = 1 - Math.pow(1 - camTransition.progress, 3);
    camera.position.lerpVectors(camTransition.startPos, camTransition.endPos, t);
    controls.target.lerpVectors(camTransition.startTarget, camTransition.endTarget, t);
    if (camTransition.progress >= 1) camTransition = null;
  }

  updateKeyboardPan(dt);
  controls.update();

  if (elapsed - lastScreenUpdate > 0.08) {
    updateMonitorTextures(elapsed);
    lastScreenUpdate = elapsed;
  }

  const deptsById = {};
  for (const d of currentState.departments) {
    deptsById[d.id] = d;
  }

  for (const [code, ws] of workstationMap.entries()) {
    const ag = deptsById[code];
    const status = ag ? ag.status : "working";
    const isActive = status !== "idle";
    const speedMult = status === "survival_hunt" ? 2.0 : status === "coding" ? 1.6 : 1.0;

    ws.headGroup.rotation.y = Math.sin(elapsed * 1.1 * speedMult + ws.phase) * 0.2;
    ws.headGroup.position.y = 0.78 + Math.sin(elapsed * 2.2 + ws.phase) * 0.014;

    if (isActive) {
      ws.leftArm.rotation.x = Math.PI / 2.4 + Math.sin(elapsed * 8.0 * speedMult + ws.phase) * 0.13;
      ws.rightArm.rotation.x = Math.PI / 2.4 + Math.cos(elapsed * 8.0 * speedMult + ws.phase) * 0.13;
    } else {
      ws.leftArm.rotation.x = Math.PI / 2.6;
      ws.rightArm.rotation.x = Math.PI / 2.6;
    }

    const stMeta = STATUS_META[status] || STATUS_META.working;
    ws.haloMat.color.set(stMeta.color);
    ws.haloMat.emissive.set(stMeta.color);
    ws.haloMat.emissiveIntensity = 0.55 + Math.sin(elapsed * 3.0 * speedMult + ws.phase) * 0.35;
    const scale = 1 + Math.sin(elapsed * 2.6 + ws.phase) * 0.03;
    ws.haloRing.scale.set(scale, scale, 1);
  }

  const survivalOn = Boolean(currentState.survivalMode);
  if (ceoHoloGroup) {
    ceoHoloGroup.rotation.y = elapsed * (survivalOn ? 1.1 : 0.45);
    ceoHoloGroup.position.y = 2.75 + Math.sin(elapsed * 1.9) * 0.1;
  }
  if (ceoOrbitRing2) {
    ceoOrbitRing2.rotation.z = -elapsed * (survivalOn ? 0.9 : 0.35);
  }

  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.6);
  for (const mat of floorBorderMaterials) {
    if (survivalOn) {
      mat.color.set("#FF7A50");
      mat.emissive.set("#FF6B4A");
      mat.emissiveIntensity = 0.55 + pulse * 0.65;
    } else {
      mat.color.set("#93c5fd");
      mat.emissive.set("#007AFF");
      mat.emissiveIntensity = 0.25;
    }
  }

  if (survivalAmbientLight) {
    survivalAmbientLight.intensity = survivalOn ? 0.5 + pulse * 0.45 : 0.2;
    survivalAmbientLight.color.set(survivalOn ? "#FF9500" : "#60a5fa");
  }

  for (const stream of energyStreams) {
    stream.line.visible = survivalOn;
    stream.lineMat.opacity = 0.18 + pulse * 0.2;
    for (const p of stream.particles) {
      p.mesh.visible = survivalOn;
      if (survivalOn) {
        const t = (elapsed * 0.38 + p.offset) % 1;
        stream.curve.getPoint(t, p.mesh.position);
      }
    }
  }

  if (revenueBurstRing && burstProgress < 1) {
    burstProgress = Math.min(1, burstProgress + dt * 0.9);
    revenueBurstRing.visible = true;
    const s = 1 + burstProgress * 12;
    revenueBurstRing.scale.set(s, s, 1);
    revenueBurstRing.material.opacity = (1 - burstProgress) * 0.85;
    if (burstProgress >= 1) {
      revenueBurstRing.visible = false;
    }
  }

  renderer.render(scene, camera);
  updateFloatingLabels();
}

function renderAll(state) {
  currentState = state;
  const fin = state.financial;

  document.getElementById("hud-revenue").textContent = `${App.formatUsd(fin.currentUsd)} / ${App.formatUsd(fin.targetUsd)}`;
  document.getElementById("hud-runway").textContent = `${fin.runwayDays} days`;
  document.getElementById("hud-burn").textContent = `${App.formatUsd(fin.monthlyBurnUsd)}/mo`;

  const toggleBtn = document.getElementById("btn-survival-toggle");
  toggleBtn.classList.toggle("active", state.survivalMode);
  document.getElementById("survival-toggle-label").textContent = state.survivalMode
    ? "Survival Mode: ON"
    : "Survival Mode: OFF";

  document.getElementById("rev-pct").textContent = `${fin.progressPct}%`;
  document.getElementById("rev-current-full").textContent = App.formatUsd(fin.currentUsd);
  document.getElementById("rev-target-full").textContent = App.formatUsd(fin.targetUsd);
  document.getElementById("rev-daily-full").textContent = App.formatUsd(fin.dailyTargetUsd);
  document.getElementById("rev-progress-bar").style.width = `${Math.max(fin.progressPct, fin.currentUsd > 0 ? 4 : 0)}%`;

  const enginesEl = document.getElementById("engines-list");
  enginesEl.innerHTML = state.engines
    .map(
      (eng) => `
      <div class="engine-item">
        <div class="engine-top">
          <span class="engine-code">${eng.id} · ${eng.owner}</span>
          <span class="engine-target">${App.formatUsd(eng.collectedUsd)} / ${App.formatUsd(eng.targetUsd)}</span>
        </div>
        <div class="engine-name">${eng.name}</div>
        <div class="engine-desc">${eng.description}</div>
      </div>`
    )
    .join("");

  const doneCount = state.missions.filter((m) => m.status === "done").length;
  document.getElementById("missions-count").textContent = `${doneCount}/${state.missions.length}`;
  const missionsEl = document.getElementById("missions-list");
  missionsEl.innerHTML = state.missions
    .map((m) => {
      const isDone = m.status === "done";
      return `
        <div class="mission-item ${isDone ? "done" : ""}" data-mission-id="${m.id}">
          <div class="mission-check">${isDone ? "✓" : ""}</div>
          <div style="flex:1; min-width:0;">
            <div class="mission-title">${m.title}</div>
            <div class="mission-meta">
              <span>${m.deptId}</span>
              <span>·</span>
              <span>${m.engineId}</span>
              ${m.valueUsd ? `<span>·</span><span style="color:#c26a00; font-weight:700;">${App.formatUsd(m.valueUsd)}</span>` : ""}
            </div>
          </div>
        </div>`;
    })
    .join("");

  missionsEl.querySelectorAll(".mission-item").forEach((row) => {
    row.addEventListener("click", () => {
      App.page.toggleMissionStatus(row.dataset.missionId);
      showToast("Mission status updated");
    });
  });

  const teamEl = document.getElementById("team-list");
  teamEl.innerHTML = state.departments
    .map((ag) => {
      const st = STATUS_META[ag.status] || STATUS_META.working;
      const appleColor = (DESK_LAYOUT[ag.id] && DESK_LAYOUT[ag.id].color) || ag.color;
      return `
        <div class="agent-row" data-agent-code="${ag.id}">
          <div class="agent-avatar" style="background:${appleColor};">${ag.id}</div>
          <div class="agent-info">
            <div class="agent-row-top">
              <span class="agent-row-name">${ag.name}</span>
              <span class="status-chip" style="color:${st.ink}; background:${st.bg}; border:1px solid ${st.border};">
                <span class="status-dot" style="background:${st.color};"></span>
                ${st.label}
              </span>
            </div>
            <div class="agent-row-task">${ag.currentTask}</div>
          </div>
        </div>`;
    })
    .join("");

  teamEl.querySelectorAll(".agent-row").forEach((row) => {
    row.addEventListener("click", () => App.page.focusDepartment(row.dataset.agentCode));
  });

  for (const ag of state.departments) {
    const el = labelElements.get(ag.id);
    if (!el) continue;
    const st = STATUS_META[ag.status] || STATUS_META.working;
    const appleColor = (DESK_LAYOUT[ag.id] && DESK_LAYOUT[ag.id].color) || ag.color;
    el.classList.toggle("selected", state.selectedDepartmentId === ag.id);
    el.innerHTML = `
      <div class="agent-label-head">
        <span class="agent-label-name-wrap">
          <span class="dept-dot" style="background:${appleColor};"></span>
          <span class="agent-label-name">${ag.shortName}</span>
        </span>
        <span class="status-chip" style="color:${st.ink}; background:${st.bg}; border:1px solid ${st.border};">
          <span class="status-dot" style="background:${st.color};"></span>
          ${st.label}
        </span>
      </div>
      <div class="agent-label-task">${ag.currentTask}</div>
    `;
  }

  const panel = document.getElementById("detail-panel");
  if (state.selectedDepartmentId) {
    const ag = state.departments.find((d) => d.id === state.selectedDepartmentId);
    if (ag) {
      panel.classList.add("open");
      document.getElementById("detail-title").textContent = ag.name;
      document.getElementById("detail-role").textContent = `${ag.role} · Engine: ${ag.engineId}`;
      document.getElementById("detail-task").textContent = ag.currentTask;
      document.getElementById("detail-kpi").textContent = ag.kpi;

      const switcher = document.getElementById("detail-status-switcher");
      switcher.innerHTML = Object.entries(STATUS_META)
        .map(
          ([key, meta]) => `
          <button type="button" class="status-opt ${ag.status === key ? "active" : ""}" data-status="${key}">
            ${meta.label}
          </button>`
        )
        .join("");
      switcher.querySelectorAll(".status-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          App.page.updateDepartmentStatus(ag.id, btn.dataset.status);
          showToast(`${ag.id} status set to ${STATUS_META[btn.dataset.status].label}`);
        });
      });
    }
  } else {
    panel.classList.remove("open");
  }
}

function bindUI() {
  document.getElementById("btn-survival-toggle").addEventListener("click", () => {
    const res = App.page.toggleSurvivalMode();
    if (res.ok) {
      showToast(res.survivalMode ? "Survival Mode activated" : "Switched to Standard Studio Mode");
    }
  });

  document.querySelectorAll(".cam-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyCameraPreset(btn.dataset.preset));
  });

  document.getElementById("detail-close").addEventListener("click", () => {
    App.page.clearSelection();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  const revForm = document.getElementById("form-revenue");
  const misForm = document.getElementById("form-mission");

  document.getElementById("btn-open-rev-form").addEventListener("click", () => {
    misForm.classList.remove("open");
    revForm.classList.toggle("open");
  });
  document.getElementById("btn-cancel-rev").addEventListener("click", () => revForm.classList.remove("open"));

  document.getElementById("btn-open-mission-form").addEventListener("click", () => {
    revForm.classList.remove("open");
    misForm.classList.toggle("open");
  });
  document.getElementById("btn-cancel-mission").addEventListener("click", () => misForm.classList.remove("open"));

  revForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = Number(document.getElementById("input-rev-amount").value || 0);
    const engineId = document.getElementById("input-rev-engine").value;
    const note = document.getElementById("input-rev-note").value.trim();
    const version = App.page.getState().version;
    const res = App.page.logRevenue(amount, engineId, note, version);
    if (!res.ok) {
      showToast(res.reason);
      return;
    }
    showToast(`Logged ${App.formatUsd(res.amountUsd)} (${res.receiptId})`);
    revForm.reset();
    revForm.classList.remove("open");
  });

  misForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("input-mission-title").value.trim();
    const deptId = document.getElementById("input-mission-dept").value;
    const engineId = document.getElementById("input-mission-engine").value;
    const valueUsd = Number(document.getElementById("input-mission-potential").value || 0);
    const res = App.page.dispatchMission(deptId, title, valueUsd, engineId);
    if (!res.ok) {
      showToast(res.reason);
      return;
    }
    showToast(`Dispatched ${res.mission.id} to ${deptId}`);
    misForm.reset();
    misForm.classList.remove("open");
  });
}

App.page.subscribe(renderAll);
App.page.onFocusDesk((deptId) => {
  focusAgentDesk(deptId);
});
App.page.onRevenueBurst((entry) => {
  burstProgress = 0;
  showToast(`+${App.formatUsd(entry.amountUsd)} logged to ${entry.engineId}`);
});

buildScene();
bindUI();
renderAll(App.page.getState());
animate();
