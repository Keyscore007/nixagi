# Rollback Drill
1. Vercel: Deployments -> previous Ready -> Promote to Production.
2. GitHub: revert bad commit on main (new commit, no force-push).
3. Kill switch ON while fixing if agent misbehaving; OFF to resume.
4. Verify: /api/health ok, /api/status real, chat reply, no fake data.
5. Record lesson in Supabase lessons + docs. Drill once before launch.
