# Execution Plan — Tasks In Order, Team Goals

Rule: tasks run in this order. A task starts only when its dependencies
are Done (code + tests + review + proof). Founder approves each gate.

## Global order (critical path, first -> last)

Sprint 0 — Foundation (Gate G0)
1. PRD + FAQ + success metrics + non-goals [Product] -> Founder approval
2. Tech design/RFC + architecture decisions [Core+DevOps] -> review
3. Repo, branches, CI, issue board, templates [DevOps]
4. Supabase schema v1: tasks, runs, lessons, skills, evals, quota [DevOps]
5. Secrets/env setup: free model keys in env only, never chat [DevOps+Founder paste]
6. Safety locks spec: protected files, permissions, kill switch [Safety]

Sprint 1 — MVP Coder (Gate G1)
7. Model router v1: powerful+free chain, quota tracker, auto-switch [Core]
8. Agent tools: read/search/edit/terminal/git [Core]
9. Coding loop: plan -> edit branch -> test -> fix loop -> diff [Core]
10. Reviewer agent (different model) + approval flow [Core+QA]
11. Dashboard shell: task box, run log, diff view, approve/reject [Frontend]
12. GitHub Actions worker: sandbox test runs in cloud [DevOps]
13. E2E proof: real task on a test repo, merged only after tests [QA] -> G1 demo

Sprint 2 — Memory, Evals, Level Bar (Gate G2)
14. Lessons memory: save/retrieve per task [Self-Improvement]
15. Eval suite v1: fixed coding tasks + scoring [Self-Improvement]
16. Claude-level % + ETA calculation + top-right bar UI [Self-Improvement+Frontend]
17. Skill catalog import: 170 skills as packages with tests [Skills]
18. Skill Finder + Top Skill Finder v1 + leaderboard [Skills]
19. Model Scout automation: catalog scan, filters, weekly re-scout [Skills]
20. Low-limit optimizer: caching, batching, queue hard tasks [Core+Skills] -> G2 demo

Sprint 3 — Self-Improvement (Gate G3)
21. Failure log + weakness picker [Self-Improvement]
22. Self-edit on branch + benchmark compare + merge/rollback [Self-Improvement]
23. Version archive + variant selection [Self-Improvement]
24. Overseer: cancel stuck/runaway, budget enforcement [Safety]
25. Multi-agent orchestration: planner/coder/tester/reviewer teams [Core]
26. Proof: one real self-improvement merged with before/after scores -> G3 demo

Sprint 4 — Free Will (Gate G4)
27. Usage-limit settings: requests/day, hours, max runtime [Frontend+Core]
28. Free Will engine: own goals, journal, gallery, promote/keep/delete [Core+Frontend]
29. Full free will merge path (except safety locks) + auto-rollback [Core+Safety]
30. Content consumer: public reels/videos/articles + journal [Content]
31. Sandbox games + coding practice coach + auto-curriculum [Content+Self-Improvement]
32. Overnight cloud runs + morning report [DevOps] -> G4 demo

Sprint 5 — Content, Social, Ecommerce (Gate G5 part 1)
33. Content pipeline: trend -> script -> clip -> captions -> thumbnail [Content]
34. Animation + voiceover pipeline (Remotion/Manim/FFmpeg/TTS) [Content]
35. Social media manager: calendar, approval-mode publishing, analytics [Business]
36. Ecommerce manager: listings, pricing, inventory, orders, support [Business]
37. Connect nixagents: bug report -> fix PR flow [Core+DevOps]

Sprint 6 — Hardening + Launch (Gate G5)
38. Security review: secrets, permissions, prompt-injection, audit log [Safety+QA]
39. Visual QA pass at real screen sizes, accessibility, polish [QA+Frontend]
40. Staging -> canary -> production, feature flags, rollback drill [DevOps+QA]
41. Launch Readiness Review + docs + Founder sign-off [All] -> LAUNCH
42. Weekly cadence forever: model scout, skill re-rank, self-improve
    run, postmortem, metrics report to Founder [All]

## Team goals (what each team must achieve)

1. Product & Design — Goal: PRD approved, flows simple enough for
   one-tap Founder decisions. Metric: zero confusion questions at gates.
2. Core Agent Platform — Goal: coding loop solves real tasks end-to-end.
   Metric: task success rate up every sprint, zero untested merges.
3. Self-Improvement & Evals — Goal: measurable improvement every week.
   Metric: eval score + Claude-level % rising, ETA honest.
4. Skills & Model Scout — Goal: best skills + powerful free models only.
   Metric: 170 skills tested/ranked, S-tier chain always available.
5. Frontend — Goal: polished dashboard, level bar always visible.
   Metric: visual QA pass at real sizes, no overflow/flicker.
6. Cloud & DevOps — Goal: runs 24/7 free with PC off.
   Metric: uptime, CI green, rollback under 5 minutes.
7. Content & Media — Goal: publish-ready clips/animation/voiceover.
   Metric: approval rate, watch-time analytics.
8. Business Agents — Goal: social + ecommerce managed with approval mode.
   Metric: posts/orders handled, zero unapproved publishes.
9. QA & Release — Goal: no mistake reaches Founder/production.
   Metric: escaped defects = 0, every gate with pass/fail proof.
10. Safety & Trust — Goal: free will without danger.
    Metric: locks never bypassed, kill switch tested, audit complete.

## Sprint rhythm (big-company technique)
- Monday: sprint planning, tickets assigned per team
- Daily: status (done/doing/blocked), overseer checks
- Every change: branch -> CI -> different-model review -> QA -> merge
- Friday: demo to Founder, metrics, postmortem, next sprint plan
- Gate review at each G0-G5: go / no-go by Founder
