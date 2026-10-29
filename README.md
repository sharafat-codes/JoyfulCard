# Invitify

Animated invitations and cards for weddings, engagements, birthdays and every occasion — share one link, collect RSVPs. Live at [invitifycard.com](https://invitifycard.com).

## Run locally

```bash
cp .env.example .env     # fill DATABASE_URL (MySQL) and BETTER_AUTH_SECRET
npm install
npx prisma migrate dev   # creates the tables
npm run dev
```

## Deploy (Hostinger)

- Build command: `npm run build` · Start: `npm start`
- Set every variable from `.env.example`; `APP_ENV=production`, `BETTER_AUTH_URL=https://invitifycard.com`.
- Point `UPLOAD_DIR` at a folder outside the deploy directory.
- Migrations apply automatically during `npm run build` when `DATABASE_URL` is set (scripts/migrate-on-build.mjs).
