// Registers VietOrigin Export OS 3D operations with the Open Agentic Web browser runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, exposed as website_<name>.
import { App } from "./app.js";

/**
 * Describes VietOrigin Export OS 3D's page operations as structured actions.
 *
 * The runtime validates arguments against inputSchema before execute runs, and asks the
 * visitor to confirm "irreversible" actions before execution. Invalid inputs return
 * {ok: false, reason, field} and never mutate state.
 */
class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getAgencyStateAction());
    actions.register(SiteActions.focusDepartmentAction());
    actions.register(SiteActions.toggleSurvivalModeAction());
    actions.register(SiteActions.dispatchMissionAction());
    actions.register(SiteActions.logRevenueAction());
  }

  static getAgencyStateAction() {
    return {
      name: "get_agency_state",
      description: "Read the live state of VietOrigin Export OS 3D: direct export impact metrics (currentUsd, targetUsd, monthlyBurnUsd $0/mo, artisanUpliftPct +48%, progressPct), export sprint mode status, the 3 export revenue engines, all 7 AI departments (CEO Export Command, BP1 Global Trade, BP2 FOB Finance, BP3 Heritage Story, BP4 Co-op Sourcing, BP5 Export Legal, BP6 Agentic Tech), active missions, export revenue log, linked partner portal info, capabilities, and current state version. Changes nothing. Always call this before answering questions about metrics, departments, or missions, and before logging revenue.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.getAgencyState,
    };
  }

  static getAgencyState() {
    return App.page.getState();
  }

  static focusDepartmentAction() {
    return {
      name: "focus_department",
      description: "Smoothly fly the 3D export hub camera to a specific department workstation and open its detail panel. Call when the user asks to inspect, zoom to, or focus on a department.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["deptId"],
        properties: {
          deptId: {
            type: "string",
            enum: App.page.departmentIds(),
            description: "Department ID to focus on (CEO, BP1, BP2, BP3, BP4, BP5, or BP6).",
          },
        },
      },
      execute: SiteActions.focusDepartment,
    };
  }

  static focusDepartment(args) {
    return App.page.focusDepartment(args.deptId);
  }

  static toggleSurvivalModeAction() {
    return {
      name: "toggle_survival_mode",
      description: "Enable or disable Export Sprint Mode in the 3D VietOrigin Export Hub (changes perimeter Dong Son bronze/jade lighting, global trade energy streams, and HUD status). Call only when the user asks to turn Export Sprint / Survival Mode on or off.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["enabled"],
        properties: {
          enabled: {
            type: "boolean",
            description: "Set true to enable Export Sprint Mode, or false to switch to standard studio mode.",
          },
        },
      },
      execute: SiteActions.toggleSurvivalMode,
    };
  }

  static toggleSurvivalMode(args) {
    return App.page.toggleSurvivalMode(args.enabled);
  }

  static dispatchMissionAction() {
    return {
      name: "dispatch_mission",
      description: "Assign a new direct-export mission to one of the 7 AI departments, updating their live 3D desk task and mission checklist. Call only when the user asks to dispatch or assign a mission.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["deptId", "title", "valueUsd"],
        properties: {
          deptId: {
            type: "string",
            enum: App.page.departmentIds(),
            description: "Department ID receiving the mission (CEO, BP1, BP2, BP3, BP4, BP5, or BP6).",
          },
          title: {
            type: "string",
            minLength: 3,
            maxLength: 160,
            description: "Clear, actionable export mission title.",
          },
          valueUsd: {
            type: "number",
            minimum: 0,
            maximum: 1000000,
            description: "Estimated direct export value in USD.",
          },
          engineId: {
            type: "string",
            enum: App.page.engineIds(),
            description: "Optional export engine ID (ENG-01, ENG-02, or ENG-03). Defaults to the department's primary engine.",
          },
        },
      },
      execute: SiteActions.dispatchMission,
    };
  }

  static dispatchMission(args) {
    return App.page.dispatchMission(args.deptId, args.title, args.valueUsd, args.engineId);
  }

  static logRevenueAction() {
    return {
      name: "log_revenue",
      description: "Record collected direct-artisan export revenue into the VietOrigin Export OS 3D ledger and trigger a 3D studio energy pulse. Irreversible action: the browser asks the user to confirm before it runs. In the same turn before calling this, call website_get_agency_state to read the latest expectedVersion. Refuses a stale expectedVersion. Simulated ledger only; no real payment or bank transfer is processed.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["amountUsd", "engineId", "note", "expectedVersion"],
        properties: {
          amountUsd: {
            type: "number",
            minimum: 1,
            maximum: 1000000,
            description: "Collected direct export revenue amount in USD.",
          },
          engineId: {
            type: "string",
            enum: App.page.engineIds(),
            description: "Export engine ID (ENG-01, ENG-02, or ENG-03).",
          },
          note: {
            type: "string",
            minLength: 2,
            maxLength: 200,
            description: "Short note identifying the buyer, craft village, or OCOP cooperative.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 1,
            description: "Current state version from website_get_agency_state in this turn.",
          },
        },
      },
      execute: SiteActions.logRevenue,
    };
  }

  static logRevenue(args) {
    return App.page.logRevenue(args.amountUsd, args.engineId, args.note, args.expectedVersion);
  }
}

export const registerActions = SiteActions.registerActions;
