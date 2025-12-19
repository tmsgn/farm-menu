# Supabase AI Prompt

Copy and paste this entire prompt into Supabase AI (Claude in Supabase Dashboard) or any AI assistant:

---

## Setup Complete Supabase Configuration for Digital Menu App

I need you to set up a complete Supabase configuration for a Next.js digital menu application. Please execute all of the following:

### 1. Create Products Table

Create a `products` table with the following schema:

- `id` (UUID, primary key, default: gen_random_uuid())
- `name` (TEXT, NOT NULL)
- `description` (TEXT, NOT NULL)
- `image_url` (TEXT, nullable)
- `is_active` (BOOLEAN, default: true)
- `created_at` (TIMESTAMP WITH TIME ZONE, default: NOW())
- `updated_at` (TIMESTAMP WITH TIME ZONE, default: NOW())

### 2. Create Updated_at Trigger

Create a trigger function that automatically updates the `updated_at` column whenever a row in the `products` table is updated.

### 3. Enable Row Level Security (RLS)

Enable RLS on the `products` table and create the following policies:

**Policy 1: "Public can view active products"**

- Type: SELECT
- Target roles: public
- Condition: Only allow SELECT where `is_active = true`

**Policy 2: "Admins can manage products"**

- Type: ALL (SELECT, INSERT, UPDATE, DELETE)
- Target roles: authenticated
- Condition: Allow all operations for authenticated users

### 4. Create Storage Bucket

Create a public storage bucket named `product-images` for storing product images.

### 5. Create Storage Policies

For the `product-images` bucket, create these policies on `storage.objects`:

**Policy 1: "Public can view images"**

- Type: SELECT
- Target roles: public
- Condition: `bucket_id = 'product-images'`

**Policy 2: "Admins can upload images"**

- Type: INSERT
- Target roles: authenticated
- Condition: `bucket_id = 'product-images' AND auth.role() = 'authenticated'`

**Policy 3: "Admins can manage images"**

- Type: ALL (SELECT, UPDATE, DELETE)
- Target roles: authenticated
- Condition: `bucket_id = 'product-images' AND auth.role() = 'authenticated'`

### 6. Enable Realtime

Enable Realtime replication for the `products` table so that changes are broadcast in real-time to connected clients.

### 7. Verification

After setup, please confirm:

- Products table exists with correct schema
- RLS is enabled with both policies active
- Storage bucket `product-images` exists and is public
- All three storage policies are active
- Realtime is enabled for products table
- Updated_at trigger is working

Please provide SQL statements for all database operations and confirm when each step is complete.

---

## Alternative: Direct SQL Commands

If you prefer to run SQL directly, here are the commands:

```sql
-- 1. Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 3. Create trigger
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON products
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- 4. Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 5. Drop existing policies if they exist (optional, for clean setup)
DROP POLICY IF EXISTS "Public can view active products" ON products;
DROP POLICY IF EXISTS "Admins can manage products" ON products;

-- 6. Create RLS policies
CREATE POLICY "Public can view active products"
  ON products
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage products"
  ON products
  FOR ALL
  USING (auth.role() = 'authenticated');

-- 7. Storage policies (run these after creating the bucket manually)
-- Note: Create the bucket first in Storage UI, then run these:

-- Public read access
CREATE POLICY "Public can view images"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

-- Authenticated upload access
CREATE POLICY "Admins can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'product-images'
  AND auth.role() = 'authenticated'
);

-- Authenticated full access
CREATE POLICY "Admins can manage images"
ON storage.objects FOR ALL
USING (
  bucket_id = 'product-images'
  AND auth.role() = 'authenticated'
);
```

**Important Notes:**

1. Create the `product-images` storage bucket manually in the Storage UI first (make it public)
2. Enable Realtime for the `products` table in Database → Replication
3. Create an admin user in Authentication → Users for testing

---
