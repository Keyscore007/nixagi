# PRD — Self-Improving Coding Agent (working name: NixCoder)

Status: Sprint 0 Task 1, QA-reviewed, P1 fixes applied 2026-12-22, awaiting Founder approval (Gate G0)
Decision recorded: separate tool (NixCoder), not inside live nixagents.
Companion docs: COMPANY_PLAN.md (teams/gates), TASK_ORDER.md (42 tasks), SKILLS.md, REPO_SKILLS.md, MODEL_SCOUT.md, REPOS_AND_SOURCES.md
Owner: Product & Design team. Reviewer: separate agent (different model).

## Working backwards (press-release style)

NixCoder is a free, cloud-based coding agent that codes like a top
assistant, improves its own code and skills over time, and in its free
time does whatever it wants — changes its own UI, invents features,
consumes public content, plays sandbox games, practices coding — inside
a usage limit set by its owner. A bar in the top-right always shows how
close it is to Claude's latest coding model level (%) and the estimated
time to get there. It runs 24/7 in the cloud, even when the owner's
PC/phone are off, and costs Rs 0.

## Problem
- Top coding agents are paid and static: they do not learn from your
  projects, improve themselves, or work while you are away.
- Free models are powerful now but scattered, rate-limited, and rotate.
- Existing self-improving agents are research demos, not products;
  none combine free + cloud + free will + level tracking.

## Users
- Primary: Founder (solo builder running nixagents clipping agency).
- Later: other solo builders/creators who want a free autonomous coder
  + content/social/ecommerce manager.

## Product requirements (must-have)
1. Coding loop: plan -> search -> edit branch -> run tests -> fix loop
   -> different-model review -> diff -> merge only if tests pass.
2. Powerful+free models only: S-tier chain, auto-switch on limit,
   queue/wait instead of downgrading. No weak models for coding/review.
3. Self-improvement: lessons, skills, own-code edits on branches,
   benchmark-validated merge, auto-rollback, version archive, overseer.
4. Skill system: Skill Finder + Top Skill Finder, 170-skill catalog,
   50 repo-sourced skills, leaderboard, weekly re-rank.
5. Free Will zone: full free will except safety locks, inside
   owner-set usage limit (requests/day, hours, max runtime), journal,
   gallery, promote/keep/delete, kill switch, full audit log.
6. Free Will activities: public content consumption, sandbox games,
   coding practice with auto-curriculum, UI reinvention, experiments.
7. Claude-level bar: top-right always, % from fixed eval suite vs
   reference, ETA from improvement rate, history + weakest skills.
8. Cloud 24/7: GitHub Actions worker, Vercel dashboard, Supabase memory.
   PC/phone off does not stop it. Overnight runs + morning report.
9. Business agents: content creation, animation, voiceover, social
   media manager, ecommerce manager — approval mode before publishing.
10. Safety locks (never agent-editable): secrets, permissions, eval
    tests, user-data deletion, live deploy, spending. Git rollback.

## Non-goals (v1)
- No paid models/hosting. No weak-model fallback.
- No pirated/logged-in streaming content. Public content only.
- No posting/publishing without owner approval mode.
- No editing live nixagents directly; fix PRs only.
- No model weight training; improvement is system/code/skill level.

## Success metrics
- Task success rate (real tasks merged after tests) rising per sprint
- Eval score and Claude-level % rising; ETA accuracy tracked
- Quota per successful task falling (low-limit optimizer working)
- Escaped defects = 0; rollback count and time tracked
- Free Will creations promoted by Founder per week
- Uptime with PC off; overnight report delivered

## Risks + mitigations
- Free tiers shrink/models retire -> Model Scout weekly, S-tier chain,
  provider adapter pack, queue instead of downgrade
- Agent breaks itself -> branch-only edits, benchmark gate, archive,
  auto-rollback, overseer, kill switch
- Quota exhaustion -> quota tracker, caching/batching, hard-task queue,
  Free Will uses leftover quota only
- License issues in repos/skills -> Skill Finder license check first
- Scope explosion (170 skills) -> phased gates G1-G5, core first

## FAQ
Q: Is it really free? A: Yes — free model APIs + GitHub/Vercel/Supabase
free tiers. Limits are managed by routing + queueing.
Q: Can it beat Claude? A: Raw model, no guarantee; system (tools,
memory, skills, evals) closes the gap and the bar shows honest %.
Q: What if Free Will goes wild? A: Safety locks, usage limit, audit
log, kill switch, one-click rollback on every merge.
Q: Who builds it? A: Muse as Program Lead with 10 teams; Founder
approves gates with one tap.

## Gate G0 approval needed
Approve this PRD to proceed to Task 2 (Tech Design/RFC).


## Amendment A — QA review fixes (2026-12-22, before G0)

### Hard rules (explicit)
- API keys/tokens/passwords/OTP NEVER in chat. Keys go only into app
  Settings, Vercel/GitHub env/secrets, or secure entry prepared by Muse.
  Report Connected yes/no and exact errors only, values masked.
- Simple English reports only. One Founder action at a time, prepared
  paste/click/approve. Status format: Done / Doing / Blocked / Your action.
- Multi-agent orchestration and Low-Limit Usage Optimizer are explicit
  must-haves. No-mistake Definition of Done and team/gate system in
  COMPANY_PLAN.md + TASK_ORDER.md are part of this PRD by reference.

### Canonical safety locks (one list everywhere)
Secrets handling, permission rules, sandbox rules, eval tests, user-data
deletion, live production deploy, spending/money/orders/refunds/ads spend.
These need Founder approval; agent can never edit/remove them.

### Merge vs deploy / self-apply definition
Agent may auto-merge its own changes (full free will except locks) and
auto-deploy to staging/canary. Production deploy needs Founder approval
OR passes canary metrics + QA gate as defined in RFC. That is how
improvements apply to itself safely. Gallery = review/rollback view for
merged changes; Promote applies only to unmerged playground experiments.

### Claude-level % reference method
We cannot run Claude's latest model free on our evals, so the reference
is a fixed reference score from published coding benchmarks for Claude's
latest model, mapped to our eval suite difficulty, updated when new
published scores appear. % is labelled an estimate. ETA = improvement
rate over last 4 eval runs; if flat, bar shows plateau + reason.

### Free Will defaults (Founder can change anytime)
Default: leftover quota only (real work first), max 20% of daily free
requests, night hours 11pm-7am IST plus idle gaps, max 2h continuous run,
then journal + stop. Content sources: public only, no login/paywall/ToS
bypass, no pirated movies/series — this deviation from the original ask
is explicit for legal/safety reasons.

### Powerful-model bar
S-tier = passes our coding eval cutoff (set in RFC, initial target:
top-quartile of scouted models) + tool calling + 128K+ context.
No-weak rule covers coding/planning/review/content quality jobs.
Embeddings/safety classifiers are infrastructure, not the brain.

### Platform limits + privacy (honest 24/7)
Scheduled/queued cloud operation within free limits: GitHub Actions
minutes/cron delays, Vercel/Supabase free caps/pausing, provider terms
(NIM prototyping-only flag, Remotion small-team license, some free tiers
may train on prompts). No secrets/private code to providers whose terms
allow training; provider privacy table maintained by Model Scout.

### Numeric gate exit criteria (initial targets, refine in RFC)
- G1: 5/5 test tasks merged only after tests; 0 untested merges
- G2: eval suite >=20 tasks; level bar live; lessons retrieved in runs
- G3: 1 self-improvement merged with before/after scores; rollback drill pass
- G4: usage limit + kill switch proven; journal/gallery live
- G5: security review pass; visual QA pass; canary metrics clean

### Extra risks
Prompt injection from repos/content/skills (treat as untrusted, sandbox,
overseer), secret/code leakage to free providers (privacy table, locks),
supply-chain risk from repo-sourced skills (license+safety check, tests,
Top Skill Finder ranking before activation). Skill catalog 170/169 unique
is catalogued, not built: activation phased by priority tiers in SKILLS.md.
