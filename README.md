# JoyfulCard

Animated invitations and cards for weddings, engagements, birthdays and every occasion — share one link, collect RSVPs. Live at [joyfulcard.app](https://joyfulcard.app).

## Run locally

```bash
cp .env.example .env     # fill DATABASE_URL (MySQL) and BETTER_AUTH_SECRET
npm install
npx prisma migrate dev   # creates the tables
npm run dev
```

## Deploy (Hostinger)

- Build command: `npm run build` · Start: `npm start`
- Set every variable from `.env.example`; `APP_ENV=production`, `BETTER_AUTH_URL=https://joyfulcard.app`.
- Point `UPLOAD_DIR` at a folder outside the deploy directory.
- After each schema change: `npx prisma migrate deploy`.
