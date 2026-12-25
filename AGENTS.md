<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# GARDENSCAPE AGRITECH — Architecture & Project Rules

## Current Mode: Quote-Only Mode
- **No Displayed Prices**: All `₹` price tags, line totals, and subtotals are hidden across the storefront, Quick View, Inquiry Bag, and WhatsApp/Email dispatches. Products display `"Price on Request"` and services display `"Custom Site Quote"` / `"Monthly / Annual AMC"`.
- **Optional Future Pricing**: `price?: number | null` remains optional on `CatalogItem` and `CartItem` so full e-commerce pricing can be re-enabled cleanly later.
- **Empty Bag by Default**: `CartContext` (`gardenscape_bag_v2`) initializes `cartItems` to `[]` and clears the bag (`clearBag()`) immediately after `"Submit & Open WhatsApp"` snapshots the inquiry message.

## Folder Structure
```text
GS/
├── public/
│   └── images/                      # Real nursery, logo & project photos
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Fonts, SEO & OG metadata, CartProvider, Navbar & Footer
│   │   ├── opengraph-image.tsx      # Auto-generated 1200×630 branded Open Graph preview card
│   │   ├── twitter-image.tsx        # Twitter / X preview image re-export
│   │   ├── globals.css              # Tailwind CSS + editorial theme variables & animations
│   │   ├── page.tsx                 # Clean Home Page composing sections + GSAP ScrollTrigger
│   │   ├── shop/
│   │   │   ├── page.tsx             # Full filterable storefront (Quote-Only Mode)
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Dynamic Product Detail Page (PDP) with SEO metadata
│   │   └── api/                     # Future backend routes (orders, payments, inquiries)
│   ├── components/
│   │   ├── brand/
│   │   │   └── GardenscapeLogo.tsx  # Multi-variant brand logo ('full' | 'horizontal' | 'mark')
│   │   ├── layout/
│   │   │   ├── Navbar.tsx           # Floating header + Instagram + mobile menu + live Bag count
│   │   │   ├── Footer.tsx           # Editorial footer with email, phones & Instagram
│   │   │   └── QuickActionDock.tsx  # Floating WhatsApp / Instagram / Call / Bag dock
│   │   ├── sections/                # Home page sections
│   │   │   ├── HeroSection.tsx
│   │   │   ├── MarqueeStrip.tsx
│   │   │   ├── SpacesBentoSection.tsx
│   │   │   ├── BlueprintToBloomSection.tsx
│   │   │   ├── ProcessSection.tsx
│   │   │   ├── CatalogSection.tsx
│   │   │   └── ContactHubSection.tsx
│   │   ├── shop/                    # Reusable storefront UI blocks
│   │   │   ├── ProductCard.tsx
│   │   │   ├── QuickViewModal.tsx
│   │   │   ├── CartDrawer.tsx
│   │   │   ├── ShopCatalogClient.tsx
│   │   │   └── ProductDetailClient.tsx
│   │   └── ui/
│   │       ├── SafeImage.tsx        # Image wrapper with graceful botanical fallback
│   │       └── Toast.tsx            # Global toast feedback notification
│   ├── context/
│   │   └── CartContext.tsx          # Global Inquiry Bag synced with localStorage + Toast
│   ├── data/
│   │   ├── contact.ts               # Email, both phone numbers & WhatsApp config
│   │   ├── catalog.ts               # Typed products & services with URL slugs
│   │   └── content.ts               # Hero images, bento spaces & 4-step process data
│   ├── lib/
│   │   ├── whatsapp.ts              # WhatsApp message builder & wa.me link helpers
│   │   ├── email.ts                 # Gmail web compose + mailto fallback helpers
│   │   └── format.ts                # ₹ INR currency formatting utilities (reserved for future pricing)
│   └── types/
│       └── index.ts                 # Shared TypeScript interfaces
└── AGENTS.md
```

## Brand Palette
- **Deep Forest Green**: `#1A3A27` (primary brand, dark surfaces, headings)
- **Warm Ivory**: `#F5F2E9` (primary canvas background) & `#FAF8F2` (elevated surface)
- **Golden Ochre**: `#D5A04B` (highlights, badges, dividers)
- **Warm Terracotta**: `#C86E2D` (accent callouts)
- **Olive Sage**: `#6F873D` (botanical accents)
- **Architectural Navy**: `#162C3B` (Blueprint-to-Bloom architectural planning sections)

## Contact Constants (`src/data/contact.ts`)
- **Email**: `shreekantlohagale@gmail.com`
- **Primary Desk**: `+91 92846 19573` (`9284619573` / `919284619573`)
- **Secondary Desk**: `+91 84591 97397` (`8459197397` / `918459197397`)
- **Instagram**: `@gardenscape.agritech` (`https://www.instagram.com/gardenscape.agritech/`)
- **Location**: `Pune, Maharashtra, India`

## Coding & Architecture Rules
1. Keep static data in `src/data/`, shared types in `src/types/`, and pure helpers in `src/lib/`.
2. Use `CartContext` (`useCart`) for Inquiry Bag state, quick-view modal, toast notifications, and inquiry pre-selection; persist `cartItems` to `localStorage` (`gardenscape_bag_v2`) only after client hydration, default to `[]`, and call `clearBag()` on form submission after snapshotting the message.
3. Wrap GSAP + ScrollTrigger animations in `gsap.context()` with proper cleanup (`ctx.revert()`).
4. Use `SafeImage` for external/local imagery and `getGmailComposeUrl` + `getMailtoUrl` (`src/lib/email.ts`) for email dispatch.
5. In Next.js 16 App Router dynamic routes and `generateMetadata`, always treat `params` as a `Promise` and `await params`.
6. Keep all branding 100% **GARDENSCAPE AGRITECH** across all sections, metadata, and footer.
