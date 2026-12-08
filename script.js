/**
 * Lumina 3D Gallery — Main Application Script
 * Pure Vanilla JavaScript (ES6+) | No external dependencies or frameworks
 */

'use strict';

/* ==========================================================================
   1. Gallery Dataset (18 Fixed-Seed Picsum Photos across 4 Categories)
   ========================================================================== */

const GALLERY_ITEMS = [
  // Nature (5)
  {
    id: 1,
    title: 'Boreal Aurora Horizon',
    category: 'Nature',
    seed: 'aurora1',
    url: 'https://picsum.photos/seed/aurora1/900/1200',
    alt: 'Luminous northern landscape under a vibrant aurora sky'
  },
  {
    id: 2,
    title: 'Glacial Summit Dusk',
    category: 'Nature',
    seed: 'glacialpeak2',
    url: 'https://picsum.photos/seed/glacialpeak2/900/1200',
    alt: 'Snow-capped alpine mountain ridge glowing softly at twilight'
  },
  {
    id: 3,
    title: 'Emerald Mist Canopy',
    category: 'Nature',
    seed: 'emeraldcanopy3',
    url: 'https://picsum.photos/seed/emeraldcanopy3/900/1200',
    alt: 'Deep emerald woodland draped in morning atmospheric mist'
  },
  {
    id: 4,
    title: 'Obsidian Canyon Falls',
    category: 'Nature',
    seed: 'obsidianfalls4',
    url: 'https://picsum.photos/seed/obsidianfalls4/900/1200',
    alt: 'Dramatic waterfall cascading down dark volcanic canyon walls'
  },
  {
    id: 5,
    title: 'Solstice Ocean Swell',
    category: 'Nature',
    seed: 'solsticewave5',
    url: 'https://picsum.photos/seed/solsticewave5/900/1200',
    alt: 'Sculpted ocean wave catching cool blue solstice light'
  },

  // City (5)
  {
    id: 6,
    title: 'Neon Rain District',
    category: 'City',
    seed: 'cybertokyo6',
    url: 'https://picsum.photos/seed/cybertokyo6/900/1200',
    alt: 'Futuristic metropolitan street reflecting neon lights after rain'
  },
  {
    id: 7,
    title: 'Glass Spire Reflection',
    category: 'City',
    seed: 'skylineglass7',
    url: 'https://picsum.photos/seed/skylineglass7/900/1200',
    alt: 'High-rise architectural glass facade mirroring evening clouds'
  },
  {
    id: 8,
    title: 'Midnight Metro Vector',
    category: 'City',
    seed: 'metrotransit8',
    url: 'https://picsum.photos/seed/metrotransit8/900/1200',
    alt: 'Sleek urban transit corridor illuminated by geometric lights'
  },
  {
    id: 9,
    title: 'Suspension Horizon',
    category: 'City',
    seed: 'steelbridge9',
    url: 'https://picsum.photos/seed/steelbridge9/900/1200',
    alt: 'Monumental steel suspension bridge stretching across dark water'
  },
  {
    id: 10,
    title: 'Brutalist Light Study',
    category: 'City',
    seed: 'monolithplaza10',
    url: 'https://picsum.photos/seed/monolithplaza10/900/1200',
    alt: 'Minimalist concrete urban monument bathed in angled sunlight'
  },

  // Animals (4)
  {
    id: 11,
    title: 'Silent Tundra Gaze',
    category: 'Animals',
    seed: 'arcticfox11',
    url: 'https://picsum.photos/seed/arcticfox11/900/1200',
    alt: 'Wildlife portrait set against a serene frosted landscape'
  },
  {
    id: 12,
    title: 'Nocturnal Wing Span',
    category: 'Animals',
    seed: 'nightowl12',
    url: 'https://picsum.photos/seed/nightowl12/900/1200',
    alt: 'Graceful bird captured mid-flight in moody twilight air'
  },
  {
    id: 13,
    title: 'Deep Reef Drifter',
    category: 'Animals',
    seed: 'coralray13',
    url: 'https://picsum.photos/seed/coralray13/900/1200',
    alt: 'Marine creature gliding effortlessly through deep blue water'
  },
  {
    id: 14,
    title: 'Golden Dusk Stride',
    category: 'Animals',
    seed: 'savannahstride14',
    url: 'https://picsum.photos/seed/savannahstride14/900/1200',
    alt: 'Wild animal silhouetted against warm golden hour plains'
  },

  // Technology (4)
  {
    id: 15,
    title: 'Quantum Optic Array',
    category: 'Technology',
    seed: 'quantumcore15',
    url: 'https://picsum.photos/seed/quantumcore15/900/1200',
    alt: 'Precision optical instrumentation glowing with cyan light'
  },
  {
    id: 16,
    title: 'Neural Circuit Lattice',
    category: 'Technology',
    seed: 'neuralgrid16',
    url: 'https://picsum.photos/seed/neuralgrid16/900/1200',
    alt: 'Intricate micro-electronic pathways illuminated in violet and blue'
  },
  {
    id: 17,
    title: 'Orbital Telemetry Dish',
    category: 'Technology',
    seed: 'orbitalnode17',
    url: 'https://picsum.photos/seed/orbitalnode17/900/1200',
    alt: 'Deep-space communications antenna aimed toward the night sky'
  },
  {
    id: 18,
    title: 'Refractive Prism Core',
    category: 'Technology',
    seed: 'synthprism18',
    url: 'https://picsum.photos/seed/synthprism18/900/1200',
    alt: 'Experimental glass prism refracting neon spectrum beams'
  }
];

/* ==========================================================================
   2. Application State & Environment Capabilities
   ========================================================================== */

const state = {
  activeCategory: 'All',
  searchQuery: '',
  filteredItems: [...GALLERY_ITEMS],
  likedIds: new Set(), // In-memory only (no localStorage)
  coverflowIndex: 0,
  lightboxOpen: false,
  lightboxIndex: 0,
  userToggledTheme: false
};

const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)');

function prefersReducedMotion() {
  return motionQuery.matches;
}

function isTouchDevice() {
  return touchQuery.matches || navigator.maxTouchPoints > 0 && window.innerWidth < 1024;
}

/* Cache DOM element references once */
const dom = {
  loader: document.getElementById('page-loader'),
  scrollProgress: document.getElementById('scroll-progress'),
  spotlight: document.getElementById('cursor-spotlight'),
  orbs: Array.from(document.querySelectorAll('.neon-orb')),
  themeToggle: document.getElementById('theme-toggle'),
  heroSection: document.getElementById('hero'),
  heroTitle: document.getElementById('hero-title'),
  heroStack: document.getElementById('hero-stack'),
  coverflowWrapper: document.getElementById('coverflow-wrapper'),
  coverflowStage: document.getElementById('coverflow-stage'),
  coverflowPrev: document.getElementById('coverflow-prev'),
  coverflowNext: document.getElementById('coverflow-next'),
  coverflowTitle: document.getElementById('coverflow-title'),
  coverflowCategory: document.getElementById('coverflow-category'),
  coverflowDots: document.getElementById('coverflow-dots'),
  filterButtons: Array.from(document.querySelectorAll('.filter-btn')),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search'),
  galleryCount: document.getElementById('gallery-count'),
  galleryGrid: document.getElementById('gallery-grid'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters'),
  backToTop: document.getElementById('back-to-top'),
  lightbox: document.getElementById('lightbox'),
  lightboxBackdrop: document.getElementById('lightbox-backdrop'),
  lightboxCounter: document.getElementById('lightbox-counter'),
  lightboxZoomBtn: document.getElementById('lightbox-zoom-btn'),
  lightboxClose: document.getElementById('lightbox-close'),
  lightboxPrev: document.getElementById('lightbox-prev'),
  lightboxNext: document.getElementById('lightbox-next'),
  lightboxMediaWrapper: document.getElementById('lightbox-media-wrapper'),
  lightboxFrame: document.getElementById('lightbox-frame'),
  lightboxImg: document.getElementById('lightbox-img'),
  lightboxFallback: document.getElementById('lightbox-fallback'),
  lightboxCategory: document.getElementById('lightbox-category'),
  lightboxTitle: document.getElementById('lightbox-title')
};

/* ==========================================================================
   3. Theme Management (System Default + Animated Sun/Moon Morph)
   ========================================================================== */

function theme() {
  const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');

  function applyTheme(mode) {
    const isLight = mode === 'light';
    if (isLight) {
      document.body.setAttribute('data-theme', 'light');
    } else {
      document.body.removeAttribute('data-theme');
    }
    dom.themeToggle.setAttribute('aria-pressed', String(isLight));
    dom.themeToggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
  }

  // Default to system preference on initial load
  applyTheme(colorSchemeQuery.matches ? 'light' : 'dark');

  // Follow system changes unless user manually overrode it
  colorSchemeQuery.addEventListener('change', (event) => {
    if (!state.userToggledTheme) {
      applyTheme(event.matches ? 'light' : 'dark');
    }
  });

  function toggleTheme() {
    state.userToggledTheme = true;
    const currentlyLight = document.body.getAttribute('data-theme') === 'light';
    applyTheme(currentlyLight ? 'dark' : 'light');
  }

  dom.themeToggle.addEventListener('click', toggleTheme);
  return { toggleTheme };
}

/* ==========================================================================
   4. Page-Load Intro & Hero Letter-by-Letter Shimmer Reveal
   ========================================================================== */

function animations() {
  // Split Hero title into word wrappers + animated character spans
  function prepareHeroTitle() {
    const text = dom.heroTitle.textContent.trim();
    dom.heroTitle.textContent = '';

    let charIndex = 0;
    const words = text.split(/\s+/);

    words.forEach((word, wordIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'hero-word';
      wordSpan.setAttribute('aria-hidden', 'true');

      Array.from(word).forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'hero-char';
        charSpan.textContent = char;
        charSpan.style.transitionDelay = `${charIndex * 34}ms`;
        charSpan.style.animationDelay = `${charIndex * 90}ms`;
        wordSpan.appendChild(charSpan);
        charIndex += 1;
      });

      dom.heroTitle.appendChild(wordSpan);
      if (wordIdx < words.length - 1) {
        dom.heroTitle.appendChild(document.createTextNode(' '));
      }
    });
  }

  function revealHeroTitle() {
    const chars = dom.heroTitle.querySelectorAll('.hero-char');
    chars.forEach((charEl) => charEl.classList.add('is-revealed'));
  }

  prepareHeroTitle();

  // Short page-load intro animation, then fade content in
  const loaderDelay = prefersReducedMotion() ? 50 : 480;
  window.setTimeout(() => {
    dom.loader.classList.add('is-hidden');
    dom.loader.setAttribute('aria-hidden', 'true');
    requestAnimationFrame(revealHeroTitle);
  }, loaderDelay);

  // Scroll Progress Bar + Back-to-Top Visibility + Background Orb Parallax
  let scrollTicking = false;

  function updateOnScroll() {
    scrollTicking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));

    dom.scrollProgress.style.transform = `scaleX(${progress})`;
    dom.backToTop.classList.toggle('is-visible', scrollTop > 420);

    if (!prefersReducedMotion() && window.innerWidth > 640) {
      dom.orbs.forEach((orb) => {
        const factor = parseFloat(orb.dataset.parallax || '0.1');
        orb.style.transform = `translate3d(0, ${(scrollTop * factor).toFixed(1)}px, 0)`;
      });
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();

  dom.backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  });

  // Subtle Glowing Cursor Spotlight (Desktop / Fine Pointer only)
  if (!isTouchDevice() && !prefersReducedMotion() && dom.spotlight) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let spotlightRaf = null;

    function animateSpotlight() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      dom.spotlight.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        spotlightRaf = requestAnimationFrame(animateSpotlight);
      } else {
        spotlightRaf = null;
      }
    }

    window.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;
        targetX = event.clientX;
        targetY = event.clientY;
        dom.spotlight.classList.add('is-active');
        if (!spotlightRaf) {
          spotlightRaf = requestAnimationFrame(animateSpotlight);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      dom.spotlight.classList.remove('is-active');
    });
  }
}

/* ==========================================================================
   5. Hero Floating 3D Parallax Stack (5 Tilted Cards)
   ========================================================================== */

function heroStack() {
  const stackItems = [
    GALLERY_ITEMS[0],  // Aurora
    GALLERY_ITEMS[5],  // Cyber City
    GALLERY_ITEMS[14], // Quantum Tech
    GALLERY_ITEMS[10], // Tundra Fox
    GALLERY_ITEMS[17]  // Synth Prism
  ];

  // Rest-state 3D offsets for each of the 5 layered cards
  const baseConfigs = [
    { x: -58, y: -22, z: -90, rz: -13, ry: 12, rx: 4, depth: 18 },
    { x: 56,  y: -14, z: -55, rz: 11,  ry: -10, rx: 3, depth: 26 },
    { x: -34, y: 24,  z: -20, rz: -6,  ry: 7,  rx: -3, depth: 34 },
    { x: 34,  y: 26,  z: 15,  rz: 6,   ry: -6, rx: -2, depth: 42 },
    { x: 0,   y: 0,   z: 55,  rz: -2,  ry: 0,  rx: 0, depth: 54 }
  ];

  const cardElements = [];

  stackItems.forEach((item, index) => {
    const cfg = baseConfigs[index];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'hero-card';
    card.setAttribute('aria-label', `Open ${item.title} (${item.category}) in lightbox`);

    const img = document.createElement('img');
    img.alt = item.alt;
    img.src = item.url;
    img.addEventListener('error', () => {
      img.style.opacity = '0';
    });

    const label = document.createElement('div');
    label.className = 'hero-card-label';
    label.innerHTML = `<span>${item.title}</span><span class="hero-card-cat">${item.category}</span>`;

    card.appendChild(img);
    card.appendChild(label);
    card.style.zIndex = String(index + 1);
    card.style.transform = `translate3d(${cfg.x}px, ${cfg.y}px, ${cfg.z}px) rotateX(${cfg.rx}deg) rotateY(${cfg.ry}deg) rotateZ(${cfg.rz}deg)`;

    card.addEventListener('click', () => {
      openItemInLightbox(item.id, card);
    });

    dom.heroStack.appendChild(card);
    cardElements.push({ el: card, cfg });
  });

  if (isTouchDevice() || prefersReducedMotion()) return;

  let targetNormX = 0;
  let targetNormY = 0;
  let currentNormX = 0;
  let currentNormY = 0;
  let parallaxRaf = null;

  function renderStackParallax() {
    currentNormX += (targetNormX - currentNormX) * 0.08;
    currentNormY += (targetNormY - currentNormY) * 0.08;

    cardElements.forEach(({ el, cfg }) => {
      const moveX = cfg.x + currentNormX * cfg.depth;
      const moveY = cfg.y + currentNormY * cfg.depth;
      const rotY = cfg.ry + currentNormX * 11;
      const rotX = cfg.rx - currentNormY * 11;

      el.style.transform =
        `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, ${cfg.z}px) ` +
        `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${cfg.rz}deg)`;
    });

    if (
      Math.abs(targetNormX - currentNormX) > 0.002 ||
      Math.abs(targetNormY - currentNormY) > 0.002
    ) {
      parallaxRaf = requestAnimationFrame(renderStackParallax);
    } else {
      parallaxRaf = null;
    }
  }

  dom.heroSection.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = dom.heroSection.getBoundingClientRect();
    targetNormX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    targetNormY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!parallaxRaf) {
      parallaxRaf = requestAnimationFrame(renderStackParallax);
    }
  });

  dom.heroSection.addEventListener('pointerleave', () => {
    targetNormX = 0;
    targetNormY = 0;
    if (!parallaxRaf) {
      parallaxRaf = requestAnimationFrame(renderStackParallax);
    }
  });
}

/* ==========================================================================
   6. Magnetic Buttons (60fps Pointer Pull)
   ========================================================================== */

function magneticButtons() {
  if (isTouchDevice() || prefersReducedMotion()) return;

  const buttons = document.querySelectorAll('.magnetic-btn');

  buttons.forEach((btn) => {
    let rafId = null;

    btn.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = btn.getBoundingClientRect();
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.28;
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
      const clampedX = Math.max(-12, Math.min(12, offsetX));
      const clampedY = Math.max(-12, Math.min(12, offsetY));

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        btn.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
      });
    });

    btn.addEventListener('pointerleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      btn.style.transform = '';
    });
  });
}

/* ==========================================================================
   7. 3D Coverflow Carousel (Perspective Ring, Drag/Swipe, Autoplay)
   ========================================================================== */

function carousel() {
  // Curated 8 featured items (2 per category) for the 3D coverflow showcase
  const featuredItems = [
    GALLERY_ITEMS[0],
    GALLERY_ITEMS[5],
    GALLERY_ITEMS[10],
    GALLERY_ITEMS[14],
    GALLERY_ITEMS[3],
    GALLERY_ITEMS[7],
    GALLERY_ITEMS[12],
    GALLERY_ITEMS[16]
  ];

  const total = featuredItems.length;
  const slideNodes = [];
  const dotNodes = [];
  let autoplayTimer = null;
  let isPaused = false;

  featuredItems.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = 'coverflow-item';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${total}: ${item.title}`);

    const img = document.createElement('img');
    img.alt = item.alt;
    img.loading = 'lazy';
    img.src = item.url;
    img.addEventListener('error', () => {
      img.style.opacity = '0';
    });

    slide.appendChild(img);
    dom.coverflowStage.appendChild(slide);
    slideNodes.push(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'coverflow-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Show slide ${index + 1}: ${item.title}`);
    dot.addEventListener('click', () => goTo(index));
    dom.coverflowDots.appendChild(dot);
    dotNodes.push(dot);
  });

  function getSpacingScale() {
    if (window.innerWidth < 600) return 0.56;
    if (window.innerWidth < 960) return 0.76;
    return 1;
  }

  function updateCoverflow() {
    const spacing = getSpacingScale();
    const activeItem = featuredItems[state.coverflowIndex];
    dom.coverflowTitle.textContent = activeItem.title;
    dom.coverflowCategory.textContent = activeItem.category;

    slideNodes.forEach((slide, index) => {
      let diff = index - state.coverflowIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const absDiff = Math.abs(diff);
      const isActive = diff === 0;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(absDiff > 2));

      if (prefersReducedMotion()) {
        slide.style.transform = isActive ? 'translate3d(0, 0, 0) scale(1)' : `translate3d(${diff * 260 * spacing}px, 0, 0) scale(0.84)`;
        slide.style.opacity = absDiff > 2 ? '0' : isActive ? '1' : '0.6';
        slide.style.filter = 'none';
        slide.style.zIndex = String(10 - absDiff);
        slide.style.pointerEvents = absDiff > 2 ? 'none' : 'auto';
        return;
      }

      if (isActive) {
        slide.style.transform = 'translate3d(0, 0, 110px) rotateY(0deg) scale(1)';
        slide.style.opacity = '1';
        slide.style.filter = 'blur(0px)';
        slide.style.zIndex = '10';
        slide.style.pointerEvents = 'auto';
      } else if (absDiff === 1) {
        const tx = diff * 225 * spacing;
        const ry = -diff * 36;
        slide.style.transform = `translate3d(${tx}px, 0, -45px) rotateY(${ry}deg) scale(0.82)`;
        slide.style.opacity = '0.86';
        slide.style.filter = 'blur(1.4px)';
        slide.style.zIndex = '7';
        slide.style.pointerEvents = 'auto';
      } else if (absDiff === 2) {
        const tx = diff * 375 * spacing;
        const ry = -diff * 48;
        slide.style.transform = `translate3d(${tx}px, 0, -175px) rotateY(${ry}deg) scale(0.66)`;
        slide.style.opacity = '0.52';
        slide.style.filter = 'blur(3.2px)';
        slide.style.zIndex = '4';
        slide.style.pointerEvents = 'auto';
      } else {
        const tx = diff * 460 * spacing;
        const ry = -diff * 54;
        slide.style.transform = `translate3d(${tx}px, 0, -300px) rotateY(${ry}deg) scale(0.5)`;
        slide.style.opacity = '0';
        slide.style.filter = 'blur(5px)';
        slide.style.zIndex = '1';
        slide.style.pointerEvents = 'none';
      }
    });

    dotNodes.forEach((dot, index) => {
      const active = index === state.coverflowIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function goTo(index) {
    state.coverflowIndex = ((index % total) + total) % total;
    updateCoverflow();
  }

  function next() {
    goTo(state.coverflowIndex + 1);
  }

  function prev() {
    goTo(state.coverflowIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    if (prefersReducedMotion() || isPaused) return;
    autoplayTimer = window.setInterval(next, 4200);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  dom.coverflowPrev.addEventListener('click', () => {
    prev();
    startAutoplay();
  });

  dom.coverflowNext.addEventListener('click', () => {
    next();
    startAutoplay();
  });

  // Pause autoplay on hover or focus inside carousel
  dom.coverflowWrapper.addEventListener('mouseenter', () => {
    isPaused = true;
    stopAutoplay();
  });

  dom.coverflowWrapper.addEventListener('mouseleave', () => {
    isPaused = false;
    startAutoplay();
  });

  dom.coverflowWrapper.addEventListener('focusin', () => {
    isPaused = true;
    stopAutoplay();
  });

  dom.coverflowWrapper.addEventListener('focusout', (event) => {
    if (!dom.coverflowWrapper.contains(event.relatedTarget)) {
      isPaused = false;
      startAutoplay();
    }
  });

  // Pointer drag / swipe support + click-to-focus or click-to-open-lightbox
  let dragStartX = 0;
  let dragDeltaX = 0;
  let isDragging = false;
  let pressedSlideIndex = -1;

  dom.coverflowStage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isDragging = true;
    dragStartX = event.clientX;
    dragDeltaX = 0;
    const slideEl = event.target.closest('.coverflow-item');
    pressedSlideIndex = slideEl ? slideNodes.indexOf(slideEl) : -1;
    dom.coverflowStage.classList.add('is-dragging');
    stopAutoplay();
  });

  window.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    dragDeltaX = event.clientX - dragStartX;
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    dom.coverflowStage.classList.remove('is-dragging');

    if (Math.abs(dragDeltaX) > 45) {
      if (dragDeltaX < 0) next();
      else prev();
    } else if (Math.abs(dragDeltaX) < 10 && pressedSlideIndex !== -1) {
      if (pressedSlideIndex === state.coverflowIndex) {
        const clickedItem = featuredItems[pressedSlideIndex];
        openItemInLightbox(clickedItem.id, slideNodes[pressedSlideIndex]);
      } else {
        goTo(pressedSlideIndex);
      }
    }

    pressedSlideIndex = -1;
    startAutoplay();
  });

  window.addEventListener('pointercancel', () => {
    isDragging = false;
    pressedSlideIndex = -1;
    dom.coverflowStage.classList.remove('is-dragging');
    startAutoplay();
  });

  // Keyboard arrows on carousel wrapper
  dom.coverflowWrapper.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    }
  });

  window.addEventListener('resize', updateCoverflow, { passive: true });

  updateCoverflow();
  startAutoplay();

  return { next, prev };
}

/* ==========================================================================
   8. Card 3D Tilt & Glossy Glare Effect (Disabled on Touch & Reduced Motion)
   ========================================================================== */

function tilt(cardInner) {
  if (isTouchDevice() || prefersReducedMotion()) return;

  let rafId = null;
  const maxRotate = 11;

  cardInner.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = cardInner.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * maxRotate * 2;
    const rotateX = (0.5 - relY) * maxRotate * 2;
    const glareX = (relX * 100).toFixed(1);
    const glareY = (relY * 100).toFixed(1);

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      cardInner.classList.add('is-tilting');
      cardInner.style.setProperty('--glare-x', `${glareX}%`);
      cardInner.style.setProperty('--glare-y', `${glareY}%`);
      cardInner.style.transform =
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`;
    });
  });

  cardInner.addEventListener('pointerleave', () => {
    if (rafId) cancelAnimationFrame(rafId);
    cardInner.classList.remove('is-tilting');
    cardInner.style.transform = '';
  });
}

/* ==========================================================================
   9. Like Button Particle Burst (In-Memory Only)
   ========================================================================== */

function triggerLikeBurst(buttonEl) {
  if (prefersReducedMotion()) return;

  const colors = ['#fb7185', '#f472b6', '#38bdf8', '#a78bfa', '#ffffff'];
  const particleCount = 10;

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'like-particle';
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() * 0.4 - 0.2);
    const distance = 22 + Math.random() * 18;
    particle.style.setProperty('--tx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
    particle.style.setProperty('--ty', `${(Math.sin(angle) * distance).toFixed(1)}px`);
    particle.style.setProperty('--p-color', colors[i % colors.length]);

    buttonEl.appendChild(particle);
    window.setTimeout(() => particle.remove(), 660);
  }
}

/* ==========================================================================
   10. Gallery Grid, Category Filtering, Live Search & Staggered 3D Reveal
   ========================================================================== */

const cardCache = new Map();
let filterTransitionTimer = null;

function createGalleryCard(item) {
  const article = document.createElement('article');
  article.className = 'gallery-card';
  article.dataset.id = String(item.id);

  const inner = document.createElement('div');
  inner.className = 'gallery-card-inner';

  // Shimmer skeleton
  const skeleton = document.createElement('div');
  skeleton.className = 'card-skeleton';
  skeleton.setAttribute('aria-hidden', 'true');

  // Lazy-loaded image
  const img = document.createElement('img');
  img.className = 'card-image';
  img.alt = item.alt;
  img.loading = 'lazy';
  img.decoding = 'async';

  // Graceful fallback on load failure
  const fallback = document.createElement('div');
  fallback.className = 'card-fallback';
  fallback.hidden = true;
  fallback.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <circle cx="8.5" cy="8.5" r="1.5"></circle>
      <polyline points="21 15 16 10 5 21"></polyline>
    </svg>
    <span>Image unavailable</span>
  `;

  img.addEventListener('load', () => {
    inner.classList.add('is-loaded');
    inner.classList.remove('is-error');
    fallback.hidden = true;
  });

  img.addEventListener('error', () => {
    inner.classList.add('is-error');
    img.hidden = true;
    fallback.hidden = false;
  });

  img.src = item.url;
  if (img.complete && img.naturalWidth > 0) {
    inner.classList.add('is-loaded');
  }

  // Glossy reflection glare
  const glare = document.createElement('div');
  glare.className = 'card-glare';
  glare.setAttribute('aria-hidden', 'true');

  // Accessible click trigger to open Lightbox
  const openTrigger = document.createElement('button');
  openTrigger.type = 'button';
  openTrigger.className = 'card-open-trigger';
  openTrigger.setAttribute('aria-label', `View ${item.title} (${item.category}) in fullscreen lightbox`);
  openTrigger.addEventListener('click', () => {
    const currentIndex = state.filteredItems.findIndex((entry) => entry.id === item.id);
    if (currentIndex !== -1) {
      lightboxController.open(currentIndex, inner);
    }
  });

  // Card metadata & Like button overlay
  const overlay = document.createElement('div');
  overlay.className = 'card-overlay';

  const topRow = document.createElement('div');
  topRow.className = 'card-top-row';

  const catBadge = document.createElement('span');
  catBadge.className = 'card-category';
  catBadge.textContent = item.category;

  const likeBtn = document.createElement('button');
  likeBtn.type = 'button';
  likeBtn.className = 'like-btn';
  likeBtn.setAttribute('aria-pressed', 'false');
  likeBtn.setAttribute('aria-label', `Like ${item.title}`);
  likeBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  `;

  likeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const isLiked = state.likedIds.has(item.id);
    if (isLiked) {
      state.likedIds.delete(item.id);
      likeBtn.classList.remove('is-liked');
      likeBtn.setAttribute('aria-pressed', 'false');
    } else {
      state.likedIds.add(item.id);
      likeBtn.classList.add('is-liked');
      likeBtn.setAttribute('aria-pressed', 'true');
      triggerLikeBurst(likeBtn);
    }
  });

  topRow.appendChild(catBadge);
  topRow.appendChild(likeBtn);

  const bottomRow = document.createElement('div');
  bottomRow.className = 'card-bottom-row';

  const titleEl = document.createElement('h3');
  titleEl.className = 'card-title';
  titleEl.textContent = item.title;

  bottomRow.appendChild(titleEl);
  overlay.appendChild(topRow);
  overlay.appendChild(bottomRow);

  inner.appendChild(skeleton);
  inner.appendChild(img);
  inner.appendChild(fallback);
  inner.appendChild(glare);
  inner.appendChild(openTrigger);
  inner.appendChild(overlay);
  article.appendChild(inner);

  tilt(inner);
  return article;
}

function filter() {
  // Pre-build and cache all 18 card elements
  GALLERY_ITEMS.forEach((item) => {
    cardCache.set(item.id, createGalleryCard(item));
  });

  let revealOrder = 0;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const delay = prefersReducedMotion() ? 0 : Math.min(revealOrder, 7) * 55;
        revealOrder += 1;
        card.style.setProperty('--stagger-delay', `${delay}ms`);
        card.classList.add('is-revealed');
        revealObserver.unobserve(card);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  function renderFilteredGrid(animateTransition) {
    const query = state.searchQuery.trim().toLowerCase();

    state.filteredItems = GALLERY_ITEMS.filter((item) => {
      const matchesCategory =
        state.activeCategory === 'All' || item.category === state.activeCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const count = state.filteredItems.length;
    dom.galleryCount.textContent = `Showing ${count} ${count === 1 ? 'image' : 'images'}`;
    dom.clearSearchBtn.hidden = query.length === 0;

    if (filterTransitionTimer) {
      clearTimeout(filterTransitionTimer);
      filterTransitionTimer = null;
    }

    const commitGridUpdate = () => {
      revealObserver.disconnect();
      revealOrder = 0;

      const fragment = document.createDocumentFragment();
      state.filteredItems.forEach((item) => {
        const card = cardCache.get(item.id);
        card.classList.remove('is-exiting', 'is-revealed');
        card.style.setProperty('--stagger-delay', '0ms');
        fragment.appendChild(card);
      });

      dom.galleryGrid.replaceChildren(fragment);
      dom.emptyState.hidden = count > 0;
      void dom.galleryGrid.offsetWidth;

      requestAnimationFrame(() => {
        state.filteredItems.forEach((item) => {
          const card = cardCache.get(item.id);
          revealObserver.observe(card);
        });
      });
    };

    const existingCards = Array.from(dom.galleryGrid.children);
    if (animateTransition && existingCards.length > 0 && !prefersReducedMotion()) {
      existingCards.forEach((card) => card.classList.add('is-exiting'));
      filterTransitionTimer = window.setTimeout(commitGridUpdate, 200);
    } else {
      commitGridUpdate();
    }
  }

  function setCategory(category, animate = true) {
    state.activeCategory = category;
    dom.filterButtons.forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    renderFilteredGrid(animate);
  }

  function resetAllFilters() {
    state.searchQuery = '';
    dom.searchInput.value = '';
    setCategory('All', true);
  }

  dom.filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      if (category !== state.activeCategory) {
        setCategory(category, true);
      }
    });
  });

  let searchDebounce = null;
  dom.searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    dom.clearSearchBtn.hidden = state.searchQuery.trim().length === 0;
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = window.setTimeout(() => {
      renderFilteredGrid(true);
    }, 120);
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    dom.searchInput.value = '';
    dom.searchInput.focus();
    renderFilteredGrid(true);
  });

  dom.resetFiltersBtn.addEventListener('click', resetAllFilters);

  // Initial render
  renderFilteredGrid(false);

  return { setCategory, resetAllFilters, renderFilteredGrid };
}

/* ==========================================================================
   11. Immersive 3D Lightbox (Zoom-In Origin, Flip Transitions, Zoom/Pan, Focus Trap)
   ========================================================================== */

function lightbox() {
  let previousFocusedEl = null;
  let isZoomed = false;
  let panX = 0;
  let panY = 0;
  let isPanning = false;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let startPanX = 0;
  let startPanY = 0;
  let didDrag = false;
  let swipeStartX = 0;

  function updateImageTransform() {
    if (isZoomed) {
      dom.lightboxImg.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(2)`;
    } else {
      dom.lightboxImg.style.transform = '';
    }
    dom.lightboxImg.classList.toggle('is-zoomed', isZoomed);
    dom.lightboxZoomBtn.setAttribute('aria-pressed', String(isZoomed));
  }

  function resetZoom() {
    isZoomed = false;
    panX = 0;
    panY = 0;
    isPanning = false;
    dom.lightboxImg.classList.remove('is-panning');
    updateImageTransform();
  }

  function clampPan(nextX, nextY) {
    const rect = dom.lightboxImg.getBoundingClientRect();
    const baseWidth = rect.width / (isZoomed ? 2 : 1);
    const baseHeight = rect.height / (isZoomed ? 2 : 1);
    const maxX = baseWidth * 0.55;
    const maxY = baseHeight * 0.55;
    return {
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY))
    };
  }

  function renderLightboxItem() {
    const items = state.filteredItems;
    const item = items[state.lightboxIndex];
    if (!item) return;

    resetZoom();
    dom.lightboxImg.hidden = false;
    dom.lightboxFallback.hidden = true;
    dom.lightboxImg.src = item.url;
    dom.lightboxImg.alt = item.alt;
    dom.lightboxTitle.textContent = item.title;
    dom.lightboxCategory.textContent = item.category;
    dom.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${items.length}`;

    const singleItem = items.length <= 1;
    dom.lightboxPrev.disabled = singleItem;
    dom.lightboxNext.disabled = singleItem;
  }

  dom.lightboxImg.addEventListener('error', () => {
    dom.lightboxImg.hidden = true;
    dom.lightboxFallback.hidden = false;
  });

  function open(index, sourceEl) {
    if (state.filteredItems.length === 0) return;

    previousFocusedEl = document.activeElement;
    state.lightboxIndex = index;
    state.lightboxOpen = true;

    renderLightboxItem();

    dom.lightbox.hidden = false;
    document.body.classList.add('lightbox-open');

    // Compute smooth 3D zoom-in from clicked card position
    if (sourceEl && !prefersReducedMotion()) {
      const rect = sourceEl.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
      const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
      const startScale = Math.min(0.85, Math.max(0.24, rect.width / Math.min(window.innerWidth * 0.78, 760)));

      dom.lightboxMediaWrapper.style.transition = 'none';
      dom.lightboxMediaWrapper.style.opacity = '0.15';
      dom.lightboxMediaWrapper.style.transform =
        `perspective(1200px) translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, -120px) scale(${startScale.toFixed(3)}) rotateX(14deg)`;

      requestAnimationFrame(() => {
        dom.lightbox.classList.add('is-open');
        requestAnimationFrame(() => {
          dom.lightboxMediaWrapper.style.transition =
            'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s ease';
          dom.lightboxMediaWrapper.style.opacity = '1';
          dom.lightboxMediaWrapper.style.transform = 'perspective(1200px) translate3d(0, 0, 0) scale(1) rotateX(0deg)';
        });
      });
    } else {
      dom.lightboxMediaWrapper.style.transform = '';
      dom.lightboxMediaWrapper.style.opacity = '1';
      requestAnimationFrame(() => dom.lightbox.classList.add('is-open'));
    }

    window.setTimeout(() => dom.lightboxClose.focus(), 40);
  }

  function close() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    resetZoom();

    dom.lightbox.classList.remove('is-open');
    if (!prefersReducedMotion()) {
      dom.lightboxMediaWrapper.style.transition =
        'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease';
      dom.lightboxMediaWrapper.style.opacity = '0';
      dom.lightboxMediaWrapper.style.transform = 'perspective(1200px) translate3d(0, 18px, -80px) scale(0.88)';
    }

    window.setTimeout(() => {
      if (state.lightboxOpen) return;
      dom.lightbox.hidden = true;
      dom.lightboxMediaWrapper.style.transform = '';
      dom.lightboxMediaWrapper.style.opacity = '';
      document.body.classList.remove('lightbox-open');

      if (previousFocusedEl && typeof previousFocusedEl.focus === 'function') {
        previousFocusedEl.focus();
      }
    }, prefersReducedMotion() ? 10 : 280);
  }

  function step(direction) {
    const count = state.filteredItems.length;
    if (count <= 1) return;

    const nextIndex = (state.lightboxIndex + direction + count) % count;

    if (prefersReducedMotion()) {
      state.lightboxIndex = nextIndex;
      renderLightboxItem();
      return;
    }

    dom.lightboxFrame.style.setProperty('--flip-dir', `${direction > 0 ? 16 : -16}deg`);
    dom.lightboxFrame.classList.add('is-flipping-out');

    window.setTimeout(() => {
      state.lightboxIndex = nextIndex;
      renderLightboxItem();
      dom.lightboxFrame.classList.remove('is-flipping-out');
      dom.lightboxFrame.classList.add('is-flipping-in');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          dom.lightboxFrame.classList.remove('is-flipping-in');
        });
      });
    }, 170);
  }

  function toggleZoom() {
    isZoomed = !isZoomed;
    if (!isZoomed) {
      panX = 0;
      panY = 0;
    }
    updateImageTransform();
  }

  // Click to zoom + smooth drag to pan when zoomed + touch swipe navigation
  dom.lightboxImg.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
    swipeStartX = event.clientX;
    startPanX = panX;
    startPanY = panY;
    didDrag = false;

    if (isZoomed) {
      isPanning = true;
      dom.lightboxImg.classList.add('is-panning');
      dom.lightboxImg.setPointerCapture(event.pointerId);
    }
  });

  dom.lightboxImg.addEventListener('pointermove', (event) => {
    const dx = event.clientX - pointerStartX;
    const dy = event.clientY - pointerStartY;
    if (Math.hypot(dx, dy) > 6) {
      didDrag = true;
    }

    if (isPanning && isZoomed) {
      const clamped = clampPan(startPanX + dx, startPanY + dy);
      panX = clamped.x;
      panY = clamped.y;
      updateImageTransform();
    }
  });

  dom.lightboxImg.addEventListener('pointerup', (event) => {
    if (isPanning) {
      isPanning = false;
      dom.lightboxImg.classList.remove('is-panning');
      if (dom.lightboxImg.hasPointerCapture(event.pointerId)) {
        dom.lightboxImg.releasePointerCapture(event.pointerId);
      }
    }

    if (!didDrag) {
      toggleZoom();
    } else if (!isZoomed && event.pointerType === 'touch') {
      const swipeDx = event.clientX - swipeStartX;
      if (Math.abs(swipeDx) > 48) {
        step(swipeDx < 0 ? 1 : -1);
      }
    }
  });

  dom.lightboxImg.addEventListener('pointercancel', () => {
    isPanning = false;
    dom.lightboxImg.classList.remove('is-panning');
  });

  dom.lightboxZoomBtn.addEventListener('click', toggleZoom);
  dom.lightboxClose.addEventListener('click', close);
  dom.lightboxBackdrop.addEventListener('click', close);
  dom.lightboxPrev.addEventListener('click', () => step(-1));
  dom.lightboxNext.addEventListener('click', () => step(1));

  // Focus trap + Keyboard shortcuts inside Lightbox
  function trapFocus(event) {
    const focusable = Array.from(
      dom.lightbox.querySelectorAll('button:not([disabled])')
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', (event) => {
    if (!state.lightboxOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key.toLowerCase() === 'z') {
      event.preventDefault();
      toggleZoom();
    } else if (event.key === 'Tab') {
      trapFocus(event);
    }
  });

  return { open, close, step };
}

/* ==========================================================================
   12. Helper & Bootstrap Initialization
   ========================================================================== */

let filterController = null;
let lightboxController = null;
let carouselController = null;

function openItemInLightbox(itemId, sourceEl) {
  let index = state.filteredItems.findIndex((item) => item.id === itemId);

  // If the current filter excludes this featured item, reset filter to 'All' so
  // lightbox navigation strictly matches the active filter.
  if (index === -1 && filterController) {
    state.searchQuery = '';
    dom.searchInput.value = '';
    filterController.setCategory('All', false);
    index = state.filteredItems.findIndex((item) => item.id === itemId);
  }

  if (index !== -1 && lightboxController) {
    lightboxController.open(index, sourceEl);
  }
}

function initApp() {
  const themeController = theme();
  animations();
  heroStack();
  magneticButtons();
  carouselController = carousel();
  filterController = filter();
  lightboxController = lightbox();

  // Global keyboard shortcut: 'T' to toggle theme when not typing in search
  document.addEventListener('keydown', (event) => {
    const targetTag = event.target.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA') return;

    if (!state.lightboxOpen && event.key.toLowerCase() === 't') {
      themeController.toggleTheme();
    } else if (
      !state.lightboxOpen &&
      document.activeElement === document.body &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      if (event.key === 'ArrowLeft') carouselController.prev();
      else carouselController.next();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
