# TensorPass Help (Community)

A small, **unofficial** open-source demo: a help center plus setup checker for [TensorPass](https://tensorpass.app) visitors and developers. It is built with TensorPass’s open-source [**AI Connect SDK**](https://github.com/tensorpass/aiconnect) (`@tensorpass/aiconnect`, `@tensorpass/aiconnect-react`).

This repository is **not** affiliated with, maintained by, or endorsed by TensorPass. For official product help, use [tensorpass.app/help](https://tensorpass.app/help) and [tensorpass.app/docs](https://tensorpass.app/docs).

Maintainer: [@degenanddev](https://github.com/degenanddev) on GitHub.

![Homepage](docs/homepage.png)

## Why this exists

The app shows how to:

1. Present accurate, source-linked answers about AI Wallet, AI Connect, and common setup topics (content is paraphrased from public docs only).
2. Power an in-page AI assistant with the real SDK, MCP tools, and guard policies.
3. Explain connection state using the same APIs a support engineer would check (`useAiConnect()`, `window.aiwallet`).

## Features

| Area | What you get |
| --- | --- |
| Help browser | Searchable articles with links back to official sources |
| AI chat | `AiChatInline` + MCP tools `search_help` / `get_help_article` |
| Diagnostic panel | Interprets SDK connection status and suggests next steps |
| Troubleshooting | Short notes for wallet detection, approval, site keys, and MCP |

## Quick start

**Requirements:** Node.js 22+, and for the live chat either [AI Wallet](https://tensorpass.app/help) in a supported desktop browser or web sign-in (OpenRouter / TensorPass when configured).

```bash
git clone <this-repo>
cd tensorpass-help-community   # or your clone directory name
npm install
cp .env.example .env.local      # optional — see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional: TensorPass site key

A **public** site key unlocks free answers and “Sign in with TensorPass” on your origin. Create one (official flow):

```bash
npx @tensorpass/aiconnect site-key localhost
```

Add to `.env.local`:

```env
NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...
```

Without a key, the SDK still supports AI Wallet and OpenRouter sign-in per [the Next.js quickstart](https://tensorpass.app/docs/quickstart/nextjs). **Do not commit real keys.** `.env.local` is gitignored.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm test` | Unit tests (help search + diagnostic logic) |

## How AI Connect is wired

Aligned with [Next.js quickstart](https://tensorpass.app/docs/quickstart/nextjs) and `examples/nextjs` in [tensorpass/aiconnect](https://github.com/tensorpass/aiconnect):

- Client-only `AiConnect` + `AiConnectProvider`
- `AiChatInline` with `mcp="/api/mcp"`
- App Router MCP POST handler with `@tensorpass/aiconnect/guards`
- Sign-in return route at `/aiconnect/callback` using `finishSignIn()`

Model calls run on the **visitor’s** AI account (wallet or web sign-in). This demo does not use server-side LLM API keys.

## Limitations

- Help articles are a curated subset, not a full copy of TensorPass documentation.
- The model can still mis-summarize; always confirm against linked official pages.
- Automated tests cover search and diagnostics only—not a connected wallet in CI.

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).

Copyright 2026 Alaeddine Dhuilaa.