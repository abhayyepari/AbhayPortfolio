# Abhay Yepari Portfolio — Angular 17 + Tailwind CSS

A modern, interactive portfolio website built with Angular 17 and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
# → http://localhost:4200

# Build for production
npm run build
```

## 🛠 Tech Stack
- **Framework**: Angular 17 (Standalone Components)
- **Styling**: Tailwind CSS 3
- **Language**: TypeScript
- **Animations**: CSS Animations + Angular Animations

## 📁 Structure
```
src/
├── app/
│   ├── components/
│   │   ├── navbar/       # Sticky nav with scroll detection
│   │   ├── hero/         # Typewriter + animated particles
│   │   ├── about/        # Bio + quick facts
│   │   ├── skills/       # Animated skill bars + category cards
│   │   ├── experience/   # Timeline layout
│   │   ├── projects/     # Featured + other projects grid
│   │   └── contact/      # Contact form + info
│   └── app.component.ts  # Root with IntersectionObserver
├── styles.css            # Tailwind + custom animations
└── index.html
```

## ✨ Features
- Typewriter effect in hero
- Floating particle animation
- Scroll-triggered reveal animations
- IntersectionObserver-based animations
- Responsive mobile menu
- Dark theme with neon accents
- Smooth scroll navigation
- Contact form with mailto integration
