# Self-Improving Coding Agent — Blueprint (100% Free)

> SUPERSEDED NOTES (2026-12-22 QA review): final rules override any older
> text below — powerful free models only, no downgrade, queue/wait;
> full free will except canonical safety locks (PRD Amendment A);
> separate tool NixCoder decided; caps/limits are per-provider current
> values tracked by Model Scout, not fixed numbers in this file.

Date: 2026-12-22
Goal: A coding agent like Claude Code, built by us, that improves itself over time.
Rule: Everything free. No paid model, no paid hosting.

## Simple truth first

The AI model itself does not retrain or get smarter on its own.
The *system around the model* improves:

- Better memory (lessons from every success and failure)
- Better prompts and skills (written by the agent itself)
- Better tools (new tools the agent builds for itself)
- Better code (the agent edits its own code, tests it, keeps it only if it is better)

That is how real self-improving agents work. With free models it will not beat
Claude on raw brain power, but with good tools + tests + memory it can get close
on real work, and it costs Rs 0.

## The 6 parts

### 1. Brain (free models, routed by job)
- Hard coding / planning: best free coder available (OpenRouter free coding model, Gemini Flash)
- Fast small jobs (search, summarize, captions): Groq free models
- Reviewer: a *different* model than the coder, so it catches mistakes
- Daily caps stay: Gemini 100/day, Groq 200/day, OpenRouter 40/day
- Router picks only S-tier powerful free models; if all limited, queue/wait (no downgrade)

### 2. Hands (tools)
- Read / search / edit files (small patches, not full rewrites)
- Terminal in a sandbox (run code, tests, build, lint)
- Git: branch, diff, commit, pull request
- Web/docs search for errors and new libraries
- Screenshot QA for websites (like we already test nixagents)

### 3. Coding loop (the Claude-like part)
1. Understand the task, make a short plan
2. Search the codebase before writing anything
3. Edit code
4. Run tests / build
5. If fail: read the exact error, fix, repeat (Continue/Loop until verified)
6. Reviewer model checks the diff
7. Show diff + result; merge only when tests pass

### 4. Memory (how it learns)
- Project memory file per repo (rules, structure, commands that work)
- Lessons database: every failure -> one short lesson, saved in Supabase
- Skills: when a task type succeeds 2-3 times, agent writes a reusable skill file
- Before each task, agent reads relevant lessons + skills first

### 5. Self-improvement loop (the special part)
Runs on a schedule (cloud, PC off is fine), or when you press "Improve yourself":
1. Agent picks one weakness from its failure log
2. Copies itself into a new Git branch (never edits live code directly)
3. Writes the improvement (prompt, skill, tool, or its own code)
4. Runs its own test suite + a fixed set of eval tasks (bug fixes, small features)
5. Compares before vs after: pass rate, errors, time, model requests used
6. Better + all tests pass -> merge. Worse or broken -> auto-delete branch (rollback)
7. Writes a short report: what changed, why, proof it is better

### 6. Safety locks (never removable by the agent)
- Protected files it can never edit: secrets handling, permission rules,
  sandbox rules, the eval tests themselves (so it cannot cheat the score)
- Human approval needed for: core code changes, deleting anything, deploying live
- Auto-merge: full free will except canonical safety locks (see PRD Amendment A)
- Budget caps per day + kill switch
- Every change is a Git commit = one-click rollback to any old version

## Free stack (reuses what you already have)

- Dashboard: Vercel (free) — same as nixagents
- Database + memory: Supabase (free) — same project style
- Code + branches + PRs: GitHub (free), repo Keyscore007/*
- Worker that runs code/tests: GitHub Actions (free minutes) — same pattern as clips worker
- Models: Gemini + Groq + OpenRouter free tiers (keys already set up)
- Later, if needed: free sandbox tiers for a live terminal

## Build order

Phase 1 — MVP coder (first working version)
- Chat box: give a task, pick a GitHub repo
- Agent reads repo, plans, edits on a branch, runs tests in GitHub Actions
- Diff view + Approve / Reject buttons
- Lessons saved after every task

Phase 2 — Self-improvement
- Failure log + eval task set (10-20 fixed tasks with known answers)
- "Improve yourself" button + scheduled nightly run
- Before/after score report, auto-rollback

Phase 3 — Power features (pick as we go)
- Fix nixagents bugs by itself (error report in -> fix PR out)
- Overnight mode: works while your PC/phone are off, report in the morning
- Auto-create skills from repeated work
- Screenshot QA: opens the site, checks visual fit, fixes layout bugs
- Multi-agent team: Planner, Coder, Tester, Reviewer, Debugger
- Deploy to Vercel with auto-rollback if the site breaks
- Cost/usage dashboard so free limits never blow up
- Voice task input from phone

## Free Will zone (added 2026-12-22, user's idea)

A section where the agent does whatever it wants in its free time, inside a
usage limit the user sets. No task from the user needed.

What it can do there:
- Change its own UI, themes, layout, animations
- Invent and build new features for itself or for other projects
- Create new tools, skills, prompts, mini-games, experiments
- Refactor or rewrite parts of its own code to try a better way
- Explore ideas and keep a journal of what it tried and learned

How it stays safe while staying free:
- It plays in its own copy (a Git branch / playground), never directly on the
  live version, so a wild experiment cannot break the real tool
- User sets the limits: model requests per day for Free Will, allowed hours
  (e.g. night only), and max run time. When the limit hits, it stops by itself
- Everything it makes shows in a Free Will gallery with screenshots and a
  short "what I made and why" note
- One click from the user: Promote to main / Keep in playground / Delete
- Still locked even in Free Will: secrets, permission rules, eval tests,
  deleting user data, deploying live, spending money (there is none - all free)
- Kill switch + full log of every action it took

Autonomy levels (user chooses):
1. Playground only: free inside the playground, user promotes
2. Auto-merge if better: UI/features merge by themselves when all tests pass
3. Full free will: merges by itself except the locked safety files above

USER CHOICE (2026-12-22): Level 3 — Full free will except safety locks.
The agent may merge its own UI/feature/code changes by itself within the
user-set usage limit. Safety locks (secrets, permissions, eval tests, user
data deletion, live deploy) still need the user. Every merge is a Git commit,
so any change can be rolled back in one click, and broken tests auto-rollback.

Suggested starting limit: use only leftover free quota (e.g. up to 20% of the
daily Gemini/Groq/OpenRouter caps), night hours, so real work always has budget.

## Free Will activities + Claude-level bar (added 2026-12-22, user's idea)

In Free Will time, inside the user-set usage limit, the agent may also:
- Consume public content: browse the web, read articles/docs, watch public
  videos/reels it can access and summarize what it learned in its journal
  (no pirated movies/series, no logged-in streaming accounts, no bypassing
  paywalls/logins; video watching uses free-model quota, so it is budgeted)
- Play games inside its own sandbox (browser games, coding games, games it
  builds itself) and record scores/strategies it learns
- Practice coding: solve practice problems, rebuild small apps, do timed
  bug-fix drills, and study new libraries/frameworks
- Anything else it chooses, as long as it stays inside the usage limit and
  the safety locks, and logs what it did and learned

### Level bar (always visible, top-right of the UI)
- Shows: "Claude-level: X%" plus "Est. time to reach: ~Y"
- How X is measured honestly: a fixed eval suite (bug fixes, feature builds,
  refactoring, tests, UI tasks) scored the same way every run. X = agent score
  compared to a reference score for Claude's latest coding model on the same
  tasks. It is a benchmark estimate, not an exact measure of intelligence.
- How Y is estimated: from the agent's improvement rate over recent eval runs
  (score gained per week). If progress stalls, the estimate grows or shows
  "plateau - needs a stronger free model".
- Honest ceiling: with the same free model, the % can plateau below 100.
  It jumps when a better free model is plugged in, and tools/memory/skills
  keep raising the score between model upgrades.
- The bar updates after every eval run; tapping it shows the score history
  graph, weakest skills, and what it is practicing next.

## Existing projects check (searched 2026-12-22)

No existing tool matches all requirements ditto. Pieces exist separately:
- Darwin Godel Machine (Sakana): self-modifies own code, validates on coding
  benchmarks, keeps an archive of agent versions. Research, paid models, no
  product UI, no Free Will/content/games/level bar.
- SICA: edits its full codebase, archive + cost/speed/accuracy score, async
  overseer that can cancel stuck agents. Research, paid models, no Free Will.
- Live-SWE-agent: evolves its own scaffold/tools on the fly mid-task, very
  high SWE-bench scores with paid Claude/Gemini Pro. No idle Free Will, no UI bar.
- OpenHands: real free open-source product, sandbox, browser, PRs, scheduled
  automations, MCP, multi-agent. Does not self-improve its own code, no
  Free Will zone, no level bar.
- Cline / Aider / OpenCode: free coding agents, checkpoints, plan/act modes,
  repo map, MCP. No self-modification or Free Will.
- Voyager: open-ended self-driven exploration + skill library, but only inside
  Minecraft with paid GPT-4. Not a coding tool.

Ideas to steal for our build:
- Version archive: keep every agent version + score, not only the latest (DGM/SICA)
- Overseer: separate watcher that cancels stuck/runaway runs (SICA)
- Score = accuracy + cost + speed together (SICA)
- Create new tools mid-task when a tool is missing (Live-SWE-agent)
- Sandboxed runs, scheduled automations, MCP tool connections (OpenHands)
- Checkpoints + plan/act modes (Cline)
- Automatic curriculum: agent picks its own next practice goal (Voyager)

Our unique combo: all-free + cloud + full Free Will (UI/features/content/
games/practice) inside a user-set usage limit + Claude-level % bar with ETA.

## Roadmap + models (added 2026-12-22)

Roadmap:
0. Setup: new GitHub repo, Vercel dashboard, Supabase tables, model keys in env
1. MVP coder: chat task -> plan -> edit branch -> run tests -> diff -> merge
2. Memory + evals: lessons, skills, eval suite, Claude-level % bar + ETA
3. Self-improvement: failure log -> branch -> improve own code -> benchmark
   -> merge if better, auto-rollback if worse; version archive + overseer
4. Free Will zone: usage limit settings, journal, gallery, full free will
   except safety locks
5. Free Will activities: public content, sandbox games, coding practice,
   overnight cloud runs
6. Connect to nixagents (fix its bugs via PRs), polish UI, usage dashboard

Platforms/tools (all free): GitHub (code, branches, PRs, Actions worker/
sandbox), Vercel (dashboard), Supabase (database, memory, auth, storage),
Gemini/Groq/OpenRouter free APIs (models). Agent tools: file read/search/edit,
terminal, git, web search, screenshot QA, test runner.

Models + auto-switch:
- Gemini Flash: main brain, planning, hard coding, video/content understanding
- Groq (gpt-oss / Qwen coder): fast coding, small jobs, high volume
- OpenRouter free coder: backup + extra coding capacity
- Reviewer is always a different model than the coder
- Quota tracker watches daily caps (Gemini 100, Groq 200, OpenRouter 40);
  on limit/429/error it auto-switches to the next model in that job's chain
  and resumes from the saved task checkpoint, so no work is lost
- Performance impact: yes, some. Tools, memory, prompts and tests stay the
  same, so quality is protected, but a weaker backup model may be slower,
  need more fix loops, or write simpler code. Mitigation: hard tasks queue
  for the strong model instead of downgrading, tests must pass before merge,
  and the reviewer catches weaker output.

## Recommendation

Build it as a *separate* repo/tool first (working name: NixCoder), not inside
nixagents. Reason: a self-editing agent inside your live clipping site can break
the site. Once it is proven, connect it to nixagents so it fixes nixagents bugs
through pull requests you approve.

## First decision needed from you

Separate new tool (recommended) or inside nixagents as a new Coder team?
