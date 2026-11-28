# Devpost Submission Kit — Open Agentic Web Challenge (Cognizant)

> **Ready to copy-paste** directly into `https://cognizant-agenticweb.devpost.com`.

---

## Project Name

Media Agency OS 3D — Open Agentic Web Edition

---

## Elevator Pitch *(196 characters — under 200-char limit)*

A $0/mo zero-backend 3D Open Agentic Website empowering emerging-market SMEs with a 7-agent AI studio, live website_* 3D actions, and Consent-Card cross-site linking to AKauto Saigon SME Portal.

---

## Inspiration

Across emerging markets like Vietnam, small and medium enterprises (SMEs) face an unfair AI divide: running a modern multi-department marketing, creative, and operations stack typically requires **$2,000+/month** in proprietary SaaS subscriptions and server-hosted chatbots that lock data in silos. Meanwhile, most websites remain static brochures designed only for human clicks—external AI agents cannot discover them, verify their live offerings, or collaborate across company boundaries.

Inspired by Cognizant's **Open Agentic Web** vision announced at the World Economic Forum in Davos, we built a real-world solution grounded in an active Ho Chi Minh City SME client, **AKauto Saigon** (`377 Tan Son & 34-36 Nguyen Huu Canh, HCMC`): *What if a 7-department AI Media Agency could run as a **$0/month** static 3D Open Agentic Website—and securely call across to a client SME's own Open Agentic Website via a browser Consent Card to read live 3M window film promotions, 990k A/C combos, and open service bays, then immediately mobilize its 3D studio?*

---

## What it does

**Media Agency OS 3D — Open Agentic Web Edition** is a browser-native **Open Agentic Website** (compliant with **Open Agentic Web MVP 0.3**) paired with a live linked partner site (**AKauto Saigon SME Portal**):

1. **Cross-Site Interoperability (2 Linked Open Agentic Websites)**: Our front agent (`agency_coordinator`) connects to **AKauto Saigon SME Portal** (`akauto_portal`) under a strict `closed` peer policy. When a visitor asks for AKauto's live 3M window film promos, 990k A/C evaporator endoscopy combo, or open service bays, the browser displays a zero-trust **Consent Card** (showing partner label, host, and first 140 characters of the request). Only after the visitor clicks **Allow** does the browser fetch the partner's public manifest and read live SME data—never leaking PII and respecting Decline/error states honestly.
2. **Interactive 3D Virtual Headquarters (`website_*` Actions)**: Built with Three.js in an Apple Liquid Glass studio aesthetic, the 3D office houses 7 active AI desks (`CEO Chris`, `BP1 Strategy`, `BP2 Finance`, `BP3 Production`, `BP4 Research`, `BP5 Secretary`, `BP6 Engineering`). Agents invoke `website_get_agency_state`, `website_focus_department`, `website_toggle_survival_mode`, `website_dispatch_mission`, and `website_log_revenue` (with irreversible-action confirmation dialogs) to fly the 3D camera, update live missions, and celebrate revenue bursts in real time.
3. **Social Good & Emerging-Market SME Impact ($0/mo Hosting)**: Replaces $2,000/mo SaaS lock-in with a 100% static MIT-licensed Open Agentic Web OS. Real SME revenue engines (`ENG-01`: AKauto 3M Window Film & 990k A/C Combo 100-Video Funnel, `ENG-02`: 6-Department AI Marketing Retainer for Local SMEs, `ENG-03`: Zero-Backend Open Agentic Web 3D Office Setup) demonstrate immediate commercial utility for local businesses in Southeast Asia.
4. **Zero-Backend & Bring Your Own Key (BYOK)**: Runs 100% client-side on GitHub Pages at **$0/month**. Visitors supply their own API key (**Google Gemini, OpenAI, Anthropic, OpenRouter, or Mozilla Otari**) locally in the browser—and can still explore the entire 3D office and Survival HUD without a key.

---

## How we built it

- **Open Agentic Web MVP 0.3 & Cross-Site Linking**: Authored `.well-known/nsdeploy.json`, `.well-known/nsdeploy-agent.json`, `agent-manifest.json`, and `media_agency_os.hocon` / `media_agency_os.network.json` with `allowed_peers`, `peer_policy.mode: "closed"`, `link_labels`, `grounding_rules`, and `partner_rules` (enforcing <140-char requests, zero PII transmission, and honest handling of Consent Card declines or partner errors).
- **Client-Side Runtime & Action Bridge (`runtime/`, `bridge/`, `site-actions.js`)**: Integrated the zero-backend browser orchestration runtime with declarative `website_*` actions, optimistic version checking (`expectedVersion`) for irreversible revenue logging, and a custom accessible confirmation modal.
- **3D Virtual Office & SME Command Center (`Three.js` + `app.js` + `office3d.js`)**: Built a responsive 3D agency floor with smooth camera choreography, 3 SME revenue engines, real-time Survival Mode HUD, and a quick-access Apple pill link to the live **AKauto Partner Site**.

---

## Challenges we ran into

- **Zero-Trust Cross-Site Orchestration in the Browser**: Coordinating two independent Open Agentic Websites (`localhost:3889` ↔ `127.0.0.1:3890`) required strict `allowed_peers` alignment, CORS-compliant serving, <140-character request discipline so visitors can audit every cross-site prompt on the Consent Card, and clean handling of Decline or offline partner states.
- **Synchronizing Multi-Agent Tool Calls with 3D Choreography**: Ensuring that after a cross-site call returns live AKauto Saigon SME data, the coordinator seamlessly triggers `website_focus_department` and `website_dispatch_mission` without blocking Three.js rendering or manual orbit controls.
- **Designing for Real Emerging-Market SME Constraints**: Grounding every metric, revenue engine, and mission in real HCMC SME workflows (like AKauto Saigon's 3M window film & 990k A/C combo) while keeping hosting cost strictly **$0/month**.

---

## Accomplishments that we're proud of

- **True 2-Site Open Agentic Web Interoperability**: Went beyond a single-site demo to ship two live, Consent-Card–linked Open Agentic Websites collaborating end-to-end in the browser.
- **Social Good Through Zero-Cost Infrastructure**: Proved an emerging-market SME or local agency can operate a 7-department 3D AI studio with **$0/month** in server costs, eliminating $2,000/mo SaaS lock-in.
- **Full MVP 0.3 Spec Fidelity**: Implemented `.well-known/` discovery, `agent-manifest.json`, `link_labels`, `partner_rules`, `runtime/`, `bridge/`, and `site-actions.js` with strict grounding and irreversible-action confirmation dialogs.

---

## What we learned

- **Consent Cards Build Trust for Cross-Site AI**: Showing visitors the exact partner host and request preview before any byte leaves the browser makes agent-to-agent web calls transparent and safe.
- **Zero-Backend BYOK Unlocks Emerging Markets**: Removing server hosting costs and SaaS subscriptions turns the Open Agentic Web into an equalizer for SMEs in Vietnam and across the Global South.
- **Spatial 3D Context Clarifies Multi-Agent Workflows**: Watching the camera fly from the cross-site Consent Card result straight to `BP1 Strategy` or `BP3 Production` makes multi-agent coordination immediately intuitive.

---

## What's next

- **Expanded Cross-Site SME Ecosystem**: Connect additional local SME partner portals (detailing suppliers, booking calendars, and print/media vendors) under the same `closed` peer policy.
- **Multi-Language SME Starter Kit**: Release Vietnamese, English, and Bahasa templates so Southeast Asian SMEs can fork and deploy their own $0/mo Open Agentic Website on GitHub Pages in 60 seconds.
- **Live Campaign Artifact Export**: Let `BP1 Strategy` and `BP3 Production` export structured video-funnel briefs and media plans directly from their 3D desks.

---

## Built With (Devpost Tags)

`threejs`, `javascript`, `open-agentic-web`, `neuro-san`, `byok`, `html5`, `github-pages`, `ai-agents`

---

## 90-Second Demo Video Script (Under 2-Minute Devpost Limit)

> **Recording Tip**: Capture your browser window at 1080p (16:9) with both sites running (`http://localhost:3889` and `http://127.0.0.1:3890`, or both live GitHub Pages HTTPS URLs). Total runtime: **90 seconds**.

| Time | Visual / Screen Action | English Narration | On-Screen Subtitle |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:15** | Open **Media Agency OS 3D**. Smooth orbital pan across the bright Apple-style 3D office showing all 7 AI desks (`CEO`, `BP1`–`BP6`), Survival HUD, and the top-bar **AKauto Partner Site ↗** pill. | "Small businesses in emerging markets shouldn't have to pay $2,000 a month for locked-in AI SaaS. Meet **Media Agency OS 3D**—a **$0-per-month**, zero-backend Open Agentic Website built on MVP 0.3." | **Media Agency OS 3D** ($0/mo Static • Three.js • Open Agentic Web MVP 0.3) |
| **0:15 – 0:30** | Briefly show `.well-known/nsdeploy.json`, `agent-manifest.json` (`allowed_peers` + `closed` peer policy), and open the linked **AKauto Saigon SME Portal** tab for 3 seconds to prove it is a second live Open Agentic Website. | "Our static site exposes `.well-known/` discovery, a 7-agent network, and a strict closed peer policy linked to a real Ho Chi Minh City SME portal: **AKauto Saigon**." | **2 Linked Open Agentic Websites:** Media Agency OS 3D ↔ AKauto Saigon SME Portal |
| **0:30 – 0:55** | Back in Media Agency OS 3D, click the first sample query: *"Ask AKauto Saigon SME Portal for their live 3M film promos and open service bays, then focus BP1 Strategy and dispatch a high-ROI campaign mission."* Pause 2 seconds on the **Consent Card** showing partner host and <140-char request, then click **Allow**. | "Watch real cross-site interoperability in action. Before a single byte leaves the browser, the **Consent Card** asks my permission to query AKauto Saigon. I click **Allow**—our coordinator reads live 3M window film promos, the 990k A/C combo, and open service bays directly from the partner site." | **Zero-Trust Consent Card:** Cross-Site Agent Call → Live AKauto Saigon SME Data |
| **0:55 – 0:75** | Watch the 3D camera automatically glide to **BP1 Strategy**, open its desk detail panel, and dispatch the new high-ROI campaign mission into the live mission checklist. Briefly flash the Survival HUD revenue engines (`ENG-01`–`ENG-03`). | "Using that live partner data, the coordinator fires `website_*` actions—flying the 3D camera straight to **BP1 Strategy** and dispatching a targeted campaign mission for AKauto's 100-video funnel, all running on the visitor's own BYOK key." | **Live `website_*` 3D Actions:** Auto-Focus BP1 Strategy + Mission Dispatched |
| **0:75 – 0:90** | Show the MIT-licensed GitHub repo and the 60-second GitHub Pages deploy URL banner. | "Zero servers, zero SaaS lock-in, and true cross-site AI collaboration for SMEs everywhere. Fork it and deploy free on GitHub Pages in 60 seconds. Thank you!" | **MIT Open Source • Empowering SMEs at $0/mo on GitHub Pages** |
