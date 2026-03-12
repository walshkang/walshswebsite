# GradeLine: Orchestrating a Deterministic GenAI CLI Workflow

## I. The Post-Syntax Era: Vibe Coding at Scale

Instead of hand-writing most of the code, I got to focus on solving my problem -- grading a huge stack of statistics assignments. The 'coding' work focused instead on system design, contracts, and workflow state rather than tweaking lines of code to prevent run errors. I got to ensure that the workflow I wanted to build for PDF markups was clear for anyone to follow, human or agent. 

## II. Multi-Model Cross-Examination for Architectural Integrity

GradeLine was architected using **multiple frontier models that audited each other**:

- **ChatGPT** handled reasoning, early architecture, and state machine design for the CLI workflow (`workflow_cli.py`, `workflow_detect.py`, `discovery.py`).
- **Gemini** audited the design for API efficiency and cost control, leading to:
  - Context caching for static grading rubrics (`gemini_client.py`, the largest file in the repo).
  - Local SQLite caching to avoid redundant token usage.
- **GitHub Copilot** co-authored major implementation commits (UI refresh, TUI polish, trust signals, README).
- **Cursor** handled late-stage UX polish, including CLI ergonomics and review app tweaks.

Two early commits live in the repo as **planning artifacts**, not code:

- `Plan CLI onboarding prompts`
- `Critique and redraft quickstart plan`

They represent models critiquing and revising each other’s designs, with git diffs capturing the reasoning. I wanted to ensure that the planning artifacts I was creating were seen as living documents so that I could quickly onboard new models as needed.

The result was a dual-config architecture:

- **YAML rubrics** for grading logic (`configs/assignment1.yaml`, `configs/a2.yaml`).
- **TOML workflow profiles** (`configs/workflow_profile.example.toml`) for runtime state.

## III. Enforcing Determinism in a Probabilistic Workflow

Academic grading workflows need **rigid, structured outputs**. Freeform model responses would make the pipeline brittle.

GradeLine enforces determinism with:

- **Frozen dataclass contracts** like `QuestionRubric`, `RubricConfig`, `QuestionResult`, `GradeResult` (all `@dataclass(frozen=True)`).
- A strict **`response_schema`** that forces Gemini (or another genAI API) to return JSON shaped to those dataclasses — no regex parsing, no best-effort heuristics.

The project evolved through three grading modes in ~40 hours:

1. **Legacy mode**: OCR → text extraction → Gemini grading in separate passes.
2. **Unified mode**: A single structured Gemini call for grading + coordinate location, eliminating an entire intermediate step.
3. **Agent mode**: External CLI agents (`gemini`, `codex`, `claude`) for multi-step reasoning on complex or handwritten submissions. If I'm already using AI agents in the CLI, why not use them within this CLI tool?

Each mode emerged from testing the previous one against real submissions, not from an upfront grand design.

## IV. The CLI as Universal Orchestration Layer

GradeLine’s thesis: **the CLI is the deterministic interface that everything else composes around.**

Every tool in the stack — Gemini API, Copilot, Cursor, and the agent-mode grading backends — is orchestrated through a CLI:

- Agents already “speak” CLI. A CLI-first pipeline can swap or chain agents (`--grading-mode agent --agent-type gemini|codex|claude`) without changing the data flow.
- State is file-system state. Profiles are TOML; rubrics are YAML; outputs are annotated PDFs and CSVs in a mirrored directory tree.
- Reproducibility is a flag. `./gradeline regrade --profile a2 --student-filter "John Doe"` deterministically clears cache, re-runs grading, and relaunches the review server.

Every run produces:

- `grading_diagnostics.json`
- `grading_audit.csv`
- `review_queue.csv`
- `review_events.jsonl`

## V. UX as a Forcing Function

When I asked GitHub Copilot to summarize the commit history, I was surprised to see that within GradeLine’s commit history, **a third of the commits were UX-focused.** Usability matters more than ever now that producing code is cheap and easy. 

Highlights:

- Rich-powered interactive prompts with arrow-key selection, color-coded band names, and progress bars.
- A `./gradeline` shell wrapper, interactive profile picker, and human-friendly band names (Check+, Check, Check−).
- InquirerPy-powered fuzzy menus, back navigation, and an `AbortToMenu` flow.
- A `GRADELINE_PLAIN` env var for CI-safe, deterministic output.

## VI. Strategic Implications

I created GradeLine in four days, with ~20 Python files and 112 tests. The codebase is 90% Python, with a lightweight JS/CSS/HTML review frontend. No hand-authored code was committed; everything passed through agents.

The broader lesson:

- The bottleneck has moved from implementation to **workflow design, API economics, and structured contracts**.
- Deterministic CLI tooling is a moat: teams that can quickly build audit-ready, agent-orchestrated CLIs will outpace traditional development cycles.
- In domains like academic evaluation and compliance, **determinism and auditability are the product**. 
- Trust, reproducibility, and human-in-the-loop review are differentiators when working with non-deterministic thinkers like humans -- or agents.

