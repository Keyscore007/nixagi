# Tech Design / RFC — NixCoder

Status: Sprint 0 Task 2, G0 approved 2026-12-22. Awaiting design review.
Teams: Core Agent Platform + Cloud & DevOps. Reviewer: separate agent.

## Architecture (all free)

- Frontend: Next.js on Vercel — dashboard, task box, run log, diff view,
  top-right Claude-level bar, Free Will journal/gallery, settings/limits,
  skill leaderboard, quota dashboard. Mobile-first, no flicker
  (stable layout, skeleton states, no full-panel re-render on poll).
- API layer: Next.js route handlers on Vercel — auth check, task create,
  approve/reject, settings. No long jobs here (timeouts).
- Database: Supabase Postgres — tasks, runs, steps, lessons, skills,
  evals, eval_results, quota_usage, model_chain, freewill_journal,
  gallery_items, audit_log, settings. RLS on; service role only in worker.
- Worker: GitHub Actions — scheduled + dispatch jobs run the agent loop,
  tests, evals, self-improvement, Free Will, overnight runs. Sandbox =
  Actions runner container; repo checked out per run; no production secrets
  beyond scoped tokens. Known limits: minutes/cron delay — queue design.
- Code hosting: GitHub — agent's own repo + target repos, branches per
  task, PRs, CI checks, version archive tags.
- Models: provider adapter pack (OpenAI-compatible where possible) —
  OpenRouter :free, Gemini, Groq, NVIDIA NIM, Cloudflare, SambaNova,
  Z.ai, others from Model Scout. S-tier chain only; quota tracker;
  auto-switch on 429/error; queue/wait if chain exhausted; no downgrade.
- Memory: lessons + skills as versioned files in repo (source of truth)
  mirrored to Supabase for search; embeddings optional later (free tier).

## Agent loop (core)
State machine with checkpoints: PLAN -> SEARCH -> EDIT -> TEST ->
FIX (loop, max iterations + budget) -> REVIEW (different model) ->
DIFF -> APPROVE/AUTO-MERGE (per rules) -> LESSON saved.
Every step logged to runs/steps + audit_log. Resume from checkpoint
after model switch or worker restart. Overseer watches time/quota/
stuck loops and cancels safely.

## Model router
Per job type (hard coding, planning, review, content, practice):
ordered S-tier chain from Model Scout evals. Health + quota check
before call; on limit/error switch next; record usage per provider.
Reviewer != coder model. Privacy table: no secrets/private code to
providers whose free terms allow training.

## Self-improvement
Failure log -> weakness -> branch -> edit own code/skills/prompts ->
eval suite before/after -> merge only if better + tests pass ->
archive version + scores -> auto-rollback if worse. Protected files
(safety locks) enforced by CI check + branch protection, not by prompt.

## Free Will engine
Scheduler checks: idle + inside owner hours + leftover quota.
Agent picks own goal (UI, feature, content, game, practice, experiment),
runs in branch/sandbox, journals what/why, gallery entry with screenshot.
Auto-merge except safety locks; staging/canary auto-deploy; production
per PRD Amendment A. Kill switch stops scheduler + running job flag.

## Eval + Claude-level bar
Fixed eval tasks (versioned, agent cannot edit): bug fix, feature,
refactor, UI, tests. Score = pass rate + quality checks. Reference =
published Claude latest benchmark mapped to suite difficulty (estimate,
labelled). ETA from last 4 runs' improvement rate; plateau displayed.

## Security
Secrets only in Vercel/GitHub env; never chat, never client, never logs.
Scoped GitHub token (repo-limited), Supabase RLS, service role in worker
only. Untrusted content (repos/web/skills) sandboxed, prompt-injection
checks, overseer. Audit log append-only. Money/orders/publish need
Founder approval mode.

## Alternatives considered
- Inside nixagents: rejected — self-edit risk to live site (PRD decision).
- Single model: rejected — limits/retirement risk, reviewer bias.
- Local PC worker: rejected — must run with PC off.
- Paid sandbox (E2B etc): rejected for now — all-free rule; Actions first.
- Python core vs TypeScript: TypeScript chosen — same stack as
  Vercel/nixagents, one language frontend+API+worker scripts.

## ADRs (decisions)
ADR-1 Separate repo NixCoder. ADR-2 TypeScript/Next.js/Vercel/Supabase/
GitHub Actions. ADR-3 S-tier-only router, queue not downgrade.
ADR-4 Branch+benchmark gate for self-edits. ADR-5 Files-in-repo as
skill/lesson source of truth. ADR-6 Approval mode for publish/money.

## Rollout
Sprint 1 MVP behind login, staging first, canary = Founder only,
feature flags per subsystem (freewill, self-improve, business agents).
Rollback: revert commit + redeploy; DB migrations additive only.

## Open questions for review
Actions minutes budget per day; eval task set v1 composition;
S-tier cutoff number; Supabase free pause mitigation (keep-alive ping
within terms); screenshot QA method in Actions (Playwright).

## Amendment A — QA/Safety review fixes (2026-12-22, before Sprint 1)

1. Worker split (secret exfiltration): Control job holds secrets, does
   model calls/planning, never executes untrusted code. Sandbox job runs
   code/tests with NO model/Supabase/GitHub secrets, restricted token,
   timeout/resource limits, dependency-install allowlist, egress policy,
   artifacts passed between jobs, secret-redaction tests in CI.
2. Lock enforcement: required checks run from protected main ref,
   CODEOWNERS on locks/evals/workflows, rulesets agent token cannot
   bypass, separate merge identity, agent cannot approve own PR,
   hidden holdout evals outside agent-editable paths.
3. Queue design: Supabase job state machine (queued/claimed/running/
   done/failed/cancelled), atomic claim+lease, idempotency keys,
   per-type concurrency limits, heartbeat timeout, retry/backoff,
   cancellation checkpoints, kill switch worst-case stop = next
   checkpoint or job timeout, whichever first. Trigger: Vercel API ->
   workflow_dispatch; worker claims job from DB (no duplicate runs).
4. Free-tier budget: dated limits table with sources added in Sprint 0
   Task 3-6 (Actions minutes, Vercel, Supabase, model quotas; private
   repo default for code privacy). Degradation order: real work first,
   evals second, Free Will last. "24/7" = scheduled/queued within limits.
5. Auth/approvals: Supabase Auth single-owner allowlist, deny-by-default
   RLS per table, server-side authz every route, CSRF + rate limits.
   Approvals bound to exact diff/content hash + action type + expiry,
   one-time use. Publish/money approvals separate from merge approval.
6. Schema/API: Sprint 0 Task 4 delivers schema v1 (PK/FK/unique/check,
   indexes, enums), atomic quota RPC, append-only audit, retention +
   storage budget, API contracts (tasks/approvals/settings/quota/
   gallery/kill-switch). No Sprint 1 code before schema review.
7. Router: S-tier cutoff numeric in Model Scout eval; provider
   capability/privacy matrix; data-class routing (public/private/secret);
   adapter conformance tests; context/token budgeting; if privacy filter
   empties chain: queue, never downgrade or leak.

TBD with owners/gates (not approved yet):
8. Skills/multi-agent/low-limit sub-designs — owner Skills+Core, entry
   gate Sprint 2 design review before importing 170 skills.
9. Free Will content/games + business connector pipelines — owner
   Content+Business, entry gate Sprint 4/5 design review (ToS, storage,
   OAuth scopes, token vaulting, idempotent publishing).
10. Level-bar measurement: eval manifest, holdout, rubric, variance,
    ETA formula — owner Self-Improvement, gate G2.
11. Deploy/canary/rollback detail: environments, flags, metrics,
    migration window, backup/export, drill — owner DevOps+QA, gate G5
    (basic staging/rollback in Sprint 1).
