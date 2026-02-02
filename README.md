# Voice → Action OS (v1)

Full-stack demo: Next.js (App Router) + Prisma/Postgres + mock worker.

## Requirements
- Node 18+
- Postgres

## Setup
```bash
npm install
```

Create `.env`:
```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/voice_action_os
DEV_USER_ID=
```

## Database
```bash
npx prisma migrate dev
npx prisma generate
npx prisma db seed
```

## Run
```bash
npm run dev
```

Worker (transcription + Output A):
```bash
npm run worker
```

Cleanup expired audio (cron):
```bash
node --loader ts-node/esm worker/cleanup.ts
```

## Build / Start
```bash
npm run build
npm run start
```

## Deployment (Replit Autoscale)
- Web app: deploy `npm run build` + `npm run start`.
- Worker: deploy separately (another repl) and run `npm run worker`.
- If multi-process is unavailable, keep web and worker in separate deployments.
- Use env vars: `DATABASE_URL`, storage credentials (future), ads/IAP keys.

## PWA
- Manifest: `public/manifest.json`
- Service worker: `public/sw.js`

## Capacitor
1. `npm install @capacitor/core @capacitor/cli`
2. `npx cap init`
3. `npx cap add ios` / `npx cap add android`
4. Ensure permissions for microphone and file access.

**Ads/IAP integration**
- Ads: integrate `@capacitor-community/admob` in `lib/ads.ts` (TODO).
- IAP: use RevenueCat (server webhook in `/api/billing/webhook`).

## Environment Variables
- `DATABASE_URL`: Postgres connection.
- `DEV_USER_ID`: optional fallback user for local API testing.

## Notes
- STT and Output generation are mocked. Replace in `lib/stt.ts` and `lib/outputGenerator.ts`.
- Storage upload uses a mock presigned URL (`lib/storage.ts`).
