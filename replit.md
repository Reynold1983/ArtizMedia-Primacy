# Primacy In-Home Care Website

## Overview

Primacy In-Home Care is a healthcare website for an in-home care service provider operating in Kerala, India. The company is positioned as the Indian extension of Primacy Care Australia, emphasizing 15+ years of Australian healthcare expertise and international clinical standards. The website serves both local families and NRI (Non-Resident Indian) families who need to coordinate care for elderly parents remotely.

The core marketing campaign is "Dignified Aging" - positioning elder care as a proactive life-stage plan rather than a crisis response. Key features include a free 65+ assessment tool, service information, franchise opportunities, and an overseas family coordination portal.

## Recent Changes (January 2026)

### Dignified Aging Campaign Launch
- **New Landing Page**: `/dignified-aging` with scroll-based storytelling, Philosophy section, Stage 1/2 tabbed workflows, and integrated assessment form
- **Stage 1 (Transition Bridge)**: 5-step hospital-to-home workflow with Recovery Plus Support protocol badge
- **Stage 2 (Proactive Planning)**: Recommended path with Primacy Care Australia Standards badge, based on Australian Aged Care model
- **SmartBanner**: Dismissible campaign banner promoting "Free 65+ Assessment" across all pages
- **Navigation Update**: Renamed "Packages" to "Dignified Aging Plans" in header/footer
- **CTA Standardization**: All CTAs site-wide updated to "Free 65+ Assessment" pointing to `/dignified-aging#assessment`
- **Evergreen Messaging**: Removed all specific dates (2008, 2015, etc.) from About page; replaced with evergreen metrics (15+ Years, 500+ Families, Australian Standards)
- **Legacy Routes**: `/assessment` and `/packages` now redirect to `/dignified-aging`
- **Branding**: Emphasized "Primacy Group (Australia | India)" partnership throughout

### Triple-Partnership Integration
- **Contact Update**: Primary phone updated to +91 99954 44167, email to info@primacyinhomecare.co.in
- **Partnership Section**: New 3-column layout on Home and About pages featuring:
  - Primacy In-Home Care India (Local Expertise)
  - Primacy Care Australia (Clinical Governance) - linked to primacycare.com.au
  - Recovery Plus Support (Specialist Recovery Partner) - linked to recoveryplussupport.com.au
- **Footer Partnership Ribbon**: "Partnering With" section with links to Australian partners
- **SEO Metadata**: Updated across pages to include partnership messaging
- **Partner Links**: External links use `rel="noopener nofollow"` for SEO best practices

### Brand Alignment with Primacy Care Australia (February 2026)
- **Colour Palette**: Primary changed from teal (#0d9488) to warm orange (#f3943c) matching primacycare.com.au
- **Font**: Changed from Plus Jakarta Sans/Inter to Jost (same font used on Australian site)
- **Text Colours**: Foreground updated to dark navy (#1e293b), muted text to blue-grey (#67768e)
- **Accent Tones**: Light orange tints for accent/sidebar instead of teal
- **Dark Mode**: Orange primary adjusted to HSL 29 88% 55% for dark backgrounds
- **Font Fallback**: Jost → Helvetica Neue → Arial → sans-serif

### World-Class Enhancements (February 2026)
- **Scroll Animations**: Intersection Observer-based fade-in/slide-up animations on all major sections (ScrollReveal, StaggerChildren components)
- **Floating WhatsApp Button**: Fixed bottom-right with pulse animation and auto-tooltip for instant contact
- **Animated Counters**: Stats count up when scrolled into view (e.g., "15+" on About page)
- **FAQ Section**: 8-question accordion on Dignified Aging page with structured FAQ schema
- **Structured Data (JSON-LD)**: MedicalOrganization, HomeHealthCareService, and FAQPage schemas for rich Google results
- **Back-to-Top Button**: Smooth scroll, appears after 500px scroll depth
- **SEO Files**: sitemap.xml and robots.txt in client/public/ for search engine crawling
- **Registration References Removed**: All NDIS and AHPRA registration claims removed; replaced with "Australian Standards" and "500+ Families" trust badges

### Golden Era Content Update (February 2026)
- **Emotional Narrative**: Dignified Aging page rewritten with "Golden Era" emotional copy - "Our parents gave us everything...now plan their Golden Era"
- **Stream Rename**: "Stage 1/Stage 2" renamed to "Stream 1: Immediate Care" and "Stream 2: Golden Era Assessment & Future Care Planning"
- **Gratitude Section**: "One Moment of Gratitude. One Professional Plan." emotional closing section before assessment form
- **FAQ Updated**: 8 questions rewritten with Golden Era and stream terminology

### About Page Rebuild (February 2026)
- **Hero**: New headline "Caring for Life's Golden Era with Dignity and Professionalism" with dual CTAs
- **Philosophy Section**: "Dignity at Every Stage of Care" with 4 pillars (relationship, independence, family partnership, cultural sensitivity)
- **Two Streams Core Section**: Detailed Stream 1 (SIL & Immediate Care) and Stream 2 (Dignified Aging & Care Planning) with services, audience, and emotional positioning
- **Stream Connector**: "Care That Moves With You" section explaining how clients transition between streams
- **Why Primacy**: 5 value proposition cards (family-centred, clinical standards, cultural sensitivity, independence, long-term partnership)
- **SEO**: Updated title "About Us - Primacy In-Home Care Kerala" and meta description

### Two-Stream Service Model (February 2026)
- **Stream 1 Dedicated Page**: New `/immediate-care` page with SIL (Supported Independent Living), Crisis Intervention, Hospital Transition & Discharge Support, and In-Home Nursing & Clinical Care sections
- **Stream 2 Expanded**: Dignified Aging page restructured with dedicated sub-sections for Dignified Aging Assessment (Step 1), Care Planning Services (Step 2), and Care Coordination Services (Step 3)
- **Stream Overview**: Both pages feature stream overview cards showing both pathways with connector messaging
- **Navigation Updated**: Two primary nav items: "Immediate Care & SIL" and "Dignified Aging & Care Planning" (Careers moved to footer only)
- **Homepage TwoStreamsSection**: New side-by-side stream comparison component on homepage between PartnershipSection and ServicesSection
- **Connector Messaging**: "Whether care is needed urgently or planned thoughtfully..." connector line used across homepage, Dignified Aging page, and Immediate Care page
- **Stream-Specific CTAs**: Stream 1 uses "Need Immediate Support" / "Hospital Discharge Support" / "SIL Enquiries"; Stream 2 uses "Plan the Golden Era" / "Book an Assessment"
- **SmartBanner**: Updated to promote both streams: "Two pathways to dignified care"
- **Hero Section**: Added subtle "Need immediate care?" link to /immediate-care
- **CTA Section**: Added "Need immediate care instead?" connector below main CTAs

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful JSON APIs under `/api/*` prefix
- **Development**: Vite dev server with HMR proxied through Express

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Drizzle-Zod for automatic schema-to-validation generation
- **Current Storage**: In-memory storage implementation (`MemStorage` class) with PostgreSQL-ready schema

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), and shared code (`shared/`) in single repository
- **Path Aliases**: `@/` for client source, `@shared/` for shared modules
- **Component Architecture**: Reusable UI components in `components/ui/`, feature components at `components/` root
- **Internationalization**: Custom language context with English/Malayalam translations
- **Theme System**: Dark/light mode with CSS variables and Tailwind

### Build System
- **Development**: `npm run dev` runs TSX for server with Vite middleware
- **Production**: Custom build script bundles server with esbuild, client with Vite
- **Database**: `npm run db:push` for Drizzle schema migrations

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- **Session Store**: connect-pg-simple for Express sessions (prepared but may not be active)

### Analytics
- **Google Analytics**: Optional, configured via `VITE_GA_MEASUREMENT_ID` environment variable

### UI Component Libraries
- **Radix UI**: Full suite of accessible primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: For carousel components
- **React Day Picker**: Calendar component

### Form & Validation
- **Zod**: Schema validation
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Zod integration for React Hook Form

### API Endpoints
The server exposes three main API endpoints:
- `POST /api/assessment` - Submit 65+ assessment requests
- `POST /api/contact` - Submit contact form inquiries
- `POST /api/franchise` - Submit franchise partnership inquiries
- Corresponding `GET` endpoints for retrieving submissions

### SEO & Meta
- **React Helmet Async**: Dynamic meta tag management
- **Structured Data**: JSON-LD for local business schema