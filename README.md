# AI Resume Roaster

Upload a resume PDF, get a brutally honest but genuinely useful AI-generated
roast — a score, specific strengths/weaknesses, and concrete fixes.

Built for the Finlatics ANDP Project-2 assignment.

## Stack
- **Next.js 14** (Pages Router)
- **NextAuth.js** — GitHub OAuth sign-in
- **Prisma + Supabase (Postgres)** — stores each resume + its roast
- **OpenAI** — `gpt-4o-mini` via Chat Completions (Structured Outputs) writes the roast
- **pdf-parse** — extracts text from the uploaded PDF server-side
- **Tailwind CSS**

## How it works
1. `/upload` — sign in, drop a PDF. It's sent to `/api/upload`, which parses
   the text server-side and creates a `Resume` row (`status: uploaded`).
2. The client then calls `/api/roast` with that resume's id. This sends the
   parsed text to OpenAI with a Structured Outputs JSON schema, and saves
   the result (`status: roasted`).
3. `/feedback/[id]` server-renders the score, roast, and feedback — owner-only.

## Local setup

1. **Install dependencies**
   ```bash
   npm install
   ```
   (`postinstall` runs `prisma generate` automatically.)

2. **Create a Supabase project** at [supabase.com](https://supabase.com) →
   Project Settings → Database → copy the **Connection pooling** string into
   `DATABASE_URL` and the **Direct connection** string into `DIRECT_URL`.

3. **Get an OpenAI API key** at
   [platform.openai.com/api-keys](https://platform.openai.com/api-keys) → `OPENAI_API_KEY`.

4. **Create a GitHub OAuth App** at
   [github.com/settings/developers](https://github.com/settings/developers) →
   New OAuth App.
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
   - Copy the Client ID / Secret into `GITHUB_ID` / `GITHUB_SECRET`.

5. **Copy the env file and fill it in**
   ```bash
   cp .env.example .env
   ```
   Generate `NEXTAUTH_SECRET` with:
   ```bash
   openssl rand -base64 32
   ```

6. **Push the schema to your database**
   ```bash
   npx prisma migrate dev --name init
   ```

7. **Run it**
   ```bash
   npm run dev
   ```

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import it on [vercel.com](https://vercel.com) — framework preset
   auto-detects as Next.js, no config needed.
3. In the Vercel project's **Settings → Environment Variables**, add all six
   variables from `.env.example` (with your real values). Set
   `NEXTAUTH_URL` to your production URL (e.g. `https://your-app.vercel.app`).
4. In your GitHub OAuth App, add a second authorized callback URL:
   `https://your-app.vercel.app/api/auth/callback/github`
   (GitHub OAuth Apps only support one callback URL — either update the
   existing one to the prod URL, or create a second OAuth App for prod.)
5. Deploy. Vercel runs `npm install` (which runs `prisma generate`) then
   `next build` automatically.
