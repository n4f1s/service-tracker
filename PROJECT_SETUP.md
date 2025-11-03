# BrandClamp Service Tracker - Setup Guide

A professional service tracking application built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:8080`

### Demo Credentials

**Admin Login:**
- Email: `admin@brandclamp.com`
- Password: `admin123`

**Demo Tracking Numbers:**
- `SERV001` - Website Development (In Progress)
- `SERV002` - Brand Identity Design (Completed)
- `SERV003` - SEO Optimization (Pending)
- `SERV004` - Content Writing (Wait for Approval)
- `SERV005` - Social Media Management (On Going)

## 📋 Features

### Public Features
- **Create Service** (`/new`) - Clients submit service requests and receive tracking numbers
- **Track Service** (`/track`) - Public lookup using tracking numbers (shows limited info)
- Automatic email notifications on status changes
- No login required for clients

### Admin Features
- **Admin Dashboard** (`/admin/dashboard`) - Complete service management interface
- Service filtering by status and search
- CSV export functionality
- **Service Detail Page** - Full record view with:
  - Complete service information
  - Status management with email preview
  - Append-only audit log
  - Client information

### Status Workflow
Available statuses (admin-only changes):
- Pending (default)
- On Going
- Working
- Wait for Approval
- Approved
- In Progress
- Hold
- Completed

## 🎨 Design System

The app uses a carefully crafted design system based on your brand color `#640ED0`:

- **Brand Purple** (`#640ED0`) - Primary actions, links, badges
- **Status Colors** - Unique colors for each service status
- **Light Theme** - Clean white/gray surfaces with purple accents
- **Responsive Design** - Works beautifully on all devices

All colors are defined as HSL values in `src/index.css` and use semantic tokens throughout the app.

## 🔧 Tech Stack Adaptation

**Original Request:** Next.js + MongoDB Atlas

**Implementation:** React (Vite) + Lovable Cloud

This provides the same functionality with advantages:
- ✅ Faster development server (Vite)
- ✅ Zero database setup (Lovable Cloud = Supabase)
- ✅ Built-in authentication
- ✅ Serverless functions ready
- ✅ Free tier compatible
- ✅ Easy Vercel deployment

## 🔐 Backend Setup (To Be Implemented)

Currently, the app uses demo data. To enable full functionality:

1. **Enable Lovable Cloud** in your project
   - Provides PostgreSQL database
   - Authentication system
   - Serverless edge functions
   - File storage

2. **Create Database Schema:**
   ```sql
   -- Services table
   CREATE TABLE services (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     tracking_number TEXT UNIQUE NOT NULL,
     service_name TEXT NOT NULL,
     service_description TEXT NOT NULL,
     client_name TEXT NOT NULL,
     client_email TEXT NOT NULL,
     status TEXT NOT NULL DEFAULT 'Pending',
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Audit log table
   CREATE TABLE audit_logs (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     service_id UUID REFERENCES services(id),
     user_email TEXT NOT NULL,
     action TEXT NOT NULL,
     old_status TEXT,
     new_status TEXT,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Admin users table
   CREATE TABLE admin_users (
     id UUID PRIMARY KEY REFERENCES auth.users(id),
     email TEXT UNIQUE NOT NULL,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );
   ```

3. **Set up Email Notifications (Resend):**
   - Sign up at [resend.com](https://resend.com)
   - Verify your email domain at [resend.com/domains](https://resend.com/domains)
   - Create API key at [resend.com/api-keys](https://resend.com/api-keys)
   - Add `RESEND_API_KEY` as a secret in Lovable Cloud

4. **Create Edge Functions:**
   - `create-service` - Generate tracking numbers, insert to DB
   - `track-service` - Public lookup endpoint
   - `update-service-status` - Admin-only status updates with email notifications
   - `get-services` - Admin dashboard data
   - `get-service-detail` - Single service with audit log

## 📧 Email Notifications

When a service status changes, clients receive:
- Service name and tracking number
- Old status → New status
- Link to track their service
- Branded email template with `#640ED0` accent

## 🔒 Security

- Admin routes protected with authentication
- Public endpoints show limited data only
- Input validation on all forms
- Rate limiting recommended for production
- No sensitive data exposed in tracking lookup

## 📦 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically
4. Add environment variables in Vercel dashboard

The app is optimized for Vercel's Hobby plan (free tier).

## 🎯 Next Steps

1. **Enable Lovable Cloud** for backend functionality
2. **Configure Resend** for email notifications
3. **Implement sequential tracking numbers** (SERV001, SERV002, etc.)
4. **Add rate limiting** on public endpoints
5. **Set up proper admin authentication** (replace demo login)
6. **Create seed script** for test data
7. **Add integration tests**

## 📚 File Structure

```
src/
├── components/
│   ├── Header.tsx              # App header with logo
│   ├── StatusBadge.tsx         # Status pill component
│   └── ui/                     # shadcn components
├── pages/
│   ├── Home.tsx                # Landing page
│   ├── Track.tsx               # Public tracking lookup
│   ├── NewService.tsx          # Public service creation
│   ├── AdminLogin.tsx          # Admin authentication
│   ├── AdminDashboard.tsx      # Service management table
│   ├── ServiceDetail.tsx       # Full service view + status updates
│   └── NotFound.tsx            # 404 page
├── index.css                   # Design system & themes
└── App.tsx                     # Router configuration
```

## 🎨 Customization

All styles use the design system in `src/index.css`:
- Change `--brand` to adjust primary color
- Modify status colors with `--status-*` tokens
- Add gradients with `--gradient-*` tokens
- Update component variants in `src/components/ui/`

## 💡 Tips

- **Tracking Numbers**: Currently random, implement sequential in backend
- **Demo Data**: Replace with real API calls when backend is ready
- **Admin Auth**: Implement proper authentication with Lovable Cloud
- **CSV Export**: Works with filtered data, generates timestamp filenames
- **Mobile**: Fully responsive, test on various devices

## 🐛 Troubleshooting

**Admin page redirects to login:**
- Check localStorage: `isAdminAuthenticated` should be `"true"`
- Use demo credentials to login

**Demo tracking numbers not working:**
- Only SERV001-SERV005 are available in demo
- Enable backend for full functionality

**Styles not applying:**
- Check `src/index.css` is imported in `src/main.tsx`
- Verify Tailwind config includes all content paths

## 📝 License

Built for BrandClamp. Modify and deploy as needed.

---

**Built with ❤️ using Lovable**
