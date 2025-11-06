# Overview

This is a premium marketing funnel web application for "울트라무송 3분패치" (UltraMusong 3-Minute Patch), a Korean wellness product made from exclusive "목어석" (Mokeoseok) mineral. The application is designed to guide potential customers through a conversion funnel: from pain awareness → diagnostic quiz → sample request → purchase decision.

The application is built as a full-stack TypeScript monorepo with a React frontend and Express backend, styled with Tailwind CSS using the shadcn/ui component library with a premium wellness aesthetic.

# Recent Changes

**November 6, 2025** - Fixed Header Implementation & How-To-Use Page Enhancement
- **Fixed Header Across All Pages**:
  - Header remains visible at top during scrolling (fixed positioning with z-50)
  - Added appropriate top padding to all pages to prevent content overlap
  - Pages with pt-16: Home, OfficeFit, SeniorPower, ActiveBoost, StressFreedom
  - HowToUse hero section: pt-48 for proper spacing
  - Quiz, SampleRequest, Admin already had pt-20/pt-24
  - Header: 64px height with backdrop-blur effect
  - Fixed TypeScript errors in Admin.tsx (null checks for painArea and jobType)
- How-To-Use Page & Product Enhancement
- Added premium product package sections to all 4 segment pages:
  - Product package images with segment-specific variants:
    - OfficeFit: Ultra Fit (12 patches, 59mm × 42mm) - IMG_0093
    - SeniorPower: Ultra Power (10 patches, 85mm × 50mm) - IMG_0096
    - ActiveBoost: Ultra Boost (12 patches, 72mm × 38mm) - IMG_0095
    - StressFreedom: Ultra Freedom (36 patches, 28mm × 28mm) - IMG_0094
  - Certification badges (ISO 9001, Korea Halal) with visual emphasis
  - Patent technology highlights (Vital stone 에너지 전달 시스템)
  - Gradient background effects with hover-elevate interactions
- Created comprehensive research data & statistics sections:
  - Visual statistics cards with segment-specific metrics:
    - OfficeFit: 84% 재구매율, 92% 만족도 (n=328)
    - SeniorPower: 88% 재구매율, 94% 만족도 (n=412)
    - ActiveBoost: 81% 재구매율, 90% 만족도 (n=287)
    - StressFreedom: 86% 재구매율, 93% 만족도 (n=356)
  - Clinical evidence tables with before/after metrics
  - Research attribution to university hospital partnerships
  - lucide-react icons (BarChart3, Trophy, Package) for visual consistency
- Comprehensive testability implementation:
  - Added data-testid to all product info elements (patches, certification, patent)
  - Added data-testid to statistics cards and values
  - Added data-testid to research tables and improvement metrics
  - Segment-specific test IDs for table rows and data points
- **NEW: Created HowToUse page** (`/how-to-use`):
  - 4-step comprehensive usage guide based on moosongltc.com reference
  - **Visual enhancement with custom images for each step**:
    - Generated 4 high-quality images showing proper patch usage
    - Step 1 image: Preparing_skin_area_cleaning (person cleaning shoulder area)
    - Step 2 image: Applying_patch_to_shoulder (hands applying patch)
    - Step 3 image: Comfortable_wearing_experience_relaxed (person wearing patch comfortably)
    - Step 4 image: Gentle_patch_removal_skincare (gentle removal and skincare)
    - All images: 4:3 aspect ratio, h-64 fixed height, object-cover for responsive design
    - Images integrated with rounded-xl corners and proper spacing (mb-8)
  - Step 1: 부착 부위 준비 (Prepare the Area - clean, dry, check for lotions)
  - Step 2: 패치 부착 (Apply the Patch - remove film, position, press)
  - Step 3: 사용 경험 (Experience - 3분 효과, 8-10시간 착용 가능)
  - Step 4: 제거 및 관리 (Remove and Care - gentle removal, skin care)
  - Pro tips section (최적 사용 시간, 정확한 부위 선택, 정기적 교체)
  - Full SEO optimization with meta tags and Open Graph
  - Header navigation link added (desktop + mobile)
  - Comprehensive data-testid attributes for all steps, checklists, and images (img-step1 through img-step4)
  - Gradient-styled step cards with lucide-react icons (Droplets, Hand, Clock, Sparkles)
  - CTA linking to sample request page
- Previous: SEO Optimization & Visual Design Enhancement
  - Added 4 segment-specific landing pages with complete SEO optimization
  - Implemented comprehensive SEO for Google/Naver (OG tags, Twitter Cards, JSON-LD)
  - Enhanced visual design with larger typography and improved spacing
  - Strict UI guideline adherence (shadcn size variants, lucide-react icons only)
  - Installed react-helmet package for comprehensive meta tag management

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript
- Vite for development server and production builds
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management

**UI Component System**
- shadcn/ui component library with "new-york" style preset
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- CSS custom properties for theming (light/dark mode support)
- Korean-optimized typography using Pretendard font

**State Management Pattern**
- Server state managed by TanStack Query
- Local state stored in localStorage (quiz answers)
- Form state managed by react-hook-form with Zod validation
- Toast notifications for user feedback

**Page Structure**
- `/` - Home page with hero, problem/solution sections, testimonials, comparison table
- `/how-to-use` - Step-by-step usage instructions (4-step guide for proper patch application)
- `/quiz` - Multi-step pain diagnostic questionnaire
- `/sample` - Sample request form (collects user data and quiz results)
- `/admin` - Administrative dashboard to view sample requests
- **Segment-Specific Landing Pages** (SEO-optimized with Open Graph, Twitter Card, JSON-LD):
  - `/office-fit` - OfficeFit page targeting 30-40대 office workers (어깨·목 결림)
  - `/senior-power` - SeniorPower page targeting 50-60대 seniors (허리·무릎 통증)
  - `/active-boost` - ActiveBoost page targeting 30-50대 active workers (근육 피로)
  - `/stress-freedom` - StressFreedom page targeting 20-40대 stressed individuals (두통·불면)

## Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Custom middleware for request logging and JSON parsing
- RESTful API design pattern

**API Endpoints**
- `POST /api/sample-requests` - Create sample request
- `GET /api/sample-requests` - Retrieve all sample requests (admin)

**Development vs Production**
- Development: Vite middleware integrated for HMR
- Production: Static file serving from compiled dist folder
- Replit-specific plugins for error overlay and dev tooling

## Data Layer

**Database**
- PostgreSQL (via Neon serverless)
- Drizzle ORM for type-safe database queries
- WebSocket-based connection pooling for serverless environments

**Schema Design**
Two main tables:
1. `users` - User authentication (username/password)
   - UUID primary keys
   - Unique username constraint
2. `sample_requests` - Sample request submissions
   - Stores user contact info (name, phone, email, address)
   - Captures quiz responses (pain area, job type, posture duration, etc.)
   - Consent tracking
   - Timestamp for ordering

**Validation Layer**
- Zod schemas derived from Drizzle table definitions (drizzle-zod)
- Type-safe insert operations with validation at API boundaries

## Design System

**Color Scheme**
- CSS custom properties for theme tokens
- Semantic color naming (primary, secondary, destructive, muted, accent)
- Separate border colors for enhanced depth
- Elevation system using opacity overlays (--elevate-1, --elevate-2)

**Typography Scale**
- Tailwind text size utilities (text-sm through text-7xl)
- Korean language optimized with Pretendard font family
- Responsive sizing with sm/md/lg breakpoints

**Spacing System**
- Tailwind spacing scale (4px increments)
- Consistent component padding (p-6 to p-8 for cards)
- Section padding (py-16 to py-32)

**Component Patterns**
- Card-based layouts with borders and shadows
- Hover/active states using elevation classes
- Icon + text combinations (lucide-react icons)
- Progressive disclosure for forms

# External Dependencies

## Core Infrastructure
- **Neon Database** - Serverless PostgreSQL hosting
  - WebSocket-based connection via `@neondatabase/serverless`
  - Connection string via `DATABASE_URL` environment variable

## UI Component Libraries
- **Radix UI** - Headless accessible component primitives
  - 20+ component primitives (Dialog, Dropdown, Tabs, etc.)
  - Fully accessible, keyboard navigable
- **shadcn/ui** - Pre-styled component collection
  - Built on Radix UI primitives
  - Tailwind CSS integration
  - "new-york" style variant

## Styling & Design
- **Tailwind CSS** - Utility-first CSS framework
- **Pretendard Font** - Korean-optimized web font (via jsDelivr CDN)
- **lucide-react** - Icon library (STRICT: NO emojis allowed, always use lucide-react icons)

## SEO & Meta Tags
- **react-helmet** - Comprehensive meta tag management for SEO
  - Open Graph tags for social media sharing
  - Twitter Card tags
  - JSON-LD structured data with Product schema
  - Korean language optimization (lang="ko", og:locale="ko_KR")
  - Canonical URLs for each page
  - Robots directives for search engine crawling

## Form & Validation
- **react-hook-form** - Form state management
- **Zod** - Schema validation library
- **@hookform/resolvers** - Integration between react-hook-form and Zod

## Development Tools
- **Vite** - Build tool and dev server
- **Replit-specific plugins**:
  - `@replit/vite-plugin-runtime-error-modal` - Runtime error overlay
  - `@replit/vite-plugin-cartographer` - Project structure visualization
  - `@replit/vite-plugin-dev-banner` - Development mode indicator

## Database & ORM
- **Drizzle ORM** - TypeScript ORM
  - `drizzle-orm` - Core ORM library
  - `drizzle-kit` - Schema migration tool
  - `drizzle-zod` - Zod schema generation from Drizzle tables

## Routing & State
- **wouter** - Minimal client-side router (~1.5KB)
- **@tanstack/react-query** - Server state management with caching

## Asset Management
- Static images stored in `attached_assets/generated_images/`
- Vite alias `@assets` points to `attached_assets` directory
- Product images, hero backgrounds, lifestyle photography