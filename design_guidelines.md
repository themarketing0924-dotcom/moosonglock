# Design Guidelines: 울트라무송 3분패치 Premium Marketing Funnel

## Design Approach

**Selected Approach:** Reference-Based with Premium Wellness Aesthetic

Drawing inspiration from premium Korean wellness brands and health-tech products, combined with the conversion-focused layout patterns of Airbnb and Apple's product pages. The design emphasizes trust, scientific credibility, and premium positioning while maintaining warmth and approachability for Korean consumers.

**Key Design Principles:**
- Premium but accessible: High-end feel without intimidation
- Scientific credibility: Clean, data-driven presentation
- Emotional connection: Warm, empathetic tone for pain relief
- Progressive disclosure: Guide users through the funnel naturally

---

## Core Design Elements

### A. Typography (Korean-optimized)

**Primary Font:** Pretendard (Korean) / Inter (English fallback)
- Headings: 700 weight for impact
- Body: 400-500 weight for readability
- Accent/CTA: 600 weight

**Hierarchy:**
- Hero headline: text-5xl to text-7xl (72-96px desktop)
- Section titles: text-3xl to text-4xl (36-48px)
- Subsections: text-xl to text-2xl (24-30px)
- Body text: text-base to text-lg (16-18px)
- Small print: text-sm (14px)

### B. Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-16 to py-32
- Component spacing: gap-8 to gap-12
- Card padding: p-6 to p-8
- Button padding: px-6 py-3 to px-8 py-4

**Container Strategy:**
- Max-width: max-w-7xl for main sections
- Content sections: max-w-4xl for readability
- Forms: max-w-2xl for focus
- Full-width sections with inner constraints

### C. Component Library

#### Navigation
- Fixed top navigation with subtle backdrop blur
- Logo left, minimal menu items right
- CTA button in navigation (sample request)
- Mobile: hamburger menu with slide-in drawer

#### Hero Section
- Full viewport height (min-h-screen) with gradient overlay
- Large hero image showing product in use or peaceful lifestyle imagery
- Centered headline + subheadline + dual CTA buttons
- Trust indicators below CTAs (e.g., "10,000+ satisfied users")
- Soft gradient overlay on image for text legibility

#### Pain Assessment Quiz (문진)
- Card-based question layout with generous whitespace
- Single question per view with progress indicator
- Large, thumb-friendly selection buttons (min 60px height)
- Iconography for each pain area (neck, shoulder, back, knee)
- Results page with personalized pain profile visualization

#### Testimonial Cards
- Grid layout: 1 column mobile, 2 columns tablet, 3 columns desktop
- Each card: profile emoji/icon, name/age/occupation, quoted review text
- Consistent card height with subtle shadow
- Border radius: rounded-xl to rounded-2xl
- Hover effect: subtle lift (transform translate-y)

#### Sample Request Form
- Single-column vertical form layout
- Clear field labels above inputs
- Input fields: rounded-lg, border with focus states
- Checkbox with custom styling for consent
- Large, prominent submit button
- Form validation with inline error messages
- Success state with confirmation message

#### Product Showcase
- Two-column split: product image left, details right
- Feature list with checkmark icons
- Scientific data callouts (원적외선 8-14μm, etc.)
- Premium material indicator boxes
- "Only available here" exclusivity badges

#### Pricing Section
- Center-aligned card with prominent price
- Strike-through comparison to competitor pricing
- Value proposition bullets
- 14-day guarantee badge
- Dual CTA (sample vs. full purchase)

#### Footer
- Multi-column layout: company info, quick links, contact
- Newsletter signup inline
- Social media icons
- Legal links (privacy, terms)
- Trust badges (secure payment, satisfaction guarantee)

### D. Visual Treatments

**Cards & Containers:**
- Subtle shadows: shadow-sm to shadow-lg
- Border radius: rounded-lg to rounded-2xl
- Borders: minimal use, border-opacity-10 when needed

**Buttons:**
- Primary CTA: Large, high-contrast, rounded-full
- Secondary: Outlined style with hover fill
- Text buttons: Underline on hover
- Minimum touch target: 48x48px

**Images:**
- Hero: Full-width with gradient overlay (from black/20 to transparent)
- Product shots: Clean white/neutral backgrounds
- Lifestyle: Authentic, Korean demographic representation
- Testimonials: Emoji icons or simple avatars (avoid stock photos)

**Icons:**
- Font Awesome (Korean-friendly, CDN)
- Use for: features, benefits, pain areas, checkmarks
- Size: text-2xl to text-4xl for feature icons
- Style: Duotone or solid, consistent throughout

---

## Page-Specific Guidelines

### 1. Main Landing Page (7-9 sections)

**Section Flow:**
1. **Hero:** Product name, 3-minute claim, dual CTA, trust indicators
2. **Problem Awareness:** "Are you suffering from...?" with pain point illustrations
3. **Solution Introduction:** Exclusive Mokeoseok mineral explanation with scientific data
4. **How It Works:** 3-step visual process (apply → 3 minutes → feel relief)
5. **Customer Reviews:** 6 occupation-based testimonials in grid
6. **Comparison Table:** This product vs. traditional solutions (파스, 찜질)
7. **Premium Justification:** Why 77,000-87,000 KRW is worth it
8. **CTA Section:** Sample request OR direct purchase
9. **FAQ:** Address common concerns about price, usage, safety

### 2. Pain Assessment Quiz (문진)

**Design Pattern:**
- Welcome screen with warm illustration
- Single-question views with large selection cards
- Progress bar at top
- Animated transitions between questions
- Results page with personalized insights and immediate CTA to sample request

### 3. Sample Request Form

**Layout:**
- Clean, distraction-free design
- Form centered on page
- Trust indicators above form (free shipping, privacy protected)
- Inline field validation
- Privacy policy checkbox with link to full policy
- Success page with next steps clearly outlined

### 4. Purchase Funnel Page

**Structure:**
- Product summary card (sticky on scroll)
- Quantity selector
- Pricing breakdown
- Guarantee badges
- Secure payment indicators
- Urgency element (limited stock or time-sensitive offer)

---

## Images

**Hero Image:** 
Peaceful Korean lifestyle scene - person using patch while working comfortably at desk or relaxing at home. Warm, natural lighting. Professional photography style. Gradient overlay from rgba(0,0,0,0.3) to transparent for text legibility.

**Product Imagery:**
Clean product shots on white background showing patch packaging and individual patches. Include close-up of Mokeoseok mineral texture if possible.

**Lifestyle Context:**
Real Korean users in authentic scenarios: office worker at desk, nurse in scrubs, driver in vehicle, hairstylist at salon. Natural, not overly staged.

**Icon Set:**
Pain area illustrations (neck, shoulder, back, knee), checkmark icons for features, process step icons (apply, wait, relief).

---

## Accessibility & Mobile Optimization

- Touch targets minimum 48px
- Form inputs: large enough for Korean keyboard
- High contrast ratios for text readability
- Responsive breakpoints: 640px, 768px, 1024px, 1280px
- Mobile-first form design with single-column layout
- Sticky CTAs on mobile for easy conversion

---

## Conversion Optimization Elements

- Social proof throughout (user counts, ratings)
- Urgency indicators (limited availability, premium pricing justification)
- Risk reversal (14-day guarantee prominently displayed)
- Multiple CTA opportunities (hero, mid-page, end of testimonials, footer)
- Progress indicators in quiz maintain engagement
- Form abandonment prevention with autosave for sample requests