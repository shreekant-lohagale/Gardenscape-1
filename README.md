# GARDENSCAPE AGRITECH

**Where Nature Meets Innovation.**  
Editorial landscape architecture, turnkey garden execution, retail & wholesale nursery plants, designer planters, and organic growing media—crafted in collaboration with **MPLA Architect**.

## Tech Stack
- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond` + `Plus Jakarta Sans`)
- **Motion**: GSAP + ScrollTrigger
- **Icons**: Lucide React

## Project Structure
```text
src/
├── app/
│   ├── layout.tsx          # Root layout, Google Fonts, CartProvider, Navbar & Footer
│   ├── globals.css         # Tailwind CSS & custom animations
│   ├── page.tsx            # Home page composing sections + GSAP ScrollTrigger
│   └── shop/
│       ├── page.tsx        # Filterable Quote-Only storefront (/shop)
│       └── [slug]/page.tsx # Dynamic offering detail page (/shop/[slug])
├── components/
│   ├── brand/              # GardenscapeLogo
│   ├── layout/             # Navbar, Footer, QuickActionDock
│   ├── sections/           # Hero, Marquee, SpacesBento, BlueprintToBloom, Process, Catalog, ContactHub
│   ├── shop/               # ProductCard, QuickViewModal, CartDrawer, ShopCatalogClient, ProductDetailClient
│   └── ui/                 # SafeImage, Toast
├── context/
│   └── CartContext.tsx     # Hydration-safe Inquiry Bag (localStorage) & toast state
├── data/
│   ├── catalog.ts          # 10 products & services with slugs (Quote-Only Mode)
│   ├── contact.ts          # Email, phone numbers & WhatsApp desk options
│   └── content.ts          # Hero, bento spaces & 4-step process data
├── lib/
│   ├── email.ts            # Gmail web compose + mailto fallback helpers
│   ├── format.ts           # Currency formatting utility
│   └── whatsapp.ts         # WhatsApp message builder & wa.me link helpers
└── types/
    └── index.ts            # Shared TypeScript interfaces
```

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Lint and build for production
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
