# Countdown Timer App - Design Guidelines

## Design Approach: Reference-Based (Customization & Visual Appeal)

**Primary References:** Notion (theming system), Apple Clock/Timer (clean time displays), Spotify (personalization UI)

**Design Philosophy:** Create a visually stunning, highly personalized countdown experience where each timer feels like a custom-crafted piece. Emphasize delightful customization with instant visual feedback.

---

## Core Design Elements

### Color Palette

**Base Theme (Dark Mode Primary):**
- Background: 220 20% 12% (deep slate)
- Surface: 220 18% 18% (elevated cards)
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 65%
- Border: 220 15% 25%

**Accent System (User Customizable):**
- Default Primary: 280 80% 65% (vibrant purple)
- Success/Complete: 142 70% 45% (emerald)
- Alert/Approaching: 25 95% 53% (warm orange)

**Pre-built Theme Presets:**
1. **Midnight**: 220 20% 12% bg, 280 80% 65% accent
2. **Ocean**: 200 60% 20% bg, 190 75% 55% accent
3. **Sunset**: 10 25% 15% bg, 25 95% 53% accent
4. **Forest**: 140 30% 15% bg, 142 70% 45% accent
5. **Neon**: 0 0% 8% bg, 320 100% 60% accent
6. **Rose**: 340 40% 18% bg, 340 80% 65% accent
7. **Minimal**: 0 0% 98% bg (light), 0 0% 20% accent

### Typography

**Font Families (User Selectable):**
- Display/Default: "Inter" (modern, clean)
- Mono: "JetBrains Mono" (countdown numbers)
- Elegant: "Playfair Display" (sophisticated)
- Playful: "Quicksand" (friendly, rounded)
- Bold: "Poppins" (strong headlines)
- Classic: "Merriweather" (traditional)

**Size Scale:**
- Countdown Numbers: text-5xl to text-7xl (60-80px) in mono font
- Timer Labels: text-sm uppercase tracking-wide (days/hours/min/sec)
- Countdown Names: text-2xl to text-3xl font-semibold
- UI Elements: text-sm to text-base

### Layout System

**Spacing Units:** Tailwind 4, 6, 8, 12, 16 (consistent rhythm)

**Main Layout:**
- Max container width: max-w-6xl
- Countdown cards: p-8 to p-12, rounded-3xl
- Grid for multiple timers: grid gap-6 (1 col mobile, 2-3 cols desktop)
- Customization panel: Fixed sidebar (desktop) or bottom sheet (mobile), w-80

### Component Library

**Countdown Card (Primary Component):**
- Large rounded container with gradient borders (2px)
- Stacked layout: Name (top) → Numbers (center) → Date (bottom)
- Number display: 4-part grid (days/hours/min/sec) with labels
- Glassmorphic effect optional per theme (backdrop-blur-lg)
- Delete/Edit icons (top-right corner, subtle until hover)
- Pulsing animation when < 24 hours remaining

**Theme Customizer Panel:**
- Section tabs: Themes / Colors / Fonts
- Live preview thumbnail of active countdown
- Color picker: Preset swatches + custom HSL sliders
- Font selector: Visual font samples (not just names)
- Apply button with subtle scale animation
- Individual timer styling toggle

**Add Countdown Interface:**
- Modal/card with clean form
- Name input with character limit (30 chars)
- Date picker (calendar popup, not native)
- Theme preset selector (6 visual cards)
- Create button (primary accent color)

**Empty State:**
- Large centered illustration placeholder
- "Create your first countdown" heading
- Prominent CTA button with gradient hover

### Animations

**Essential Only:**
- Number flip transition when countdown updates (0.3s ease)
- Theme switch: Smooth color interpolation (0.5s)
- Card hover: Subtle lift (translateY -2px, 0.2s)
- Delete confirmation: Scale in modal (0.2s)

---

## Images

**Hero/Header Section:**
- Abstract gradient mesh background (top of page, h-64, opacity-20)
- Subtle animated gradient shift on load
- Optional: Floating geometric shapes (circles/squares) with parallax

**Theme Preview Thumbnails:**
- Miniature countdown card renders (200x150px)
- Show actual theme colors/fonts in preview
- Generated dynamically, not static images

**No large photographic hero image** - focus on the countdown UI as the primary visual.

---

## Accessibility & Quality

- All theme combinations must maintain 4.5:1 contrast ratio minimum
- Dark mode as default with light mode variants available
- Keyboard navigation: Tab through timers, Enter to edit
- Screen reader labels for all countdown elements
- Focus indicators with theme accent color (2px outline)

---

## Mobile Optimization

- Stack countdowns vertically (single column)
- Larger tap targets (min 48x48px for buttons)
- Bottom sheet for theme customization (slides up from bottom)
- Simplified number display (stack 2x2 instead of 1x4 on small screens)
- Gesture swipe to delete countdown option