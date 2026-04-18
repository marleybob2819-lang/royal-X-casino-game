# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Next.js development server
npm run build    # Production build
npm run start    # Run production server
npm run lint     # ESLint (next/core-web-vitals config)
```

## Architecture

**Next.js 14 App Router** static marketing site for RoyalX Casino (Pakistan-focused gaming platform). No backend API routes — purely content-driven with external integrations.

### Key directories

- `app/` — App Router pages. Root `layout.tsx` wraps all pages with Navbar, Footer, and global SEO metadata.
- `app/blog/[slug]/` — Dynamic blog post pages generated from data in `lib/data.ts`.
- `components/` — Split into `layout/` (Navbar, Footer), `sections/` (page-level sections), and `ui/` (atomic elements).
- `lib/config.ts` — Central config: `APK_URL`, `WHATSAPP_NUMBER`, `SUPPORT_EMAIL`. Edit here for external link changes.
- `lib/data.ts` — All site content (games, FAQs, blog posts, team, features). This is the primary content source (~33KB).
- `lib/seo.ts` — Metadata builder and JSON-LD schema generators (WebSite, Organization, FAQ, BreadcrumbList, SoftwareApplication).
- `types/index.ts` — Shared TypeScript interfaces: `Game`, `BlogPost`, `FAQ`, `Stat`, `TeamMember`, `Feature`.

### SEO

Every page uses `lib/seo.ts` utilities to generate `metadata` exports and JSON-LD structured data. Geo-targeting is configured for Pakistan. `app/robots.ts` and `app/sitemap.ts` are auto-generated.

### Design system

Custom Tailwind theme defined in `tailwind.config.ts`:
- Gold palette: `#D4AF37` (primary), `#F5D76E` (light), `#A07C10` (dark)
- Crimson: `#8B0000`
- Fonts: Cinzel (headings, serif) and Lato (body, sans-serif) via Google Fonts in root layout

### Config notes

- `next.config.js` disables Next.js image optimization (`unoptimized: true`) — use plain `<img>` or ensure images are pre-optimized.
- TypeScript strict mode is on; path alias `@/*` maps to the repo root.
