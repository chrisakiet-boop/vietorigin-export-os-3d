// Cross-origin read action shared with other Open Agentic Web sites via bridge/action-bridge.html.
// Exposes the read-only agency state snapshot so peer websites can query Media Agency OS 3D's
// departments, revenue engines, and survival metrics safely.
import { App } from "../app.js";

class BridgeActions {
  /**
   * Public read-only agency telemetry is safe to share with any Open Agentic Website.
   */
  static CALLERS = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.getAgencyStateAction());
  }

  static getAgencyStateAction() {
    return {
      name: "get_agency_state",
      description: "Read Media Agency OS 3D's live public state: survival revenue metrics, 3 revenue engines, 7 AI departments, active missions, and capabilities. Read-only; changes nothing.",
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
