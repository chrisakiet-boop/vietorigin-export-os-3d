# Media Agency OS 3D — Open Agentic Web Edition

[![Open Agentic Web](https://img.shields.io/badge/Open_Agentic_Web-MVP_0.3-0066FF?style=for-the-badge)](https://cognizant-agenticweb.devpost.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)
[![Three.js](https://img.shields.io/badge/Three.js-3D_Virtual_Office-000000?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Architecture](https://img.shields.io/badge/Architecture-Zero--Backend_Static_Site-8B5CF6?style=for-the-badge)](#quick-start)
[![BYOK](https://img.shields.io/badge/Auth-BYOK_(Gemini_|_OpenAI_|_Anthropic_|_OpenRouter_|_Otari)-F59E0B?style=for-the-badge)](#bring-your-own-key-byok)

> **Turn a 6-department Media Agency into a living, 3D Open Agentic Website.**  
> 100% client-side in the browser. Zero backend servers. Native **Open Agentic Web MVP 0.3** compliance. Real-time `website_*` actions driving a Three.js virtual headquarters.

---

## Why Media Agency OS 3D?

Most websites today are passive brochures designed only for human clicks. Even "AI-powered" sites typically bolt on an isolated chat widget backed by expensive proprietary servers that external agents cannot discover or orchestrate.

**Media Agency OS 3D — Open Agentic Web Edition** reimagines an entire creative & growth agency as an **open, machine-readable, interactive 3D Agentic Website**:

- **7-Agent Organizational Network**: A `CEO Coordinator` orchestrating 6 specialized departments (`BP1 Strategy`, `BP2 Finance`, `BP3 Production`, `BP4 Research`, `BP5 Secretary`, `BP6 Engineering`) modeled in a Neuro-SAN–compatible multi-agent network (`media_agency_os.network.json`).
- **100% Zero-Backend Static Architecture**: Runs entirely in the browser via HTML5, ES Modules, and Three.js. Host it on GitHub Pages, Cloudflare Pages, or any static host for **$0/month**.
- **Bring Your Own Key (BYOK)**: Visitors and external AI agents supply their own API keys (**Google Gemini**, **OpenAI**, **Anthropic**, **OpenRouter**, or **Mozilla Otari**) directly in the browser. Keys never touch a third-party proxy server.
- **Live `website_*` Action Bridge**: Conversations are not just text. Agents directly invoke standardized `website_*` actions through `site-actions.js` and `bridge/` to move the 3D camera across departments, spotlight active workstations, inspect live agency briefs, and trigger real-time visual state changes inside the 3D office.

---

## Multi-Agent Agency Architecture

| Agent Node | Department | Core Responsibility |
| :--- | :--- | :--- |
| **`CEO Coordinator`** | Executive Front Desk | Entry-point router; decomposes client goals, delegates across departments, and synthesizes executive deliverables. |
| **`BP1 Strategy`** | Planning & Growth | Campaign architecture, GTM roadmaps, channel allocation, and creative positioning. |
| **`BP2 Finance`** | Budgets & ROI | Media spend modeling, unit economics, margin guardrails, and client invoicing estimates. |
| **`BP3 Production`** | Creative & Design | Visual direction, ad concepts, copywriting, storyboards, and brand-safe asset specs. |
| **`BP4 Research`** | Market Intelligence | Audience insights, competitor teardowns, trend synthesis, and data verification. |
| **`BP5 Secretary`** | Operations & Comms | Executive summaries, meeting notes, deliverable checklists, and cross-team handoffs. |
| **`BP6 Engineering`** | Interactive & Web | 3D web experiences, Open Agentic Web runtime integration, action bridges, and deployment. |

---

## Open Agentic Web MVP 0.3 Specification Compliance

This repository implements the core discovery, network, runtime, and action-bridge primitives of the **Open Agentic Web MVP 0.3** specification:

| Artifact / Directory | Spec Role | Implementation in Media Agency OS 3D |
| :--- | :--- | :--- |
| **`.well-known/`** | Agent Discovery Endpoint | Exposes standardized well-known discovery metadata so external browsers, crawlers, and autonomous agents can automatically locate the site's manifest and capabilities. |
| **`agent-manifest.json`** | Site Capability Manifest | Declares the site identity, supported Open Agentic Web MVP 0.3 protocol version, entry-point agent (`CEO Coordinator`), BYOK provider compatibility, and registered `website_*` tools. |
| **`media_agency_os.network.json`** | Multi-Agent Network Graph | Defines the hierarchical Neuro-SAN–style agent topology connecting `CEO Coordinator` to `BP1`–`BP6`, including each department's system instructions, routing boundaries, and callable actions. |
| **`runtime/`** | Client-Side Agent Runtime | Zero-backend browser orchestration engine that loads the network graph, manages multi-turn agent delegation, and executes BYOK LLM calls directly from the client. |
| **`site-actions.js`** | Declarative `website_*` Actions | Implements the live DOM and Three.js scene actions (`website_*`) that allow agents to navigate the 3D office, focus department desks, update HUD panels, and inspect agency state. |
| **`bridge/`** | Host–Agent Action Bridge | Connects the client-side runtime and external agent clients (such as Mozilla Otari or browser extensions) to `site-actions.js` with structured JSON request/response validation. |

---

## Bring Your Own Key (BYOK)

Media Agency OS 3D is designed for privacy-first, zero-infrastructure adoption:

- **Supported Providers**: Google Gemini, OpenAI, Anthropic, OpenRouter, and Mozilla Otari.
- **Client-Only Storage**: API keys remain strictly in your local browser session/storage and are sent directly from your browser to your chosen model provider.
- **Interactive Preview Without a Key**: Even before entering an API key, visitors can explore the full 3D Three.js headquarters, inspect department stations, and preview the Open Agentic Web manifest and network graph.

---

## Quick Start

### 1. Run Locally (Single Command)

No `npm install`, no build step, no Docker container required. Clone the repository and serve it with Python's built-in HTTP server:

```bash
git clone https://github.com/<your-username>/media-agency-os-agentic-web.git
cd media-agency-os-agentic-web
python3 -m http.server 8080
```

Open **`http://localhost:8080`** in any modern browser.

### 2. Deploy Free to GitHub Pages (60 Seconds)

1. Fork or push this repository to your GitHub account.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Within ~60 seconds, your live 3D Open Agentic Website is published at:
   ```text
   https://<your-username>.github.io/<repo-name>/
   ```

---

## Built For

Submitted to the **Open Agentic Web Challenge** hosted by **Cognizant** (announced at the World Economic Forum in Davos), advancing the vision of an open, interoperable web where every website can collaborate directly with both humans and AI agents.

---

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 Chris / Media Agency OS.
