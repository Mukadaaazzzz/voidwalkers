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

## Whitelist (Supabase)

Form → `POST /api/whitelist` → row in Supabase `whitelist` table. UI on success: **Application accepted**. Duplicates are ignored.

### 1. Create the table

Supabase → **SQL Editor** → run:

```
supabase/whitelist.sql
```

### 2. Env vars

Copy `.env.example` → `.env.local`. From **Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # service_role secret
WHITELIST_ADMIN_SECRET=your-export-secret
```

Restart `npm run dev` after saving. Never put the service role key in client code.

### 3. View wallets

- Supabase → **Table Editor** → `whitelist`
- Or:

```bash
curl -H "x-admin-secret: your-export-secret" http://localhost:3000/api/whitelist
```

## Brand

- **Supply:** 3,456 identities
- **Chain:** Robinhood Chain
- **Mint:** Free
- **X:** [x.com/walkersofvoid](https://x.com/walkersofvoid)

Design inspired by dark, high-end NFT landings (e.g. DarkHoods-style layout) with Voidwalkers lime/void identity.
# voidwalkers
