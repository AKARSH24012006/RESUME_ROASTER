# Step-by-Step Tutorial

## Step 1 — Set up your database
Create a free Supabase project and copy the pooled + direct connection
strings into `DATABASE_URL` / `DIRECT_URL`.

## Step 2 — Get an OpenAI API key
platform.openai.com/api-keys. This powers the roast.

## Step 3 — Set up GitHub OAuth
Create an OAuth App at github.com/settings/developers for sign-in.

## Step 4 — Run migrations
`npx prisma migrate dev --name init`

## Step 5 — Run locally
`npm run dev`, sign in, upload a resume PDF, get roasted.

## Step 6 — Deploy to Vercel
Push to GitHub, import on Vercel, add the env vars, deploy.
