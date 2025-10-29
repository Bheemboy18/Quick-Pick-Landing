# QuickPick Landing Page - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Modern Tech Startup)
Drawing inspiration from: Stripe's clean restraint, Linear's sharp typography, and Vercel's gradient aesthetics, while maintaining approachable warmth for the Indian campus/office market.

**Design Principles:**
- Tech-forward minimalism with intentional gradients
- Trust through clarity and structure
- Youth appeal through vibrant accents and smooth interactions

---

## Core Design Elements

### Typography System

**Font Families:**
- Primary: Inter or DM Sans (via Google Fonts)
- Headers: Weight 700-800, tight letter-spacing (-0.02em)
- Body: Weight 400-500, relaxed line-height (1.6)

**Type Scale:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl
- Section Headers: text-3xl md:text-4xl lg:text-5xl
- Subheadings: text-xl md:text-2xl
- Body: text-base md:text-lg
- Small text: text-sm

### Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-8 to space-y-12
- Card padding: p-6 md:p-8
- Container: max-w-7xl mx-auto px-6 md:px-8

**Grid System:**
- How It Works: grid-cols-1 md:grid-cols-3 gap-8
- Comparison: grid-cols-1 lg:grid-cols-2 gap-12
- Contact: grid-cols-1 lg:grid-cols-2 gap-16

---

## Component Library

### Hero Section
**Layout:** Full-width with centered content, min-h-screen positioning
**Structure:**
- Tagline with gradient text effect (gradient applied to text)
- Subtext with max-w-2xl constraint for readability
- Prominent CTA button with backdrop-blur-lg bg-white/10 border border-white/20 treatment
- Background: Soft radial gradient overlay

### How It Works Cards
**Card Design:**
- Elevated cards with border border-gray-200/50 and subtle shadow
- Large icon/illustration area at top (h-48)
- Step number badge (absolute positioning, top-right)
- Title, description, icon flow vertically
- Hover state: subtle lift with shadow enhancement

### Comparison Section (Why QuickPick)
**Layout:** Two-column split comparison table
**Structure:**
- Left column: Traditional Vending (muted treatment)
- Right column: QuickPick (enhanced with accent borders)
- Feature rows with checkmark/cross icons
- Highlight boxes for key differentiators (expiry tracking, data insights)

### Contact Form
**Grid Layout:** 2-column on desktop, stacked mobile
**Left:** Form fields (Name, Email, Message textarea)
**Right:** Contact info card + social media icons
**Form styling:**
- Inputs: rounded-lg border border-gray-300 px-4 py-3
- Focus states with border accent
- Submit button with primary treatment

### Navigation
**Sticky header:** backdrop-blur-md bg-white/80
**Structure:** Logo left, nav links center, CTA button right
**Mobile:** Hamburger menu with smooth slide-in drawer

---

## Visual Treatments

### Gradients
**Primary gradient:** Soft blue-to-purple (from-blue-500 via-purple-500 to-pink-500)
**Background gradients:** Radial, positioned strategically in hero and sections
**Text gradients:** Applied to key headlines using bg-clip-text

### Shadows & Depth
- Cards: shadow-lg with hover:shadow-xl
- Buttons: shadow-md
- Floating elements: shadow-2xl

### Border Treatments
- Subtle borders: border-gray-200/50
- Accent borders: border-l-4 border-blue-500 for highlights
- Rounded corners: rounded-xl for cards, rounded-lg for inputs

---

## Images

**Hero Background Image:**
- Full-width abstract tech/IoT visualization or modern vending machine in campus setting
- Overlay: gradient from transparent to solid at bottom
- Treatment: Slightly blurred (backdrop-blur-sm) with reduced opacity

**How It Works Illustrations:**
- Three custom illustrations/icons representing each step
- Style: Flat, minimalist line art with accent color highlights
- Size: 120-160px square
- Placement: Centered above each step card

**Why QuickPick Icons:**
- Feature icons for each comparison point (24-32px)
- Checkmarks (green) vs crosses (red/muted) for comparison table

**Optional Accent Images:**
- Dashboard mockup screenshot in comparison section
- Campus/office environment photo in contact section

---

## Animations (Minimal)

**On Scroll (Intersection Observer):**
- Fade-up effect for section entries (opacity + translateY)
- Stagger animation for How It Works cards (0.1s delay between each)

**Hover States:**
- Button scale: hover:scale-105 transform duration-200
- Card lift: hover:-translate-y-1 transition-transform
- Social icons: hover:rotate-6 transform

**Smooth Scroll:**
- scroll-behavior: smooth on html element
- Offset for anchor links due to sticky header

---

## Accessibility & Responsiveness

**Breakpoints:**
- Mobile-first approach
- md: 768px, lg: 1024px, xl: 1280px

**Focus States:**
- All interactive elements with focus:ring-2 ring-blue-500 ring-offset-2

**Contrast:**
- Text on gradient backgrounds: white with text-shadow for legibility
- Form labels: always visible and high contrast

**Touch Targets:**
- Minimum 44px height for all buttons and links on mobile

---

## Section-Specific Guidelines

**Hero:** 90vh height, background image with gradient overlay, centered content with blurred glass-morphism CTA button

**How It Works:** Clean white/light background, 3-column card grid, numbered steps with visual flow indicators

**Why QuickPick:** Alternating background (light gray), comparison table with bold visual distinction between columns, highlight boxes for USPs

**Contact:** Split layout, form on left with ample white space, info card on right with social icons grid (gap-4, hover effects)

**Footer:** Compact, centered logo, minimal links, copyright text

---

This design creates a polished, production-ready landing page that balances modern tech aesthetics with approachable warmth, perfect for capturing campus and office clients in the Indian market.