// Three.js 3D VietOrigin Export OS — Contemporary Vietnamese Heritage × Apple Park PBR Studio.
// 100% static client-side — reads and mutates exclusively via App.page.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { App } from "./app.js";

const STATUS_META = {
  survival_hunt: {
    label: "Export Sprint",
    color: "#c69b53",
    ink: "#92641a",
    bg: "rgba(198, 155, 83, 0.16)",
    border: "rgba(198, 155, 83, 0.38)",
  },
  working: {
    label: "Executing",
    color: "#10b981",
    ink: "#0f766e",
    bg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(16, 185, 129, 0.34)",
  },
  thinking: {
    label: "Compliance",
    color: "#0ea5e9",
    ink: "#0369a1",
    bg: "rgba(14, 165, 233, 0.12)",
    border: "rgba(14, 165, 233, 0.28)",
  },
  coding: {
    label: "Shipping",
    color: "#14b8a6",
    ink: "#0f766e",
    bg: "rgba(20, 184, 166, 0.14)",
    border: "rgba(20, 184, 166, 0.32)",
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
  CEO: { pos: [0, 0, 0], rotY: 0, isCeo: true, color: "#b8863b" },
  BP1: { pos: [-7.2, 0, -5.2], rotY: 0.45, isCeo: false, color: "#0ea5e9" },
  BP2: { pos: [0, 0, -6.8], rotY: 0, isCeo: false, color: "#10b981" },
  BP3: { pos: [7.2, 0, -5.2], rotY: -0.45, isCeo: false, color: "#8b5cf6" },
  BP4: { pos: [-7.2, 0, 5.2], rotY: Math.PI - 0.45, isCeo: false, color: "#f59e0b" },
  BP5: { pos: [0, 0, 6.8], rotY: Math.PI, isCeo: false, color: "#ec4899" },
  BP6: { pos: [7.2, 0, 5.2], rotY: Math.PI + 0.45, isCeo: false, color: "#14b8a6" },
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
let ceoGlobeGroup = null;
let ceoOrbitGold = null;
let ceoOrbitJade = null;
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

// =====================================================================
// PROCEDURAL PBR TEXTURES: TERRAZZO STONE & DONG SON BRONZE DRUM (1024px)
// =====================================================================
function createTerrazzoTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f7f5f0";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural terrazzo mineral chips (warm ivory, pearl, champagne, celadon specks)
  const chips = ["#e6dfd3", "#d8d0c3", "#e2e8f0", "#cbd5e1", "#d6c29f", "#b6d4cc"];
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 1.2 + Math.random() * 3.8;
    ctx.fillStyle = chips[i % chips.length];
    ctx.globalAlpha = 0.35 + Math.random() * 0.35;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    for (let s = 1; s < 5; s++) {
      const a = (s / 5) * Math.PI * 2 + Math.random() * 0.5;
      const rr = r * (0.65 + Math.random() * 0.5);
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  return tex;
}

function createDongSonDrumTextures() {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d");

  // Warm brushed bronze-champagne base gradient
  const baseGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, "#d9b36c");
  baseGrad.addColorStop(0.28, "#c29244");
  baseGrad.addColorStop(0.68, "#a87932");
  baseGrad.addColorStop(1, "#8d6326");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = "#505050";
  bctx.fillRect(0, 0, size, size);

  // Fine radial brushed metal grain
  ctx.save();
  ctx.strokeStyle = "rgba(255, 244, 214, 0.08)";
  for (let i = 0; i < 180; i++) {
    const r = (i / 180) * (size * 0.49);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Helper to stroke/fill both color & bump map simultaneously
  function drawRing(radius, lineWidth, col = "#f5d799", bumpCol = "#d8d8d8") {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = col;
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    bctx.beginPath();
    bctx.arc(cx, cy, radius, 0, Math.PI * 2);
    bctx.strokeStyle = bumpCol;
    bctx.lineWidth = lineWidth;
    bctx.stroke();
  }

  // Concentric band borders
  const ringRadii = [142, 152, 198, 208, 266, 276, 368, 378, 430, 440, 476, 488];
  for (const r of ringRadii) {
    drawRing(r, 3.2, "#f3d492", "#e0e0e0");
    drawRing(r - 4, 1.5, "#6b4816", "#262626");
  }

  // 1. CENTRAL 12-POINTED DONG SON SUN STAR (Ngôi sao 12 cánh)
  const points = 12;
  const outerR = 136;
  const innerR = 48;

  // Sun core circle
  ctx.beginPath();
  ctx.arc(cx, cy, 42, 0, Math.PI * 2);
  ctx.fillStyle = "#f2cf83";
  ctx.fill();
  bctx.beginPath();
  bctx.arc(cx, cy, 42, 0, Math.PI * 2);
  bctx.fillStyle = "#ffffff";
  bctx.fill();

  // 12 Star Rays
  ctx.beginPath();
  bctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const ang = (i * Math.PI) / points - Math.PI / 2;
    const rad = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    if (i === 0) {
      ctx.moveTo(px, py);
      bctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
      bctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  bctx.closePath();

  const starGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, outerR);
  starGrad.addColorStop(0, "#fff2c9");
  starGrad.addColorStop(0.6, "#e8bd6b");
  starGrad.addColorStop(1, "#c99642");
  ctx.fillStyle = starGrad;
  ctx.fill();
  ctx.strokeStyle = "#6e4915";
  ctx.lineWidth = 2.4;
  ctx.stroke();

  bctx.fillStyle = "#f2f2f2";
  bctx.fill();

  // Feather/chevron motif nestled between each pair of star rays
  for (let i = 0; i < points; i++) {
    const midAng = ((i + 0.5) * 2 * Math.PI) / points - Math.PI / 2;
    for (let k = 0; k < 3; k++) {
      const r1 = 66 + k * 20;
      const span = 0.14 - k * 0.025;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(midAng - span) * r1, cy + Math.sin(midAng - span) * r1);
      ctx.lineTo(cx + Math.cos(midAng) * (r1 + 16), cy + Math.sin(midAng) * (r1 + 16));
      ctx.lineTo(cx + Math.cos(midAng + span) * r1, cy + Math.sin(midAng + span) * r1);
      ctx.strokeStyle = "#f4d48e";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(cx + Math.cos(midAng - span) * r1, cy + Math.sin(midAng - span) * r1);
      bctx.lineTo(cx + Math.cos(midAng) * (r1 + 16), cy + Math.sin(midAng) * (r1 + 16));
      bctx.lineTo(cx + Math.cos(midAng + span) * r1, cy + Math.sin(midAng + span) * r1);
      bctx.strokeStyle = "#dcdcdc";
      bctx.lineWidth = 2.2;
      bctx.stroke();
    }
  }

  // 2. RING BAND 1 (152–198): Sawtooth geometric band (Hoa văn răng cưa)
  const teeth1 = 72;
  for (let i = 0; i < teeth1; i++) {
    const a0 = (i / teeth1) * Math.PI * 2;
    const aMid = ((i + 0.5) / teeth1) * Math.PI * 2;
    const a1 = ((i + 1) / teeth1) * Math.PI * 2;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a0) * 155, cy + Math.sin(a0) * 155);
    ctx.lineTo(cx + Math.cos(aMid) * 194, cy + Math.sin(aMid) * 194);
    ctx.lineTo(cx + Math.cos(a1) * 155, cy + Math.sin(a1) * 155);
    ctx.closePath();
    ctx.fillStyle = "rgba(246, 215, 146, 0.72)";
    ctx.fill();

    bctx.beginPath();
    bctx.moveTo(cx + Math.cos(a0) * 155, cy + Math.sin(a0) * 155);
    bctx.lineTo(cx + Math.cos(aMid) * 194, cy + Math.sin(aMid) * 194);
    bctx.lineTo(cx + Math.cos(a1) * 155, cy + Math.sin(a1) * 155);
    bctx.closePath();
    bctx.fillStyle = "#cccccc";
    bctx.fill();
  }

  // 3. RING BAND 2 (208–266): Tangent concentric circles (Vòng tròn đồng tâm tiếp tuyến)
  const circleCount = 32;
  const circleBandR = 237;
  for (let i = 0; i < circleCount; i++) {
    const a = (i / circleCount) * Math.PI * 2;
    const x = cx + Math.cos(a) * circleBandR;
    const y = cy + Math.sin(a) * circleBandR;

    for (const cr of [18, 10, 3.5]) {
      ctx.beginPath();
      ctx.arc(x, y, cr, 0, Math.PI * 2);
      ctx.strokeStyle = "#f7dc9e";
      ctx.lineWidth = cr === 3.5 ? 3 : 2;
      ctx.stroke();

      bctx.beginPath();
      bctx.arc(x, y, cr, 0, Math.PI * 2);
      bctx.strokeStyle = "#e4e4e4";
      bctx.lineWidth = cr === 3.5 ? 3 : 2;
      bctx.stroke();
    }
  }

  // 4. RING BAND 3 (276–368): Stylized Flying Lac Birds (Chim Lạc bay ngược chiều kim đồng hồ)
  const birdCount = 12;
  const birdR = 322;
  for (let i = 0; i < birdCount; i++) {
    const a = (i / birdCount) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * birdR, cy + Math.sin(a) * birdR);
    ctx.rotate(a + Math.PI / 2);

    bctx.save();
    bctx.translate(cx + Math.cos(a) * birdR, cy + Math.sin(a) * birdR);
    bctx.rotate(a + Math.PI / 2);

    const drawLacBird = (c, fillCol, strokeCol) => {
      c.fillStyle = fillCol;
      c.strokeStyle = strokeCol;
      c.lineWidth = 2.4;

      // Sleek elongated body + beak
      c.beginPath();
      c.moveTo(-48, 0);
      c.quadraticCurveTo(-18, -10, 14, -4);
      c.lineTo(44, -9); // long Lac bird beak
      c.lineTo(14, 4);
      c.quadraticCurveTo(-18, 10, -48, 0);
      c.closePath();
      c.fill();

      // Swept upper & lower wings
      c.beginPath();
      c.moveTo(-10, -4);
      c.quadraticCurveTo(-24, -30, 8, -26);
      c.quadraticCurveTo(-4, -14, 4, -4);
      c.closePath();
      c.fill();

      c.beginPath();
      c.moveTo(-10, 4);
      c.quadraticCurveTo(-24, 30, 8, 26);
      c.quadraticCurveTo(-4, 14, 4, 4);
      c.closePath();
      c.fill();

      // Tail feathers
      c.beginPath();
      c.moveTo(-44, 0);
      c.lineTo(-64, -10);
      c.moveTo(-44, 0);
      c.lineTo(-66, 0);
      c.moveTo(-44, 0);
      c.lineTo(-64, 10);
      c.stroke();
    };

    drawLacBird(ctx, "#f5d794", "#f5d794");
    drawLacBird(bctx, "#ebebeb", "#ebebeb");

    ctx.restore();
    bctx.restore();
  }

  // 5. RING BAND 4 (378–430): Comb / ladder strokes (Hoa văn vạch ngắn song song)
  const strokes = 144;
  for (let i = 0; i < strokes; i++) {
    const a = (i / strokes) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 384, cy + Math.sin(a) * 384);
    ctx.lineTo(cx + Math.cos(a) * 424, cy + Math.sin(a) * 424);
    ctx.strokeStyle = i % 2 === 0 ? "#f2d28b" : "#785019";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(cx + Math.cos(a) * 384, cy + Math.sin(a) * 384);
    bctx.lineTo(cx + Math.cos(a) * 424, cy + Math.sin(a) * 424);
    bctx.strokeStyle = i % 2 === 0 ? "#dcdcdc" : "#303030";
    bctx.lineWidth = 2.4;
    bctx.stroke();
  }

  // 6. OUTER RIM BEADED BORDER (440–476)
  const beads = 96;
  for (let i = 0; i < beads; i++) {
    const a = (i / beads) * Math.PI * 2;
    const x = cx + Math.cos(a) * 458;
    const y = cy + Math.sin(a) * 458;
    ctx.beginPath();
    ctx.arc(x, y, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#f7dc9e";
    ctx.fill();

    bctx.beginPath();
    bctx.arc(x, y, 5.5, 0, Math.PI * 2);
    bctx.fillStyle = "#efefef";
    bctx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  return { map, bumpMap };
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

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#f3f6fb");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // macOS window header + traffic lights
    ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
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
    ctx.fillRect(52, 7, 50, 6);

    if (isCeo) {
      // Global Export Trade & Artisan Uplift bar chart
      const palette = ["#b8863b", "#14b8a6", "#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"];
      for (let i = 0; i < 8; i++) {
        const h = 24 + Math.sin(elapsed * 1.9 + i * 0.65 + phase) * 18 + 32;
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(18 + i * 28, canvas.height - h - 14, 17, h);
      }
    } else {
      ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
      ctx.fillRect(12, 28, 72, 102);
      ctx.fillStyle = accent;
      ctx.fillRect(20, 38, 42, 10);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(20, 56, 52, 6);
      ctx.fillRect(20, 68, 44, 6);
      ctx.fillRect(20, 80, 48, 6);

      for (let row = 0; row < 5; row++) {
        const w = 48 + (Math.sin(elapsed * 1.6 + row * 1.2 + phase) + 1) * 48;
        ctx.fillStyle = row % 2 === 0 ? accent : "#94a3b8";
        ctx.fillRect(96, 34 + row * 19, Math.min(w, 142), 9);
      }
    }
    texture.needsUpdate = true;
  }
}

// =====================================================================
// ARCHITECTURE: APPLE PARK × CONTEMPORARY VIETNAMESE DONG SON HERITAGE
// =====================================================================
function buildArchitecture() {
  const champagneGoldMat = new THREE.MeshPhysicalMaterial({
    color: "#c69b53",
    metalness: 0.86,
    roughness: 0.22,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
  });

  // Lower titanium-champagne architectural plinth
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(25.2, 0.34, 21.2),
    new THREE.MeshStandardMaterial({ color: "#d9dde5", roughness: 0.3, metalness: 0.48 })
  );
  plinth.position.set(0, -0.36, 0);
  plinth.receiveShadow = true;
  scene.add(plinth);

  // Main bright luxury terrazzo stone floor
  const terrazzoTex = createTerrazzoTexture();
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.24, 20),
    new THREE.MeshPhysicalMaterial({
      map: terrazzoTex,
      color: "#fbfaf7",
      roughness: 0.36,
      metalness: 0.04,
      clearcoat: 0.22,
      clearcoatRoughness: 0.35,
    })
  );
  floor.position.set(0, -0.12, 0);
  floor.receiveShadow = true;
  scene.add(floor);

  // Champagne gold architectural outer trim rail around terrazzo slab
  const trimSpecs = [
    { size: [24.22, 0.26, 0.12], pos: [0, -0.11, -10.05] },
    { size: [24.22, 0.26, 0.12], pos: [0, -0.11, 10.05] },
    { size: [0.12, 0.26, 20.22], pos: [-12.05, -0.11, 0] },
    { size: [0.12, 0.26, 20.22], pos: [12.05, -0.11, 0] },
  ];
  for (const t of trimSpecs) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(...t.size), champagneGoldMat);
    rail.position.set(...t.pos);
    rail.receiveShadow = true;
    scene.add(rail);
  }

  // Subtle architectural stone floor grid
  const grid = new THREE.GridHelper(24, 24, "#d6cfc2", "#eae5dc");
  grid.position.y = 0.008;
  grid.material.transparent = true;
  grid.material.opacity = 0.38;
  scene.add(grid);

  // Perimeter LED status trim (warm Dong Son gold when Export Sprint ON, celadon blue when OFF)
  floorBorderMaterials = [];
  const stripSpecs = [
    { size: [23.9, 0.045, 0.08], pos: [0, 0.025, -9.92] },
    { size: [23.9, 0.045, 0.08], pos: [0, 0.025, 9.92] },
    { size: [0.08, 0.045, 19.9], pos: [-11.92, 0.025, 0] },
    { size: [0.08, 0.045, 19.9], pos: [11.92, 0.025, 0] },
  ];
  for (const s of stripSpecs) {
    const mat = new THREE.MeshStandardMaterial({
      color: "#c69b53",
      emissive: "#d99b38",
      emissiveIntensity: 0.72,
      roughness: 0.2,
    });
    floorBorderMaterials.push(mat);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(...s.size), mat);
    strip.position.set(...s.pos);
    scene.add(strip);
  }

  // CEO COMMAND DAIS: Warm Bamboo/Oak platform + 1024px Procedural Dong Son Bronze Drum Medallion
  const dais = new THREE.Mesh(
    new THREE.CylinderGeometry(3.85, 4.12, 0.22, 64),
    new THREE.MeshPhysicalMaterial({
      color: "#e6cfa9",
      roughness: 0.42,
      metalness: 0.06,
      clearcoat: 0.18,
      clearcoatRoughness: 0.35,
    })
  );
  dais.position.set(0, 0.11, 0);
  dais.receiveShadow = true;
  dais.castShadow = true;
  scene.add(dais);

  const dongSon = createDongSonDrumTextures();
  const drumPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(3.52, 3.52, 0.024, 72),
    new THREE.MeshPhysicalMaterial({
      map: dongSon.map,
      bumpMap: dongSon.bumpMap,
      bumpScale: 0.025,
      metalness: 0.78,
      roughness: 0.28,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    })
  );
  drumPlate.position.set(0, 0.224, 0);
  drumPlate.receiveShadow = true;
  scene.add(drumPlate);

  // Outer sculpted champagne-bronze ring framing the Dong Son medallion
  const daisRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.76, 0.052, 18, 84),
    champagneGoldMat
  );
  daisRing.rotation.x = Math.PI / 2;
  daisRing.position.y = 0.23;
  scene.add(daisRing);

  // Expanding jade-gold shockwave ring for irreversible logRevenue bursts
  revenueBurstRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.085, 14, 64),
    new THREE.MeshBasicMaterial({ color: "#10b981", transparent: true, opacity: 0 })
  );
  revenueBurstRing.rotation.x = Math.PI / 2;
  revenueBurstRing.position.y = 0.34;
  revenueBurstRing.visible = false;
  scene.add(revenueBurstRing);

  // Tempered architectural glass partitions + champagne gold & brushed titanium frames
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#edf6ff",
    transparent: true,
    opacity: 0.22,
    roughness: 0.06,
    metalness: 0.05,
    reflectivity: 0.95,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });
  const titaniumFrameMat = new THREE.MeshStandardMaterial({
    color: "#c8d1de",
    metalness: 0.85,
    roughness: 0.2,
  });

  const walls = [
    { pos: [-11.8, 1.5, -4.6], size: [0.06, 3.0, 9.2], gold: true },
    { pos: [-11.8, 1.5, 4.6], size: [0.06, 3.0, 9.2], gold: true },
    { pos: [-5.6, 1.5, -9.8], size: [11.2, 3.0, 0.06], gold: true },
    { pos: [5.6, 1.5, -9.8], size: [11.2, 3.0, 0.06], gold: true },
    { pos: [-3.8, 0.95, -5.8], size: [0.05, 1.9, 4.0], gold: false },
    { pos: [3.8, 0.95, -5.8], size: [0.05, 1.9, 4.0], gold: false },
    { pos: [-3.8, 0.95, 5.8], size: [0.05, 1.9, 4.0], gold: false },
    { pos: [3.8, 0.95, 5.8], size: [0.05, 1.9, 4.0], gold: false },
  ];
  for (const w of walls) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(...w.size), glassMat);
    panel.position.set(...w.pos);
    scene.add(panel);

    const railSize = [
      w.size[0] > 0.2 ? w.size[0] + 0.04 : 0.09,
      0.06,
      w.size[2] > 0.2 ? w.size[2] + 0.04 : 0.09,
    ];
    const railMat = w.gold ? champagneGoldMat : titaniumFrameMat;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(...railSize), railMat);
    topRail.position.set(w.pos[0], w.pos[1] + w.size[1] / 2, w.pos[2]);
    scene.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(...railSize), railMat);
    botRail.position.set(w.pos[0], 0.03, w.pos[2]);
    scene.add(botRail);
  }
}

// =====================================================================
// BAT TRANG CELADON CERAMIC PLANTER (LatheGeometry + clearcoat: 0.9)
// =====================================================================
function createBatTrangPlanter(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  // Authentic Bat Trang curved celadon ceramic vase profile
  const vasePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.16, 0.0),
    new THREE.Vector2(0.19, 0.08),
    new THREE.Vector2(0.27, 0.22),
    new THREE.Vector2(0.28, 0.34),
    new THREE.Vector2(0.22, 0.44),
    new THREE.Vector2(0.25, 0.49),
    new THREE.Vector2(0.22, 0.50),
  ];
  const celadonMat = new THREE.MeshPhysicalMaterial({
    color: "#5a9a8b",
    roughness: 0.18,
    metalness: 0.06,
    clearcoat: 0.92,
    clearcoatRoughness: 0.1,
    reflectivity: 0.9,
  });
  const pot = new THREE.Mesh(new THREE.LatheGeometry(vasePoints, 32), celadonMat);
  pot.castShadow = true;
  pot.receiveShadow = true;
  g.add(pot);

  // Subtle champagne gold glaze rim around the vase mouth
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.235, 0.012, 10, 32),
    new THREE.MeshStandardMaterial({ color: "#c69b53", metalness: 0.85, roughness: 0.22 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.495;
  g.add(rim);

  // Soil disc
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.03, 20),
    new THREE.MeshStandardMaterial({ color: "#43362c", roughness: 0.92 })
  );
  soil.position.y = 0.46;
  g.add(soil);

  // Multi-layered lush botanical greenery (bamboo & tropical canopy)
  const greens = ["#15803d", "#22c55e", "#16a34a", "#4ade80"];
  for (let i = 0; i < 9; i++) {
    const leafMat = new THREE.MeshPhysicalMaterial({
      color: greens[i % greens.length],
      roughness: 0.42,
      clearcoat: 0.18,
    });
    const tier = Math.floor(i / 3);
    const ang = (i / 9) * Math.PI * 2 + tier * 0.5;
    const radius = tier === 0 ? 0.13 : tier === 1 ? 0.08 : 0.03;
    const leaf = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.15 - tier * 0.02, 1),
      leafMat
    );
    leaf.position.set(
      Math.cos(ang) * radius,
      0.56 + tier * 0.13 + (i % 2) * 0.04,
      Math.sin(ang) * radius
    );
    leaf.scale.set(1.05, 1.38, 0.92);
    leaf.rotation.set(0.2 * Math.sin(ang), ang, 0.2 * Math.cos(ang));
    leaf.castShadow = true;
    g.add(leaf);
  }
  return g;
}

// =====================================================================
// REALISTIC SCULPTED HUMANOID AI ROBOT (Figure 02 × Apple Vision Pro)
// =====================================================================
function createRealisticRobot(accentColor, isChief) {
  const root = new THREE.Group();

  const porcelainWhite = new THREE.MeshPhysicalMaterial({
    color: "#f8fafc",
    roughness: 0.16,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  const brushedTitanium = new THREE.MeshPhysicalMaterial({
    color: isChief ? "#b89558" : "#94a3b8",
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.25,
    clearcoatRoughness: 0.2,
  });

  const darkJointMat = new THREE.MeshStandardMaterial({
    color: "#334155",
    metalness: 0.82,
    roughness: 0.32,
  });

  const obsidianVisor = new THREE.MeshPhysicalMaterial({
    color: "#070b14",
    metalness: 0.4,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
  });

  const energyMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.85,
    roughness: 0.12,
  });

  // 1. SCULPTED UPPER TORSO (aerodynamic tapered chest armor: wider shoulders, narrow waist)
  const torsoGroup = new THREE.Group();

  // Tapered mechanical waist / spine core
  const waist = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.13, 0.22, 24),
    darkJointMat
  );
  waist.position.y = 0.11;
  waist.castShadow = true;
  torsoGroup.add(waist);

  // Articulated abdomen ribs (brushed titanium)
  for (let r = 0; r < 2; r++) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.145 + r * 0.015, 0.018, 12, 28),
      brushedTitanium
    );
    rib.rotation.x = Math.PI / 2;
    rib.position.y = 0.14 + r * 0.055;
    torsoGroup.add(rib);
  }

  // Sculpted upper chest cuirass (Lathe profile flattened along Z for anatomical humanoid chest)
  const chestPts = [
    new THREE.Vector2(0.145, 0.0),
    new THREE.Vector2(0.175, 0.08),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.255, 0.34),
    new THREE.Vector2(0.21, 0.41),
    new THREE.Vector2(0.11, 0.43),
  ];
  const chestArmor = new THREE.Mesh(new THREE.LatheGeometry(chestPts, 28), porcelainWhite);
  chestArmor.position.y = 0.2;
  chestArmor.scale.set(1.06, 1.0, 0.74);
  chestArmor.castShadow = true;
  chestArmor.receiveShadow = true;
  torsoGroup.add(chestArmor);

  // Titanium collarbone armor yoke
  const collarPlate = new THREE.Mesh(
    new THREE.TorusGeometry(0.145, 0.032, 14, 32, Math.PI * 2),
    brushedTitanium
  );
  collarPlate.rotation.x = Math.PI / 2;
  collarPlate.scale.set(1.22, 0.85, 1.0);
  collarPlate.position.set(0, 0.61, 0);
  collarPlate.castShadow = true;
  torsoGroup.add(collarPlate);

  // Center chest recessed titanium bezel + glowing department energy core
  const coreBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.062, 0.032, 24),
    brushedTitanium
  );
  coreBezel.rotation.x = Math.PI / 2;
  coreBezel.position.set(0, 0.46, -0.175);
  torsoGroup.add(coreBezel);

  const energyCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.036, 24),
    energyMat
  );
  energyCore.rotation.x = Math.PI / 2;
  energyCore.position.set(0, 0.46, -0.182);
  torsoGroup.add(energyCore);

  // Mechanical neck column
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.072, 0.13, 18),
    darkJointMat
  );
  neck.position.set(0, 0.66, 0);
  torsoGroup.add(neck);

  const neckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.066, 0.012, 10, 24),
    brushedTitanium
  );
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, 0.66, 0);
  torsoGroup.add(neckRing);

  root.add(torsoGroup);

  // 2. REALISTIC HUMANOID HEAD (Figure 02 / Apple Vision Pro sculpted cranium + curved obsidian glass visor)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.84, -0.01);

  // Sculpted cranium + tapered jawline
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.165, 32, 24), porcelainWhite);
  cranium.scale.set(0.92, 1.08, 1.02);
  cranium.position.set(0, 0.03, 0.01);
  cranium.castShadow = true;
  headGroup.add(cranium);

  const chin = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.16, 24), porcelainWhite);
  chin.rotation.x = Math.PI;
  chin.scale.set(0.9, 1.0, 0.85);
  chin.position.set(0, -0.095, -0.01);
  chin.castShadow = true;
  headGroup.add(chin);

  // Curved glossy obsidian glass faceplate wrapping the front of the head
  const visorGeo = new THREE.SphereGeometry(
    0.166,
    32,
    24,
    Math.PI * 0.16,
    Math.PI * 0.68,
    Math.PI * 0.24,
    Math.PI * 0.52
  );
  const visorMask = new THREE.Mesh(visorGeo, obsidianVisor);
  visorMask.rotation.y = Math.PI; // face forward (-Z)
  visorMask.scale.set(0.95, 1.04, 1.05);
  visorMask.position.set(0, 0.01, 0.005);
  headGroup.add(visorMask);

  // 2 sleek glowing LED optical eyes + subtle connecting optical bridge inside visor
  for (const ex of [-0.048, 0.048]) {
    const eye = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.022, 6, 12), energyMat);
    eye.rotation.z = Math.PI / 2;
    eye.position.set(ex, 0.025, -0.168);
    headGroup.add(eye);
  }
  const opticalStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.006, 0.012),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 1.2,
      transparent: true,
      opacity: 0.72,
    })
  );
  opticalStrip.position.set(0, 0.025, -0.164);
  headGroup.add(opticalStrip);

  // 2 brushed titanium mechanical ear pods
  for (const side of [-1, 1]) {
    const earPod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.028, 20),
      brushedTitanium
    );
    earPod.rotation.z = Math.PI / 2;
    earPod.position.set(side * 0.155, 0.02, 0.01);
    headGroup.add(earPod);

    const earAccent = new THREE.Mesh(
      new THREE.TorusGeometry(0.032, 0.006, 8, 20),
      energyMat
    );
    earAccent.rotation.y = Math.PI / 2;
    earAccent.position.set(side * 0.17, 0.02, 0.01);
    headGroup.add(earAccent);
  }

  root.add(headGroup);

  // 3. ARTICULATED MECHANICAL ARMS (Shoulder Pauldron -> Upper Arm -> Titanium Elbow -> Forearm -> Hand)
  function buildArm(side) {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.275, 0.54, 0);

    // Metallic shoulder ball joint
    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.056, 18, 18), brushedTitanium);
    shoulderJoint.castShadow = true;
    shoulderPivot.add(shoulderJoint);

    // Armored shoulder pauldron cap
    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.074, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
      porcelainWhite
    );
    pauldron.position.set(side * 0.012, 0.015, 0);
    pauldron.rotation.z = -side * 0.35;
    pauldron.castShadow = true;
    shoulderPivot.add(pauldron);

    // Sculpted upper arm
    const upperArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.041, 0.24, 18),
      porcelainWhite
    );
    upperArm.position.set(0, -0.14, 0);
    upperArm.castShadow = true;
    shoulderPivot.add(upperArm);

    // Elbow pivot group (for realistic typing flexion!)
    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, -0.27, 0);

    const elbowJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 0.068, 16),
      brushedTitanium
    );
    elbowJoint.rotation.z = Math.PI / 2;
    elbowPivot.add(elbowJoint);

    // Tapered forearm
    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.031, 0.24, 18),
      porcelainWhite
    );
    forearm.position.set(0, -0.13, 0);
    forearm.castShadow = true;
    elbowPivot.add(forearm);

    // Titanium wrist cuff
    const wrist = new THREE.Mesh(
      new THREE.CylinderGeometry(0.033, 0.033, 0.032, 16),
      brushedTitanium
    );
    wrist.position.set(0, -0.255, 0);
    elbowPivot.add(wrist);

    // Sculpted robotic hand
    const hand = new THREE.Mesh(
      new THREE.BoxGeometry(0.056, 0.075, 0.026),
      darkJointMat
    );
    hand.position.set(0, -0.305, 0);
    hand.castShadow = true;
    elbowPivot.add(hand);

    // Base resting pose angled forward toward keyboard
    shoulderPivot.rotation.x = 0.42;
    shoulderPivot.rotation.z = side * 0.08;
    elbowPivot.rotation.x = 1.05;

    shoulderPivot.add(elbowPivot);
    root.add(shoulderPivot);

    return { shoulderPivot, elbowPivot };
  }

  const leftArmRig = buildArm(-1);
  const rightArmRig = buildArm(1);

  return {
    root,
    headGroup,
    leftShoulder: leftArmRig.shoulderPivot,
    leftElbow: leftArmRig.elbowPivot,
    rightShoulder: rightArmRig.shoulderPivot,
    rightElbow: rightArmRig.elbowPivot,
    visorMat: energyMat,
  };
}

// =====================================================================
// WORKSTATION BUILDER + CEO 3D GLOBAL TRADE HOLOGRAPHIC GLOBE
// =====================================================================
function buildSingleWorkstation(code, cfg) {
  const group = new THREE.Group();
  const baseY = cfg.isCeo ? 0.236 : 0;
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

  // Apple Studio Desk (warm bamboo-oak for CEO, crisp pearl studio surface for departments)
  const deskW = cfg.isCeo ? 3.55 : 2.48;
  const deskD = cfg.isCeo ? 1.38 : 1.12;
  const deskMat = new THREE.MeshPhysicalMaterial({
    color: cfg.isCeo ? "#ebd4b3" : "#fcfcfd",
    roughness: cfg.isCeo ? 0.36 : 0.22,
    metalness: 0.04,
    clearcoat: 0.25,
    clearcoatRoughness: 0.22,
  });
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.09, deskD), deskMat);
  deskTop.position.set(0, 0.88, -0.32);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskTop.userData.agentCode = code;
  group.add(deskTop);
  clickableMeshes.push(deskTop);

  // Subtle department accent edge lightbar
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

  // Anodized champagne / silver aluminum legs
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: cfg.isCeo ? "#c69b53" : "#cbd5e1",
    metalness: 0.86,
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
    new THREE.MeshStandardMaterial({ color: "#f1f5f9", roughness: 0.28, metalness: 0.25 })
  );
  kb.position.set(0, 0.935, -0.02);
  group.add(kb);

  // Apple Studio Displays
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

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(sc.w, 0.55, 0.042), aluminumMat);
    chassis.position.set(sc.x, 1.39, sc.z);
    chassis.rotation.y = sc.ry;
    chassis.castShadow = true;
    group.add(chassis);

    const bezel = new THREE.Mesh(
      new THREE.PlaneGeometry(sc.w - 0.03, 0.52),
      new THREE.MeshBasicMaterial({ color: "#0f172a" })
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

  // Minimalist desk lamp
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.03, 18), aluminumMat);
  lampBase.position.set(deskW / 2 - 0.24, 0.94, -0.56);
  group.add(lampBase);

  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 12), aluminumMat);
  lampStem.position.set(deskW / 2 - 0.24, 1.15, -0.56);
  group.add(lampStem);

  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 18, 18),
    new THREE.MeshStandardMaterial({
      color: "#ffffff",
      emissive: "#fff4dc",
      emissiveIntensity: 1.15,
      roughness: 0.2,
    })
  );
  lampHead.position.set(deskW / 2 - 0.24, 1.38, -0.53);
  group.add(lampHead);

  // Bat Trang Celadon Ceramic Planter next to each desk
  group.add(createBatTrangPlanter(-deskW / 2 - 0.4, 0, -0.46));

  // Ergonomic White & Brushed Aluminum Studio Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0, 0, 0.54);
  const chairMat = new THREE.MeshPhysicalMaterial({
    color: "#f8fafc",
    roughness: 0.26,
    metalness: 0.05,
    clearcoat: 0.5,
  });
  const cushionMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.68 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 0.6), cushionMat);
  seat.position.y = 0.52;
  seat.castShadow = true;
  chairGroup.add(seat);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.075), chairMat);
  backrest.position.set(0, 0.92, 0.27);
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.45, 14), aluminumMat);
  chairStem.position.y = 0.26;
  chairGroup.add(chairStem);
  group.add(chairGroup);

  // REALISTIC SCULPTED HUMANOID AI ROBOT
  const robot = createRealisticRobot(accentColor, cfg.isCeo);
  robot.root.position.set(0, 0.56, 0.44);
  group.add(robot.root);

  // Soft floor halo ring
  const haloMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.55,
    roughness: 0.22,
  });
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(cfg.isCeo ? 1.62 : 1.16, 0.03, 14, 56),
    haloMat
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.set(0, 0.03, 0.15);
  group.add(haloRing);

  const pLight = new THREE.PointLight(accentColor, cfg.isCeo ? 0.65 : 0.3, cfg.isCeo ? 9 : 5.8);
  pLight.position.set(0, 2.4, 0);
  group.add(pLight);

  // ABOVE CEO DESK: 3D GLOBAL TRADE HOLOGRAPHIC GLOBE (Wireframe Globe + Gold & Jade Orbits)
  if (cfg.isCeo) {
    ceoGlobeGroup = new THREE.Group();
    ceoGlobeGroup.position.set(0, 2.88, -0.2);

    // Translucent jade-sapphire globe core
    const globeCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 28, 20),
      new THREE.MeshPhysicalMaterial({
        color: "#5eead4",
        emissive: "#0d9488",
        emissiveIntensity: 0.28,
        transparent: true,
        opacity: 0.24,
        roughness: 0.12,
        metalness: 0.1,
        clearcoat: 1.0,
      })
    );
    ceoGlobeGroup.add(globeCore);

    // Crisp holographic wireframe latitude/longitude globe
    const globeWire = new THREE.Mesh(
      new THREE.SphereGeometry(0.535, 18, 12),
      new THREE.MeshBasicMaterial({
        color: "#0ea5e9",
        wireframe: true,
        transparent: true,
        opacity: 0.52,
      })
    );
    ceoGlobeGroup.add(globeWire);

    // Glowing trade nodes on globe surface (Vietnam -> EU / US / Japan / Zurich)
    const nodeMat = new THREE.MeshStandardMaterial({
      color: "#f5d794",
      emissive: "#f59e0b",
      emissiveIntensity: 1.8,
    });
    const nodeCoords = [
      [0.32, 0.18, 0.39],
      [-0.36, 0.34, 0.18],
      [-0.12, 0.42, -0.31],
      [0.42, 0.26, -0.19],
      [0.12, -0.22, 0.47],
      [-0.44, 0.08, 0.29],
    ];
    for (const [nx, ny, nz] of nodeCoords) {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), nodeMat);
      node.position.set(nx, ny, nz);
      ceoGlobeGroup.add(node);
    }

    // Orbit 1: Brushed Bronze-Gold Global Trade Ring
    ceoOrbitGold = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.02, 16, 72),
      new THREE.MeshPhysicalMaterial({
        color: "#d4a853",
        metalness: 0.92,
        roughness: 0.16,
        emissive: "#b8863b",
        emissiveIntensity: 0.35,
        clearcoat: 0.6,
      })
    );
    ceoOrbitGold.rotation.x = Math.PI / 2.6;
    ceoOrbitGold.rotation.y = 0.25;
    ceoGlobeGroup.add(ceoOrbitGold);

    // Orbit 2: Celadon Jade Emerald Ring
    ceoOrbitJade = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.016, 14, 64),
      new THREE.MeshPhysicalMaterial({
        color: "#2dd4bf",
        metalness: 0.82,
        roughness: 0.18,
        emissive: "#10b981",
        emissiveIntensity: 0.55,
      })
    );
    ceoOrbitJade.rotation.x = -Math.PI / 3.1;
    ceoOrbitJade.rotation.y = Math.PI / 4;
    ceoGlobeGroup.add(ceoOrbitJade);

    group.add(ceoGlobeGroup);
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
    headGroup: robot.headGroup,
    leftShoulder: robot.leftShoulder,
    leftElbow: robot.leftElbow,
    rightShoulder: robot.rightShoulder,
    rightElbow: robot.rightElbow,
    haloRing,
    haloMat,
    visorMat: robot.visorMat,
    pLight,
    anchorOffset: new THREE.Vector3(0, cfg.isCeo ? 3.8 : 2.38, 0),
    phase: Math.random() * Math.PI * 2,
  });
}

function buildEnergyStreams() {
  const ceoTarget = new THREE.Vector3(0, 3.12, -0.2);
  for (const [code, cfg] of Object.entries(DESK_LAYOUT)) {
    if (code === "CEO") continue;
    const start = new THREE.Vector3(cfg.pos[0], 1.75, cfg.pos[2]);
    const mid = start.clone().lerp(ceoTarget, 0.5);
    mid.y += 2.35;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, ceoTarget);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
    const lineMat = new THREE.LineBasicMaterial({
      color: "#c69b53",
      transparent: true,
      opacity: 0.34,
    });
    const line = new THREE.Line(lineGeo, lineMat);
    scene.add(line);

    const particles = [];
    for (let i = 0; i < 4; i++) {
      const isGold = i % 2 === 0;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 12, 12),
        new THREE.MeshStandardMaterial({
          color: isGold ? "#e0b35e" : "#2dd4bf",
          emissive: isGold ? "#d99b38" : "#10b981",
          emissiveIntensity: 1.35,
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
    flyCameraTo(new THREE.Vector3(4.6, 5.1, 6.2), new THREE.Vector3(0, 1.35, 0));
  } else if (preset === "hunt") {
    flyCameraTo(new THREE.Vector3(-12.5, 9.2, 13.5), new THREE.Vector3(0, 1.6, 0));
  }
}

function focusAgentDesk(code) {
  const ws = workstationMap.get(code);
  if (!ws) return;
  const worldPos = new THREE.Vector3();
  ws.group.getWorldPosition(worldPos);
  const offset = code === "CEO" ? new THREE.Vector3(4.6, 4.9, 6.0) : new THREE.Vector3(4.0, 4.2, 5.0);
  flyCameraTo(worldPos.clone().add(offset), worldPos.clone().add(new THREE.Vector3(0, 1.15, 0)));
}

function buildScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#f1f4f9");
  scene.fog = new THREE.FogExp2("#f1f4f9", 0.01);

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
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  // Studio PBR Environment Reflections via RoomEnvironment + PMREMGenerator
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.8, 0);
  controls.minDistance = 5.5;
  controls.maxDistance = 36;
  controls.maxPolarAngle = Math.PI / 2.16;

  // Balanced 3-Point Apple Park Daylight Studio Lighting
  scene.add(new THREE.HemisphereLight("#ffffff", "#e2dcd0", 0.92));

  const keyLight = new THREE.DirectionalLight("#fffaf0", 1.38);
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

  const rimLight = new THREE.DirectionalLight("#dbeafe", 0.55);
  rimLight.position.set(-14, 12, -14);
  scene.add(rimLight);

  survivalAmbientLight = new THREE.PointLight("#d4a853", 0.55, 24);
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
    const speedMult = status === "survival_hunt" ? 1.85 : status === "coding" ? 1.55 : 1.0;

    // Realistic head scanning across monitors + subtle breathing nod
    ws.headGroup.rotation.y = Math.sin(elapsed * 0.95 * speedMult + ws.phase) * 0.24;
    ws.headGroup.rotation.x = Math.sin(elapsed * 1.4 + ws.phase) * 0.045;
    ws.headGroup.position.y = 0.84 + Math.sin(elapsed * 2.0 + ws.phase) * 0.01;

    // Articulated shoulder & elbow typing animation
    if (isActive) {
      const waveL = Math.sin(elapsed * 6.8 * speedMult + ws.phase);
      const waveR = Math.cos(elapsed * 6.8 * speedMult + ws.phase);
      ws.leftShoulder.rotation.x = 0.44 + waveL * 0.055;
      ws.leftElbow.rotation.x = 1.06 + waveL * 0.11;
      ws.rightShoulder.rotation.x = 0.44 + waveR * 0.055;
      ws.rightElbow.rotation.x = 1.06 + waveR * 0.11;
    } else {
      ws.leftShoulder.rotation.x = 0.34;
      ws.leftElbow.rotation.x = 0.92;
      ws.rightShoulder.rotation.x = 0.34;
      ws.rightElbow.rotation.x = 0.92;
    }

    const stMeta = STATUS_META[status] || STATUS_META.working;
    ws.haloMat.color.set(stMeta.color);
    ws.haloMat.emissive.set(stMeta.color);
    ws.haloMat.emissiveIntensity = 0.52 + Math.sin(elapsed * 2.8 * speedMult + ws.phase) * 0.32;
    const scale = 1 + Math.sin(elapsed * 2.4 + ws.phase) * 0.028;
    ws.haloRing.scale.set(scale, scale, 1);
  }

  const survivalOn = Boolean(currentState.survivalMode);
  if (ceoGlobeGroup) {
    ceoGlobeGroup.rotation.y = elapsed * (survivalOn ? 0.55 : 0.28);
    ceoGlobeGroup.position.y = 2.88 + Math.sin(elapsed * 1.7) * 0.08;
  }
  if (ceoOrbitGold) {
    ceoOrbitGold.rotation.z = elapsed * (survivalOn ? 0.72 : 0.32);
  }
  if (ceoOrbitJade) {
    ceoOrbitJade.rotation.z = -elapsed * (survivalOn ? 0.88 : 0.38);
  }

  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.2);
  for (const mat of floorBorderMaterials) {
    if (survivalOn) {
      mat.color.set("#d4a853");
      mat.emissive.set("#c69b53");
      mat.emissiveIntensity = 0.52 + pulse * 0.55;
    } else {
      mat.color.set("#5eead4");
      mat.emissive.set("#14b8a6");
      mat.emissiveIntensity = 0.25;
    }
  }

  if (survivalAmbientLight) {
    survivalAmbientLight.intensity = survivalOn ? 0.48 + pulse * 0.36 : 0.22;
    survivalAmbientLight.color.set(survivalOn ? "#e0b35e" : "#5eead4");
  }

  for (const stream of energyStreams) {
    stream.line.visible = survivalOn;
    stream.lineMat.opacity = 0.2 + pulse * 0.22;
    for (const p of stream.particles) {
      p.mesh.visible = survivalOn;
      if (survivalOn) {
        const t = (elapsed * 0.35 + p.offset) % 1;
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
  document.getElementById("hud-runway").textContent = `+${fin.artisanUpliftPct}%`;
  document.getElementById("hud-burn").textContent = `${App.formatUsd(fin.monthlyBurnUsd)}/mo`;

  const toggleBtn = document.getElementById("btn-survival-toggle");
  toggleBtn.classList.toggle("active", state.survivalMode);
  document.getElementById("survival-toggle-label").textContent = state.survivalMode
    ? "Export Sprint: ON"
    : "Export Sprint: OFF";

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
              ${m.valueUsd ? `<span>·</span><span style="color:#92641a; font-weight:700;">${App.formatUsd(m.valueUsd)}</span>` : ""}
            </div>
          </div>
        </div>`;
    })
    .join("");

  missionsEl.querySelectorAll(".mission-item").forEach((row) => {
    row.addEventListener("click", () => {
      App.page.toggleMissionStatus(row.dataset.missionId);
      showToast("Export mission status updated");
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
      showToast(res.survivalMode ? "Export Sprint Mode activated" : "Switched to Standard Studio Mode");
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
  showToast(`+${App.formatUsd(entry.amountUsd)} direct export logged to ${entry.engineId}`);
});

buildScene();
bindUI();
renderAll(App.page.getState());
animate();
