// Mounts the Open Agentic Web assistant inside VietOrigin Export OS 3D.
// If the visitor has not added an API key yet (or if the runtime fails to boot),
// the 3D Export Command Hub and Export HUD continue working 100% independently.
import { App } from "./app.js";

export class AssistantMount {
  static GREETING = "I am the Export Command Coordinator for VietOrigin Export OS 3D — our $0/mo Direct-to-Global AI Export Hub for Vietnamese Craft Villages & OCOP Farmers. I can read live export impact metrics (+48% artisan income uplift), fly the 3D camera to any of our 7 sculpted AI desks, toggle Export Sprint Mode, dispatch global trade missions, consult our Trade Strategist & FOB Finance Controller, log simulated export revenue, and query our linked partner VietCraft & OCOP Cooperative Portal (with your consent) for live Bat Trang celadon, Van Phuc silk, Cau Dat coffee, and Shan Tuyet tea FOB prices and stock.";

  static DIALOGS = {
    log_revenue: {
      title: "Log direct export revenue?",
      sentence: "This will record the direct artisan export order in the VietOrigin Export OS 3D ledger and trigger a 3D studio energy pulse. This is a simulated session ledger — no real payment or bank wire is processed.",
      confirm: "Log export revenue",
      decline: "Don't log",
    },
  };

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      AssistantMount.engine = booted.engine;
      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      booted.engine.onActionConfirm = AssistantMount.review;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;

      const needsKey = !booted.engine.mockLLM
        && (!booted.engine.byokKey || booted.engine.byokKey === "demo");
      if (status) {
        status.textContent = needsKey
          ? "BYOK ready — add an AI provider key in AI model settings below to chat. The 3D Export Hub & HUD work without a key."
          : "Agent Coordinator connected to VietOrigin Export OS 3D.";
      }
      if (!needsKey) {
        AssistantMount.greet();
      }
      AssistantMount.installByokHelper();
      await AssistantMount.autoConnectLocalBridge();
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "Assistant could not load. You can still use the 3D Export Hub and Export HUD directly.";
      }
      console.error("Assistant startup failed", error);
      return null;
    }
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }

  static async review(items) {
    let confirmed = false;
    const pageOrigin = new URL(document.URL).origin;
    if (items.length > 1) {
      for (const item of items) {
        if (item.origin === pageOrigin && Object.hasOwn(AssistantMount.DIALOGS, item.action)) {
          throw new Error(`Nothing ran. "${AssistantMount.DIALOGS[item.action].confirm}" needs its own confirmation, so ask the assistant to do that on its own.`);
        }
      }
    }
    const own = items.length === 1 && items[0].origin === pageOrigin;
    if (own && Object.hasOwn(AssistantMount.DIALOGS, items[0].action)) {
      const content = AssistantMount.dialogContent(items[0]);
      if (content.refusal) {
        throw new Error(content.refusal);
      }
      confirmed = await new Promise(AssistantMount.openDialog.bind(null, content));
    } else {
      confirmed = await AssistantMount.defaultReview(items);
    }
    AssistantMount.keepFocusInChat();
    return confirmed;
  }

  static async consent(info) {
    const answer = AssistantMount.defaultConsent(info);
    const decision = await answer;
    AssistantMount.keepFocusInChat();
    return decision;
  }

  static dialogContent(item) {
    let details = {};
    try {
      details = AssistantMount.reviewDetails(item.action, item.arguments) || {};
    } catch (error) {
      console.error("Could not prepare confirmation details", error);
    }
    return {
      ...AssistantMount.DIALOGS[item.action],
      details,
      refusal: details.refusal,
      exact: `${item.action} on ${item.origin} (${item.effect})\n${JSON.stringify(item.arguments, null, 2)}`,
    };
  }

  static reviewDetails(action, args) {
    if (action !== "log_revenue") {
      return {};
    }
    const check = App.page.checkLogRevenue(
      args.amountUsd,
      args.engineId,
      args.note,
      args.expectedVersion
    );
    if (!check.ok) {
      return { refusal: check.reason };
    }
    return {
      "Amount": App.formatUsd(check.amountUsd),
      "Export Engine": `${check.engineId} · ${check.engineName}`,
      "Order Note": check.note,
      "Direct Export Total": `${App.formatUsd(check.currentUsd)} → ${App.formatUsd(check.projectedUsd)} (${check.projectedPct}% of ${App.formatUsd(check.targetUsd)})`,
      "Artisan Income Uplift": `+${check.artisanUpliftPct}% kept by Vietnamese artisans ($0/mo server)`,
    };
  }

  static openDialog(content, resolve) {
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";
    dialog.setAttribute("aria-labelledby", "assistant-review-title");

    const heading = document.createElement("h2");
    heading.id = "assistant-review-title";
    heading.textContent = content.title;
    heading.tabIndex = -1;
    heading.autofocus = true;

    const sentence = document.createElement("p");
    sentence.textContent = content.sentence;
    dialog.append(heading, sentence);

    const exact = document.createElement("details");
    const exactLabel = document.createElement("summary");
    exactLabel.textContent = "Technical details";
    const exactText = document.createElement("pre");
    exactText.textContent = content.exact;
    exact.append(exactLabel, exactText);

    const entries = Object.entries(content.details);
    if (entries.length) {
      const list = document.createElement("dl");
      for (const [label, value] of entries) {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = String(value);
        list.append(term, description);
      }
      dialog.append(list);
    } else {
      exact.open = true;
    }

    const actionsRow = document.createElement("div");
    actionsRow.className = "assistant-review-actions";

    const confirmButton = document.createElement("button");
    confirmButton.type = "button";
    confirmButton.className = "assistant-confirm";
    confirmButton.textContent = content.confirm;
    confirmButton.addEventListener("click", dialog.close.bind(dialog, "confirm"));

    const declineButton = document.createElement("button");
    declineButton.type = "button";
    declineButton.className = "assistant-decline";
    declineButton.textContent = content.decline;
    declineButton.addEventListener("click", dialog.close.bind(dialog, "decline"));

    actionsRow.append(confirmButton, declineButton);
    dialog.addEventListener("close", AssistantMount.finishDialog.bind(null, dialog, resolve));
    dialog.append(exact, actionsRow);
    document.body.append(dialog);
    dialog.showModal();
  }

  static finishDialog(dialog, resolve) {
    dialog.remove();
    resolve(dialog.returnValue === "confirm");
  }

  static keepFocusInChat() {
    if (document.activeElement === document.body || document.activeElement === null) {
      document.querySelector("#ns-input")?.focus();
    }
  }

  static installByokHelper() {
    const keyInput = document.querySelector("#ns-key");
    if (!keyInput || keyInput.dataset.smartByokBound) return;
    keyInput.dataset.smartByokBound = "1";

    const notice = document.createElement("div");
    notice.id = "smart-byok-notice";
    notice.style.cssText = "margin-top:6px;padding:8px 10px;border-radius:10px;font-size:12px;line-height:1.45;display:none;";
    keyInput.closest("label")?.insertAdjacentElement("afterend", notice);

    const setVal = (sel, val) => {
      const el = document.querySelector(sel);
      if (!el || !val) return;
      el.value = val;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const detect = () => {
      const k = keyInput.value.trim();
      if (!k) {
        notice.style.display = "none";
        return;
      }
      if (k.startsWith("AQ.")) {
        notice.style.display = "block";
        notice.style.background = "rgba(255, 149, 0, 0.14)";
        notice.style.border = "1px solid rgba(255, 149, 0, 0.35)";
        notice.style.color = "#9a3412";
        notice.innerHTML = '<strong>Vertex Express key (AQ.) detected:</strong> Browser BYOK requires a free <strong>Google AI Studio key (AIza...)</strong> from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" style="color:#007aff;font-weight:600;">aistudio.google.com/apikey</a>, or click <strong>Connect with Otari</strong> below.';
        return;
      }
      const presets = [
        { prefix: "AIza", name: "Google AI Studio", router: "https://generativelanguage.googleapis.com/v1beta/openai", model: "gemini-2.5-flash" },
        { prefix: "gsk_", name: "Groq", router: "https://api.groq.com/openai/v1", model: "llama-3.3-70b-versatile" },
        { prefix: "sk-or-", name: "OpenRouter", router: "https://openrouter.ai/api/v1", model: "" },
        { prefix: "sk-ant-", name: "Anthropic", router: "https://api.anthropic.com/v1", model: "" },
        { prefix: "sk-", name: "OpenAI", router: "https://api.openai.com/v1", model: "gpt-4o-mini" },
      ];
      const match = presets.find((p) => k.startsWith(p.prefix));
      if (match) {
        setVal("#ns-router", match.router);
        if (match.model) setVal("#ns-model", match.model);
        setVal("#ns-profile-name", match.name);
        notice.style.display = "block";
        notice.style.background = "rgba(15, 118, 110, 0.1)";
        notice.style.border = "1px solid rgba(15, 118, 110, 0.28)";
        notice.style.color = "#0f766e";
        notice.textContent = `Auto-configured provider: ${match.name}${match.model ? ` (${match.model})` : ""}. Click Save and start.`;
      } else {
        notice.style.display = "none";
      }
    };

    keyInput.addEventListener("input", detect);
    keyInput.addEventListener("paste", () => setTimeout(detect, 10));
  }

  static async autoConnectLocalBridge() {
    if (!["localhost", "127.0.0.1"].includes(location.hostname)) return;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 700);
      const res = await fetch("http://127.0.0.1:3891/v1/models", { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return;
      const keyEl = document.querySelector("#ns-key");
      const routerEl = document.querySelector("#ns-router");
      const modelEl = document.querySelector("#ns-model");
      const nameEl = document.querySelector("#ns-profile-name");
      const applyBtn = document.querySelector("#ns-apply");
      if (!keyEl || !routerEl || !modelEl || !applyBtn) return;
      const currentRouter = (routerEl.value || "").trim();
      const currentKey = (keyEl.value || "").trim();
      if (currentRouter === "http://127.0.0.1:3891/v1" && currentKey === "local-chris" && AssistantMount.engine?.byokKey === "local-chris") {
        return;
      }
      const setField = (el, val) => {
        if (!el) return;
        el.value = val;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      setField(nameEl, "Local Gemini 3 Flash");
      setField(routerEl, "http://127.0.0.1:3891/v1");
      setField(modelEl, "gemini-3-flash-preview");
      setField(keyEl, "local-chris");
      applyBtn.click();
      setTimeout(() => AssistantMount.greet(), 150);
    } catch {
      // Local bridge not running; keep standard BYOK UI untouched.
    }
  }
}

if (typeof window !== "undefined") {
  await AssistantMount.start();
}
