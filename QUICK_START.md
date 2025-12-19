# Quick Start Guide

Get your Digital Dynamic Menu up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
bun install
# or
npm install
```

## Step 2: Set Up Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and run the SQL from `SUPABASE_SETUP.md`
4. Go to Storage and create a bucket named `product-images` (make it public)
5. Enable Realtime on the `products` table
6. Create an admin user in Authentication → Users

## Step 3: Configure Environment

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Step 4: Run the App

```bash
bun dev
# or
npm run dev
```

## Step 5: Access the App

- **Public Menu**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login

Log in with your admin credentials and start adding products!

## Next Steps

- Add your first product in the admin dashboard
- Upload product images
- Customize the theme colors if needed
- Deploy to Vercel when ready

For detailed setup instructions, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
