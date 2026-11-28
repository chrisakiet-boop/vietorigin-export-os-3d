// Cross-origin read action shared with other Open Agentic Web sites via bridge/action-bridge.html.
// Exposes the read-only export hub state snapshot so peer websites can query VietOrigin Export OS 3D's
// departments, export engines, and direct artisan impact metrics safely.
import { App } from "../app.js";

class BridgeActions {
  /**
   * Public read-only export hub telemetry is safe to share with any Open Agentic Website.
   */
  static CALLERS = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.getAgencyStateAction());
  }

  static getAgencyStateAction() {
    return {
      name: "get_agency_state",
      description: "Read VietOrigin Export OS 3D's live public state: direct artisan export revenue metrics, +48% artisan income uplift, $0/mo static server cost, 3 export engines, 7 AI departments, active missions, and capabilities. Read-only; changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.getAgencyState,
    };
  }

  static getAgencyState() {
    return App.page.getState();
  }
}

export const registerActions = BridgeActions.registerActions;
