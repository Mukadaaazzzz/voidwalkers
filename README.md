# VOIDWALKERS

A modern Next.js + Tailwind landing page for the **VOIDWALKERS** generative NFT collection on Robinhood Chain.

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Serve production build   |
| `npm run lint`  | Run ESLint               |

## Whitelist (Supabase + X engagement)

Two-step quest:

1. **Drop wallet**
2. **X quest** — follow [@walkersofvoid](https://x.com/walkersofvoid), then like / comment / repost the quest tweet

Submit → `POST /api/whitelist` → Supabase `whitelist` row. UI: **Application accepted**.

### 1. Create / update the table

Supabase → **SQL Editor** → run (safe to re-run):

```
supabase/whitelist.sql
```

Adds columns: `followed`, `liked`, `commented`, `reposted`, `engaged_at`.

### 2. Env vars

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_WHITELIST_TWEET_URL=https://x.com/walkersofvoid/status/2087941172136222817
WHITELIST_ADMIN_SECRET=your-export-secret
```

Quest tweet is also baked into `src/lib/site-config.ts` as a fallback. Restart `npm run dev` after env changes.

### 3. View wallets

- Supabase → **Table Editor** → `whitelist`
- Or: `curl -H "x-admin-secret: …" http://localhost:3000/api/whitelist`

## Brand

- **Supply:** 3,456 identities
- **Chain:** Robinhood Chain
- **Mint:** Free
- **X:** [x.com/walkersofvoid](https://x.com/walkersofvoid)

Design inspired by dark, high-end NFT landings (e.g. DarkHoods-style layout) with Voidwalkers lime/void identity.
# voidwalkers
