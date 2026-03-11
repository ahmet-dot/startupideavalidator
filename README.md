# Startup Idea Validator

AI-powered startup idea evaluation across 12 critical axes. Built by Unicorn CFO.

## Local Development

```bash
npm install
cp .env.local.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in Vercel (vercel.com/new)
3. Add environment variable in Vercel dashboard:
   - `ANTHROPIC_API_KEY` = your key from console.anthropic.com
4. Deploy — Vercel auto-detects Next.js

## Custom Domain

In Vercel project settings → Domains → add your subdomain (e.g. `validator.unicorncfo.com`)

## Tech Stack

- Next.js 14 (Pages Router)
- Anthropic Claude API (claude-opus-4-5)
- Zero dependencies beyond Next.js + Anthropic SDK
