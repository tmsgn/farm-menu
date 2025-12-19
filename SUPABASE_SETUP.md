# Supabase Setup Guide

This guide will help you set up your Supabase project for the Digital Dynamic Menu application.

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in your project details:
   - Name: `farm-menu` (or your preferred name)
   - Database Password: (save this securely)
   - Region: Choose the closest region
4. Wait for the project to be created (takes ~2 minutes)

## 2. Get Your Project Credentials

1. Go to Project Settings → API
2. Copy the following:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

## 3. Create the Products Table

1. Go to the SQL Editor in your Supabase dashboard
2. Run the following SQL to create the `products` table:

```sql
-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to auto-update updated_at
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policy: Public users can read active products
CREATE POLICY "Public can view active products"
  ON products
  FOR SELECT
  USING (is_active = true);

-- Policy: Authenticated users (admins) can do everything
CREATE POLICY "Admins can manage products"
  ON products
  FOR ALL
  USING (auth.role() = 'authenticated');
```

## 4. Set Up Storage Bucket

1. Go to Storage in your Supabase dashboard
2. Click "Create a new bucket"
3. Name: `product-images`
4. Make it **Public** (toggle on)
5. Click "Create bucket"

### Storage Policies

1. Go to Storage → Policies → `product-images`
2. Create a new policy for public read access:

```sql
-- Allow public to read images
CREATE POLICY "Public can view images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');
```

3. Create a policy for authenticated users to upload:

```sql
-- Allow authenticated users to upload
CREATE POLICY "Admins can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images'
  AND auth.role() = 'authenticated'
);

-- Allow authenticated users to update/delete
CREATE POLICY "Admins can manage images"
ON storage.objects FOR ALL
USING (
  bucket_id = 'product-images'
  AND auth.role() = 'authenticated'
);
```

## 5. Enable Realtime

1. Go to Database → Replication
2. Find the `products` table
3. Toggle the switch to enable replication
4. This allows real-time updates to work

## 6. Create an Admin User

1. Go to Authentication → Users
2. Click "Add user" → "Create new user"
3. Enter an email and password for your admin account
4. Save the credentials securely

## 7. Environment Variables

Create a `.env.local` file in your project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production (Vercel), add these same variables in:

- Vercel Dashboard → Your Project → Settings → Environment Variables

Update `NEXT_PUBLIC_SITE_URL` to your production URL (e.g., `https://your-app.vercel.app`)

## 8. Test the Setup

1. Start your Next.js app: `bun dev`
2. Visit `http://localhost:3000` to see the public menu
3. Visit `http://localhost:3000/admin/login` to access the admin dashboard
4. Log in with your admin credentials
5. Try creating a product with an image

## Troubleshooting

### Images not uploading?

- Check that the `product-images` bucket is public
- Verify storage policies are set correctly
- Check browser console for CORS errors

### Real-time updates not working?

- Ensure Realtime is enabled for the `products` table
- Check that RLS policies allow SELECT for public users

### Can't log in?

- Verify the user exists in Authentication → Users
- Check that email/password are correct
- Ensure RLS policies allow authenticated users to manage products

### RLS blocking operations?

- Check that your policies match the requirements above
- Verify you're logged in when accessing admin routes
- Check Supabase logs for specific policy violations

## Security Notes

- The `anon` key is safe to expose in client-side code (it's public)
- RLS policies ensure users can only do what they're allowed to
- Never commit `.env.local` to version control
- Use environment variables in production
