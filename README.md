# Noon Coworking Space

TanStack Start application prepared for Railway deployment.

## Local Development

Install dependencies with Bun, then start Vite:

```sh
bun install
bun run dev
```

## Railway Deployment

This project includes a `Dockerfile` and `railway.json`, so Railway will build the app with Bun and run the TanStack Start output server at `.output/server/index.mjs`.

Set these variables in the Railway service before deploying:

```sh
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` is only required if you add server-side code that imports the admin Supabase client.

Deploy from GitHub by connecting this repository in Railway, or deploy from this directory with the Railway CLI:

```sh
railway init
railway up
```

After the first successful deploy, generate a public domain from the service's Networking tab.
