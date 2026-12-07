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

## Attribution

This project started from [Blazity’s next-enterprise](https://github.com/Blazity/next-enterprise) boilerplate (MIT). See `LICENSE` for the copyright notice that must be preserved.
