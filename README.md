# Lumina 3D Gallery

An ultra-premium, futuristic image gallery website featuring immersive 3D perspective effects, glassmorphism UI, fluid 60fps animations, and an accessible full-screen lightbox viewer — built strictly with plain **HTML, CSS, and JavaScript** (zero frameworks, zero libraries, zero external CDNs).

## Features

- **Curated 18-Image Collection**: High-resolution photography from `picsum.photos` with fixed seeds across 4 categories (**Nature**, **City**, **Animals**, **Technology**), lazy loading, shimmer loading skeletons, and graceful error fallbacks.
- **Interactive Hero Section**: Full-screen intro featuring a letter-by-letter gradient shimmer title reveal, smooth scroll CTA, and a floating 3D stack of 5 tilted cards with mouse-driven parallax depth.
- **3D Coverflow Carousel**: Perspective ring showcase where the center frame is sharp and elevated while neighboring cards rotate (`rotateY`), scale down, and softly blur. Supports Next/Previous buttons, pointer drag/swipe, keyboard arrows, click-to-focus/open, and autoplay with pause on hover.
- **Responsive Gallery Grid**: Adapts from 1 column on small phones to 2 on tablets and 3–4 on desktop, complete with category filter pills, live search, image count indicator, and a friendly empty state.
- **3D Card Tilt & Animations**:
  - Cursor-reactive 3D card tilt with a moving glossy glare reflection (automatically disabled on touch devices).
  - Animated aurora mesh gradient background, subtle cursor spotlight, and scroll-parallax neon accent orbs.
  - Glassmorphism surfaces with animated glowing gradient borders and magnetic pull buttons.
  - Staggered 3D card entrance via `IntersectionObserver` and smooth 3D flip/shuffle transitions when filtering.
  - Scroll progress bar, smooth page-load ring intro, and floating Back-to-Top button.
- **Immersive 3D Lightbox**:
  - Opens with a 3D zoom-in transition from the clicked card's position over a blurred backdrop.
  - Cycles exclusively through images in the active filter/search state with 3D flip transitions.
  - Click image to zoom in/out with smooth drag-to-pan, touch swipe support, title/category/counter display, and full keyboard focus trapping.
- **In-Memory Likes & Theme Toggle**: Heart button with radial particle burst animations (in-memory only, no `localStorage`), plus a Dark/Light theme toggle with an animated SVG sun/moon morph that defaults to system preference.
- **Accessibility & Reduced Motion**: Semantic HTML, descriptive `alt` text, `aria-label` / `aria-live` / `aria-modal` attributes, visible focus outlines, and full `prefers-reduced-motion` support.

## Keyboard Shortcuts

| Context | Key | Action |
| --- | --- | --- |
| Global (outside search input) | `T` | Toggle Dark / Light theme |
| Coverflow Carousel (when focused or idle) | `ArrowLeft` / `ArrowRight` | Previous / Next featured slide |
| Lightbox | `ArrowLeft` / `ArrowRight` | Previous / Next image in current filter |
| Lightbox | `Z` | Toggle image zoom |
| Lightbox | `Escape` | Close lightbox |
| Lightbox | `Tab` / `Shift + Tab` | Navigate controls (focus-trapped inside modal) |

## How to Run

1. Download or clone this folder (`CodeAlpha_ImageGallery`).
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
   - No build step, package installation, or local server is required.

## Tech Used

- **HTML5**: Semantic structure, accessible landmarks, ARIA modal & live region attributes.
- **CSS3**: CSS custom properties (variables), Grid & Flexbox, 3D transforms & perspective, `backdrop-filter` glassmorphism, keyframe animations, and responsive media queries.
- **Vanilla JavaScript (ES6+)**: `IntersectionObserver`, `requestAnimationFrame`, Pointer Events, `matchMedia`, and modular DOM state management.

---

Built by **Mayur Karkare** with HTML, CSS and JavaScript.
