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

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
