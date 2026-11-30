// Core state and operations for VietOrigin Export OS 3D.
// Exported as an ES module so index.html, office3d.js, site.js, site-actions.js,
// and bridge/bridge-actions.js share one deterministic source of truth.
// Safe to import in headless/bridge environments (no DOM required).

const INITIAL_DEPARTMENTS = [
  {
    id: "CEO",
    name: "CEO Export Command",
    shortName: "CEO Command",
    role: "Chief Export Orchestrator",
    engineId: "ALL",
    status: "survival_hunt",
    color: "#b8863b",
    currentTask: "Directing the 30-day $50,000 direct export sprint across 7 AI desks and linked VietCraft & OCOP Cooperative Portal.",
    kpi: "$50,000 direct export target · +48% artisan income uplift · $0/mo server",
  },
  {
    id: "BP1",
    name: "BP1 Global Trade",
    shortName: "BP1 Global Trade",
    role: "EU/US Buyer Outreach & Export Growth",
    engineId: "ENG-01",
    status: "survival_hunt",
    color: "#0ea5e9",
    currentTask: "Matching Bat Trang celadon ceramics and Van Phuc silk lots directly with boutique buyers in Zurich, Paris, and Berlin.",
    kpi: "6 direct EU/US wholesale orders/month · Zero broker markups",
  },
  {
    id: "BP2",
    name: "BP2 FOB Finance",
    shortName: "BP2 FOB Finance",
    role: "FOB Pricing, L/C & $0 Hosting Treasury",
    engineId: "ALL",
    status: "working",
    color: "#10b981",
    currentTask: "Auditing Hai Phong & Cat Lai FOB margins, +48% artisan payout uplift, and $2,000/mo SaaS fee savings from $0 static hosting.",
    kpi: "+48% net income kept by artisans · $0/mo infrastructure burn",
  },
  {
    id: "BP3",
    name: "BP3 Heritage Story",
    shortName: "BP3 Heritage Story",
    role: "Craft Village Storytelling & 3D Showcase",
    engineId: "ENG-01",
    status: "working",
    color: "#8b5cf6",
    currentTask: "Crafting multilingual provenance stories for 700-year Bat Trang kiln masters, Van Phuc looms, and Ha Giang tea elders.",
    kpi: "100% traceable craft origin dossiers · >=4.9/5 buyer trust score",
  },
  {
    id: "BP4",
    name: "BP4 Co-op Sourcing",
    shortName: "BP4 Co-op Sourcing",
    role: "Craft Village & OCOP Inventory QC",
    engineId: "ENG-02",
    status: "survival_hunt",
    color: "#f59e0b",
    currentTask: "Verifying export-grade moisture & glazing lots for Cau Dat Arabica, Shan Tuyet ancient tea, and Bat Trang celadon.",
    kpi: "4 flagship OCOP & craft cooperatives synced in real time",
  },
  {
    id: "BP5",
    name: "BP5 Export Legal",
    shortName: "BP5 Export Legal",
    role: "EVFTA, C/O Form EUR.1 & Customs",
    engineId: "ENG-02",
    status: "thinking",
    color: "#ec4899",
    currentTask: "Preparing EVFTA 0% tariff EUR.1 certificates of origin, phytosanitary checks, and EU food-contact ceramic compliance.",
    kpi: "100% EVFTA customs clearance · <24h export dossier turnaround",
  },
  {
    id: "BP6",
    name: "BP6 Agentic Tech",
    shortName: "BP6 Agentic Tech",
    role: "Open Agentic Web MVP 0.3 & Zero-Backend OS",
    engineId: "ENG-03",
    status: "coding",
    color: "#14b8a6",
    currentTask: "Maintaining $0/mo static Open Agentic Web 3D hub and Consent-Card bridge to VietCraft & OCOP Cooperative Portal.",
    kpi: "$0/mo static deploys · 100% Open Agentic Web MVP 0.3 compliance",
  },
];

const INITIAL_ENGINES = [
  {
    id: "ENG-01",
    name: "Bat Trang Celadon & Van Phuc Silk Direct EU Boutique Export",
    owner: "BP1 Global Trade",
    targetUsd: 22000,
    collectedUsd: 5800,
    description: "Direct-from-kiln Bat Trang celadon tableware and Van Phuc handwoven mulberry silk shipped FOB Hai Phong to European design boutiques without 4-5 middlemen.",
  },
  {
    id: "ENG-02",
    name: "Cau Dat Arabica & Ha Giang Shan Tuyet Direct-to-Roaster",
    owner: "BP4 Co-op Sourcing",
    targetUsd: 18000,
    collectedUsd: 4600,
    description: "Single-origin Da Lat Cau Dat washed Arabica and ancient-tree Ha Giang Shan Tuyet tea exported directly to specialty roasters and tea houses.",
  },
  {
    id: "ENG-03",
    name: "$0/mo Open Agentic Web Export Hub for Rural OCOP Co-ops",
    owner: "BP6 Agentic Tech",
    targetUsd: 10000,
    collectedUsd: 2400,
    description: "Zero-backend static Open Agentic Web storefronts and cross-site agent bridges saving rural cooperatives $2,000/mo in SaaS lock-in.",
  },
];

const INITIAL_MISSIONS = [
  {
    id: "MIS-101",
    title: "Sync live Bat Trang celadon & Da Lat coffee FOB quotes from VietCraft Co-op Portal for Zurich buyer",
    deptId: "BP1",
    engineId: "ENG-01",
    valueUsd: 8400,
    status: "active",
    createdAt: "2026-11-28T08:00:00Z",
  },
  {
    id: "MIS-102",
    title: "Verify EVFTA C/O Form EUR.1 and EU food-contact glaze test for 600-piece Bat Trang shipment",
    deptId: "BP5",
    engineId: "ENG-01",
    valueUsd: 5200,
    status: "active",
    createdAt: "2026-11-28T08:30:00Z",
  },
  {
    id: "MIS-103",
    title: "Inspect 1,200 kg Cau Dat Honey Arabica & 200 kg Shan Tuyet ancient tea export lots",
    deptId: "BP4",
    engineId: "ENG-02",
    valueUsd: 6800,
    status: "active",
    createdAt: "2026-11-28T09:00:00Z",
  },
  {
    id: "MIS-104",
    title: "Verify $0/mo static hosting & Consent-Card link between VietOrigin Export OS 3D and VietCraft Portal",
    deptId: "BP6",
    engineId: "ENG-03",
    valueUsd: 2400,
    status: "done",
    createdAt: "2026-11-28T07:30:00Z",
  },
];

const VALID_STATUSES = ["survival_hunt", "working", "thinking", "coding", "idle"];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

class AgencyPage {
  constructor() {
    this._version = 1;
    this._survivalMode = true;
    this._financial = {
      targetUsd: 50000,
      currentUsd: 12800,
      monthlyBurnUsd: 0,
      saasSavingsMonthlyUsd: 2000,
      artisanUpliftPct: 48,
      runwayDays: 365,
    };
    this._departments = deepClone(INITIAL_DEPARTMENTS);
    this._engines = deepClone(INITIAL_ENGINES);
    this._missions = deepClone(INITIAL_MISSIONS);
    this._revenueLog = [
      {
        receiptId: "REV-1001",
        amountUsd: 5800,
        engineId: "ENG-01",
        note: "Bat Trang celadon tea set & Van Phuc silk direct FOB order (Geneva boutique)",
        loggedAt: "2026-11-25T10:15:00Z",
      },
      {
        receiptId: "REV-1002",
        amountUsd: 4600,
        engineId: "ENG-02",
        note: "Cau Dat specialty Arabica & Ha Giang Shan Tuyet direct micro-lot shipment (Berlin)",
        loggedAt: "2026-11-26T14:40:00Z",
      },
      {
        receiptId: "REV-1003",
        amountUsd: 2400,
        engineId: "ENG-03",
        note: "OCOP cooperative Open Agentic Web onboarding grant (zero-backend hub)",
        loggedAt: "2026-11-27T16:20:00Z",
      },
    ];
    this._selectedDepartmentId = null;
    this._nextMissionSeq = 105;
    this._nextReceiptSeq = 1004;

    this._listeners = new Set();
    this._focusListeners = new Set();
    this._burstListeners = new Set();
  }

  _emit() {
    const snap = this.getState();
    for (const fn of this._listeners) {
      try {
        fn(snap);
      } catch (err) {
        console.error("AgencyPage listener error:", err);
      }
    }
  }

  subscribe(fn) {
    if (typeof fn === "function") {
      this._listeners.add(fn);
      return () => this._listeners.delete(fn);
    }
    return () => {};
  }

  onFocusDesk(fn) {
    if (typeof fn === "function") {
      this._focusListeners.add(fn);
      return () => this._focusListeners.delete(fn);
    }
    return () => {};
  }

  onRevenueBurst(fn) {
    if (typeof fn === "function") {
      this._burstListeners.add(fn);
      return () => this._burstListeners.delete(fn);
    }
    return () => {};
  }

  departmentIds() {
    return this._departments.map((d) => d.id);
  }

  engineIds() {
    return this._engines.map((e) => e.id);
  }

  _findDepartment(deptId) {
    if (typeof deptId !== "string") return null;
    const norm = deptId.trim().toUpperCase();
    return this._departments.find((d) => d.id === norm) || null;
  }

  _findEngine(engineId) {
    if (typeof engineId !== "string") return null;
    const norm = engineId.trim().toUpperCase();
    return this._engines.find((e) => e.id === norm) || null;
  }

  _computeRunwayDays(currentUsd) {
    if (this._financial.monthlyBurnUsd <= 0) {
      return 365;
    }
    const dailyBurn = this._financial.monthlyBurnUsd / 30;
    const deltaUsd = currentUsd - 12800;
    const extraDays = deltaUsd / Math.max(1, dailyBurn);
    return Math.max(1, Math.round(30 + extraDays));
  }

  getState() {
    const currentUsd = this._financial.currentUsd;
    const targetUsd = this._financial.targetUsd;
    const remainingUsd = Math.max(0, targetUsd - currentUsd);
    const progressPct = Math.min(100, Math.round((currentUsd / Math.max(1, targetUsd)) * 1000) / 10);
    const dailyTargetUsd = Math.round(targetUsd / 30);

    return {
      ok: true,
      version: this._version,
      agencyName: "VietOrigin Export OS 3D",
      tagline: "Direct-to-Global AI Export Hub for Vietnamese Craft Villages & OCOP Farmers",
      today: new Date().toISOString().slice(0, 10),
      survivalMode: this._survivalMode,
      selectedDepartmentId: this._selectedDepartmentId,
      financial: {
        targetUsd,
        currentUsd,
        remainingUsd,
        progressPct,
        monthlyBurnUsd: this._financial.monthlyBurnUsd,
        saasSavingsMonthlyUsd: this._financial.saasSavingsMonthlyUsd,
        artisanUpliftPct: this._financial.artisanUpliftPct,
        dailyTargetUsd,
        runwayDays: this._financial.runwayDays,
        currency: "USD",
      },
      engines: deepClone(this._engines),
      departments: deepClone(this._departments),
      missions: deepClone(this._missions),
      revenueLog: deepClone(this._revenueLog),
      partnerPortal: {
        name: "VietCraft & OCOP Cooperative Portal",
        url: "https://chrisakiet-boop.github.io/vietcraft-coop-portal/",
        networkUrl: "https://chrisakiet-boop.github.io/vietcraft-coop-portal/vietcraft_coop",
      },
      socialImpact: {
        mission: "Zero-cost ($0/mo) Open Agentic Web Export OS connecting Vietnamese craft villages and OCOP farmers directly to global buyers without 4-5 layers of middlemen.",
        activeCooperatives: "Bat Trang Ceramics (Hanoi), Van Phuc Silk (Hanoi), Cau Dat Coffee (Da Lat), Shan Tuyet Tea (Ha Giang)",
        hostingCostUsd: 0,
        saasSavingsMonthlyUsd: 2000,
        artisanUpliftPct: 48,
      },
      capabilities: {
        canFocus3DCamera: true,
        canToggleSurvivalMode: true,
        canDispatchMission: true,
        canLogSimulatedRevenue: true,
        canChargeCreditCards: false,
        canSendRealEmails: false,
        canExecuteBankTransfers: false,
        note: "This is a 100% static Open Agentic Web demonstration. Export revenue entries are simulated in this browser session; no real payments, bank wires, or customs filings are executed.",
      },
    };
  }

  focusDepartment(deptId) {
    const dept = this._findDepartment(deptId);
    if (!dept) {
      return {
        ok: false,
        field: "deptId",
        reason: `Unknown department "${String(deptId)}". Valid department IDs are: ${this.departmentIds().join(", ")}.`,
      };
    }
    this._selectedDepartmentId = dept.id;
    this._version += 1;
    for (const fn of this._focusListeners) {
      try {
        fn(dept.id);
      } catch (err) {
        console.error("onFocusDesk error:", err);
      }
    }
    this._emit();
    return {
      ok: true,
      department: deepClone(dept),
      version: this._version,
    };
  }

  clearSelection() {
    this._selectedDepartmentId = null;
    this._emit();
    return { ok: true, selectedDepartmentId: null, version: this._version };
  }

  toggleSurvivalMode(enabled) {
    if (enabled !== undefined && typeof enabled !== "boolean") {
      return {
        ok: false,
        field: "enabled",
        reason: "enabled must be a boolean (true or false) when provided.",
      };
    }
    const next = typeof enabled === "boolean" ? enabled : !this._survivalMode;
    this._survivalMode = next;
    this._version += 1;
    this._emit();
    return {
      ok: true,
      survivalMode: this._survivalMode,
      version: this._version,
    };
  }

  dispatchMission(deptId, title, valueUsd, engineId) {
    const dept = this._findDepartment(deptId);
    if (!dept) {
      return {
        ok: false,
        field: "deptId",
        reason: `Unknown department "${String(deptId)}". Valid department IDs are: ${this.departmentIds().join(", ")}.`,
      };
    }
    const cleanTitle = typeof title === "string" ? title.trim() : "";
    if (!cleanTitle) {
      return {
        ok: false,
        field: "title",
        reason: "Mission title is required and cannot be empty.",
      };
    }
    if (cleanTitle.length > 160) {
      return {
        ok: false,
        field: "title",
        reason: "Mission title must be 160 characters or fewer.",
      };
    }
    const numValue = Number(valueUsd);
    if (!Number.isFinite(numValue) || numValue < 0 || numValue > 1000000) {
      return {
        ok: false,
        field: "valueUsd",
        reason: "valueUsd must be a number between 0 and 1,000,000.",
      };
    }
    const resolvedEngineId = engineId
      ? engineId.trim().toUpperCase()
      : (dept.engineId !== "ALL" ? dept.engineId : "ENG-01");
    const engine = this._findEngine(resolvedEngineId);
    if (!engine) {
      return {
        ok: false,
        field: "engineId",
        reason: `Unknown engine "${String(engineId)}". Valid engines are: ${this.engineIds().join(", ")}.`,
      };
    }

    const mission = {
      id: `MIS-${this._nextMissionSeq++}`,
      title: cleanTitle,
      deptId: dept.id,
      engineId: engine.id,
      valueUsd: Math.round(numValue),
      status: "active",
      createdAt: new Date().toISOString(),
    };

    this._missions.unshift(mission);
    dept.currentTask = cleanTitle;
    dept.status = this._survivalMode ? "survival_hunt" : "working";
    this._selectedDepartmentId = dept.id;
    this._version += 1;

    for (const fn of this._focusListeners) {
      try {
        fn(dept.id);
      } catch (err) {
        console.error("onFocusDesk error:", err);
      }
    }
    this._emit();

    return {
      ok: true,
      mission: deepClone(mission),
      department: deepClone(dept),
      version: this._version,
    };
  }

  toggleMissionStatus(missionId) {
    const mission = this._missions.find((m) => m.id === missionId);
    if (!mission) {
      return {
        ok: false,
        field: "missionId",
        reason: `Mission "${String(missionId)}" was not found.`,
      };
    }
    mission.status = mission.status === "done" ? "active" : "done";
    this._version += 1;
    this._emit();
    return { ok: true, mission: deepClone(mission), version: this._version };
  }

  updateDepartmentStatus(deptId, status) {
    const dept = this._findDepartment(deptId);
    if (!dept) {
      return {
        ok: false,
        field: "deptId",
        reason: `Unknown department "${String(deptId)}".`,
      };
    }
    if (!VALID_STATUSES.includes(status)) {
      return {
        ok: false,
        field: "status",
        reason: `Invalid status "${String(status)}". Valid statuses: ${VALID_STATUSES.join(", ")}.`,
      };
    }
    dept.status = status;
    this._version += 1;
    this._emit();
    return { ok: true, department: deepClone(dept), version: this._version };
  }

  checkLogRevenue(amountUsd, engineId, note, expectedVersion) {
    const numAmount = Number(amountUsd);
    if (!Number.isFinite(numAmount) || numAmount <= 0 || numAmount > 1000000) {
      return {
        ok: false,
        field: "amountUsd",
        reason: "amountUsd must be a positive number between $1 and $1,000,000.",
      };
    }
    const engine = this._findEngine(engineId);
    if (!engine) {
      return {
        ok: false,
        field: "engineId",
        reason: `Unknown export engine "${String(engineId)}". Valid engines are: ${this.engineIds().join(", ")}.`,
      };
    }
    const cleanNote = typeof note === "string" ? note.trim() : "";
    if (!cleanNote) {
      return {
        ok: false,
        field: "note",
        reason: "A short export order note describing the buyer or cooperative is required.",
      };
    }
    if (cleanNote.length > 200) {
      return {
        ok: false,
        field: "note",
        reason: "Revenue note must be 200 characters or fewer.",
      };
    }
    if (!Number.isInteger(expectedVersion) || expectedVersion !== this._version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `State version mismatch (expected ${expectedVersion}, current is ${this._version}). Read website_get_agency_state again before logging revenue.`,
      };
    }

    const roundedAmount = Math.round(numAmount * 100) / 100;
    const projectedUsd = Math.round((this._financial.currentUsd + roundedAmount) * 100) / 100;
    const projectedPct = Math.min(
      100,
      Math.round((projectedUsd / Math.max(1, this._financial.targetUsd)) * 1000) / 10
    );
    const projectedRunwayDays = this._computeRunwayDays(projectedUsd);

    return {
      ok: true,
      amountUsd: roundedAmount,
      engineId: engine.id,
      engineName: engine.name,
      note: cleanNote,
      currentUsd: this._financial.currentUsd,
      projectedUsd,
      targetUsd: this._financial.targetUsd,
      projectedPct,
      projectedRunwayDays,
      artisanUpliftPct: this._financial.artisanUpliftPct,
      expectedVersion,
    };
  }

  logRevenue(amountUsd, engineId, note, expectedVersion) {
    const check = this.checkLogRevenue(amountUsd, engineId, note, expectedVersion);
    if (!check.ok) {
      return check;
    }

    const engine = this._findEngine(check.engineId);
    this._financial.currentUsd = check.projectedUsd;
    this._financial.runwayDays = check.projectedRunwayDays;
    engine.collectedUsd = Math.round((engine.collectedUsd + check.amountUsd) * 100) / 100;

    const entry = {
      receiptId: `REV-${this._nextReceiptSeq++}`,
      amountUsd: check.amountUsd,
      engineId: engine.id,
      note: check.note,
      loggedAt: new Date().toISOString(),
    };
    this._revenueLog.unshift(entry);
    this._version += 1;

    for (const fn of this._burstListeners) {
      try {
        fn(entry);
      } catch (err) {
        console.error("onRevenueBurst error:", err);
      }
    }
    this._emit();

    return {
      ok: true,
      receiptId: entry.receiptId,
      amountUsd: entry.amountUsd,
      engineId: engine.id,
      engineName: engine.name,
      note: entry.note,
      currentUsd: this._financial.currentUsd,
      targetUsd: this._financial.targetUsd,
      progressPct: check.projectedPct,
      artisanUpliftPct: this._financial.artisanUpliftPct,
      runwayDays: this._financial.runwayDays,
      version: this._version,
    };
  }
}

export class App {
  static page = new AgencyPage();

  static formatUsd(value) {
    const num = Number(value) || 0;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: num % 1 === 0 ? 0 : 2,
    }).format(num);
  }
}
