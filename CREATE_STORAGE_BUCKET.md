# Create Storage Bucket - Quick Guide

## ✅ Status: Database Setup Complete!

The Supabase AI has successfully set up:

- ✅ Products table
- ✅ RLS policies
- ✅ Storage policies
- ✅ Realtime triggers

## 🎯 Only One Step Remaining: Create Storage Bucket

### Option 1: Dashboard (Recommended - 30 seconds)

1. Open Supabase Dashboard
2. Go to **Storage** → **Buckets**
3. Click **"New bucket"**
4. Enter:
   - **Name**: `product-images`
   - **Public bucket**: ✅ **Toggle ON**
5. Click **"Create bucket"**

Done! ✅

### Option 2: REST API (If you prefer command line)

Replace `YOUR_PROJECT_REF` and `YOUR_SERVICE_ROLE_KEY`:

```bash
curl -X POST 'https://YOUR_PROJECT_REF.supabase.co/storage/v1/bucket' \
  -H "apikey: YOUR_SERVICE_ROLE_KEY" \
  -H "Authorization: Bearer YOUR_SERVICE_ROLE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "product-images", "public": true}'
```

**Find your credentials:**

- Project Ref: Settings → General → Reference ID
- Service Role Key: Settings → API → `service_role` key (keep secret!)

### Option 3: Supabase CLI

```bash
supabase storage create product-images --public
```

---

## 🧪 Quick Test

After creating the bucket:

1. Go to **Storage** → **Buckets** → `product-images`
2. Try uploading a test image
3. Copy the public URL
4. Open it in a new tab - it should display the image

If the image displays, you're all set! 🎉

---

## 📋 Final Checklist

- [x] Products table created
- [x] RLS policies active
- [x] Storage policies created
- [x] Realtime triggers set up
- [ ] **Storage bucket `product-images` created** ← You are here
- [ ] Admin user created (Authentication → Users)
- [ ] Environment variables set (.env.local)
- [ ] App tested locally

Once the bucket is created, you're ready to run the app! 🚀
