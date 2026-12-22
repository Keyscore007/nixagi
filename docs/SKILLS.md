# Skill System — Full Catalog

Quality rule (user, 2026-12-22): refined, polished, no mistakes reaching the
user. Honest version: mistakes get caught by the system before delivery —
plan, build, test, visual QA, different-model review, checklist, rollback.
Nothing is called done without proof it works.

## The two finder skills (added first, as requested)

### 1. Skill Finder
- Searches: our own skill library, the web, GitHub skill/prompt repos, docs
- For a needed ability, finds candidate skills/tools/APIs (free first)
- Checks safety, license, maintenance, quota cost before installing
- Installs into sandbox, runs the skill's tests, reports pass/fail
- If nothing good exists, triggers Skill Creator to build it

### 2. Top Skill Finder
- Ranks every skill by: eval score, real-task success rate, speed,
  quota cost, freshness
- Promotes the top skill per job, retires weak/duplicate skills
- Weekly re-ranking; a better new skill must beat the current top in
  head-to-head eval before replacing it
- Shows a Skill Leaderboard in the UI next to the Claude-level bar

Every skill is a package: instructions, tools it may use, examples,
tests/eval tasks, quota cost estimate, version, success-rate history.
A skill is promoted only after passing its tests.

## Skill catalog to build

### Core coding
Planner/Architect, Codebase Search, Editor (patch), Debugger, Tester,
Reviewer, Refactor, Docs Writer, Git/PR Manager, Deploy Manager,
Security Auditor, Performance Optimizer, Database/SQL, API Integrator,
UI/UX Designer, Visual QA (screenshot fit check), Browser Automation,
Web Researcher

### Self-improvement
Eval Runner, Lesson Keeper, Skill Creator, Skill Finder, Top Skill Finder,
Model Scout (powerful+free only), Low-Limit Usage Optimizer (quota saving:
caching, batching, short prompts, right model per job, queue hard tasks),
Overseer (cancels stuck/runaway runs), Rollback Manager, Journal Writer,
Claude-Level Tracker (% + ETA)

### Multi-agent
Orchestrator, Task Splitter, Agent Spawner, Budget Allocator,
Conflict Resolver, Handoff/Report Writer, Team Reviewer

### Content creation
Trend Scout, Script Writer, Hook Writer, Auto Clipper, Caption/Subtitle
Maker, Thumbnail Designer, Title/Hashtag Strategist, Content Repurposer,
Storyboarder

### Animation + video
2D Animation, Motion Graphics, Character Animator, Video Editor
(timeline/cuts/effects), Color/Quality Enhancer, Format Converter
(9:16 / 16:9 / 1:1)

### Voice + audio
Voiceover (TTS), Dubbing/Translation Voice, Audio Cleanup,
Music/SFX Picker, Podcast Maker, Transcriber
(voice cloning only with the voice owner's clear permission)

### Social media manager
Content Calendar, Publisher (official APIs, approval mode first),
Community Manager (replies), Analytics Tracker, Competitor Analyst,
Growth Experimenter, Account Health Checker

### Ecommerce manager
Product Researcher, Listing/SEO Writer, Product Photo Polisher,
Pricing Analyst, Inventory Tracker, Order Manager, Customer Support,
Ads Analyst, Store Operations

### Business + general
Email Manager, Scheduler, Finance/Expense Tracker, Data Analyst,
Document/Deck Maker, Translator, Research Reporter, Customer Support,
File Organizer

### Free Will
Content Consumer (public reels/videos/articles + journal),
Game Player (sandbox), Coding Practice Coach, Experimenter,
UI Reinventor, Idea Generator

## Skill count (2026-12-22)

- Core coding: 18
- Self-improvement (incl. Skill Finder + Top Skill Finder): 11
- Multi-agent: 7
- Content creation: 9
- Animation + video: 6
- Voice + audio: 6
- Social media manager: 7
- Ecommerce manager: 9
- Business + general: 9
- Free Will: 6
- TOTAL catalogued: 88 skills (87 unique — Customer Support appears in
  both Ecommerce and Business, will be one shared skill)

Repos/sources registry: originally 35 entries, later expanded to 60 in
REPOS_AND_SOURCES.md (see Expansion + Repo-sourced sections below).
All are candidates until Skill Finder safety/license
check + sandbox test + Top Skill Finder ranking.

## Build order for skills
1. Skill Finder + Top Skill Finder + Skill Creator (so the agent can grow
   its own library from day one)
2. Core coding + self-improvement + low-limit optimizer
3. Multi-agent orchestration
4. Content creation + animation + voiceover (feeds nixagents)
5. Social media manager + ecommerce manager
6. Business/general + Free Will extras

## Expansion skills (free-will add, 2026-12-22) — 32 more
Prompt/Context Engineering, RAG + Vector Memory, Embeddings + Semantic
Search, SEO, Copywriting, Branding + Logo, Image Generation/Edit,
Music Generation, 3D + Game Dev, Mobile App Dev, DevOps/Docker/CI-CD,
QA Automation/E2E Testing, Accessibility, Localization/i18n,
Legal/Compliance Checker (not a lawyer), Privacy Checker,
Analytics Dashboard, CRM + Lead Manager, Ads Manager, Email Marketing,
Community Manager (Discord/Telegram/WhatsApp), Affiliate + Sponsorship
Outreach, Negotiation, Project Manager, Product Manager, UX Research,
A/B Testing + Conversion Optimization, Dropshipping/Print-on-Demand
Research, Inventory Forecasting, Public Data Scraping (legal only),
Automation/Workflow Builder, Knowledge Base / Second Brain

NEW TOTAL: 120 catalogued skills (119 unique)

## Repo-sourced skills (2026-12-22)
50 skills extracted from the 60 registry repos/sources themselves
(evolution archive, overseer, runtime tool creation, sandbox runtime,
automatic curriculum, checkpoints, repo map, graph orchestration,
MCP tools, React/HTML video rendering, local TTS, provider adapter
pack, curated discovery, etc.). Full mapping: REPO_SKILLS.md
NEW TOTAL: 170 catalogued skills (169 unique)


## Activation priority tiers (QA fix 2026-12-22)
Catalogued (170 / 169 unique) is not built/active. Overlaps across lists
(e.g. Overseer, auto-curriculum) count once in the unique total.
Tier 1 (Sprint 1-2): core coding, Skill Finder, Top Skill Finder,
model scout, low-limit optimizer, evals, memory.
Tier 2 (Sprint 3-4): self-improvement, multi-agent, Free Will skills.
Tier 3 (Sprint 5): content/animation/voiceover, social, ecommerce.
Tier 4 (after launch): business/general expansion skills.
A skill activates only after tests + Top Skill Finder ranking.
