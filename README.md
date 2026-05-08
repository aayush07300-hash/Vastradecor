# TOPSHELF — Premium Ecommerce Platform

A production-ready, full-stack luxury ecommerce website built with modern web technologies. Inspired by high-end brands like Apple, Zara, and COS.

![TopShelf](https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=400&fit=crop)

## ✨ Features

### Public Storefront
- **Homepage** — Hero carousel, category grid, deals countdown, product rows, testimonials, social gallery
- **Shop/Collections** — Filter by price, sort, grid toggle (3/4 columns)
- **Product Detail** — Image gallery, size/color selection, reviews, related products
- **Cart** — Slide-out drawer + dedicated cart page with coupon support
- **Checkout** — Multi-step checkout (shipping → payment → review)
- **Search** — Full-text product search
- **Wishlist** — Save items for later
- **Auth** — Login, register, forgot password (Google OAuth ready)
- **Account** — Profile, order history
- **Static Pages** — About, contact, FAQ, privacy, terms, shipping, returns, sizing guide

### Admin Dashboard
- **Dashboard** — Revenue stats, recent orders, top products
- **Product Management** — Full CRUD with image upload, sizes, pricing, flags
- **Category Management** — Create and manage product categories
- **Order Management** — View, filter, and update order statuses
- **Customer Management** — View customer profiles and spending
- **Coupon Management** — Create & manage discount codes
- **Banner Management** — Control hero carousel slides
- **Settings** — Store configuration

### Technical
- Framer Motion animations throughout
- Glassmorphism navbar with scroll blur
- Mobile-first responsive design
- Cart persistence via localStorage
- Prisma ORM with PostgreSQL schema
- TypeScript end-to-end
- SEO-optimized with OpenGraph tags

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | TailwindCSS 4 |
| Animations | Framer Motion |
| State | Zustand |
| Icons | Lucide React |
| Carousel | Embla Carousel |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Auth | JWT + Google OAuth |
| Payments | Stripe |
| Storage | Cloudinary |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database (recommended: [Supabase](https://supabase.com))

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd topshelf-ecommerce

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database (optional)
npx prisma db seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Dashboard
Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)

## 📁 Project Structure

```
topshelf-ecommerce/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/                    # Static assets
├── src/
│   ├── app/
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── about/             # About page
│   │   ├── account/           # User account pages
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout flow
│   │   ├── collections/[slug] # Shop/category pages
│   │   ├── contact/           # Contact page
│   │   ├── faq/               # FAQ page
│   │   ├── forgot-password/   # Password reset
│   │   ├── help/[slug]        # Help pages (privacy, terms, etc.)
│   │   ├── login/             # Login page
│   │   ├── products/[slug]    # Product detail
│   │   ├── register/          # Registration page
│   │   ├── search/            # Search results
│   │   ├── wishlist/          # Wishlist page
│   │   ├── globals.css        # Design system
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Homepage
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, CartDrawer, etc.
│   │   └── ui/                # ProductCard, AnimatedSection, etc.
│   ├── lib/
│   │   ├── constants.ts       # Mock data & helpers
│   │   ├── db.ts              # Prisma client
│   │   └── utils.ts           # Utility functions
│   ├── store/
│   │   └── cart-store.ts      # Cart state (Zustand)
│   └── types/
│       └── index.ts           # TypeScript types
├── .env.example               # Environment template
├── next.config.ts             # Next.js configuration
├── package.json
└── tsconfig.json
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#F6F4EF` (cream) |
| Cards | `#FFFFFF` |
| Primary Text | `#111111` (charcoal) |
| Muted Text | `#6B6B6B` |
| Border | `#E8E5DE` |
| Sale | `#C75050` |
| Font | Inter |
| Card Radius | 16px |
| Button Radius | 100px (pill) |

## 🔧 Environment Variables

See `.env.example` for all required variables:
- `DATABASE_URL` — Supabase PostgreSQL connection string
- `JWT_SECRET` — Secret for JWT token signing
- `STRIPE_SECRET_KEY` — Stripe API key
- `CLOUDINARY_*` — Image storage config
- `GOOGLE_CLIENT_*` — Google OAuth credentials

## 📦 Deployment

### Frontend (Vercel)
```bash
# Push to GitHub, connect to Vercel
# Set environment variables in Vercel dashboard
npm run build
```

### Database (Supabase)
1. Create a new Supabase project
2. Copy the database URL to `.env`
3. Run `npx prisma db push`

## 📄 License

MIT License
