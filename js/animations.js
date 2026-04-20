/**
 * PSV — animations.js
 * Cinematic GSAP animation suite
 * Requires: GSAP 3 + ScrollTrigger + SplitText (loaded via CDN in index.html)
 *           Lenis (initialised in main.js, ScrollTrigger sync handled there)
 */

function initAnimations() {
  // Register available plugins (SplitText is free in GSAP 3.12+)
  if (typeof SplitText !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
  } else {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Respect prefers-reduced-motion — exit gracefully
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* ============================================================
     1. PAGE LOAD — Initial Cinematic Reveal Sequence
     Runs once on load. Not scroll-triggered.
     ============================================================ */

  const loadTL = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Nav slides in from above
  loadTL.from('.nav', {
    y: -20,
    opacity: 0,
    duration: 0.8,
  }, 0.3);

  // Hero eyebrow / label
  loadTL.from('.hero__label', {
    y: 16,
    opacity: 0,
    duration: 0.6,
  }, 0.5);

  // Hero headline — char-by-char stagger (or full fade if SplitText unavailable)
  const heroHeadline = document.querySelector('.hero__headline');
  if (heroHeadline) {
    if (typeof SplitText !== 'undefined') {
      const heroSplit = new SplitText(heroHeadline, { type: 'chars,words' });
      heroSplit.words.forEach(word => {
        word.style.overflow      = 'hidden';
        word.style.display       = 'inline-block';
        word.style.verticalAlign = 'bottom';
      });
      loadTL.from(heroSplit.chars, {
        y: 80, opacity: 0, duration: 0.9, stagger: 0.025, ease: 'power4.out',
        onComplete() { heroSplit.revert(); },
      }, 0.7);
    } else {
      loadTL.from(heroHeadline, { y: 40, opacity: 0, duration: 0.9, ease: 'power4.out' }, 0.7);
    }
  }

  // Hero subtitle
  loadTL.from('.hero__sub', {
    y: 24,
    opacity: 0,
    duration: 0.7,
  }, 1.1);

  // Hero CTA group
  loadTL.from('.hero__cta', {
    y: 16,
    opacity: 0,
    duration: 0.6,
  }, 1.3);

  // Scroll indicator — fades in quietly
  loadTL.from('.hero__scroll-indicator', {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out',
  }, 1.6);

  /* ============================================================
     2. HERO PARALLAX — Scroll-driven depth layers
     ============================================================ */

  // Content drifts upward as hero exits viewport
  gsap.to('.hero__content', {
    y: -120,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Whole hero fades out in its final third of scroll
  gsap.to('.hero', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: '60% top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Decorative year watermark — slower parallax drift
  const heroYear = document.querySelector('.hero__watermark, .hero__year');
  if (heroYear) {
    gsap.to(heroYear, {
      y: 100,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  /* ============================================================
     3. INTRO SECTION — Word-by-word scrub reveal + meta stagger
     ============================================================ */

  const introText = document.querySelector('.intro__text');
  if (introText) {
    if (typeof SplitText !== 'undefined') {
      const introSplit = new SplitText(introText, { type: 'words' });
      gsap.from(introSplit.words, {
        opacity: 0.08, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: '.intro', start: 'top 60%', end: 'bottom 40%', scrub: true },
        onComplete() { introSplit.revert(); },
      });
    } else {
      gsap.from(introText, {
        opacity: 0, y: 30, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.intro', start: 'top 75%' },
      });
    }
  }

  // Intro meta items — staggered fade up
  gsap.from('.intro__meta > *', {
    y: 30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.intro__meta',
      start: 'top 80%',
    },
  });

  /* ============================================================
     4. SERVICES SECTION
     ============================================================ */

  // Header stagger
  gsap.from('.services__header > *', {
    y: 40,
    opacity: 0,
    stagger: 0.12,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services__header',
      start: 'top 80%',
    },
  });

  // Cards — scale + fade + stagger
  gsap.from('.service-card', {
    y: 60,
    opacity: 0,
    scale: 0.96,
    stagger: { amount: 0.5, from: 'start' },
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services__grid',
      start: 'top 75%',
    },
  });

  // Card hover micro-interaction — lift on enter, settle on leave
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -6, duration: 0.4, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, duration: 0.5, ease: 'power3.out' });
    });
  });

  /* ============================================================
     5. ABOUT SECTION
     ============================================================ */

  // Left content column — stagger fade up
  gsap.from('.about__content > *', {
    y: 50,
    opacity: 0,
    stagger: 0.1,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about',
      start: 'top 70%',
    },
  });

  // Image — cinematic clip-path wipe from bottom
  gsap.from('.about__image-wrap', {
    clipPath: 'inset(100% 0% 0% 0%)',
    duration: 1.2,
    ease: 'power4.inOut',
    scrollTrigger: {
      trigger: '.about__image-wrap',
      start: 'top 75%',
    },
  });

  // Image inner — subtle parallax drift upward while scrolling
  gsap.to('.about__image', {
    y: -60,
    ease: 'none',
    scrollTrigger: {
      trigger: '.about',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Stats — count up numeric values from 0
  document.querySelectorAll('.about__stat-number').forEach(el => {
    const raw     = el.textContent.trim();
    const numeric = parseInt(raw, 10);

    if (!isNaN(numeric) && String(numeric) === raw) {
      const counter = { val: 0 };

      gsap.to(counter, {
        val: numeric,
        duration: 1.6,
        ease: 'power2.out',
        snap: { val: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate() {
          el.textContent = Math.round(counter.val);
        },
      });
    }
  });

  /* ============================================================
     6. WHY PSV — Dark strip entrance
     ============================================================ */

  // Section slides up from below on scroll approach
  gsap.from('.why', {
    y: 60,
    ease: 'none',
    scrollTrigger: {
      trigger: '.why',
      start: 'top 90%',
      end: 'top 60%',
      scrub: true,
    },
  });

  // Why headline — word-by-word reveal
  const whyHeadline = document.querySelector('.why__headline');
  if (whyHeadline) {
    if (typeof SplitText !== 'undefined') {
      const whySplit = new SplitText(whyHeadline, { type: 'words' });
      gsap.from(whySplit.words, {
        y: 60, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: whyHeadline, start: 'top 80%' },
        onComplete() { whySplit.revert(); },
      });
    } else {
      gsap.from(whyHeadline, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: whyHeadline, start: 'top 80%' },
      });
    }
  }

  // Why tagline
  gsap.from('.why__tagline', {
    y: 20,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.why__header',
      start: 'top 75%',
    },
  });

  // Pillars — slide in from left with stagger
  gsap.from('.why__pillar', {
    x: -40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.why__pillars',
      start: 'top 75%',
    },
  });

  /* ============================================================
     7. CONTACT SECTION
     ============================================================ */

  // Contact eyebrow label
  gsap.from('.contact__eyebrow', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 80%',
    },
  });

  // Contact headline — massive dramatic rise
  gsap.from('.contact__headline', {
    y: 100,
    opacity: 0,
    duration: 1.1,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: '.contact__headline',
      start: 'top 80%',
    },
  });

  // Address block
  gsap.from('.contact__address-block', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.contact__address',
      start: 'top 85%',
    },
  });

  // Form fields — stagger up
  gsap.from('.form__field', {
    y: 30,
    opacity: 0,
    stagger: 0.1,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.form',
      start: 'top 80%',
    },
  });

  // Form submit button
  gsap.from('.form__submit', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.form__submit',
      start: 'top 90%',
    },
  });

  /* ============================================================
     8. FOOTER
     ============================================================ */

  gsap.from('.footer > *', {
    y: 20,
    opacity: 0,
    stagger: 0.1,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 90%',
    },
  });

  /* ============================================================
     9. SECTION BORDER LINE REVEALS
     Inject a hairline span at the top of key sections and
     animate it drawing from left to right via scaleX.
     ============================================================ */

  document.querySelectorAll('.intro, .about, .contact, .footer').forEach(section => {
    const computed = window.getComputedStyle(section);
    if (computed.position === 'static') section.style.position = 'relative';

    const line = document.createElement('span');
    line.setAttribute('aria-hidden', 'true');
    line.style.cssText = [
      'position:absolute',
      'top:0',
      'left:0',
      'width:100%',
      'height:1px',
      'background:rgba(26,26,24,0.12)',
      'transform-origin:left center',
      'pointer-events:none',
      'z-index:0',
    ].join(';');

    section.prepend(line);

    gsap.from(line, {
      scaleX: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
      },
    });
  });

  /* ============================================================
     10. SCROLL PROGRESS INDICATOR
     The .scroll-progress bar in the DOM is driven by main.js via
     Lenis scroll events. No duplicate element needed here.
     ============================================================ */

  /* ============================================================
     11. BUTTON HOVER & PRESS MICRO-INTERACTIONS
     Spring-feel on primary and ghost CTAs.
     ============================================================ */

  document.querySelectorAll('.btn--primary, .btn--ghost').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { y: -2, duration: 0.25, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { y: 0, scale: 1, duration: 0.35, ease: 'power3.out' });
    });
    btn.addEventListener('mousedown', () => {
      gsap.to(btn, { scale: 0.97, duration: 0.12, ease: 'power2.inOut' });
    });
    btn.addEventListener('mouseup', () => {
      gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power3.out' });
    });
  });
}

// Expose globally so main.js DOMContentLoaded handler can call it
window.initAnimations = initAnimations;
