# Supabase Setup - Completion Guide

## ✅ What's Already Done

The Supabase AI has successfully completed the following:

1. ✅ **Products Table Created**

   - Table `public.products` with all required columns
   - Primary key, defaults, and constraints set correctly

2. ✅ **Updated_at Trigger**

   - Function `update_updated_at_column()` created
   - Trigger `update_products_updated_at` attached

3. ✅ **Row Level Security (RLS)**

   - RLS enabled on `products` table
   - Policy "Public can view active products" (SELECT for public)
   - Policy "Admins can manage products" (ALL for authenticated)

4. ✅ **Storage Policies**

   - Policy "Public can view images" (SELECT)
   - Policy "Admins can upload images" (INSERT)
   - Policy "Admins can manage images" (ALL)

5. ✅ **Realtime Broadcast Trigger**
   - Function `products_broadcast_trigger()` created
   - Broadcasts changes to topic `products:changes`

## ⚠️ Remaining Step: Create Storage Bucket

You need to create the `product-images` storage bucket. Choose one method:

### Method 1: Via Supabase Dashboard (Easiest)

1. Go to your Supabase Dashboard
2. Navigate to **Storage** → **Buckets**
3. Click **"New bucket"**
4. Set:
   - **Name**: `product-images`
   - **Public bucket**: ✅ Toggle ON (make it public)
5. Click **"Create bucket"**

### Method 2: Via Storage REST API (Programmatic)

Use this curl command (replace `YOUR_PROJECT_REF` and `YOUR_SERVICE_ROLE_KEY`):

```bash
curl -X POST 'https://YOUR_PROJECT_REF.supabase.co/storage/v1/bucket' \
  -H "apikey: YOUR_SERVICE_ROLE_KEY" \
  -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "product-images",
    "public": true
  }'
```

**To get your credentials:**

- Project Ref: Found in Project Settings → General → Reference ID
- Service Role Key: Found in Project Settings → API → `service_role` key (⚠️ Keep this secret!)

### Method 3: Via Supabase CLI

```bash
supabase storage create product-images --public
```

## 🔍 Verification Checklist

After creating the bucket, verify everything:

- [ ] Products table exists with correct schema
- [ ] RLS is enabled (check in Dashboard → Database → Tables → products)
- [ ] Both RLS policies are active
- [ ] Storage bucket `product-images` exists and is public
- [ ] All three storage policies are active
- [ ] Realtime is enabled (Dashboard → Database → Replication → enable for `products` table)
- [ ] Updated_at trigger works (update a product and check updated_at changes)

## 🧪 Test Your Setup

1. **Test Public Access:**

   ```sql
   -- Should return empty (no products yet)
   SELECT * FROM products WHERE is_active = true;
   ```

2. **Test Admin Access (after logging in):**

   ```sql
   -- Should work when authenticated
   INSERT INTO products (name, description)
   VALUES ('Test Product', 'This is a test');
   ```

3. **Test Storage:**
   - Try uploading an image via your admin dashboard
   - Check that the image URL is accessible publicly

## 📝 Next Steps

1. Create the storage bucket (choose method above)
2. Create an admin user in **Authentication → Users**
3. Set up your `.env.local` file with Supabase credentials
4. Start your Next.js app: `bun dev`
5. Test login and product creation

## 🐛 Troubleshooting

**Storage policies not working?**

- Ensure bucket name is exactly `product-images` (case-sensitive)
- Check bucket is set to public in Storage UI
- Verify policies are active in Storage → Policies

**RLS blocking operations?**

- Check you're authenticated when testing admin operations
- Verify policies are active in Database → Tables → products → Policies

**Realtime not working?**

- Enable replication in Dashboard → Database → Replication
- Check browser console for connection errors
- Verify trigger exists: `SELECT * FROM pg_trigger WHERE tgrelid = 'public.products'::regclass;`

---

Your Supabase setup is 99% complete! Just create the storage bucket and you're ready to go! 🚀
