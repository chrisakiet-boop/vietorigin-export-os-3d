# VietOrigin Export OS 3D — Open Agentic Web Edition

[![Open Agentic Web](https://img.shields.io/badge/Open_Agentic_Web-MVP_0.3-0066FF?style=for-the-badge)](https://cognizant-agenticweb.devpost.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-PBR_3D_Export_Hub-B8863B?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Architecture](https://img.shields.io/badge/Architecture-$0%2Fmo_Static_Site-10B981?style=for-the-badge)](#quick-start)
[![BYOK](https://img.shields.io/badge/Auth-BYOK_(Gemini_|_OpenAI_|_Anthropic_|_OpenRouter_|_Otari)-F59E0B?style=for-the-badge)](#bring-your-own-key-byok)

> **Direct-to-Global AI Export Hub for Vietnamese Craft Villages & OCOP Farmers.**  
> Connecting **Bát Tràng Celadon Ceramics**, **Vạn Phúc Silk**, **Cầu Đất Specialty Arabica Coffee**, and **Hà Giang Shan Tuyết Ancient Tea** directly to international buyers without 4–5 layers of middlemen — running at **$0/month** server cost on the **Open Agentic Web MVP 0.3**.

---

## Why VietOrigin Export OS 3D?

Vietnamese traditional craft villages and highland OCOP cooperatives produce world-class heritage goods, yet rural artisans routinely lose **40–55% of final export value** to 4–5 layers of brokers and cannot afford **$2,000+/month** in enterprise ERP/SaaS export tools. Meanwhile, legacy websites are passive brochures that international AI procurement agents cannot discover, verify, or negotiate with across company boundaries.

**VietOrigin Export OS 3D** solves both challenges with a Davos-ready, **$0/month** zero-backend Open Agentic Website that merges contemporary Vietnamese cultural heritage (**Đông Sơn Bronze Drum** medallion & **Bát Tràng celadon** architecture) with **Apple Park PBR studio design**:

- **+48% Artisan Income Uplift at $0/mo Server Cost**: Runs 100% client-side in the browser on GitHub Pages or Cloudflare Pages ($0/mo hosting), saving rural cooperatives **$2,000/month** in SaaS fees while cutting out 4–5 layers of export middlemen.
- **Real Cross-Site Interoperability (2 Linked Open Agentic Websites)**: Connects directly to our live cooperative portal, **VietCraft & OCOP Cooperative Portal** (`https://chrisakiet-boop.github.io/vietcraft-coop-portal/vietcraft_coop`), via the Open Agentic Web **Consent Card** protocol to query live FOB prices, MOQ, EVFTA certifications, and warehouse stock before dispatching 3D export missions.
- **PBR 3D Contemporary Vietnamese × Apple Park Headquarters**: Powered by Three.js `RoomEnvironment` PBR reflections, `ACESFilmicToneMapping`, a procedural 1024×1024 **Đông Sơn Bronze Drum** CEO dais, **Bát Tràng celadon** ceramic planters, a rotating **3D Global Trade Holographic Globe**, and **7 realistic sculpted humanoid AI robots** (porcelain clearcoat + brushed titanium joints + curved obsidian visors).
- **Bring Your Own Key (BYOK)**: Visitors and international buyers supply their own API keys (**Google Gemini**, **OpenAI**, **Anthropic**, **OpenRouter**, or **Mozilla Otari**) locally in the browser — zero backend proxies, zero data lock-in.
- **Live `website_*` Action Bridge**: Conversations drive the 3D scene directly via `site-actions.js` and `bridge/` — flying the Three.js camera across 7 AI export desks, toggling Export Sprint Mode, dispatching EU/US trade missions, and logging simulated direct export orders with explicit user confirmation.

---

## Cross-Site Interoperability (2 Linked Open Agentic Websites)

VietOrigin Export OS 3D demonstrates **true cross-site agent-to-agent trade collaboration** between two independently hosted Open Agentic Websites:

```text
┌────────────────────────────────────────────────────────┐
│  Site #1: VietOrigin Export OS 3D                      │
│  Origin: http://localhost:3889                         │
│  Network: media_agency_os                              │
│  Front Agent: agency_coordinator (Export Command)      │
└──────────────────────────┬─────────────────────────────┘
                           │ 1. Visitor asks for live Bat Trang celadon
                           │    & Da Lat coffee FOB prices and stock
                           ▼
┌────────────────────────────────────────────────────────┐
│  Browser Consent Card (Zero-Trust Gate)                │
│  • Shows partner label & host (127.0.0.1:3890)         │
│  • Shows first 140 chars of request                    │
│  • Allow / Always allow / Decline                      │
└──────────────────────────┬─────────────────────────────┘
                           │ 2. Only AFTER user clicks Allow:
                           │    fetches manifest + network + bridge
                           ▼
┌────────────────────────────────────────────────────────┐
│  Site #2: VietCraft & OCOP Cooperative Portal          │
│  Origin: https://chrisakiet-boop.github.io                         │
│  Network: https://chrisakiet-boop.github.io/vietcraft-coop-portal/vietcraft_coop         │
│  Shared Reads: Bat Trang celadon, Van Phuc silk,       │
│  Cau Dat coffee & Shan Tuyet tea FOB prices & stock    │
└──────────────────────────┬─────────────────────────────┘
                           │ 3. Structured FOB facts returned as data
                           ▼
┌────────────────────────────────────────────────────────┐
│  Site #1: 3D Export Hub Action Execution               │
│  • website_focus_department("BP1")                     │
│  • website_dispatch_mission(...)                       │
│  • 3D camera flies to BP1 Global Trade desk            │
└────────────────────────────────────────────────────────┘
```

### Linked Site Policy & Security Guarantees

- **Partner Network URL**: `https://chrisakiet-boop.github.io/vietcraft-coop-portal/vietcraft_coop` (label: **VietCraft & OCOP Cooperative Portal**), declared in `media_agency_os.hocon`, `media_agency_os.network.json`, `agent-manifest.json` (`allowed_peers`), `.well-known/nsdeploy.json`, and `.well-known/nsdeploy-agent.json` under `peer_policy.mode: "closed"`.
- **Consent Card Behavior**: Before any network request leaves the browser, the runtime displays a Consent Card showing the partner label (`VietCraft & OCOP Cooperative Portal`), host (`127.0.0.1:3890`), and the first 140 characters of the request. Choosing **Always allow** skips the card for that host only until the page is reloaded. Declining sends nothing and produces an honest refusal in chat.
- **Privacy & Request Minimization**: The front agent is instructed via `partner_rules` to keep every partner request under 140 characters and **never** include personal names, emails, phone numbers, or bank/booking codes.
- **Browser-Local Execution**: After approval, the partner's network runs inside the visitor's own browser using the visitor's BYOK key and only the read actions the partner's bridge shares with this origin.

### Running Both Linked Sites Locally (Different Hostnames)

Serve Site #1 on `localhost` and Site #2 on `127.0.0.1` using the spec server (which sends CORS headers and allows bridge framing):

```bash
# Terminal 1 — Site #1: VietOrigin Export OS 3D (http://localhost:3889)
node ../_spec/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 3889 --open-as localhost

# Terminal 2 — Site #2: VietCraft & OCOP Cooperative Portal (https://chrisakiet-boop.github.io)
node ../_spec/agentic-web/skills/agentify-website/scripts/serve_site.mjs ../vietcraft-coop-site --port 3890 --open-as 127.0.0.1
```

### Deploying to Production (GitHub Pages HTTPS)

`https://chrisakiet-boop.github.io` works only on your local machine. Before publishing both sites to GitHub Pages, replace `https://chrisakiet-boop.github.io` with your deployed HTTPS partner URL (for example `https://<your-username>.github.io/vietcraft-coop-site`) in:

1. `media_agency_os.hocon` (`tools`, `link_labels`, and rebuild `media_agency_os.network.json` — note that if the partner is under a subpath like `/vietcraft-coop-site/vietcraft_coop`, update the tool name in `How to work` to match).
2. `agent-manifest.json`, `.well-known/nsdeploy.json`, and `.well-known/nsdeploy-agent.json` (`allowed_peers` origin `https://<your-username>.github.io` and `peer_policy.note`).
3. `app.js` (`partnerPortal.url` and `partnerPortal.networkUrl`) and `index.html` (`VietCraft Co-op Portal ↗` pill `href`).

---

## 7-Department AI Export Hub & 3 Direct Export Engines

| Agent Node | Department | Core Responsibility |
| :--- | :--- | :--- |
| **`CEO`** | **Export Command** | Entry-point router (`agency_coordinator`); reads live state, queries linked partner `VietCraft & OCOP Cooperative Portal`, delegates to `revenue_strategist` & `finance_controller`, and fires `website_*` 3D actions. |
| **`BP1`** | **Global Trade** | Leads `ENG-01` (Bat Trang Celadon & Van Phuc Silk Direct EU Boutique Export) and EU/US buyer outreach. |
| **`BP2`** | **FOB Finance** | Audits $50,000 direct export target, +48% artisan income uplift, $0/mo static hosting ($2,000/mo SaaS saved), and FOB/L/C discipline. |
| **`BP3`** | **Heritage Story** | Crafts multilingual provenance narratives for 700-year Bat Trang kilns, Van Phuc silk looms, and Ha Giang tea elders. |
| **`BP4`** | **Co-op Sourcing** | Leads `ENG-02` (Cau Dat Arabica & Ha Giang Shan Tuyet Direct-to-Roaster) and live export-lot quality control. |
| **`BP5`** | **Export Legal** | Prepares EVFTA 0% tariff C/O Form EUR.1, phytosanitary certificates, and EU food-contact ceramic compliance. |
| **`BP6`** | **Agentic Tech** | Leads `ENG-03` ($0/mo Open Agentic Web Export Hub for Rural OCOP Co-ops) and cross-site Consent-Card bridges. |

---

## Open Agentic Web MVP 0.3 Specification Compliance

| Artifact / Directory | Spec Role | Implementation in VietOrigin Export OS 3D |
| :--- | :--- | :--- |
| **`.well-known/`** | Agent Discovery Endpoint | Exposes `nsdeploy.json` and `nsdeploy-agent.json` with `allowed_peers` and `closed` peer policy metadata. |
| **`agent-manifest.json`** | Site Capability Manifest | Declares site identity, entry-point agent (`agency_coordinator`), `allowed_peers` (`https://chrisakiet-boop.github.io`), BYOK router, and registered `website_*` tools. |
| **`media_agency_os.hocon` / `.network.json`** | Multi-Agent Network Graph | Defines the hierarchical agent topology, `link_labels`, `grounding_rules`, `partner_rules`, and `cruse_rules`. |
| **`runtime/`** | Client-Side Agent Runtime | Zero-backend browser orchestration engine executing BYOK LLM calls and Consent-Card cross-site handoffs. |
| **`site-actions.js`** | Declarative `website_*` Actions | Implements live DOM and Three.js actions (`get_agency_state`, `focus_department`, `toggle_survival_mode`, `dispatch_mission`, `log_revenue`). |
| **`bridge/`** | Host–Agent Action Bridge | Connects the client-side runtime and partner cooperative portal safely via `bridge/action-bridge.html`. |

---

## Bring Your Own Key (BYOK)

- **Supported Providers**: Google Gemini, OpenAI, Anthropic, OpenRouter, and Mozilla Otari.
- **Client-Only Storage**: API keys remain strictly in your local browser and go directly to your chosen model provider.
- **Interactive Preview Without a Key**: Visitors can explore the full PBR 3D Dong Son headquarters, inspect all 7 sculpted humanoid AI desks, use the Export HUD, and open the linked VietCraft Co-op Portal without entering a key.

---

## Quick Start

### 1. Run Locally

```bash
git clone https://github.com/<your-username>/media-agency-os-agentic-web.git
cd media-agency-os-agentic-web
python3 -m http.server 3889
```

Open **`http://localhost:3889`** in any modern browser. (For cross-site testing with `VietCraft & OCOP Cooperative Portal`, use the `serve_site.mjs` two-terminal command above so CORS headers are enabled.)

### 2. Deploy Free to GitHub Pages (60 Seconds)

1. Push this repository to your GitHub account.
2. Open **Settings → Pages** → **Build and deployment** → **Source**: `Deploy from a branch`.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your live 3D Open Agentic Website is published at `https://<your-username>.github.io/<repo-name>/` for **$0/month**.

---

## Built For

Submitted to the **Open Agentic Web Challenge** hosted by **Cognizant** (announced at the World Economic Forum in Davos), advancing an open, interoperable web where Vietnamese craft villages and OCOP farmers trade directly with global markets at zero infrastructure cost.

---

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 Chris / VietOrigin Export OS 3D.
