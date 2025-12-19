# Environment Variables Setup

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

### 1. NEXT_PUBLIC_SUPABASE_URL (Required)

Your Supabase project URL.

**Where to find it:**

- Go to Supabase Dashboard → Project Settings → API
- Copy the **Project URL** (looks like `https://xxxxx.supabase.co`)

**Example:**

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
```

### 2. NEXT_PUBLIC_SUPABASE_ANON_KEY (Required)

Your Supabase anonymous/public key. This is safe to expose in client-side code.

**Where to find it:**

- Go to Supabase Dashboard → Project Settings → API
- Copy the **anon public** key (starts with `eyJ...`)

**Example:**

```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0NTk5OTk5OSwiZXhwIjoxOTYxNTc1OTk5fQ.example_signature
```

### 3. NEXT_PUBLIC_SITE_URL (Optional but Recommended)

Your site URL. Used for redirects and OAuth callbacks.

**For local development:**

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**For production (Vercel):**

```env
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

## Complete .env.local Example

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0NTk5OTk5OSwiZXhwIjoxOTYxNTc1OTk5fQ.example_signature

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Quick Setup Steps

1. **Copy the example file:**

   ```bash
   cp .env.example .env.local
   ```

2. **Open `.env.local` and replace the placeholder values:**

   - Get `NEXT_PUBLIC_SUPABASE_URL` from Supabase Dashboard → Settings → API
   - Get `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the same page
   - Set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000` for local dev

3. **Save the file**

4. **Restart your dev server** (if running):
   ```bash
   bun dev
   ```

## For Production (Vercel)

When deploying to Vercel:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add each variable:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key
   - `NEXT_PUBLIC_SITE_URL` = your Vercel URL (e.g., `https://your-app.vercel.app`)
3. Redeploy your application

## Security Notes

- ✅ **Safe to expose:** `NEXT_PUBLIC_SUPABASE_ANON_KEY` - This is designed to be public
- ✅ **Safe to expose:** `NEXT_PUBLIC_SUPABASE_URL` - This is public
- ❌ **Never commit:** `.env.local` - Already in `.gitignore`
- ✅ **Do commit:** `.env.example` - Template file (no secrets)

## Troubleshooting

**"Missing environment variable" error?**

- Make sure the file is named `.env.local` (not `.env` or `.env.example`)
- Restart your dev server after creating/updating `.env.local`
- Check for typos in variable names (they're case-sensitive)

**Can't connect to Supabase?**

- Verify your `NEXT_PUBLIC_SUPABASE_URL` is correct
- Verify your `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Check Supabase Dashboard to ensure your project is active

**Production issues?**

- Make sure all environment variables are set in Vercel
- Use your production Supabase project credentials
- Update `NEXT_PUBLIC_SITE_URL` to your production domain
