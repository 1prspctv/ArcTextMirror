# Design Guidelines: Circular Text Infinity Mirror App

## Design Approach: Reference-Based (Creative Tools)
**Primary Inspiration**: Drawing from experimental creative tools like Figma's playground features, Processing sketches, and p5.js demos - focusing on minimalist UI that showcases the artistic output.

**Key Principles**:
- Visualization-first design where the circular text effect is the hero
- Clean, distraction-free interface
- Dark theme to make text patterns pop with luminous quality
- Immediate, responsive feedback to user input

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**:
- Background: 0 0% 8% (deep charcoal, almost black)
- Canvas Background: 0 0% 12% (slightly lighter for depth)
- Primary Text (UI): 0 0% 95% (crisp white)
- Secondary Text: 0 0% 65% (muted gray for labels)
- Accent/Interactive: 280 80% 65% (vibrant purple for the circular text visualization)
- Input Focus: 280 80% 75% (lighter purple)

**Visualization Colors**:
- Outer circles: Full opacity (100%)
- Inner circles: Gradually fade (85%, 70%, 55%, 40%) creating depth

### B. Typography

**UI Elements**:
- Primary: 'Inter' or 'DM Sans' (clean, modern sans-serif via Google Fonts)
- Input field: 16px regular weight
- Labels: 14px medium weight
- Headings: 24px semibold

**Circular Text Visualization**:
- User's input text rendered at sizes: 48px (outer) → 36px → 28px → 20px (innermost)
- Weight: Medium (500) for optimal visibility on curves

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 3, 4, 6, 8, 12, 16
- Container padding: p-6 (mobile), p-8 (desktop)
- Element spacing: gap-4 between UI elements
- Section spacing: mt-6 for vertical rhythm

**Layout Structure**:
- Fixed control panel: Top or side-anchored (max-w-md)
- Flexible canvas: Fills remaining viewport space
- Responsive breakpoint: Stack controls above canvas on mobile (< 768px)

### D. Component Library

**Input Controls**:
- Text Input: Full-width, rounded-lg, bg-white/10 with backdrop-blur, border-white/20, focus:border-purple-400
- Character counter: Subtle, right-aligned below input (text-sm text-gray-400)
- Clear button: Icon-only, appears on hover within input field

**Canvas Container**:
- Centered visualization area with min-height of 500px
- Rounded corners (rounded-2xl) with subtle border (border border-white/10)
- Slight inner shadow for depth perception

**Controls Panel**:
- Glass-morphism effect: backdrop-blur-md bg-white/5
- Rounded container (rounded-xl) with subtle border
- Floating appearance with shadow-2xl

**Interactive Elements**:
- Buttons: Minimal style, text-only or icon-only, hover:bg-white/10 transition
- Sliders (if needed for controls): Custom track with purple accent
- Toggle switches: Compact, purple accent when active

### E. Animations & Interactions

**Minimal, Purposeful Motion**:
- Text input: Debounce updates by 150ms for smooth rendering
- Circle formation: Fade-in effect (300ms) when text changes
- Infinity circles: Subtle pulsing glow effect (2s ease-in-out infinite) on the visualization
- Canvas zoom/pan: Smooth transform transitions if implemented (200ms)

**Micro-interactions**:
- Input focus: Glow effect on border (transition-all duration-200)
- Button hover: Gentle scale (scale-105) with opacity change
- No distracting animations that compete with the visualization

## Layout Specifications

**Desktop (≥ 1024px)**:
- Side panel (left): 360px fixed width with controls
- Canvas (right): flex-1, centered visualization
- Overall: flex row layout

**Tablet (768px - 1023px)**:
- Top panel: Full-width controls, sticky positioning
- Canvas below: Full-width with min-h-[600px]

**Mobile (< 768px)**:
- Stacked layout: Controls on top, canvas below
- Canvas: min-h-[400px], touch-optimized
- Input takes 60% width of screen

## Key UX Considerations

- **Instant Feedback**: Text renders immediately as user types
- **Default State**: Show example text on load ("Hello World" or app name)
- **Empty State**: Placeholder text in canvas: "Start typing to create your infinity mirror..."
- **Accessibility**: Keyboard navigation for all controls, ARIA labels for canvas description
- **Performance**: Canvas/SVG optimization for smooth rendering even with long text

## Visual Hierarchy

1. **Primary Focus**: The circular text visualization (largest, centered, luminous)
2. **Secondary**: Input field (prominent but not competing)
3. **Tertiary**: Controls and options (subtle, accessible when needed)

The design creates a gallery-like experience where the user's creative output takes center stage, with clean, unobtrusive controls that empower without distracting.