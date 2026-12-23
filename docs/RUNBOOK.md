# nixagi Runbook
- Chat says brain not configured -> check Vercel env names only:
  FOUNDER_KEY, OPENROUTER_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
  Values never in chat. Redeploy once after env change (deploy limit!).
- Chat 401 -> wrong/no Founder code. 423 -> kill switch ON, toggle OFF.
- Status unreachable in preview -> CORS in api/status.js, needs deploy.
- Eval level Not measured -> run evals.yml, check Supabase eval_results row.
- Self-edit PR empty/log-only -> old workflow; upload batch90 selfedit.yml+scripts.
- Free Will not waking -> gate log why: idle<4.5h / kill ON / cap unset /
  quota unknown / weak model. All fail closed by design.
- Vercel deploy limited -> wait reset, batch everything, one deploy.
