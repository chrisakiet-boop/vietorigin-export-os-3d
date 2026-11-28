// Core state and operations for Media Agency OS 3D.
// Exported as an ES module so index.html, office3d.js, site.js, site-actions.js,
// and bridge/bridge-actions.js share one deterministic source of truth.
// Safe to import in headless/bridge environments (no DOM required).

const INITIAL_DEPARTMENTS = [
  {
    id: "CEO",
    name: "CEO Chris",
    shortName: "CEO Chris",
    role: "Chief Orchestrator",
    engineId: "ALL",
    status: "survival_hunt",
    color: "#f59e0b",
    currentTask: "Directing the 30-day $15,000 SME survival sprint across all 7 AI desks and linked AKauto Saigon SME Portal.",
    kpi: "$15,000 30-day cashflow target · $0/mo Open Agentic Web hosting",
  },
  {
    id: "BP1",
    name: "BP1 Strategy",
    shortName: "BP1 Strategy",
    role: "Growth & Campaign Planning",
    engineId: "ENG-02",
    status: "thinking",
    color: "#06b6d4",
    currentTask: "Structuring 6-department AI marketing retainers for HCMC SMEs and AKauto Saigon 3M film campaigns.",
    kpi: "3 validated SME retainers/month · >=35% proposal win rate",
  },
  {
    id: "BP2",
    name: "BP2 Finance",
    shortName: "BP2 Finance",
    role: "Treasury & Runway Control",
    engineId: "ALL",
    status: "working",
    color: "#10b981",
    currentTask: "Monitoring $1,800/mo burn rate, zero-cost static hosting savings, and 50% upfront deposit policy.",
    kpi: "Extend runway >60 days · Zero uncollected invoices",
  },
  {
    id: "BP3",
    name: "BP3 Production",
    shortName: "BP3 Production",
    role: "AI Video & Creative Studio",
    engineId: "ENG-01",
    status: "survival_hunt",
    color: "#8b5cf6",
    currentTask: "Producing the 100-video short-form funnel for AKauto Saigon 3M Window Film & 990k A/C Combo.",
    kpi: "48h turnaround per reel batch · >=4.8/5 SME client CSAT",
  },
  {
    id: "BP4",
    name: "BP4 Research",
    shortName: "BP4 Research",
    role: "Market Intel & Lead Mining",
    engineId: "ENG-01",
    status: "survival_hunt",
    color: "#fbbf24",
    currentTask: "Qualifying 25 HCMC automotive & local SME leads replacing $2,000/mo SaaS stacks with Open Agentic Web.",
    kpi: "25 qualified SME leads/week · 6 booked discovery calls",
  },
  {
    id: "BP5",
    name: "BP5 Secretary",
    shortName: "BP5 Secretary",
    role: "Ops Coordination & Comms",
    engineId: "ENG-02",
    status: "working",
    color: "#ec4899",
    currentTask: "Synchronizing AKauto Saigon bay schedules, daily standups, and SME deliverable handoffs.",
    kpi: "<15 min SLA on executive briefs and client follow-ups",
  },
  {
    id: "BP6",
    name: "BP6 Engineering",
    shortName: "BP6 Engineering",
    role: "Systems & Open Agentic Web",
    engineId: "ENG-03",
    status: "coding",
    color: "#f97316",
    currentTask: "Shipping Zero-Backend Open Agentic Web 3D Office with cross-site Consent Card link to AKauto Saigon.",
    kpi: "$0/mo static deploys · 100% Open Agentic Web spec compliance",
  },
];

const INITIAL_ENGINES = [
  {
    id: "ENG-01",
    name: "AKauto 3M Window Film & 990k A/C Combo 100-Video Funnel",
    owner: "BP3 Production",
    targetUsd: 6000,
    collectedUsd: 1200,
    description: "100-video short-form AI funnel driving bookings for AKauto Saigon 3M Window Film and the 990k A/C evaporator endoscopy combo.",
  },
  {
    id: "ENG-02",
    name: "6-Department AI Marketing Retainer for Local SMEs",
    owner: "BP1 Strategy",
    targetUsd: 5000,
    collectedUsd: 800,
    description: "Full 6-department AI marketing retainer helping emerging-market SMEs replace $2,000/mo SaaS lock-in.",
  },
  {
    id: "ENG-03",
    name: "Zero-Backend Open Agentic Web 3D Office Setup",
    owner: "BP6 Engineering",
    targetUsd: 4000,
    collectedUsd: 400,
    description: "Zero-backend static Open Agentic Web 3D command centers and cross-site SME portals hosted at $0/mo.",
  },
];

const INITIAL_MISSIONS = [
  {
    id: "MIS-101",
    title: "Launch AKauto Saigon 3M Window Film & 990k A/C Combo 100-Video Funnel batch #1",
    deptId: "BP3",
    engineId: "ENG-01",
    valueUsd: 2500,
    status: "active",
    createdAt: "2026-11-28T08:00:00Z",
  },
  {
    id: "MIS-102",
    title: "Close 6-Department AI Marketing Retainer for 2 HCMC automotive & retail SMEs",
    deptId: "BP1",
    engineId: "ENG-02",
    valueUsd: 1800,
    status: "active",
    createdAt: "2026-11-28T08:30:00Z",
  },
  {
    id: "MIS-103",
    title: "Deploy Cross-Site Open Agentic Web link between Media Agency OS 3D and AKauto Saigon SME Portal",
    deptId: "BP6",
    engineId: "ENG-03",
    valueUsd: 2000,
    status: "active",
    createdAt: "2026-11-28T09:00:00Z",
  },
  {
    id: "MIS-104",
    title: "Audit Q4 burn rate and verify $0/mo static hosting savings vs $2,000/mo legacy SaaS",
    deptId: "BP2",
    engineId: "ENG-02",
    valueUsd: 1200,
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
      targetUsd: 15000,
      currentUsd: 2400,
      monthlyBurnUsd: 1800,
      runwayDays: 30,
    };
    this._departments = deepClone(INITIAL_DEPARTMENTS);
    this._engines = deepClone(INITIAL_ENGINES);
    this._missions = deepClone(INITIAL_MISSIONS);
    this._revenueLog = [
      {
        receiptId: "REV-1001",
        amountUsd: 1200,
        engineId: "ENG-01",
        note: "AKauto Saigon 3M Window Film & 990k A/C funnel deposit",
        loggedAt: "2026-11-25T10:15:00Z",
      },
      {
        receiptId: "REV-1002",
        amountUsd: 800,
        engineId: "ENG-02",
        note: "Local SME 6-department AI marketing playbook setup",
        loggedAt: "2026-11-26T14:40:00Z",
      },
      {
        receiptId: "REV-1003",
        amountUsd: 400,
        engineId: "ENG-03",
        note: "Zero-backend Open Agentic Web 3D office prototype",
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
    const dailyBurn = this._financial.monthlyBurnUsd / 30;
    const deltaUsd = currentUsd - 2400;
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
      agencyName: "Media Agency OS 3D",
      today: new Date().toISOString().slice(0, 10),
      survivalMode: this._survivalMode,
      selectedDepartmentId: this._selectedDepartmentId,
      financial: {
        targetUsd,
        currentUsd,
        remainingUsd,
        progressPct,
        monthlyBurnUsd: this._financial.monthlyBurnUsd,
        dailyTargetUsd,
        runwayDays: this._financial.runwayDays,
        currency: "USD",
      },
      engines: deepClone(this._engines),
      departments: deepClone(this._departments),
      missions: deepClone(this._missions),
      revenueLog: deepClone(this._revenueLog),
      partnerPortal: {
        name: "AKauto Saigon SME Portal",
        url: "http://127.0.0.1:3890/",
        networkUrl: "http://127.0.0.1:3890/akauto_portal",
      },
      socialImpact: {
        mission: "Zero-cost Open Agentic Web OS empowering emerging-market SMEs to run a 7-department AI studio without $2,000/mo SaaS lock-in",
        activeSmeClient: "AKauto Saigon (377 Tan Son & 34-36 Nguyen Huu Canh, HCMC)",
        hostingCostUsd: 0,
      },
      capabilities: {
        canFocus3DCamera: true,
        canToggleSurvivalMode: true,
        canDispatchMission: true,
        canLogSimulatedRevenue: true,
        canChargeCreditCards: false,
        canSendRealEmails: false,
        canExecuteBankTransfers: false,
        note: "This is a 100% static Open Agentic Web demonstration. Revenue entries are simulated in this browser session; no real payments, bank transfers, or emails are sent.",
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
        reason: `Unknown revenue engine "${String(engineId)}". Valid engines are: ${this.engineIds().join(", ")}.`,
      };
    }
    const cleanNote = typeof note === "string" ? note.trim() : "";
    if (!cleanNote) {
      return {
        ok: false,
        field: "note",
        reason: "A short revenue note describing the source is required.",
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
