# Company Operating Plan — Self-Improving Coding Agent

Model: big-tech product org (Meta / Microsoft / Amazon / NVIDIA style),
adapted to our reality: Founder = user, Program Lead = Muse,
teams = Muse + internal specialist helpers working in parallel.
All free stack. No-mistake standard = gates + reviews + proof, not promises.

## Org structure

- Founder / CEO (user): vision, final approvals at gates, usage limits,
  Free Will rules. One decision at a time, prepared options only.
- Program Lead (Muse): owns roadmap, divides work, runs reviews,
  reports status (done / doing / blocked / need from you), owns quality.

Teams (each with a lead, backlog, deliverables, definition of done):
1. Product & Design — PRD, user flows, UI/UX, level-bar + Free Will gallery design
2. Core Agent Platform — brain/router, tools, coding loop, checkpoints
3. Self-Improvement & Evals — eval suite, archive, overseer, Claude-level %
4. Skills & Model Scout — Skill Finder, Top Skill Finder, 170-skill catalog,
   powerful+free model chain, quota optimizer
5. Frontend — dashboard, top-right level bar, journal, gallery, settings
6. Cloud & DevOps — GitHub repo/Actions worker, Vercel, Supabase, CI/CD,
   feature flags, rollback
7. Content & Media — clipping, animation, voiceover, thumbnails
8. Business Agents — social media manager, ecommerce manager, analytics
9. QA & Release — test plans, visual QA, security review, launch checklist
10. Safety & Trust — safety locks, permissions, privacy, kill switch, audit log

## How big companies build — our exact system

1. PRD first (Amazon working-backwards): one-page product doc + FAQ,
   success metrics, non-goals. Founder approves before code.
2. Tech Design / RFC + ADRs: architecture, alternatives considered,
   risks. Reviewed before build.
3. Backlog + sprints: work split into small tickets per team, 1-week
   sprints, daily status, weekly demo to Founder.
4. Code review: every change reviewed by a different model/agent than
   the author; tests + lint + build must pass in CI. No direct-to-main.
5. QA gates: unit + integration + eval tasks + visual screenshot QA at
   real screen size. Pass/fail report with exact errors.
6. Staging -> canary -> production: feature flags, small rollout,
   metrics watch, one-click rollback.
7. Launch Readiness Review: checklist (security, quotas, rollback,
   docs, support) signed off before launch.
8. Metrics + OKRs: task success rate, eval score / Claude-level %,
   quota used per success, rollback count, Free Will creations promoted.
9. Blameless postmortems: every failure -> root cause -> lesson saved
   -> process fix. This feeds the agent's own memory.
10. Risk register: free-tier changes, model retirement, quota caps,
    license issues, runaway loops — each with owner + mitigation.

## Phase gates (no gate passed = no moving forward)

- G0 Approval: PRD + design + this plan approved by Founder
- G1 MVP Coder: task -> branch -> tests -> diff -> merge, proven live
- G2 Memory + Evals: lessons/skills working, level bar showing real %
- G3 Self-Improvement: branch improvement merged only if benchmark better,
  auto-rollback proven
- G4 Free Will: usage limits, journal, gallery, full free will except
  safety locks, kill switch proven
- G5 Launch: content/social/ecommerce agents, nixagents connection,
  launch readiness review passed

## Definition of Done (every ticket)
Code + tests pass + visual QA (if UI) + reviewer approved + docs/lesson
updated + demo proof shown. Anything less is not done.

## Reporting to Founder
Short status per sprint/gate: Done / Doing / Blocked / Your one action.
Copy-paste reports when another Muse needs context. English only.
