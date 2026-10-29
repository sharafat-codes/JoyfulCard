# Invitify

Premium invitation and card maker (invitifycard.com). Next.js 16 + Prisma 7 (MySQL via `@prisma/adapter-mariadb`) + Better Auth + Tailwind 4 + shadcn on Base UI.

This version of Next.js has breaking changes versus older training data — read the relevant guide in `node_modules/next/dist/docs/` before writing code. Notable: `proxy.ts` replaces middleware, `params`/`searchParams` are Promises, Prisma 7 keeps the DB URL in `prisma.config.ts`.

## Layout

- `modules/cards/` — the invitation engine (types, templates, editor, share links, RSVP, invitation website). Ported from OhoTool; keep it self-contained.
- `app/create/[occasion]` — the maker. `app/c/[code]` — a saved card. `app/card/[occasion]?d=` — a link-encoded card.
- `app/(dashboard)` — the host's area (cards, RSVPs, settings, billing).
- `lib/card-media.ts` + `app/media/[...path]` — uploads on local disk (`UPLOAD_DIR`).
- `lib/site.ts` — brand config. Never hardcode the name or URL elsewhere.

## Rules

- Internal links are `<Link>`, never `<a>`.
- `useSession` comes from `@/components/plan-provider`, never `@/lib/auth-client`.
- Render UI changes (Playwright screenshot) before committing them.
- Guest-facing pages must work on a mid-range Android phone inside the WhatsApp browser.
