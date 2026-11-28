# Media Agency OS 3D — Open Agentic Web Edition

[![Open Agentic Web](https://img.shields.io/badge/Open_Agentic_Web-MVP_0.3-0066FF?style=for-the-badge)](https://cognizant-agenticweb.devpost.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-3D_Virtual_Office-000000?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Architecture](https://img.shields.io/badge/Architecture-Zero--Backend_Static_Site-8B5CF6?style=for-the-badge)](#quick-start)
[![BYOK](https://img.shields.io/badge/Auth-BYOK_(Gemini_|_OpenAI_|_Anthropic_|_OpenRouter_|_Otari)-F59E0B?style=for-the-badge)](#bring-your-own-key-byok)

> **Turn a 7-department Media Agency into a living, 3D Open Agentic Website with real Cross-Site Interoperability.**  
> 100% client-side in the browser. **$0/month** static hosting empowering emerging-market SMEs to run a full AI studio without $2,000/mo SaaS lock-in. Native **Open Agentic Web MVP 0.3** compliance with live `website_*` actions and Consent-Card cross-site linking to **AKauto Saigon SME Portal**.

---

## Why Media Agency OS 3D?

Most websites today are passive brochures designed only for human clicks. Meanwhile, small and medium enterprises (SMEs) in emerging markets like Vietnam face a brutal cost wall: assembling an AI-ready marketing & operations stack typically costs **$2,000+/month** in proprietary SaaS subscriptions and closed chatbots that cannot talk to partner sites.

**Media Agency OS 3D — Open Agentic Web Edition** solves both problems by turning a complete creative & growth agency into an **open, zero-cost, interoperable 3D Agentic Website**:

- **7-Agent Organizational Network**: A `CEO Coordinator` (`agency_coordinator`) orchestrating 6 specialized departments (`BP1 Strategy`, `BP2 Finance`, `BP3 Production`, `BP4 Research`, `BP5 Secretary`, `BP6 Engineering`) plus specialist sub-agents (`revenue_strategist`, `finance_controller`) modeled in a Neuro-SAN–compatible multi-agent network (`media_agency_os.network.json`).
- **Real Cross-Site Interoperability (2 Linked Open Agentic Websites)**: Connects directly to our live SME client portal, **AKauto Saigon SME Portal** (`377 Tan Son & 34-36 Nguyen Huu Canh, HCMC`), via the Open Agentic Web Consent Card protocol to fetch real-time 3M window film promotions, 990k A/C evaporator endoscopy combos, and open service bays before dispatching 3D studio campaigns.
- **100% Zero-Backend Static Architecture ($0/mo Social Impact)**: Runs entirely in the browser via HTML5, ES Modules, and Three.js. Host on GitHub Pages or Cloudflare Pages for **$0/month** — democratizing autonomous AI agency operations for emerging-market SMEs.
- **Bring Your Own Key (BYOK)**: Visitors and external AI agents supply their own API keys (**Google Gemini**, **OpenAI**, **Anthropic**, **OpenRouter**, or **Mozilla Otari**) directly in the browser. Keys never touch a third-party proxy server.
- **Live `website_*` Action Bridge**: Conversations drive the 3D scene directly via `site-actions.js` and `bridge/` — flying the Three.js camera across department desks, toggling Survival Mode, dispatching revenue missions, and logging simulated revenue with explicit user confirmation.

---

## Cross-Site Interoperability (2 Linked Open Agentic Websites)

Media Agency OS 3D demonstrates **true cross-site agent-to-agent collaboration** between two independently hosted Open Agentic Websites:

```text
┌─────────────────────────────────────────────┐
│  Site #1: Media Agency OS 3D                │
│  Origin: http://localhost:3889              │
│  Network: media_agency_os                   │
│  Front Agent: agency_coordinator            │
└─────────────────────┬───────────────────────┘
                      │ 1. Visitor asks for AKauto 3M film promos
                      │    & open bays, then BP1 campaign dispatch
                      ▼
┌─────────────────────────────────────────────┐
│  Browser Consent Card (Zero-Trust Gate)     │
│  • Shows partner label & host               │
│  • Shows first 140 chars of request         │
│  • Allow / Always allow / Decline           │
└─────────────────────┬───────────────────────┘
                      │ 2. Only AFTER user clicks Allow:
                      │    fetches manifest + network + bridge
                      ▼
┌─────────────────────────────────────────────┐
│  Site #2: AKauto Saigon SME Portal          │
│  Origin: http://127.0.0.1:3890              │
│  Network: http://127.0.0.1:3890/akauto_portal
│  Shared Reads: 3M film pricing, 990k A/C    │
│  combo promos & open service bay slots      │
└─────────────────────┬───────────────────────┘
                      │ 3. Structured facts returned as data
                      ▼
┌─────────────────────────────────────────────┐
│  Site #1: 3D Studio Action Execution        │
│  • website_focus_department("BP1")          │
│  • website_dispatch_mission(...)            │
│  • 3D camera flies to BP1 Strategy desk     │
└─────────────────────────────────────────────┘
```

### Linked Site Policy & Security Guarantees

- **Partner Network URL**: `http://127.0.0.1:3890/akauto_portal` (label: **AKauto Saigon SME Portal**), declared in `media_agency_os.hocon`, `media_agency_os.network.json`, `agent-manifest.json` (`allowed_peers`), `.well-known/nsdeploy.json`, and `.well-known/nsdeploy-agent.json` under `peer_policy.mode: "closed"`.
- **Consent Card Behavior**: Before any network request leaves the browser, the runtime displays a Consent Card showing the partner label (`AKauto Saigon SME Portal`), host (`127.0.0.1:3890`), and the first 140 characters of the request. Choosing **Always allow** skips the card for that host only until the page is reloaded. Declining sends nothing and produces an honest refusal in chat.
- **Privacy & Request Minimization**: The front agent is instructed via `partner_rules` to keep every partner request under 140 characters and **never** include personal names, emails, phone numbers, or booking codes. Because the runtime does not redact arbitrary text, the visitor can verify the exact request on the Consent Card before approving.
- **Browser-Local Execution & Cost**: After approval, the partner's network runs inside the visitor's own browser using the visitor's BYOK key and only the read actions the partner's bridge shares with this origin. A partner call uses more tokens than the card's request-only estimate.

### Running Both Linked Sites Locally (Different Hostnames)

To test cross-site linking locally without cookie collision, serve Site #1 on `localhost` and Site #2 on `127.0.0.1` using the spec server (which sends CORS headers and allows bridge framing):

```bash
# Terminal 1 — Site #1: Media Agency OS 3D (http://localhost:3889)
node ../_spec/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 3889 --open-as localhost

# Terminal 2 — Site #2: AKauto Saigon SME Portal (http://127.0.0.1:3890)
node ../_spec/agentic-web/skills/agentify-website/scripts/serve_site.mjs ../akauto-partner-site --port 3890 --open-as 127.0.0.1
```

### Deploying to Production (GitHub Pages HTTPS)

`http://127.0.0.1:3890` works only on your local machine. Before publishing both sites to GitHub Pages, replace `http://127.0.0.1:3890` with your deployed HTTPS partner URL (for example `https://<your-username>.github.io/akauto-partner-site`) in:

1. `media_agency_os.hocon` (`tools`, `link_labels`, and rebuild `media_agency_os.network.json` — note that if the partner is under a subpath like `/akauto-partner-site/akauto_portal`, the tool name becomes `akauto_partner_site_akauto_portal`, so update the `How to work` line to match).
2. `agent-manifest.json`, `.well-known/nsdeploy.json`, and `.well-known/nsdeploy-agent.json` (`allowed_peers` origin `https://<your-username>.github.io` and `peer_policy.note`).
3. `app.js` (`partnerPortal.url` and `partnerPortal.networkUrl`) and `index.html` (`AKauto Partner Site` pill `href`).

---

## Multi-Agent Agency Architecture & 3 SME Revenue Engines

| Agent Node | Department | Core Responsibility |
| :--- | :--- | :--- |
| **`CEO Coordinator`** | Executive Front Desk | Entry-point router (`agency_coordinator`); reads live state, queries linked partner `AKauto Saigon SME Portal`, delegates to `revenue_strategist` & `finance_controller`, and fires `website_*` 3D actions. |
| **`BP1 Strategy`** | Planning & Growth | Leads `ENG-02` (6-Department AI Marketing Retainer for Local SMEs) and campaign architecture. |
| **`BP2 Finance`** | Budgets & Runway | Audits $15,000 survival target, $1,800/mo burn rate, runway days, and 50% upfront deposit discipline. |
| **`BP3 Production`** | Creative & Video Studio | Leads `ENG-01` (AKauto 3M Window Film & 990k A/C Combo 100-Video Funnel). |
| **`BP4 Research`** | Market Intelligence | Mines HCMC automotive & SME leads seeking to replace $2,000/mo legacy SaaS tools. |
| **`BP5 Secretary`** | Operations & Comms | Synchronizes AKauto Saigon bay schedules, executive briefs, and client handoffs. |
| **`BP6 Engineering`** | Interactive & Web | Leads `ENG-03` (Zero-Backend Open Agentic Web 3D Office Setup) and cross-site bridges. |

---

## Open Agentic Web MVP 0.3 Specification Compliance

| Artifact / Directory | Spec Role | Implementation in Media Agency OS 3D |
| :--- | :--- | :--- |
| **`.well-known/`** | Agent Discovery Endpoint | Exposes `nsdeploy.json` and `nsdeploy-agent.json` with `allowed_peers` and `closed` peer policy metadata. |
| **`agent-manifest.json`** | Site Capability Manifest | Declares site identity, entry-point agent (`agency_coordinator`), `allowed_peers` (`http://127.0.0.1:3890`), BYOK router, and registered `website_*` tools. |
| **`media_agency_os.hocon` / `.network.json`** | Multi-Agent Network Graph | Defines the hierarchical agent topology, `link_labels`, `grounding_rules`, `partner_rules`, and `cruse_rules`. |
| **`runtime/`** | Client-Side Agent Runtime | Zero-backend browser orchestration engine executing BYOK LLM calls and Consent-Card cross-site handoffs. |
| **`site-actions.js`** | Declarative `website_*` Actions | Implements live DOM and Three.js actions (`get_agency_state`, `focus_department`, `toggle_survival_mode`, `dispatch_mission`, `log_revenue`). |
| **`bridge/`** | Host–Agent Action Bridge | Connects the client-side runtime and partner agent sites safely via `bridge/action-bridge.html`. |

---

## Bring Your Own Key (BYOK)

- **Supported Providers**: Google Gemini, OpenAI, Anthropic, OpenRouter, and Mozilla Otari.
- **Client-Only Storage**: API keys remain strictly in your local browser and go directly to your chosen model provider.
- **Interactive Preview Without a Key**: Visitors can explore the full 3D Three.js headquarters, inspect all 7 department desks, use the Survival HUD, and open the linked AKauto Partner Site without entering a key.

---

## Quick Start

### 1. Run Locally

```bash
git clone https://github.com/<your-username>/media-agency-os-agentic-web.git
cd media-agency-os-agentic-web
python3 -m http.server 3889
```

Open **`http://localhost:3889`** in any modern browser. (For cross-site testing with `AKauto Saigon SME Portal`, use the `serve_site.mjs` two-terminal command above so CORS headers are enabled.)

### 2. Deploy Free to GitHub Pages (60 Seconds)

1. Push this repository to your GitHub account.
2. Open **Settings → Pages** → **Build and deployment** → **Source**: `Deploy from a branch`.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your live 3D Open Agentic Website is published at `https://<your-username>.github.io/<repo-name>/` for **$0/month**.

---

## Built For

Submitted to the **Open Agentic Web Challenge** hosted by **Cognizant** (announced at the World Economic Forum in Davos), advancing an open, interoperable web where emerging-market SMEs and creative studios collaborate directly with both humans and AI agents at zero infrastructure cost.

---

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 Chris / Media Agency OS.
