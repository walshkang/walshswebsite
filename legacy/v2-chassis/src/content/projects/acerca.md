# Acerca: Logic Over Magic — Building a Travel Planner That Earns Trust

## I. Three Projects, One Thread

- Last Mile: six abandoned repos, vague prompts, learning that "slow is fast." GradeLine: frozen contracts, multi-model cross-examination, 112 tests in four days. Acerca is what happens when you apply those lessons to something ambitious — a full travel planner, 130+ commits over two months, five completed phases.
- The thread connecting all three: **the most important skill in building with AI isn't prompting. It's knowing what to make deterministic.** Trust comes from predictability. New capabilities come from knowing exactly where to relax it.

## II. The Commit Log as a Story

- The repo tells a story in its commits. It doesn't start with code — it starts with planning artifacts: `AGENTS.md`, `VIBE_PLAYBOOK.md`, `CONTEXT.md`, a rationale-checking script. Before a single feature was built, the project had rules for how agents and humans would work together.
- Phase 1 (Jan 26–30): foundation — schema, enrichment pipeline (Google Places → Wikipedia/Wikidata → one-time LLM normalization), discovery omnibox, lists, Playwright smoke tests. ~40 commits in five days.
- Phase 2 (Feb 1–11): interactive planner — deterministic local search contract, transit overlays, tag filtering, drawer-based planner MVP, desktop DnD, open-now timezone logic, seeded E2E suite.
- Phase 3 (Feb 24–Mar 26): the big pivots — deterministic routing (OSRM), AI discovery with approval gates, the UX pivot from a single shell to two journeys (Explore/Plan), kanban → compact day grid, paper-style desktop UI, import/export with verification gates, multi-user collaboration, visual polish. Every feature commit paired with a learning report — 196 total.
- The cadence: plan → build → report → plan. Not waterfall. Not chaos. Escalating commitment, with pauses to align before each new phase.

## III. Enrich Once, Read Forever

- The core contract: when a place enters the system (Google Maps link → Places API resolution → Wikipedia/Wikidata enrichment → one-time LLM tag normalization), it gets frozen in the database. Every future query reads from that frozen record.
- Why this matters: no re-analysis, no drift, no "why did this place's category change between sessions?" Users build trust when data stays stable.
- Same principle as GradeLine's frozen dataclasses — but applied to a live, multi-user app with persistent state.
- The LLM does exactly one thing: normalize tags (vibe, energy level) into a strict taxonomy that matches UI icon sets. That's it. It never runs again on that place.

## IV. Where AI Lives and Where It Doesn't

- **AI does:** tag normalization at ingestion (once), discovery suggestions (optional, behind a preview/approve gate), import row generation (through the same preview → commit pipeline as CSV imports)
- **AI doesn't:** filtering (deterministic AND/OR JSON → SQL translation), routing (OSRM adapter, real distances), scheduling (drag-and-drop grid with `day_index`), timezone logic (lat/lng → timezone at ingest, deterministic forever after), map rendering, collaboration sync
- The verification gate pattern: AI proposes, human previews, system commits. Nothing from an LLM touches the database without explicit approval. This is the inverse of most "AI-powered" apps — AI is the suggestion layer, not the decision layer.
- The import system makes this concrete: whether rows come from a CSV file or an LLM, they enter the same preview → resolve → enrich → commit pipeline. The AI output is just another input format. Trust comes from the pipeline, not the source.

## V. Determinism as a Design Language

- The two-journey architecture (Explore / Plan) isn't just a UX decision — it's a trust architecture. Explore mode is where fuzzy, AI-assisted discovery lives: search, suggestions, ghost markers, inspector cards. Plan mode is where everything is deterministic: calendar grids, drag-and-drop, concrete dates, real travel times.
- The UX pivot (commits `de4dc36` through `f7f464e`) — from a single shell to two distinct journeys — was driven by this insight. Discovery and planning have different trust requirements. Mixing them in one interface muddied both.
- "Map as Interface" = the map is the source of truth. Only approved, pinned places exist in the system. This is a forcing function against hallucination: if it's not on the map, it's not real.
- The kanban → day grid pivot (`5607fc8`) happened because the kanban felt loose — too much ambiguity about when things would happen. The compact day grid made scheduling concrete and visual. Determinism in the UI reinforces determinism in the data.

## VI. 196 Learning Reports: The Audit Trail

- Every commit generates a learning report — what changed, file stats, decisions, best practices, next steps. 196 reports over two months.
- This is GradeLine's audit trail principle (`grading_diagnostics.json`, `grading_audit.csv`) applied to the development process itself. The repo doesn't just contain the code; it contains the reasoning.
- Working with Claude Code for planning and architecture, Cursor Composer for implementation — the "get a second opinion" lesson from Last Mile, now operationalized as a deliberate workflow. Different tools for different cognitive modes.
- The reports forced reflection at every step. You can't write "what changed" without understanding what you just did. This slowed individual commits but made phase transitions smoother — the planning docs for each new phase could reference what actually happened, not what was supposed to happen.

## VII. Unlocking Capabilities Because of Determinism

- Counterintuitive: being strict about where AI lives actually unlocks more ambitious AI features.
- Import/export with AI-generated rows works because it goes through the same deterministic pipeline as CSV imports. No special case. No "AI mode." Just another input.
- Discovery suggestions are useful because they don't auto-commit. Users explore more freely when they know nothing changes without their approval.
- Multi-user collaboration is possible because the database is the single source of truth — no client-side AI inference that could diverge between users. Determinism at the data layer makes multiplayer safe.
- The transit layer migration (`fa3518a`) — replacing satellite imagery with vector transit tiles — was a pure determinism play. Real transit lines, rendered from real data, at the right zoom levels. No AI involved. But it makes the AI discovery suggestions more useful because users can see how a suggested place connects to transit.

## VIII. The Progression: "Fix This Error" → System Design

- Last Mile: "please fix this error," copy-pasting prompts across seven tools, learning that vague wants don't produce real UI. The lesson: slow is fast.
- GradeLine: frozen contracts, CLI as orchestration layer, multi-model cross-examination. Four days, 112 tests. The lesson: determinism is the product.
- Acerca: 130+ commits, five phases, 196 learning reports, E2E test suite, two-journey architecture, multi-user collaboration. The lesson: trust compounds. Each deterministic contract you establish makes the next feature safer to build — with or without AI.
- The bottleneck was never "can the AI write this code." It was always "do I know what this system should guarantee?" Determinism isn't anti-AI. It's the precondition for responsible AI.

## IX. Trust is the Product

- In travel planning (like academic grading), users need to trust the output. Nobody wants an itinerary that silently reshuffles. Nobody wants a filter that returns different results on refresh. Nobody wants a shared trip where collaborators see different data.
- Build the deterministic foundation first. Layer AI where it genuinely adds value. Put gates between AI output and persistent state. Make the audit trail automatic.
- The moat isn't "we use AI." The moat is "we use AI where it matters, and you can trust everything else."
