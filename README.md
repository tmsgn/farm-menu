# Digital Dynamic Menu - African Farm Products

A production-ready, mobile-first digital menu web application for an African farm-focused business. Built with Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui, and Supabase.

## Features

### Public Menu (No Authentication Required)

- 🎨 Mobile-first design optimized for phones
- 📱 Clean, modern digital menu interface
- 🖼️ Product display with images, names, and descriptions
- ⚡ Real-time updates when admin makes changes (Supabase Realtime)
- 🌾 African farm/agriculture inspired theme (earthy colors: green, brown, beige)
- ✨ Smooth UI interactions and subtle animations

### Admin Dashboard (Authentication Required)

- 🔐 Secure admin authentication using Supabase Auth
- 🛡️ Protected admin routes using Next.js middleware
- ➕ Add new products
- 📤 Upload product images to Supabase Storage
- ✏️ Edit product name, description, and image
- 🗑️ Delete products
- 🔄 Toggle product active/inactive state
- 📊 Clean, user-friendly admin UI

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Supabase
  - Authentication (Email + Password)
  - PostgreSQL Database
  - Storage (for product images)
  - Realtime (for live updates)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Supabase account ([supabase.com](https://supabase.com))

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. **Install dependencies**

```bash
   bun install
   # or
   npm install
```

3. **Set up Supabase**

   - Follow the detailed instructions in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
   - Create your Supabase project
   - Set up the database table and storage bucket
   - Enable Realtime

4. **Configure environment variables**
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

5. **Run the development server**

   ```bash
   bun dev
   # or
   npm run dev
   ```

6. **Open your browser**
   - Public menu: [http://localhost:3000](http://localhost:3000)
   - Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## Project Structure

```
app/
 ├─ (public)/
 │   └─ page.tsx            # Public menu page
 │
 ├─ admin/
 │   ├─ login/
 │   │   └─ page.tsx         # Admin login page
 │   ├─ dashboard/
 │   │   ├─ page.tsx         # Admin dashboard
 │   │   ├─ product-form.tsx # Product form component
 │   │   └─ product-list.tsx # Product list component
 │   └─ logout/
 │       └─ route.ts         # Logout route handler
 │
 ├─ layout.tsx               # Root layout
 └─ globals.css              # Global styles

lib/
 ├─ supabase/
 │   ├─ client.ts            # Browser Supabase client
 │   ├─ server.ts            # Server Supabase client
 │   └─ middleware.ts        # Middleware helper
 ├─ types.ts                 # TypeScript types
 └─ utils.ts                 # Utility functions

components/
 ├─ ui/                      # shadcn/ui components
 └─ toaster.tsx              # Toast notification provider

middleware.ts                # Next.js middleware for route protection
```

## Database Schema

### Products Table

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Security

- **Row Level Security (RLS)**: Enabled on all tables
- **Public Access**: Read-only access to active products
- **Admin Access**: Full CRUD access for authenticated users
- **Route Protection**: Middleware protects admin routes
- **Storage Policies**: Secure image upload/access policies

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your project in Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (your Vercel URL)
4. Deploy!

The app is production-ready and will work immediately after setting environment variables.

## Features in Detail

### Real-time Updates

The public menu automatically updates when admin makes changes to products. This is powered by Supabase Realtime subscriptions.

### Image Management

- Images are uploaded to Supabase Storage
- Public URLs are stored in the database
- Automatic image optimization with Next.js Image component

### Mobile-First Design

- Responsive layout that works on all screen sizes
- Touch-friendly buttons and interactions
- Optimized for mobile viewing

### Admin Features

- Create, read, update, delete products
- Toggle product visibility (active/inactive)
- Upload and manage product images
- Real-time product list updates

## Troubleshooting

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for detailed troubleshooting steps.

Common issues:

- **Images not uploading**: Check storage bucket policies
- **Real-time not working**: Ensure Realtime is enabled
- **Can't log in**: Verify user exists in Supabase Auth
- **RLS errors**: Check database policies

## License

This project is built for production use. Customize as needed for your business.

## Support

For issues related to:

- **Supabase**: Check [Supabase Documentation](https://supabase.com/docs)
- **Next.js**: Check [Next.js Documentation](https://nextjs.org/docs)
- **shadcn/ui**: Check [shadcn/ui Documentation](https://ui.shadcn.com)

---

Built with ❤️ for African farm businesses
