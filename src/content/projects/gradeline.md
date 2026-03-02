# GradeLine: Orchestrating a Deterministic GenAI CLI Workflow

## I. The Post-Syntax Era: Vibe Coding at Scale

Software development is shifting from syntax authoring to orchestration. GradeLine was built in this new **post-syntax** model: instead of hand-writing most of the code, the work focused on system design, contracts, and workflow state.

In 4 days (18 commits, Feb 25–28 2026), GradeLine — an automated PDF grading pipeline for Brightspace — went from idea to a production-grade CLI with a local review web app. The “coding” was largely prompt engineering, determinism work, and making sure each stage of the workflow had a clear contract.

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

They represent models critiquing and revising each other’s designs, with git diffs capturing the reasoning. Planning isn’t throwaway chat; it is versioned side-by-side with the code it governs.

The result was a dual-config architecture:

- **YAML rubrics** for grading logic (`configs/assignment1.yaml`, `configs/a2.yaml`).
- **TOML workflow profiles** (`configs/workflow_profile.example.toml`) for runtime state.

## III. Enforcing Determinism in a Probabilistic Workflow

Academic grading workflows need **rigid, structured outputs**. Freeform model responses would make the pipeline brittle.

GradeLine enforces determinism with:

- **Frozen dataclass contracts** like `QuestionRubric`, `RubricConfig`, `QuestionResult`, `GradeResult` (all `@dataclass(frozen=True)`).
- A strict **`response_schema`** that forces Gemini to return JSON shaped to those dataclasses — no regex parsing, no best-effort heuristics.

The project evolved through three grading modes in ~40 hours:

1. **Legacy mode**: OCR → text extraction → Gemini grading in separate passes.
2. **Unified mode**: A single structured Gemini call for grading + coordinate location, eliminating an entire intermediate step.
3. **Agent mode**: External CLI agents (`gemini`, `codex`, `claude`) for multi-step reasoning on complex or handwritten submissions.

Each mode emerged from testing the previous one against real submissions, not from an upfront grand design.

### The Trust Pipeline

The commit `CLI trust signals + two-tier feedback tests` is the determinism centerpiece. It introduced:

- `StageTiming` and `SubmissionTelemetry` dataclasses for per-stage latency and diagnostics.
- A deterministic trust rationale builder that computes a trust score from band distribution, verdict mix, threshold deltas, and low-confidence counts.
- A `REVIEW_REQUIRED` band: if any question’s confidence drops below threshold, the submission is **routed into a review queue** instead of silently receiving a grade.

The same commit shipped **112 tests (30 new)** covering normalization, annotation behavior (e.g., `short_reason` vs `detail_reason`), and backward-compatibility for the review API.

Feedback is deliberately two-tier:

- `short_reason` appears on the annotated PDF the student sees.
- `detail_reason` only appears in the review interface for instructors.

Tests enforce that `detail_reason` never leaks onto the PDF — the PDF is a deterministic artifact, while the web UI is a diagnostic workspace.

## IV. The CLI as Universal Orchestration Layer

GradeLine’s thesis: **the CLI is the deterministic interface that everything else composes around.**

Every tool in the stack — Gemini API, Copilot, Cursor, and the agent-mode grading backends — is orchestrated through a CLI:

- Agents already “speak” CLI. A CLI-first pipeline can swap or chain agents (`--grading-mode agent --agent-type gemini|codex|claude`) without changing the data flow.
- State is file-system state. Profiles are TOML; rubrics are YAML; outputs are annotated PDFs and CSVs in a mirrored directory tree.
- Reproducibility is a flag. `./gradeline regrade --profile a2 --student-filter "Kevin Swift"` deterministically clears cache, re-runs grading, and relaunches the review server.

Every run produces:

- `grading_diagnostics.json`
- `grading_audit.csv`
- `review_queue.csv`
- `review_events.jsonl`

The CLI doesn’t just run the pipeline; it **enforces artifact generation** as part of the contract.

## V. UX as a Forcing Function

Vibe coding is often associated with ugly prototypes. GradeLine’s commit history tells the opposite story: **a third of the commits are UX-focused.**

Highlights:

- Rich-powered interactive prompts with arrow-key selection, color-coded band names, and progress bars.
- A `./gradeline` shell wrapper, interactive profile picker, and human-friendly band names (Check+, Check, Check−).
- InquirerPy-powered fuzzy menus, back navigation, and an `AbortToMenu` flow.
- A `GRADELINE_PLAIN` env var for CI-safe, deterministic output.

The grading pipeline itself stabilized by Day 1. Days 2–4 focused on CLI ergonomics, trust summaries, and polishing the local review web app — because in high-stakes grading, **trust signals are part of the product.**

## VI. Strategic Implications

GradeLine was shipped by a single operator — an MBA student, not a traditional software engineer — in four days, with ~20 Python files and 112 tests. The codebase is 90% Python, with a lightweight JS/CSS/HTML review frontend. No hand-authored code was committed; everything passed through agents.

The broader lesson:

- The bottleneck has moved from implementation to **workflow design, API economics, and structured contracts**.
- Deterministic CLI tooling is a moat: teams that can quickly build audit-ready, agent-orchestrated CLIs will outpace traditional development cycles.
- In domains like academic evaluation and compliance, **determinism and auditability are the product**. The raw grading call is a commodity; trust, reproducibility, and human-in-the-loop review are the differentiators.

