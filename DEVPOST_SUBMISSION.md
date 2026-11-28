# Devpost Submission Kit — Open Agentic Web Challenge (Cognizant)

> **Ready to copy-paste** directly into `https://cognizant-agenticweb.devpost.com`.

---

## Project Name

Media Agency OS 3D — Open Agentic Web Edition

---

## Elevator Pitch *(183 characters — under 200-char limit)*

A zero-backend 3D Open Agentic Website turning a 7-agent Media Agency into an interactive Three.js office where visitors and AI agents collaborate via BYOK and live website_* actions.

---

## Inspiration

The web was built for human eyeballs, not autonomous collaboration. When a prospective client visits a digital agency's website today, they are met with static case studies and a "Contact Us" form—waiting days for a human to assemble a strategy, budget, and creative direction. Meanwhile, most AI-enabled websites lock intelligence behind closed, server-hosted chatbots that external AI agents cannot discover, inspect, or drive.

Inspired by Cognizant's **Open Agentic Web** vision announced at the World Economic Forum in Davos, we asked: *What if an entire 6-department Media Agency could be published as a single, zero-backend, Open Agentic Website—one that both humans and external AI agents can walk into, inspect in 3D, and operate in real time?*

---

## What it does

**Media Agency OS 3D — Open Agentic Web Edition** transforms a full-service Media Agency into a live, browser-native **Open Agentic Website** compliant with **Open Agentic Web MVP 0.3**:

1. **Interactive 3D Virtual Headquarters**: Built with Three.js, visitors explore a real-time 3D agency floor housing 7 active agent workstations: `CEO Coordinator` plus 6 specialized departments (`BP1 Strategy`, `BP2 Finance`, `BP3 Production`, `BP4 Research`, `BP5 Secretary`, and `BP6 Engineering`).
2. **Standardized Agent Discovery & Multi-Agent Network**: Exposes `.well-known/`, `agent-manifest.json`, and a Neuro-SAN–compatible `media_agency_os.network.json` graph so both our embedded runtime and external agent browsers (such as Mozilla Otari) can immediately understand the agency's capabilities and organizational hierarchy.
3. **Live `website_*` Action Execution**: When a visitor or external agent asks for a campaign plan, budget breakdown, or department briefing, the `CEO Coordinator` routes tasks to the relevant departments and invokes live `website_*` actions (`site-actions.js` via `bridge/`)—gliding the 3D camera to the active department desk, illuminating its station, and updating the live HUD state in real time.
4. **Zero-Backend & Bring Your Own Key (BYOK)**: Runs 100% client-side as a static site (hostable for free on GitHub Pages). Users bring their own API key from **Google Gemini, OpenAI, Anthropic, OpenRouter, or Mozilla Otari**, keeping credentials local to the browser with zero server costs or vendor lock-in.

---

## How we built it

- **Open Agentic Web MVP 0.3 Layer**: Authored `.well-known/` discovery metadata, `agent-manifest.json`, and `media_agency_os.network.json` to declare our 7-agent hierarchy, tool schemas, and `website_*` action contracts.
- **Client-Side Runtime & Bridge (`runtime/`, `bridge/`, `site-actions.js`)**: Built a lightweight, zero-dependency JavaScript orchestration runtime that parses the multi-agent network graph in the browser, supports pluggable BYOK LLM adapters (Gemini, OpenAI, Anthropic, OpenRouter, Mozilla Otari), and bridges structured tool calls safely to the 3D scene and DOM.
- **3D Virtual Office (`Three.js` + HTML5/CSS3)**: Crafted a responsive, interactive 3D agency environment with department zones, smooth camera choreography, ambient status indicators, and an integrated Agent Command HUD—requiring no bundler or build step so anyone can run it locally with `python3 -m http.server 8080` or deploy it to GitHub Pages in 60 seconds.

---

## Challenges we ran into

- **Zero-Backend Multi-Agent Orchestration**: Coordinating a 7-agent hierarchy (`CEO Coordinator` delegating to `BP1`–`BP6`) entirely inside the browser without a Python/Node backend required careful state management, clean message passing, and resilient JSON parsing across heterogeneous BYOK providers.
- **Synchronizing Agent Reasoning with 3D Visual Feedback**: Making sure every `website_*` tool invocation smoothly animates the Three.js camera and highlights the exact department without blocking the UI thread or breaking manual orbit controls.
- **Cross-Provider BYOK Normalization**: Harmonizing tool-calling formats and browser CORS behavior across Gemini, OpenAI, Anthropic, OpenRouter, and Mozilla Otari while keeping the codebase transparent, auditable, and strictly static.

---

## Accomplishments that we're proud of

- **True Zero-Infrastructure Agentic Web**: Proved that a rich, multi-agent, 3D Open Agentic Website needs **$0 in server infrastructure**—anyone can fork the repo and publish a live agentic headquarters on GitHub Pages in under a minute.
- **End-to-End MVP 0.3 Spec Fidelity**: Implemented the full discovery-to-action loop (`.well-known/` → `agent-manifest.json` → `media_agency_os.network.json` → `runtime/` → `bridge/` → `site-actions.js`) rather than a mocked demo.
- **Spatial AI Collaboration**: Replaced the generic chatbox with a living 3D agency where you can literally *see* which department is working on your brief as agents call `website_*` actions.

---

## What we learned

- **Declarative Action Bridges Unlock the Agentic Web**: Separating site capabilities (`site-actions.js`) from model orchestration (`runtime/`) makes a website instantly operable by both human visitors and external AI agents.
- **BYOK Democratizes Agentic Hosting**: Shifting inference to user-supplied keys removes the biggest barrier preventing small businesses and creators from publishing Open Agentic Websites.
- **Spatial Context Makes Multi-Agent Systems Intuitive**: Showing `CEO Coordinator` hand off tasks to Strategy, Finance, and Production in a 3D office immediately clarifies how a multi-agent network thinks.

---

## What's next

- **Expanded `website_*` Action Catalog**: Add live artifact export (campaign briefs, budget CSVs, storyboards) directly from department desks in the 3D office.
- **Cross-Site Agent-to-Agent (A2A) Delegation**: Allow external client agents to negotiate briefs, pull structured quotes from `BP2 Finance`, and hand off creative specs to external production tools over Open Agentic Web standards.
- **Template Ecosystem**: Package Media Agency OS 3D as a reusable open-source starter kit so studios, startups, and consulting firms can spin up their own 3D Open Agentic Website on GitHub Pages.

---

## Built With (Devpost Tags)

`threejs`, `javascript`, `open-agentic-web`, `neuro-san`, `byok`, `html5`, `github-pages`, `ai-agents`

---

## 90-Second Demo Video Script (Under 2-Minute Devpost Limit)

> **Recording Tip**: Capture your browser window at 1080p (16:9), hide unnecessary bookmarks, and keep narration crisp and energetic. Total runtime: **90 seconds**.

| Time | Visual / Screen Action | English Narration | On-Screen Subtitle |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:15** | Open the live GitHub Pages URL. Smooth orbital pan across the lit 3D Media Agency OS office showing the 7 department workstations (`CEO`, `BP1`–`BP6`). | "Today's websites are static brochures built only for clicks. Meet **Media Agency OS 3D**—a zero-backend, Open Agentic Website built on the Open Agentic Web MVP 0.3 specification." | **Media Agency OS 3D — Open Agentic Web Edition** (Zero-Backend • Three.js • MVP 0.3) |
| **0:15 – 0:35** | Open DevTools or quick tab view highlighting `.well-known/`, `agent-manifest.json`, and `media_agency_os.network.json`. Then highlight the 7-agent network panel in the UI. | "Under the hood, our static site exposes `.well-known/` discovery metadata, `agent-manifest.json`, and a 7-agent Neuro-SAN–style network: a CEO Coordinator orchestrating Strategy, Finance, Production, Research, Secretary, and Engineering." | **Standardized Discovery:** `.well-known/` + `agent-manifest.json` + 7-Agent Network Graph |
| **0:35 – 0:60** | Open the BYOK settings panel (show provider selector: Gemini, OpenAI, Anthropic, OpenRouter, Mozilla Otari—key masked). Submit a prompt: *"Focus on BP1 Strategy and draft a launch campaign brief, then check budget with BP2 Finance."* Watch the 3D camera glide smoothly to BP1 Strategy, highlight the desk, and trigger `website_*` action logs before shifting to BP2 Finance. | "There's no paid backend server. Visitors or external agents bring their own API key—Gemini, OpenAI, Anthropic, OpenRouter, or Mozilla Otari. When I ask for a launch campaign and budget check, the CEO Coordinator delegates across departments and fires live `website_*` actions—moving the 3D camera directly to Strategy and Finance in real time." | **BYOK + Live `website_*` Actions:** Agents control the 3D office directly in the browser |
| **0:60 – 0:75** | Briefly show `site-actions.js` / `bridge/` action telemetry confirming structured JSON tool execution, then click back to the full 3D headquarters overview. | "Every action flows through our declarative `site-actions.js` and `bridge/` layer, making the entire 3D agency operable by both humans and autonomous web agents." | **Open Action Bridge:** `runtime/` → `bridge/` → `site-actions.js` |
| **0:75 – 0:90** | Show the GitHub repository with MIT License, the single command `python3 -m http.server 8080`, and the live GitHub Pages URL banner. | "Fork it, deploy it free on GitHub Pages in sixty seconds, and turn any business into an Open Agentic Website. Thank you for watching!" | **MIT Open Source • Deploy Free on GitHub Pages in 60s** |
