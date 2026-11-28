// Three.js 3D Isometric Dark Studio + Reactive Survival HUD controller.
// 100% static client-side — reads and mutates exclusively via App.page.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { App } from "./app.js";

const STATUS_META = {
  survival_hunt: { label: "Revenue Hunt", color: "#f97316", bg: "rgba(249, 115, 22, 0.2)", border: "rgba(249, 115, 22, 0.5)" },
  working: { label: "Executing", color: "#10b981", bg: "rgba(16, 185, 129, 0.18)", border: "rgba(16, 185, 129, 0.45)" },
  thinking: { label: "Planning", color: "#06b6d4", bg: "rgba(6, 182, 212, 0.18)", border: "rgba(6, 182, 212, 0.45)" },
  coding: { label: "Shipping", color: "#a855f7", bg: "rgba(168, 85, 247, 0.2)", border: "rgba(168, 85, 247, 0.48)" },
  idle: { label: "Standby", color: "#94a3b8", bg: "rgba(148, 163, 184, 0.16)", border: "rgba(148, 163, 184, 0.4)" },
};

const DESK_LAYOUT = {
  CEO: { pos: [0, 0, 0], rotY: 0, isCeo: true, color: "#f59e0b" },
  BP1: { pos: [-7.2, 0, -5.2], rotY: 0.45, isCeo: false, color: "#06b6d4" },
  BP2: { pos: [0, 0, -6.8], rotY: 0, isCeo: false, color: "#10b981" },
  BP3: { pos: [7.2, 0, -5.2], rotY: -0.45, isCeo: false, color: "#8b5cf6" },
  BP4: { pos: [-7.2, 0, 5.2], rotY: Math.PI - 0.45, isCeo: false, color: "#fbbf24" },
  BP5: { pos: [0, 0, 6.8], rotY: Math.PI, isCeo: false, color: "#ec4899" },
  BP6: { pos: [7.2, 0, 5.2], rotY: Math.PI + 0.45, isCeo: false, color: "#f97316" },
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
    ctx.fillStyle = "#070c18";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(0, 0, canvas.width, 18);
    ctx.fillStyle = accent;
    ctx.fillRect(8, 6, 36, 6);

    if (isCeo) {
      for (let i = 0; i < 8; i++) {
        const h = 24 + Math.sin(elapsed * 2.2 + i * 0.7 + phase) * 20 + 28;
        ctx.fillStyle = i % 2 === 0 ? "#f59e0b" : "#f97316";
        ctx.fillRect(18 + i * 28, canvas.height - h - 14, 16, h);
      }
    } else {
      for (let row = 0; row < 7; row++) {
        const w = 45 + (Math.sin(elapsed * 1.8 + row * 1.3 + phase) + 1) * 75;
        ctx.fillStyle = row % 3 === 0 ? accent : "rgba(148, 163, 184, 0.55)";
        ctx.fillRect(14, 28 + row * 15, Math.min(w, 224), 7);
      }
    }
    texture.needsUpdate = true;
  }
}

function buildArchitecture() {
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.4, 20),
    new THREE.MeshStandardMaterial({ color: "#0d1322", roughness: 0.72, metalness: 0.28 })
  );
  floor.position.set(0, -0.2, 0);
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(24, 24, "#1e293b", "#131c31");
  grid.position.y = 0.01;
  scene.add(grid);

  floorBorderMaterials = [];
  const stripSpecs = [
    { size: [24.1, 0.08, 0.14], pos: [0, 0.03, -10] },
    { size: [24.1, 0.08, 0.14], pos: [0, 0.03, 10] },
    { size: [0.14, 0.08, 20.1], pos: [-12, 0.03, 0] },
    { size: [0.14, 0.08, 20.1], pos: [12, 0.03, 0] },
  ];
  for (const s of stripSpecs) {
    const mat = new THREE.MeshStandardMaterial({
      color: "#f97316",
      emissive: "#ef4444",
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    floorBorderMaterials.push(mat);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(...s.size), mat);
    strip.position.set(...s.pos);
    scene.add(strip);
  }

  const dais = new THREE.Mesh(
    new THREE.CylinderGeometry(3.5, 3.85, 0.22, 32),
    new THREE.MeshStandardMaterial({ color: "#141d33", roughness: 0.45, metalness: 0.55 })
  );
  dais.position.set(0, 0.11, 0);
  dais.receiveShadow = true;
  scene.add(dais);

  const daisRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.65, 0.045, 12, 64),
    new THREE.MeshStandardMaterial({ color: "#fbbf24", emissive: "#f59e0b", emissiveIntensity: 1.6 })
  );
  daisRing.rotation.x = Math.PI / 2;
  daisRing.position.y = 0.23;
  scene.add(daisRing);

  // Expanding golden shockwave ring for irreversible logRevenue bursts
  revenueBurstRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.0, 0.09, 12, 64),
    new THREE.MeshBasicMaterial({ color: "#34d399", transparent: true, opacity: 0 })
  );
  revenueBurstRing.rotation.x = Math.PI / 2;
  revenueBurstRing.position.y = 0.35;
  revenueBurstRing.visible = false;
  scene.add(revenueBurstRing);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: "#38bdf8",
    transparent: true,
    opacity: 0.13,
    roughness: 0.1,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });
  const frameMat = new THREE.MeshStandardMaterial({ color: "#1e293b", metalness: 0.7, roughness: 0.3 });

  const walls = [
    { pos: [-11.8, 1.5, -4.5], size: [0.08, 3.0, 9.5] },
    { pos: [-11.8, 1.5, 4.5], size: [0.08, 3.0, 9.5] },
    { pos: [-5.5, 1.5, -9.8], size: [11.5, 3.0, 0.08] },
    { pos: [5.5, 1.5, -9.8], size: [11.5, 3.0, 0.08] },
    { pos: [-3.7, 0.9, -5.8], size: [0.06, 1.8, 4.2] },
    { pos: [3.7, 0.9, -5.8], size: [0.06, 1.8, 4.2] },
    { pos: [-3.7, 0.9, 5.8], size: [0.06, 1.8, 4.2] },
    { pos: [3.7, 0.9, 5.8], size: [0.06, 1.8, 4.2] },
  ];
  for (const w of walls) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(...w.size), glassMat);
    panel.position.set(...w.pos);
    scene.add(panel);

    const railSize = [
      w.size[0] > 0.2 ? w.size[0] : 0.1,
      0.06,
      w.size[2] > 0.2 ? w.size[2] : 0.1,
    ];
    const rail = new THREE.Mesh(new THREE.BoxGeometry(...railSize), frameMat);
    rail.position.set(w.pos[0], w.pos[1] + w.size[1] / 2, w.pos[2]);
    scene.add(rail);
  }
}

function createPlant(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.34, 12),
    new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.6 })
  );
  pot.position.y = 0.17;
  pot.castShadow = true;
  g.add(pot);

  const leafMat = new THREE.MeshStandardMaterial({ color: "#10b981", roughness: 0.65 });
  for (let i = 0; i < 4; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 6), leafMat);
    const ang = (i / 4) * Math.PI * 2;
    leaf.position.set(Math.cos(ang) * 0.08, 0.45 + (i % 2) * 0.08, Math.sin(ang) * 0.08);
    leaf.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.18;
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

  const deskW = cfg.isCeo ? 3.4 : 2.45;
  const deskD = cfg.isCeo ? 1.35 : 1.1;
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(deskW, 0.11, deskD),
    new THREE.MeshStandardMaterial({ color: "#172033", roughness: 0.35, metalness: 0.45 })
  );
  deskTop.position.set(0, 0.88, -0.32);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskTop.userData.agentCode = code;
  group.add(deskTop);
  clickableMeshes.push(deskTop);

  const ledStrip = new THREE.Mesh(
    new THREE.BoxGeometry(deskW - 0.12, 0.04, 0.04),
    new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 1.8 })
  );
  ledStrip.position.set(0, 0.81, -0.32 + deskD / 2 - 0.02);
  group.add(ledStrip);

  const legMat = new THREE.MeshStandardMaterial({ color: "#0f172a", metalness: 0.75, roughness: 0.25 });
  for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.86, deskD - 0.16), legMat);
    leg.position.set(sx * (deskW / 2 - 0.16), 0.43, -0.32);
    leg.castShadow = true;
    group.add(leg);
  }

  const screenConfigs = cfg.isCeo
    ? [
        { x: 0, z: -0.62, ry: 0, w: 1.05 },
        { x: -1.06, z: -0.48, ry: 0.28, w: 0.88 },
        { x: 1.06, z: -0.48, ry: -0.28, w: 0.88 },
      ]
    : [
        { x: -0.52, z: -0.56, ry: 0.15, w: 0.88 },
        { x: 0.52, z: -0.56, ry: -0.15, w: 0.88 },
      ];

  for (const sc of screenConfigs) {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.08), legMat);
    stand.position.set(sc.x, 1.06, sc.z);
    group.add(stand);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(sc.w, 0.54, 0.05),
      new THREE.MeshStandardMaterial({ color: "#0b1120", roughness: 0.4, metalness: 0.6 })
    );
    body.position.set(sc.x, 1.38, sc.z);
    body.rotation.y = sc.ry;
    body.castShadow = true;
    group.add(body);

    const screenTex = createScreenTexture(cfg.color, cfg.isCeo);
    const screenFace = new THREE.Mesh(
      new THREE.PlaneGeometry(sc.w - 0.07, 0.47),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screenFace.position.set(0, 0, 0.028);
    body.add(screenFace);
  }

  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 12), legMat);
  lampBase.position.set(deskW / 2 - 0.25, 0.96, -0.58);
  group.add(lampBase);

  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 12),
    new THREE.MeshStandardMaterial({ color: "#fff7ed", emissive: accentColor, emissiveIntensity: 2.2 })
  );
  lampHead.position.set(deskW / 2 - 0.25, 1.38, -0.52);
  group.add(lampHead);

  group.add(createPlant(-deskW / 2 - 0.35, 0, -0.45));

  const chairGroup = new THREE.Group();
  chairGroup.position.set(0, 0, 0.52);
  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.1, 0.62),
    new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.6 })
  );
  seat.position.y = 0.52;
  seat.castShadow = true;
  chairGroup.add(seat);

  const backrest = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.72, 0.09),
    new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.55 })
  );
  backrest.position.set(0, 0.92, 0.28);
  backrest.castShadow = true;
  chairGroup.add(backrest);

  const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 10), legMat);
  chairStem.position.y = 0.26;
  chairGroup.add(chairStem);
  group.add(chairGroup);

  const agentGroup = new THREE.Group();
  agentGroup.position.set(0, 0.56, 0.46);

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.26, 0.58, 16),
    new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.4, metalness: 0.35 })
  );
  torso.position.y = 0.32;
  torso.castShadow = true;
  agentGroup.add(torso);

  const chestBadge = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.06, 0.04),
    new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 1.6 })
  );
  chestBadge.position.set(0, 0.42, -0.22);
  agentGroup.add(chestBadge);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, 0);
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 20, 20),
    new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.25, metalness: 0.4 })
  );
  head.castShadow = true;
  headGroup.add(head);

  const visorMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.14), visorMat);
  visor.position.set(0, 0.02, -0.16);
  headGroup.add(visor);
  agentGroup.add(headGroup);

  const armMat = new THREE.MeshStandardMaterial({ color: "#334155", roughness: 0.45 });
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 6, 10), armMat);
  leftArm.position.set(-0.28, 0.34, -0.22);
  leftArm.rotation.x = Math.PI / 2.4;
  agentGroup.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.34, 6, 10), armMat);
  rightArm.position.set(0.28, 0.34, -0.22);
  rightArm.rotation.x = Math.PI / 2.4;
  agentGroup.add(rightArm);

  group.add(agentGroup);

  const haloMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.85,
  });
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(cfg.isCeo ? 1.55 : 1.15, 0.035, 10, 48),
    haloMat
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.set(0, 0.04, 0.15);
  group.add(haloRing);

  const pLight = new THREE.PointLight(accentColor, cfg.isCeo ? 1.6 : 1.0, cfg.isCeo ? 10 : 7);
  pLight.position.set(0, 2.5, 0);
  group.add(pLight);

  if (cfg.isCeo) {
    ceoHoloGroup = new THREE.Group();
    ceoHoloGroup.position.set(0, 2.75, -0.2);

    const holoRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.02, 10, 48),
      new THREE.MeshBasicMaterial({ color: "#fbbf24", transparent: true, opacity: 0.72 })
    );
    holoRing1.rotation.x = Math.PI / 2.2;
    ceoHoloGroup.add(holoRing1);

    const holoCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: "#fbbf24",
        emissive: "#f97316",
        emissiveIntensity: 1.8,
        wireframe: true,
      })
    );
    ceoHoloGroup.add(holoCore);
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
    const start = new THREE.Vector3(cfg.pos[0], 1.7, cfg.pos[2]);
    const mid = start.clone().lerp(ceoTarget, 0.5);
    mid.y += 2.4;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, ceoTarget);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
    const lineMat = new THREE.LineBasicMaterial({ color: "#f97316", transparent: true, opacity: 0.35 });
    const line = new THREE.Line(lineGeo, lineMat);
    scene.add(line);

    const particles = [];
    for (let i = 0; i < 4; i++) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 10, 10),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? "#fbbf24" : "#ef4444" })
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
  scene.background = new THREE.Color("#070b14");
  scene.fog = new THREE.FogExp2("#070b14", 0.017);

  const width = container.clientWidth || window.innerWidth * 0.66;
  const height = container.clientHeight || window.innerHeight - 60;

  camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
  camera.position.set(16.5, 14.5, 17.5);

  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.8, 0);
  controls.minDistance = 6;
  controls.maxDistance = 36;
  controls.maxPolarAngle = Math.PI / 2.18;

  scene.add(new THREE.HemisphereLight("#93c5fd", "#0f172a", 0.85));
  scene.add(new THREE.AmbientLight("#cbd5e1", 0.42));

  const dirLight = new THREE.DirectionalLight("#f8fafc", 1.25);
  dirLight.position.set(14, 22, 12);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 55;
  dirLight.shadow.camera.left = -18;
  dirLight.shadow.camera.right = 18;
  dirLight.shadow.camera.top = 18;
  dirLight.shadow.camera.bottom = -18;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);

  survivalAmbientLight = new THREE.PointLight("#f97316", 1.8, 28);
  survivalAmbientLight.position.set(0, 7.5, 0);
  scene.add(survivalAmbientLight);

  buildArchitecture();
  for (const [code, cfg] of Object.entries(DESK_LAYOUT)) {
    buildSingleWorkstation(code, cfg);
  }
  buildEnergyStreams();

  window.addEventListener("resize", () => {
    if (!renderer || !camera) return;
    const w = container.clientWidth || window.innerWidth * 0.66;
    const h = container.clientHeight || window.innerHeight - 60;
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
    const speedMult = status === "survival_hunt" ? 2.2 : status === "coding" ? 1.8 : 1.0;

    ws.headGroup.rotation.y = Math.sin(elapsed * 1.1 * speedMult + ws.phase) * 0.22;
    ws.headGroup.position.y = 0.78 + Math.sin(elapsed * 2.4 + ws.phase) * 0.015;

    if (isActive) {
      ws.leftArm.rotation.x = Math.PI / 2.4 + Math.sin(elapsed * 8.5 * speedMult + ws.phase) * 0.14;
      ws.rightArm.rotation.x = Math.PI / 2.4 + Math.cos(elapsed * 8.5 * speedMult + ws.phase) * 0.14;
    } else {
      ws.leftArm.rotation.x = Math.PI / 2.6;
      ws.rightArm.rotation.x = Math.PI / 2.6;
    }

    const stMeta = STATUS_META[status] || STATUS_META.working;
    ws.haloMat.color.set(stMeta.color);
    ws.haloMat.emissive.set(stMeta.color);
    ws.haloMat.emissiveIntensity = 1.1 + Math.sin(elapsed * 3.5 * speedMult + ws.phase) * 0.7;
    const scale = 1 + Math.sin(elapsed * 3.0 + ws.phase) * 0.035;
    ws.haloRing.scale.set(scale, scale, 1);
  }

  const survivalOn = Boolean(currentState.survivalMode);
  if (ceoHoloGroup) {
    ceoHoloGroup.rotation.y = elapsed * (survivalOn ? 1.5 : 0.6);
    ceoHoloGroup.position.y = 2.75 + Math.sin(elapsed * 2.1) * 0.12;
  }

  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 4.2);
  for (const mat of floorBorderMaterials) {
    if (survivalOn) {
      mat.color.set("#f97316");
      mat.emissive.set("#ef4444");
      mat.emissiveIntensity = 0.85 + pulse * 1.5;
    } else {
      mat.color.set("#0284c7");
      mat.emissive.set("#06b6d4");
      mat.emissiveIntensity = 0.45;
    }
  }

  if (survivalAmbientLight) {
    survivalAmbientLight.intensity = survivalOn ? 1.4 + pulse * 1.2 : 0.5;
    survivalAmbientLight.color.set(survivalOn ? "#f97316" : "#38bdf8");
  }

  for (const stream of energyStreams) {
    stream.line.visible = survivalOn;
    stream.lineMat.opacity = 0.22 + pulse * 0.28;
    for (const p of stream.particles) {
      p.mesh.visible = survivalOn;
      if (survivalOn) {
        const t = (elapsed * 0.42 + p.offset) % 1;
        stream.curve.getPoint(t, p.mesh.position);
      }
    }
  }

  if (revenueBurstRing && burstProgress < 1) {
    burstProgress = Math.min(1, burstProgress + dt * 0.9);
    revenueBurstRing.visible = true;
    const s = 1 + burstProgress * 12;
    revenueBurstRing.scale.set(s, s, 1);
    revenueBurstRing.material.opacity = (1 - burstProgress) * 0.9;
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
    ? "SURVIVAL MODE: ON"
    : "SURVIVAL MODE: OFF";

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
              ${m.valueUsd ? `<span>·</span><span style="color:#fbbf24;">${App.formatUsd(m.valueUsd)}</span>` : ""}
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
      return `
        <div class="agent-row" data-agent-code="${ag.id}">
          <div class="agent-avatar" style="background:${ag.color};">${ag.id}</div>
          <div class="agent-info">
            <div class="agent-row-top">
              <span class="agent-row-name">${ag.name}</span>
              <span class="status-chip" style="color:${st.color}; background:${st.bg}; border:1px solid ${st.border};">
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
    el.classList.toggle("selected", state.selectedDepartmentId === ag.id);
    el.innerHTML = `
      <div class="agent-label-head">
        <span class="agent-label-name" style="color:${ag.color};">${ag.shortName}</span>
        <span class="status-chip" style="color:${st.color}; background:${st.bg}; border:1px solid ${st.border};">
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
      document.getElementById("detail-title").style.color = ag.color;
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
