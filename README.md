# Shared Creatives Collective

Marketing site for Shared Creatives Collective — a senior collective of engineers, designers, and architects (15+ years) building durable software for companies that need production-ready work, not vibe-coded liability.

## Stack

- [Next.js](https://nextjs.org/) App Router
- [React](https://react.dev/) 19
- [Tailwind CSS](https://tailwindcss.com/) v4
- [TypeScript](https://www.typescriptlang.org/)
- [pnpm](https://pnpm.io/)

Product UI lives in `features/` (hero, pricing, FAQ, and the rest). Shared pieces sit in `components/` and `lib/`. Project conventions for agents and contributors are in `AGENTS.md`.

## Develop

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

| Command | Purpose |
| --- | --- |
| `pnpm lint` | ESLint (fails on warnings) |
| `pnpm typecheck` | Next route types + `tsc` |
| `pnpm test` | Vitest |
| `pnpm build` | Production build |
| `pnpm gen feature <name>` | Scaffold a feature folder |

## Deploy (Hostinger)

Pushing to `main` runs [`.github/workflows/deploy-hostinger.yml`](.github/workflows/deploy-hostinger.yml). It uploads source to Hostinger; the server runs the normal Next.js pipeline — install deps, `pnpm build` (`next build`), then start the app. No separate static export.

Add these in the GitHub repo (**Settings → Secrets and variables → Actions**):

| Name | Type | Value |
| --- | --- | --- |
| `HOSTINGER_API_TOKEN` | Secret | hPanel → Profile → API |
| `HOSTINGER_USERNAME` | Secret | Hosting account username (e.g. `u123456789`) |
| `HOSTINGER_DOMAIN` | Secret | Website domain (e.g. `sharedcreatives.com`) |
| `HOSTINGER_NODE_VERSION` | Variable (optional) | `22` (default) or `24` |

The website must already exist on a Hostinger plan that supports Node.js apps (Business / Cloud). The workflow overwrites that site’s contents on each deploy.

## Attribution

This project started from [Blazity’s next-enterprise](https://github.com/Blazity/next-enterprise) boilerplate (MIT). See `LICENSE` for the copyright notice that must be preserved.
