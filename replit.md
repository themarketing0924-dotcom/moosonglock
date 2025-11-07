# Overview

This project is a premium marketing funnel web application for "울트라무송 3분패치" (UltraMusong 3-Minute Patch), a Korean wellness product. The application aims to convert potential customers by guiding them through a funnel that includes pain awareness, a diagnostic quiz, a sample request, and ultimately a purchase decision. It targets various demographics with segment-specific content and includes a comprehensive referral marketing system for affiliate partners. The business vision is to capture a significant share of the rapidly growing digital healthcare and diagnostic medical device markets with an innovative, non-invasive wellness solution.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React 18 and TypeScript, using Vite for development and builds. Wouter is used for client-side routing, and TanStack Query manages server state. The UI leverages shadcn/ui with a "new-york" style preset, built on Radix UI primitives and styled with Tailwind CSS, utilizing custom design tokens and a Korean-optimized Pretendard font. State management includes TanStack Query for server state, localStorage for local state (quiz answers and user authentication), and react-hook-form with Zod for form management. The application features a home page with referral tracking, a professional "how-to-use" instruction guide (modeled after medical patch instruction manuals with warnings, body diagrams, detailed 4-step usage instructions, and product-specific patch sizes), a multi-step diagnostic quiz, a sample request form, an admin dashboard, four SEO-optimized segment-specific landing pages (OfficeFit, SeniorPower, ActiveBoost, StressFreedom), an affiliate authentication system (login/register), and a comprehensive affiliate dashboard with SNS sharing capabilities.

## Backend Architecture

The backend is an Express.js application written in TypeScript, featuring custom middleware for logging, cookie parsing, and JSON parsing, adhering to a RESTful API design. Key API endpoints include:
- Authentication: `POST /api/auth/register`, `POST /api/auth/login`
- Sample requests: `POST /api/sample-requests` (with referral tracking), `GET /api/sample-requests`
- Affiliates: `POST /api/affiliates`, `GET /api/affiliates/user/:userId`, `GET /api/affiliates/code/:referralCode`, `GET /api/affiliates/:id/stats`
- Referral tracking: `POST /api/referrals/click`, `POST /api/referrals/conversion`, `GET /api/referrals/clicks/:affiliateId`, `GET /api/referrals/conversions/:affiliateId`, `PATCH /api/referrals/conversions/:id/status`

Development uses Vite middleware for HMR, while production serves static files.

## Data Layer

PostgreSQL, hosted via Neon serverless, serves as the database. Drizzle ORM is used for type-safe queries, with WebSocket-based connection pooling for serverless environments. The schema includes:
- `users`: Authentication credentials
- `sample_requests`: User contact information, quiz responses, and consent
- `affiliates`: Affiliate partner information including referral codes, commission rates, and bank details
- `referral_clicks`: Click tracking for referral links
- `referral_conversions`: Conversion tracking with commission amounts and payment status

Zod schemas, derived from Drizzle table definitions, provide type-safe validation at API boundaries.

## Design System

The design system employs CSS custom properties for theme tokens, semantic color naming, and an elevation system. Typography uses Tailwind's text size utilities with the Korean Pretendard font. Spacing is based on Tailwind's scale, ensuring consistent padding. Component patterns include card-based layouts, hover/active states, and icon-text combinations using `lucide-react`.

# External Dependencies

## Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting.

## UI Component Libraries
- **Radix UI**: Headless, accessible component primitives.
- **shadcn/ui**: Pre-styled component collection built on Radix UI and Tailwind CSS.

## Styling & Design
- **Tailwind CSS**: Utility-first CSS framework.
- **Pretendard Font**: Korean-optimized web font.
- **lucide-react**: Icon library (strict usage, no emojis).

## SEO & Meta Tags
- **react-helmet**: Comprehensive meta tag management for SEO, including Open Graph, Twitter Card, and JSON-LD structured data.

## Form & Validation
- **react-hook-form**: Form state management.
- **Zod**: Schema validation library.
- **@hookform/resolvers**: Integration for react-hook-form and Zod.

## Development Tools
- **Vite**: Build tool and dev server.
- **Replit-specific plugins**: For runtime error modals, project structure visualization, and dev banners.

## Database & ORM
- **Drizzle ORM**: TypeScript ORM suite (`drizzle-orm`, `drizzle-kit`, `drizzle-zod`).

## Routing & State
- **wouter**: Minimal client-side router.
- **@tanstack/react-query**: Server state management.

## Asset Management
- Static images are stored in `attached_assets/generated_images/` and accessed via the `@assets` Vite alias.

## Security & Authentication
- **bcryptjs**: Password hashing for secure authentication.
- **cookie-parser**: Cookie management for referral tracking.
- **nanoid**: Unique referral code generation.

# Recent Changes (November 2025)

## Referral Marketing System
Added comprehensive affiliate/referral marketing system with the following features:
- User registration and login with bcrypt password hashing
- Affiliate account management with unique referral codes
- Referral link tracking (clicks and conversions)
- Commission calculation and settlement management
- SNS sharing integration (Email, KakaoTalk, LINE, BAND, Facebook, X/Twitter)
- Affiliate dashboard with real-time statistics
- Automatic referral attribution via URL parameters and cookies

## How-To-Use Page Enhancements
- Added product-specific patch sizes section with accurate dimensions (Ultra Fit 59×42mm, Ultra Power 85×50mm, Ultra Boost 72×38mm, Ultra Freedom Ø 28mm)
- Enhanced recommended attachment positions to 8 areas with professional medical terminology
- Added acupressure point (혈자리) guidance for optimal patch placement