# WALSH KANG — PORTFOLIO COPY SOURCE

> This is the single source of truth for all externally facing text on walshkang.com.
> Edit freely here. When ready, run the import to push changes into the data files.
>
> **Structural chrome** (mode labels like `01 // ENGINE`, bracket labels like `[ESC // MAP]`,
> coordinate readouts, etc.) is NOT included here — that lives in the components and stays fixed.
>
> **Case studies** (last-mile.md, gradeline.md, acerca.md) are separate files — edit those directly.

---

## SITE IDENTITY & SEO

These fields control the browser tab, Google Search results, LinkedIn/Twitter/Slack link previews,
and the structured data knowledge graph.

> Source: `index.html` lines 6–35

**Page Title:**
Walsh Kang — GTM Engineer & Product Strategist

**Meta Description:**
GTM Engineer & Product Strategist. I design go-to-market systems and value architecture for complex B2B products — shipped to 250+ users; reduced sales cycle by ~20%.

**Job Title (Schema.org):**
GTM Engineer & Product Strategist

---

## THESIS PANE (02 // THESIS)

The editorial strategy drawer. This is your "here's how I think" section.

> Source: `ThesisPane.tsx` (hardcoded headlines) + `blueprints.ts` (blueprint content)

**Thesis Headline:**
Engineering High-Friction GTM Systems for Institutional Scale

**Thesis Intro Paragraph:**
Enterprise software adoption fails not on technical capability, but on buying-center friction. When multiple institutional stakeholders—clinical directors, CFOs, cybersecurity auditors, and procurement committees—hold conflicting mandates, standard SaaS playbooks stall. The blueprints below document deterministic value architectures designed to align fragmented buying centers and convert technical utility into procurement-ready institutional contracts.

### Blueprint 01: Healthcare GTM

**Title:**
High-Friction B2B Healthcare GTM Architecture

**Problem:**
Digital health platforms often stall because they treat a hospital as a single buyer—ignoring the fragmented priorities of institutional stakeholders across clinical, IT, finance, and risk.

**Framework 01:**
Value Analysis Committee (VAC) mapping: distinct collateral and value propositions for clinical leadership (burnout reduction), patient risk management (compliance and liability), health IT (cybersecurity/SOC2), and CFOs (preventable cost mitigation).

**Framework 02:**
Value-based pricing design: pricing mechanics that map software utility directly to institutional savings—translating avoidable readmission costs into structured per-seat or per-patient SaaS value.

**Framework 03:**
Frictionless pilot deployment: integration strategies that enable immediate, device-agnostic, low-barrier launch options to bypass lengthy IT queues, with phased EHR/FHIR API integration.

**Proof Line:**
Mapped four buying-center personas and structured a phased pilot deployment across a 12-week institutional rollout design.

### Blueprint 02: Deep Tech Procurement

**Title:**
Deep Tech & Institutional Procurement Systems

**Problem:**
Advanced AI and research tools face high friction moving from individual end-user adoption to institutional procurement—blocked by fragmented ecosystems, authentication constraints, and misaligned value narratives.

**Framework 01:**
Ecosystem integration audit: mapping technical barriers to enterprise-wide utilization—fragmented university database ecosystems, SSO requirements, and proxy authentication for off-campus users.

**Framework 02:**
Persona value realization: GTM frameworks that align immediate utility for advanced end-users (researchers, PhDs) with cost-justification mandates of institutional buyers and procurement boards.

**Framework 03:**
Bottom-up to top-down conversion: structured adoption pathways that convert individual champions into procurement-ready business cases with quantified institutional ROI.

**Proof Line:**
Audited SSO and proxy authentication constraints across a multi-database research ecosystem to unblock institutional procurement for an AI research tool.

---

## DOSSIER PANE (03 // DOSSIER)

Career timeline, project summaries, skills, and contact.

> Source: `DossierPane.tsx` (hardcoded headlines) + `experience.ts` + `projects.ts` + `Skills.tsx`

**Dossier Headline:**
Institutional Career Timeline & Systems Inventory

**Dossier Intro:**
A continuous audit of enterprise GTM engagements, technical implementations, and strategic advisory roles across commercial banking, institutional healthcare, and artificial intelligence startups.

### Experience

#### NYU Stern

- **Role:** MBA Candidate
- **Date:** 2024 - 2026
- **Description:** Pursuing MBA with focus on Strategy and Entrepreneurship. Currently leading as VP across the Stern Technology Association, Asian Business Society, and Arts, Culture & Cuisine Club—building the strategic foundation for enterprise GTM work.

#### Julius Education

- **Role:** Spring GTM Intern
- **Date:** 2025
- **Description:** Designed the end-to-end go-to-market engine for an AI startup. Mapped institutional customer segments, engineered automated outbound pipeline systems, and optimized core website UX for high-intent B2B conversion.

#### Fiserv

- **Role:** Product Strategy MBA Intern
- **Date:** 2025
- **Description:** Developed a zero-to-one conversational AI tool utilized to accelerate the enterprise sales cycle—shipped to 250+ users and reduced sales cycle time by ~20%. Spearheaded technical architecture using advanced LLM models while aligning product output with B2B sales-enablement requirements.

#### Deloitte Consulting

- **Role:** Consultant
- **Date:** 2021 - 2024
- **Description:** Advised on large-scale M&A transactions and designed multi-year go-to-market strategies. Specialized in analyzing complex competitive landscapes, mapping enterprise market dynamics, and orchestrating cross-functional product-readiness playbooks. Co-led mixed reality collaboration software on Apple's VisionPro for M&A practitioners.

### Projects

#### last mile

- **Tier:** hero
- **Date:** 2024
- **Tagline:** Multi-API routing engine optimizing fragmented urban transportation data ecosystems.
- **Description:** A multi-API routing engine that unifies fragmented urban mobility data—combining bike-sharing, transit, and mapping APIs into a single route optimization layer. Demonstrates systems thinking for complex data integration at scale.
- **Outcomes:**
  - Saves 20+ minutes per commute by substituting walking with Citi Bike segments
  - Real-time station availability via GBFS integration
  - Natural language destination search powered by AI
- **GitHub:** https://github.com/walshkang/transit-spoke-navigator
- **Live URL:** /demo/transit-spoke
- **Video:** https://www.youtube.com/embed/n3zf-NORBD4

#### gradeline

- **Tier:** featured
- **Date:** 2026
- **Tagline:** Automating high-friction institutional workflows by translating manual overhead into a deterministic CLI engine.
- **Description:** A deterministic CLI that removes operational friction from a legacy institutional grading workflow—translating manual Brightspace overhead into structured LLM calls, annotated PDFs, and audit-ready grade artifacts. Built with human-in-the-loop review for edge cases.
- **Outcomes:**
  - Grades entire assignment batches in minutes with structured, schema-enforced Gemini calls.
  - Produces annotated PDFs plus Brightspace-ready CSVs, diagnostics, and review queues for every run.
  - Enforces a REVIEW_REQUIRED band when confidence drops, routing edge cases into a local review web app instead of silently assigning grades.
- **GitHub:** https://github.com/walshkang/sda-grader

#### acerca

- **Tier:** featured
- **Date:** 2026
- **Tagline:** Logic Over Magic — Building a Travel Planner That Earns Trust.
- **Description:** A travel planning architecture built on the premise that trust comes from predictability. Features frozen entity contracts, deterministic OSRM routing, human-in-the-loop AI verification gates, and compact day-grid scheduling across 130+ commits.
- **Outcomes:**
  - Enriches place entities once and freezes them in the database to guarantee zero data drift across sessions.
  - Verification gate pattern: AI proposes, human previews, system commits—keeping LLM output strictly advisory.
  - Replaced unstructured kanban with deterministic day-grid scheduling, reinforced by real transit vector overlays.
- **GitHub:** https://github.com/walshkang/acerca

### Skills

> Decide if this section earns its real estate. Currently reads like a resume keyword dump.
> Consider: what does this tell a visitor that the experience + projects don't already?

**Commercial & Value Architecture:**
Value-based pricing, TAM/SAM sizing, Multi-stakeholder alignment, Enterprise buying centers

**GTM & Distribution Systems:**
Friction optimization, Institutional GTM, Competitive positioning, Sales enablement

**Core Technical Foundations:**
Deterministic LLM workflows, API & ecosystem integrations, Python, React & TypeScript

### Contact Block

**Headline:**
Direct Inbound Communication Channels

**Subtitle:**
Open to Product Management, GTM Engineering, and Enterprise Strategy roles across NYC and remote environments.

**Email:** walsh.w.kang@gmail.com
**Resume:** /Walsh-Kang-Resume.pdf
**LinkedIn:** https://www.linkedin.com/in/walshkang
**GitHub:** https://github.com/walshkang

---

## DEPARTURE MATRIX (Telemetry Rows)

These are the rows in the Departure Matrix HUD on the map view, and also drive the map marker pins.

> Source: `telemetry.ts`

| ID | LINE | DESTINATION | STATUS | METRIC | MAP LABEL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| sys-01 | SYS-01 // LMILE | URBAN TRANSIT | DEPLOYED // 2024 | +20 MIN SAVED | GRAND CENTRAL MOBILITY |
| sys-02 | SYS-02 // GRADE | INSTITUTIONAL AI | ACTIVE // 2026 | < 5 MIN BATCH | NYU STERN WORKFLOW |
| exp-01 | EXP-01 // FISERV | ENTERPRISE SALES | SHIPPED // 2025 | -20% CYCLE | FISERV // 1 BROADWAY |
| exp-02 | EXP-02 // JULIUS | B2B CONVERSION | ACTIVE // 2025 | AUTO PIPELINE | JULIUS // FLATIRON |
| exp-03 | EXP-03 // DTT | M&A STRATEGY | CLOSED // 2024 | VISIONPRO APP | DELOITTE // 30 ROCK |
| gtm-01 | GTM-01 // VAC | HEALTHCARE GTM | VALIDATED | 12-WK PILOT | VAC // MED CORRIDOR |
| gtm-02 | GTM-02 // PROC | DEEP TECH PROC | VALIDATED | SSO / PROXY AUDIT | PROCUREMENT ECOSYSTEM |

---

## INSTITUTIONAL MAP NODES

The permanent crosshair markers pinned on the map canvas.

> Source: `telemetry.ts` (institutionalNodes)

| ID | Full Name | Callsign | Coordinates |
| :--- | :--- | :--- | :--- |
| node-nyu | New York University Stern School of Business | NYU STERN | -73.9965, 40.7291 |
| node-deloitte | Deloitte Consulting | DELOITTE | -73.9816, 40.7590 |
| node-fiserv | Fiserv | FISERV | -74.0148, 40.7048 |
| node-julius | Julius Education | JULIUS | -73.9897, 40.7410 |
