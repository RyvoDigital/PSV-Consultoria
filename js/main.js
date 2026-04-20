/**
 * PSV — main.js
 * Core site behaviours (no Lenis — native scroll only)
 */

/* ── Custom cursor follower ─────────────────────────────── */
const cursor = document.querySelector('.cursor-follower');
const ring   = document.querySelector('.cursor-ring');
const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursor && ring && isPointerFine) {
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  cursor.style.opacity = '1';
  ring.style.opacity   = '1';

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .service-card, .btn, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(cursor, { width: 40, height: 40, opacity: 0.4, duration: 0.3 }));
    el.addEventListener('mouseleave', () => gsap.to(cursor, { width: 8,  height: 8,  opacity: 1,   duration: 0.3 }));
  });

  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; ring.style.opacity = '1'; });
}

/* ── Nav scroll state ───────────────────────────────────── */
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 80);
  }, { passive: true });
}

/* ── Scroll progress bar ────────────────────────────────── */
const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.transform = `scaleX(${window.scrollY / total})`;
  }, { passive: true });
}

/* ── Mobile hamburger menu ──────────────────────────────── */
const hamburger  = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.nav__mobile-menu');

if (hamburger && mobileMenu && nav) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });
}

/* ── Form submit delight ────────────────────────────────── */
const contactForm = document.querySelector('.contact__form, .form');
if (contactForm) {
  const submitBtn = contactForm.querySelector('[type="submit"], .btn');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submitBtn) {
      const originalHTML = submitBtn.innerHTML;
      submitBtn.textContent = 'Enviado ✓';
      submitBtn.style.background  = 'var(--color-accent)';
      submitBtn.style.borderColor = 'var(--color-accent)';
      submitBtn.style.color       = 'var(--color-text-primary)';
      submitBtn.disabled          = true;
      setTimeout(() => {
        submitBtn.innerHTML         = originalHTML;
        submitBtn.style.background  = '';
        submitBtn.style.borderColor = '';
        submitBtn.style.color       = '';
        submitBtn.disabled          = false;
      }, 3000);
    }
  });
}

/* ── Init GSAP animations ───────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof initAnimations === 'function') initAnimations();
});
