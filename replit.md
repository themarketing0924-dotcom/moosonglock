# Overview

This project is a premium marketing funnel web application for "울트라무송 3분패치" (UltraMusong 3-Minute Patch), a Korean wellness product. The application aims to convert potential customers by guiding them through a funnel that includes pain awareness, a diagnostic quiz, a sample request, and ultimately a purchase decision. It targets various demographics with segment-specific content. The business vision is to capture a significant share of the rapidly growing digital healthcare and diagnostic medical device markets with an innovative, non-invasive wellness solution.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with React 18 and TypeScript, using Vite for development and builds. Wouter is used for client-side routing, and TanStack Query manages server state. The UI leverages shadcn/ui with a "new-york" style preset, built on Radix UI primitives and styled with Tailwind CSS, utilizing custom design tokens and a Korean-optimized Pretendard font. State management includes TanStack Query for server state, localStorage for local state (quiz answers), and react-hook-form with Zod for form management. The application features a home page, a professional "how-to-use" instruction guide (modeled after medical patch instruction manuals with warnings, body diagrams, and detailed 4-step usage instructions), a multi-step diagnostic quiz, a sample request form, an admin dashboard, and four SEO-optimized segment-specific landing pages for different user demographics (OfficeFit, SeniorPower, ActiveBoost, StressFreedom).

## Backend Architecture

The backend is an Express.js application written in TypeScript, featuring custom middleware for logging and JSON parsing, adhering to a RESTful API design. Key API endpoints include `POST /api/sample-requests` for creating sample submissions and `GET /api/sample-requests` for retrieving them (admin access). Development uses Vite middleware for HMR, while production serves static files.

## Data Layer

PostgreSQL, hosted via Neon serverless, serves as the database. Drizzle ORM is used for type-safe queries, with WebSocket-based connection pooling for serverless environments. The schema includes `users` for authentication and `sample_requests` for storing user contact information, quiz responses, and consent. Zod schemas, derived from Drizzle table definitions, provide type-safe validation at API boundaries.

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