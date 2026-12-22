# Model Scout — Powerful + Free Only

Rule (user, 2026-12-22): No weaker models. Only powerful free models.
If every powerful model hits its limit, the agent queues/waits.
It never downgrades to a weak model for coding, planning, or review.

## How we scout 1000s of models

1. Scan catalogs automatically: OpenRouter (hundreds of models), NVIDIA NIM,
   Google AI Studio, Groq, Cloudflare Workers AI, SambaNova, Hugging Face,
   ModelScope, OVH, Z.ai/GLM, Mistral, Cohere, and free-API directories.
   Open-source models on GitHub/Hugging Face count only if a free hosted API
   exists — downloading weights needs a GPU, which is not free in cloud.
2. Hard filters: truly free (no card, no expiring trial credit), tool calling,
   context 128K+ (prefer 256K+), API access, not retired, usable terms.
3. Rank survivors by published coding/agent benchmarks + context + limits.
4. Run our own mini coding eval on the top ~30 (same tasks for every model).
5. Keep only S-tier winners (best 5-8) in the auto-switch chain.
6. Re-scout weekly: free model lists rotate often, models get retired.
   The agent itself runs this scout in Free Will time and reports changes.

## Initial candidates found 2026-12-22 (verify in our eval before use)

- NVIDIA Nemotron 3 Ultra 550B (OpenRouter :free / NIM) — hard reasoning, 1M context
- Meta Muse Ember 1.1 (OpenRouter :free) — coding agents, multimodal, 1M context
- Recursive Flint 1.1 (OpenRouter :free) — coding agents, tool use, 256K context
- Google Gemini Flash (AI Studio free) — planning, coding, video/content, 1M context
- OpenAI gpt-oss-120b (Groq / SambaNova free) — fast strong coding
- GLM 5.3 Flash (NVIDIA NIM) — coding, tool calling, 1M context
- Qwen coder models (Groq/OpenRouter when free) — coding specialist

## Excluded and why

- GitHub Models: retired July 2026, API no longer available
- Cerebras: trial credit + card required, not permanent free
- Trial-credit-only providers: expire, breaks "all free forever"
- Small/weak models: banned by user rule for coding/planning/review
- NVIDIA NIM: powerful but prototyping terms — flag and verify before relying

## Auto-switch chain design

Per job type (hard coding / planning / review / content), an ordered S-tier
chain. Quota tracker + health checks switch on limit/error and resume from
checkpoint. Reviewer model is always different from coder model. If the whole
chain is exhausted: queue and wait for reset, show ETA in UI. No downgrade.
