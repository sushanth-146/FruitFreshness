# FruitFreshness AI - Design & Styling Guide

## Color Palette

### Primary Colors
- **Fresh Status**: `#22c55e` (Green) - Represents freshness
- **Rotten Status**: `#ef4444` (Red) - Represents deterioration
- **Success/Accent**: `#10b981` (Teal Green)

### Background Colors
- **Dark Blue**: `#0f172a`, `#1e3a8a` - Main background gradients
- **Teal**: `#0f766e` - Accent gradient

### Neutral Colors
- **White**: `#ffffff` - Text/foreground
- **Dark Gray**: `#1f2937` - Secondary text
- **Light Gray**: `rgba(255, 255, 255, 0.x)` - Various transparency levels

## Typography

- **Font Family**: Poppins (Google Fonts)
- **Font Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

### Font Sizes
- **App Title**: 32px (Desktop), 26px (Tablet), 22px (Mobile)
- **Section Headings**: 28px (Desktop), 24px (Tablet), 20px (Mobile)
- **Body Text**: 16px (Desktop), 14px (Tablet), 13px (Mobile)
- **Small Text**: 12-14px (Desktop), 11-12px (Tablet), 10-11px (Mobile)

## Design Patterns

### Glassmorphism
- `backdrop-filter: blur(20px)` - Main cards
- `background: rgba(255, 255, 255, 0.08)` - Semi-transparent background
- `border: 1px solid rgba(255, 255, 255, 0.15)` - Subtle borders
- `box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1)` - Depth shadow

### Hover Effects
- `transform: translateY(-2px)` - Subtle lift effect
- Border color brightening
- Background transparency increase
- Enhanced shadow

### Animations
- **Fade In**: `fadeIn 0.6s ease-out` - Component entrance
- **Slide Down**: `slideDown 0.6s ease-out` - Header entrance
- **Pulse**: `pulse 1.5s ease-in-out infinite` - Subtle pulsing
- **Spin**: `spin 1s linear infinite` - Loading spinner
- **Shimmer**: Used for loading effects

## Border Radius

- **Large**: 20px - Main cards, upload area
- **Medium**: 12px - Buttons, smaller cards
- **Small**: 4px - Fine details

## Spacing

- **Section Gap**: 30px (Desktop), 25px (Tablet), 20px (Mobile)
- **Component Padding**: 40-50px (Desktop), 30px (Tablet), 20-25px (Mobile)
- **Element Gap**: 15-20px (Primary), 8-12px (Secondary)

## Responsive Breakpoints

- **Desktop**: 1200px+ (Default)
- **Tablet**: 768px - 1200px
- **Mobile**: Below 768px (480px - 768px)
- **Small Mobile**: Below 480px

## Shadows

- **Subtle**: `0 4px 15px rgba(0, 0, 0, 0.1)` - Small elements
- **Medium**: `0 8px 32px rgba(0, 0, 0, 0.1)` - Cards
- **Prominent**: `0 12px 40px rgba(0, 0, 0, 0.2)` - Hover states
- **Green Glow**: `0 4px 12px rgba(34, 197, 94, 0.2)` - Accent

## Component Specifications

### Buttons
- **Primary Button**: Green gradient, white text, 14px height button (32px padding), 12px border-radius
- **Secondary Button**: Transparent with border, 14px font size, 12px border-radius
- **Hover State**: Lifted 2px, enhanced shadow, color adjustment

### Status Indicator
- **Fresh**: Green background `rgba(34, 197, 94, 0.1)`, green border
- **Rotten**: Red background `rgba(239, 68, 68, 0.1)`, red border
- **Pulsing dot**: Animated indicator

### Confidence Bar
- **Track**: 8px height, subtle background
- **Fill**: Animated from 0% to target percentage
- **Color**: Dynamic based on status (green or red)

## Animation Durations

- **Fast**: 0.3s - Hover effects, quick transitions
- **Medium**: 0.5-0.6s - Page entrance, component reveal
- **Slow**: 1-2s - Loading animation, pulsing effects
- **Infinite**: Continuous for status indicators and spinners

## Accessibility Features

- **Contrast**: Min 4.5:1 for text on backgrounds
- **Font Sizes**: Readable across all devices
- **Button Targets**: Min 44px height for mobile
- **ARIA Labels**: Included for interactive elements
- **Focus States**: Clear visual indication

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Last Updated**: May 2026
