# Infinity Mirror Text App

## Overview
A circular text infinity mirror app where user-input text is displayed along arcs forming complete circles, with multiple concentric circles of decreasing size creating an infinity mirror effect.

## Features
- **Circular Text Rendering**: Text displayed along 7 concentric circles with proper kerning
- **Alternating Mirror Effect**: Every other circle is vertically flipped (mirrored on x-axis)
- **Animation Controls**: Rotation animation with adjustable speed (default: ON at 0.3x speed)
- **Color Selection**: 11 custom colors available
- **Dual Display**: Separate display window for second monitor/fullscreen presentation

## Project Structure

### Pages
- `client/src/pages/Home.tsx` - Main control interface with text input, controls, and preview
- `client/src/pages/Display.tsx` - Fullscreen display window for second monitor (no UI)

### Components
- `client/src/components/InfinityMirror.tsx` - Manages 7 concentric circles
- `client/src/components/CircularText.tsx` - Canvas-based text rendering with precise kerning
- `client/src/components/TextControls.tsx` - Input controls (text, animation, color)
- `client/src/components/ThemeToggle.tsx` - Dark/light theme toggle

### Key Implementation Details

#### Text Rendering
- Uses HTML5 Canvas for precise character positioning
- Open Sans font (600 weight) for better visibility
- Character-by-character width measurement using `ctx.measureText()`
- Uniform spacing between text instances calculated by dividing remaining circumference equally
- Letter spacing: 5% of font size between characters

#### Concentric Circles (7 total)
1. Radius: 200px, Font: 48px, Opacity: 1.0
2. Radius: 160px, Font: 38px, Opacity: 0.85 (mirrored)
3. Radius: 125px, Font: 30px, Opacity: 0.7
4. Radius: 95px, Font: 23px, Opacity: 0.55 (mirrored)
5. Radius: 70px, Font: 17px, Opacity: 0.4
6. Radius: 50px, Font: 13px, Opacity: 0.3 (mirrored)
7. Radius: 35px, Font: 10px, Opacity: 0.2

#### Text Repetition Logic
- Calculates how many times text fits around circumference (1-6 instances max)
- Distributes remaining space equally between all text instances
- All circles rotate at same speed to maintain alignment

#### Display Window
- Opens in separate browser window via "Open Display Window" button
- Syncs in real-time with main control window via `postMessage` API
- Can be moved to second monitor and made fullscreen (F11)
- No UI elements - just the infinity mirror visualization

## Color Palette
11 custom colors:
- #1434CB (Blue) - Default
- #FFFFFF (White)
- #FCC015 (Yellow)
- #FF6B35 (Orange)
- #4ECDC4 (Teal)
- #95E1D3 (Mint)
- #F38181 (Pink)
- #AA96DA (Purple)
- #FCBAD3 (Light Pink)
- #A8E6CF (Light Green)
- #FFD3B6 (Peach)

## Tech Stack
- React + TypeScript
- Vite
- Canvas API
- Wouter (routing)
- Tailwind CSS + shadcn/ui
- In-memory storage (no backend persistence)

## Design
- Dark theme with glass-morphism UI
- Responsive layout with controls sidebar and preview area
- Clean, modern interface with proper spacing and contrast
