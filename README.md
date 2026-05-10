# Milestone Global IT Limited — Website

A production-ready, full-stack marketing website for Milestone Global IT Limited — a company that helps local businesses grow with intelligent AI agents.

## Features

| Feature | Description |
|---|---|
| **Marketing site** | Home, About, Services, Contact pages with animations |
| **AI Chatbot** | Floating chat widget that collects leads via a conversational flow |
| **Contact Form** | Full contact form with server-side validation |
| **Admin Dashboard** | JWT-authenticated dashboard at `/admin` — hidden from public navigation |
| **MongoDB** | Leads and messages stored in MongoDB Atlas |
| **JWT Auth** | Secure httpOnly cookie-based authentication for admin |

## Tech Stack

- **Frontend**: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4
- **Backend**: Next.js API Routes (Node.js runtime)
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (jsonwebtoken)
- **Animations**: Framer Motion
- **UI**: shadcn/ui · Lucide React icons

## Folder Structure

```
src/
├── app/
│   ├── page.tsx              # Home
│   ├── about/page.tsx        # About
│   ├── services/page.tsx     # Services
│   ├── contact/page.tsx      # Contact
│   ├── admin/
│   │   ├── page.tsx          # Dashboard (protected)
│   │   └── login/page.tsx    # Admin login
│   └── api/
│       ├── contact/          # POST — save contact form
│       ├── chat/             # POST — chatbot messages + save lead
│       └── admin/
│           ├── auth/         # POST login / DELETE logout
│           ├── leads/        # GET, PATCH, DELETE
│           └── messages/     # GET, PATCH, DELETE
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── home/                 # Hero, ServicesPreview, HowItWorks, WhyUs, Testimonials, CTABanner
│   ├── chatbot/              # ChatbotWidget
│   ├── contact/              # ContactForm
├── lib/
│   ├── mongodb.ts            # DB connection singleton
│   ├── auth.ts               # JWT helpers
│   └── types.ts              # Shared TypeScript types
└── models/
    ├── Lead.ts               # Mongoose Lead model
    └── Message.ts            # Mongoose Message model
```

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up MongoDB Atlas (free)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free M0 cluster
3. Create a database user (username + password)
4. Whitelist your IP under Network Access
5. Copy the connection string (Driver: Node.js)

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your real values:

```env
MONGODB_URI=mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/milestone-global-it
JWT_SECRET=your-random-secret-min-32-chars
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=YourSecurePassword!
```

### 4. Run development server

```bash
npm run dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/contact` | — | Submit contact form |
| POST | `/api/chat` | — | Chatbot step / save lead |
| POST | `/api/admin/auth` | — | Admin login |
| DELETE | `/api/admin/auth` | Cookie | Admin logout |
| GET | `/api/admin/leads` | Cookie | List leads |
| PATCH | `/api/admin/leads` | Cookie | Update lead status |
| DELETE | `/api/admin/leads` | Cookie | Delete lead |
| GET | `/api/admin/messages` | Cookie | List messages |
| PATCH | `/api/admin/messages` | Cookie | Update message status |
| DELETE | `/api/admin/messages` | Cookie | Delete message |

## Deployment (Vercel)

```bash
npm i -g vercel && vercel
```

Add all env vars under **Vercel → Project → Settings → Environment Variables**.

## Admin Access

Navigate to `/admin/login` — there is no link in the navbar by design. Login with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from your env file. Session is 8 hours via httpOnly JWT cookie.

## Customisation

| What | Where |
|---|---|
| Company info / contact | `src/components/layout/footer.tsx` |
| Page metadata / SEO | `src/app/layout.tsx` |
| Chatbot script | `src/app/api/chat/route.ts` → `responses` object |
| Brand colours | `src/app/globals.css` → `:root` variables |
| Testimonials | `src/components/home/testimonials.tsx` |
| Team members | `src/app/about/page.tsx` → `team` array |
| Services | `src/app/services/page.tsx` → `services` array |
