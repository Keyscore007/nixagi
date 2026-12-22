# Fresh Setup Checklist (same accounts, all-new projects)
Rule: nothing added to old nixagents/agents007/old Supabase.
1. [x] GitHub: new private repo Keyscore007/nixagi created (renamed from nixcoder, empty, 2026-12-22)
   Blocker 2026-12-22: write deploy key NOT yet added - GitHub asked 'Confirm access / Verify via email'; Founder verifies in Chrome (code never in chat), then re-add key in Settings > Deploy keys, then push.
2. [ ] Push local scaffold commit 773d075 to new repo
3. [ ] Supabase: new project nixagi (free, Mumbai if available),
       run supabase/schema_v1.sql, verify tables + RLS
4. [ ] Vercel: new project nixagi from new repo, env names from
       .env.example (values pasted by Founder in prepared boxes)
5. [ ] GitHub Actions secrets: names only prepared, Founder pastes
6. [ ] Verify: repo CI green, site loads, DB tables present, locks on
Keys never in chat. One Founder paste/click at a time.
