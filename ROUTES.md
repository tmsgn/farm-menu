# Application Routes

## 📍 Route Structure

This Next.js application uses the App Router with route groups for organization.

## 🌐 Public Routes (No Authentication Required)

### `/` - Public Menu Page

- **Path**: `app/(public)/page.tsx`
- **Access**: Public (no authentication)
- **Description**: Displays the digital menu with all active products
- **Features**:
  - Shows products where `is_active = true`
  - Real-time updates when admin makes changes
  - Mobile-first responsive design
  - Product cards with images, names, and descriptions

**Example URL**: `http://localhost:3000/`

---

## 🔐 Admin Routes (Authentication Required)

### `/admin/login` - Admin Login Page

- **Path**: `app/admin/login/page.tsx`
- **Access**: Public (login page)
- **Description**: Admin authentication page
- **Features**:
  - Email and password login form
  - Redirects to `/admin/dashboard` on successful login
  - Protected by middleware (redirects to login if accessing admin routes without auth)

**Example URL**: `http://localhost:3000/admin/login`

### `/admin/dashboard` - Admin Dashboard

- **Path**: `app/admin/dashboard/page.tsx`
- **Access**: Authenticated users only
- **Description**: Main admin panel for managing products
- **Features**:
  - Product creation form (left side)
  - Product list with edit/delete/activate controls (right side)
  - Real-time product updates
  - Logout button
- **Components**:
  - `ProductForm` - Form for creating/editing products
  - `ProductList` - List of all products with management controls

**Example URL**: `http://localhost:3000/admin/dashboard`

### `/admin/logout` - Logout Route Handler

- **Path**: `app/admin/logout/route.ts`
- **Method**: POST
- **Access**: Authenticated users
- **Description**: Handles admin logout
- **Behavior**: Signs out user and redirects to `/admin/login`

**Example URL**: `http://localhost:3000/admin/logout` (POST request)

---

## 🛡️ Route Protection

### Middleware Protection

- **File**: `middleware.ts`
- **Protected Routes**: All routes starting with `/admin` (except `/admin/login`)
- **Behavior**:
  - Checks for authenticated user
  - Redirects unauthenticated users to `/admin/login`
  - Allows access to `/admin/login` without authentication
  - Public routes (`/`) are always accessible

### Route Groups

- `(public)` - Public routes (doesn't affect URL structure)
- `(public)` - Public routes (doesn't affect URL structure)
- `admin` - Admin routes (adds `/admin` to URL structure)

Route groups `(public)` is organizational only. `admin` is a physical directory for routing.

---

## 📋 Route Summary Table

| Route               | Path               | Access        | Description                  |
| ------------------- | ------------------ | ------------- | ---------------------------- |
| **Home/Menu**       | `/`                | Public        | Public digital menu page     |
| **Admin Login**     | `/admin/login`     | Public        | Admin authentication page    |
| **Admin Dashboard** | `/admin/dashboard` | Authenticated | Product management dashboard |
| **Logout**          | `/admin/logout`    | Authenticated | Logout handler (POST)        |

---

## 🔄 Route Flow

### Public User Flow

```
/ → View Menu
```

### Admin Flow

```
/admin/login → /admin/dashboard → (Manage Products) → /admin/logout → /admin/login
```

### Unauthenticated Admin Access

```
/admin/dashboard → (Middleware redirects) → /admin/login
```

---

## 🎯 Key Route Behaviors

1. **Root Route (`/`)**

   - Always accessible
   - Shows active products only
   - Updates in real-time

2. **Admin Login (`/admin/login`)**

   - Accessible without authentication
   - Redirects to dashboard on successful login
   - Shows error messages for failed login

3. **Admin Dashboard (`/admin/dashboard`)**

   - Requires authentication
   - Redirects to login if not authenticated
   - Shows all products (active and inactive)
   - Allows full CRUD operations

4. **Logout (`/admin/logout`)**
   - POST endpoint only
   - Clears session
   - Redirects to login page

---

## 📝 Notes

- All routes use Next.js 16 App Router
- Route groups `(public)` and `(admin)` are for organization only
- Middleware handles authentication checks automatically
- Real-time updates work on both public and admin routes
- All admin routes are protected except the login page
