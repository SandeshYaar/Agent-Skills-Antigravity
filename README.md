<!-- SEO_HERO:START -->
# Addy's Agent Skills for Google Antigravity

<p align="center">
  <a href="https://github.com/addyosmani/agent-skills"><img src="https://img.shields.io/badge/Upstream-addyosmani%2Fagent--skills-0f172a?logo=github" alt="Upstream Repository" /></a>
  <img src="https://img.shields.io/badge/Google_Antigravity-Free_Plugin-22d3ee" alt="Google Antigravity Free Plugin" />
  <img src="https://img.shields.io/badge/Skills-26-10b981" alt="Skills Count" />
  <img src="https://img.shields.io/badge/Subagents-5-a855f7" alt="Subagents Count" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License" />
  <img src="https://img.shields.io/badge/Version-v0.6.22-6366f1" alt="Version" />
</p>

<p align="center">
  <img src="./assets/demo.gif" alt="Addy's Agent Skills for Google Antigravity — animated explainer demo" width="100%" />
</p>

<p align="center"><b>26 engineering lifecycle skills, 5 specialist subagents & 8 checklists by Addy Osmani</b><br/>Free community Antigravity plugin · <a href="./assets/demo.mp4">Watch HD MP4</a> · Full credit to <a href="https://github.com/addyosmani/agent-skills"><b>Addy Osmani (@addyosmani)</b></a> · Questions or removal requests: <a href="mailto:29.sandesh.work@gmail.com">29.sandesh.work@gmail.com</a></p>

<!-- SEO_HERO:END -->
> **Full Credits:** All 26 engineering skills, 5 specialized subagent personas, 8 reference checklists, and workflow docs belong to **[Agent Skills](https://github.com/addyosmani/agent-skills)** (`v0.6.22`) by **Addy Osmani ([@addyosmani](https://github.com/addyosmani))**, licensed under the **[MIT License](./LICENSE)**. See [`CREDITS.md`](./CREDITS.md) and [`NOTICE`](./NOTICE) for full attribution.

This repository packages **all 26 skills**, **all 5 native Antigravity subagent personas** (`subagent: true`, `mainAgent: false`, native `tools`), **all 8 shared reference checklists**, a **lifecycle routing rule (`rules/AGENTS.md`)**, **plugin manifest & SVG logo**, and **one-command cross-platform installers** — zero extra dependencies, ready to copy-paste straight into **Google Antigravity** (App, IDE, and `agy` CLI).

---

## Quick Start (Copy-Paste)

**Windows (PowerShell):**
```powershell
git clone https://github.com/SandeshYaar/Agent-Skills-Antigravity.git agent-skills-antigravity
cd agent-skills-antigravity
.\scripts\install.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/SandeshYaar/Agent-Skills-Antigravity.git agent-skills-antigravity
cd agent-skills-antigravity
bash ./scripts/install.sh
```

**Or copy manually (pure copy-paste):**
- **Global (all projects):** copy this folder into `~/.gemini/config/plugins/agent-skills-antigravity`
  - Windows: `%USERPROFILE%\.gemini\config\plugins\agent-skills-antigravity`
- **Single workspace only:** copy this folder into `<project>/.agents/plugins/agent-skills-antigravity`

*(Alternatively, you can install the upstream repo directly with `agy plugin install https://github.com/addyosmani/agent-skills.git`.)*

---

## Lifecycle Mapping (Antigravity Note)

Per upstream [`docs/upstream-antigravity-setup.md`](./docs/upstream-antigravity-setup.md), affected `agy` releases do not expose legacy `commands/*.toml` short wrappers (`/spec`, `/build`, etc.). Invoke the **native skills and personas** directly instead:

| Phase / Legacy Wrapper | Direct Antigravity Skill / Agent |
|---|---|
| `/spec` (Define) | `spec-driven-development` |
| `/constraints` | `constraint-driven-development` |
| `/planning` (Plan) | `planning-and-task-breakdown` |
| `/build` (Implement) | `incremental-implementation` + `test-driven-development` |
| `/test` (Verify) | `test-driven-development` |
| `/review` (QA Gate) | `code-review-and-quality` |
| `/code-simplify` | `code-simplification` |
| `/ship` (Launch) | `shipping-and-launch` (+ parallel `code-reviewer`, `security-auditor`, `test-engineer` subagents) |
| `/webperf` | `web-performance-auditor` subagent |
| `/a11y` | `accessibility-engineering` (or `accessibility-auditor` subagent) |

---

## All 26 Included Skills

Copied verbatim from [`addyosmani/agent-skills/skills`](https://github.com/addyosmani/agent-skills/tree/main/skills) (`v0.6.22`, commit `abeb209c43eb9fff62ab078d48c16d8d11d6257c`):

| Skill | Description |
|---|---|
| `accessibility-engineering` | Audits existing interfaces for WCAG 2.2 AA conformance and remediates the violations found. Use when auditing a page or component for access… |
| `api-and-interface-design` | Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or Graph… |
| `browser-testing-with-devtools` | Tests in real browsers via Chrome DevTools MCP. Use when building or debugging anything that runs in a browser. Use when you need to inspect… |
| `ci-cd-and-automation` | Automates CI/CD pipeline setup. Use when setting up or modifying build and deployment pipelines. Use when you need to automate quality gates… |
| `code-review-and-quality` | Conducts multi-axis code review. Use before merging any change. Use when reviewing code written by yourself, another agent, or a human. Use … |
| `code-simplification` | Simplifies code for clarity. Use when refactoring code for clarity without changing behavior. Use when code works but is harder to read, mai… |
| `constraint-driven-development` | Establishes a project's quality bar as a written contract and stops agents quietly lowering it. Interviews the user on which dimensions matt… |
| `context-engineering` | Optimizes agent context setup. Use when starting a new session, when agent output quality degrades, when switching between tasks, or when yo… |
| `debugging-and-error-recovery` | Guides systematic root-cause debugging. Use when tests fail, builds break, something that worked yesterday broke, behavior doesn't match exp… |
| `deprecation-and-migration` | Manages deprecation and migration. Use when removing old systems, APIs, or features. Use when migrating users from one implementation to ano… |
| `documentation-and-adrs` | Records decisions and documentation, and detects when documentation has drifted from the code it describes. Use when you need to document an… |
| `doubt-driven-development` | Subjects every non-trivial decision to a fresh-context adversarial review before it stands. Use when you want every assumption cross-examine… |
| `frontend-ui-engineering` | Builds production-quality, accessible, responsive user-facing UIs. Use when building or modifying interfaces and pages, creating components,… |
| `git-workflow-and-versioning` | Structures git workflow practices. Use when making any code change. Use when committing, branching, resolving conflicts, splitting uncommitt… |
| `idea-refine` | Refines raw ideas into sharp, actionable concepts through structured divergent and convergent thinking. Use when an idea is still vague, whe… |
| `incremental-implementation` | Delivers changes incrementally in thin, verifiable slices. Use when implementing any feature or change that touches more than one file, or w… |
| `interview-me` | Extracts what the user actually wants instead of what they think they should want. Achieves this through one-question-at-a-time interview un… |
| `observability-and-instrumentation` | Instruments code so production behavior is visible and diagnosable. Use when adding logging, metrics, tracing, or alerting. Use when shippin… |
| `performance-optimization` | Optimizes application performance across frontend, backend, queries, and databases. Use when performance requirements exist, when you suspec… |
| `planning-and-task-breakdown` | Breaks work into ordered tasks. Use when you have a spec or clear requirements and need to break work into implementable tasks. Use when a t… |
| `security-and-hardening` | Hardens code against vulnerabilities. Use when auditing an input handler for vulnerabilities, when handling user input, authentication, data… |
| `shipping-and-launch` | Prepares production launches. Use when preparing to deploy to production, or when asking what needs to be in place before shipping. Use when… |
| `source-driven-development` | Grounds every implementation decision in official documentation. Use when you want to verify an approach against the official docs before im… |
| `spec-driven-development` | Creates specs before coding. Use when starting a new project, feature, or significant change and no specification exists yet. Use when draft… |
| `test-driven-development` | Drives development with tests using the red-green-refactor loop. Use when implementing any logic, fixing any bug, or changing any behavior. … |
| `using-agent-skills` | Discovers and invokes agent skills. Use when starting a session, or when you need to decide which skill or workflow applies to the piece of … |

---

## All 5 Included Subagent Personas (`agents/`)

All persona bodies are copied verbatim with native Antigravity subagent frontmatter (`subagent: true`, `mainAgent: false`, `tools: [read_file, edit_file, write_file, run_command, manage_task, search_web]`):

- `accessibility-auditor` — WCAG 2.2 AA auditing & remediation
- `code-reviewer` — 5-dimension senior code review
- `security-auditor` — OWASP + LLM Top 10 security auditing
- `test-engineer` — Test strategy, Prove-It bug tests, coverage gaps
- `web-performance-auditor` — Core Web Vitals & metric-honest performance audits

---

## What's Inside This Package

| Path | Description |
|---|---|
| `plugin.json` | Native Antigravity plugin manifest (strict allowed keys only) |
| `assets/logo.svg` | Clean square SVG logo for light/dark themes |
| `rules/AGENTS.md` | Always-on intent-to-skill lifecycle routing rule |
| `skills/` | All **26** upstream skills verbatim |
| `agents/` | All **5** subagent personas converted to Antigravity format |
| `references/` | All **8** shared engineering checklists verbatim |
| `scripts/install.{mjs,ps1,sh}` | Cross-platform installers (`--workspace`, `--target`, `--force`, `--dry-run`) |
| `docs/upstream-*.md` | Upstream guides (Antigravity setup, agents, skill anatomy, adoption, getting started) |
| `docs/legacy-commands/` | Reference copies of upstream's 10 legacy TOML wrappers |
| `CREDITS.md`, `NOTICE`, `LICENSE` | Full MIT License & attribution |

---

## Verify & Uninstall

```bash
agy plugin validate ~/.gemini/config/plugins/agent-skills-antigravity --strict
```

**Uninstall:** delete `~/.gemini/config/plugins/agent-skills-antigravity` (or `.agents/plugins/agent-skills-antigravity`).

---

## Credits & License

- **Upstream Author:** **Addy Osmani** ([@addyosmani](https://github.com/addyosmani))
- **Upstream Repository:** [https://github.com/addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)
- **Website:** [https://skills.addy.ie](https://skills.addy.ie)
- **License:** [MIT License](./LICENSE) (`Copyright (c) 2025 Addy Osmani`)

<!-- GOOD_FAITH_NOTICE:START -->
---

## Good-Faith Community Notice & Contact

This repository (**Agent-Skills-Antigravity**) is a **free, non-commercial community adaptation** built solely to help developers and users discover and run **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)** natively inside **Google Antigravity**. It is **not** meant to harm, impersonate, mislead, or take credit away from **Addy Osmani (@addyosmani)** or any contributor.

- **All credit & authorship belong to the original creators:** Please star and support **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)** first.
- **License preserved:** MIT — see [`LICENSE`](./LICENSE) (where shipped upstream), [`CREDITS.md`](./CREDITS.md), and [`NOTICE`](./NOTICE).
- **Not affiliated:** Not officially endorsed by or affiliated with the upstream creator(s), Anthropic, or Google.
- **Issues, attribution fixes, or takedown requests:** If you are the original creator, maintainer, rights holder, or anyone with any concern about this repository, please email **[29.sandesh.work@gmail.com](mailto:29.sandesh.work@gmail.com)** and it will be updated or removed promptly.
<!-- GOOD_FAITH_NOTICE:END -->
