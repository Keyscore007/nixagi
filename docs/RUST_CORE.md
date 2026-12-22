# Rust Core (Founder decision 2026-12-22)
All parts that can be Rust are Rust. Web only where browser needs it.
Rust: agent loop, model router/quota, tools/sandbox, overseer,
self-improvement engine, Free Will engine, skill finder/ranker,
eval runner, worker binary, media processing helpers.
Web (Vercel): dashboard UI, level bar, gallery, settings, API glue.
DB: Supabase Postgres. CI: cargo test + npm test.
