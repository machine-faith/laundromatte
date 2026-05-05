/* ============================================
   LAUNDROMATTE — INTERACTIONS
   ============================================ */

(function () {
  'use strict';

  // --- NAV SCROLL EFFECT ---
  const nav = document.getElementById('main-nav');
  let lastScroll = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    if (y > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // --- SCROLL REVEAL ---
  const revealTargets = [
    ...document.querySelectorAll('.about-left, .about-right, .service-card, .location-left, .location-right, .services-header')
  ];

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Stagger cards
          const card = entry.target;
          const siblings = [...card.parentElement.children].filter(c => c.classList.contains('reveal'));
          const idx = siblings.indexOf(card);
          const delay = idx * 120;

          setTimeout(() => {
            card.classList.add('visible');
          }, delay);

          revealObserver.unobserve(card);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealTargets.forEach(el => revealObserver.observe(el));

  // --- SMOOTH ANCHOR SCROLL ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- MARQUEE DUPLICATION ---
  // Clone the marquee content so it loops seamlessly
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    const clone = marqueeTrack.querySelector('span').cloneNode(true);
    marqueeTrack.appendChild(clone);
  }

  // --- HERO PARALLAX (subtle) ---
  const hero = document.getElementById('hero');
  const decoCircles = document.querySelectorAll('.deco-circle');

  function handleHeroParallax() {
    if (window.scrollY > window.innerHeight) return;
    const y = window.scrollY;
    decoCircles.forEach((circle, i) => {
      const speed = 0.03 + i * 0.015;
      circle.style.transform = `translateY(${y * speed}px) rotate(${y * 0.02}deg)`;
    });
  }

  window.addEventListener('scroll', handleHeroParallax, { passive: true });

  // --- SERVICE CARD TILT (desktop only) ---
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-4px) perspective(600px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) perspective(600px) rotateX(0) rotateY(0)';
      });
    });
  }

  // --- TYPING CURSOR ON HERO ACCENT ---
  const accent = document.querySelector('.hero-accent');
  if (accent) {
    // Add a blinking cursor after the accent text briefly
    accent.style.borderRight = '3px solid var(--terracotta)';
    accent.style.paddingRight = '0.15em';
    setTimeout(() => {
      accent.style.animation = 'none';
      // Blink cursor
      let blinks = 0;
      const blink = setInterval(() => {
        accent.style.borderRightColor = blinks % 2 === 0 ? 'transparent' : 'var(--terracotta)';
        blinks++;
        if (blinks > 8) {
          clearInterval(blink);
          accent.style.borderRight = 'none';
          accent.style.paddingRight = '0';
        }
      }, 400);
    }, 2000);
  }

  // --- CURRENT YEAR in footer ---
  const yearEl = document.querySelector('.footer-copy');
  if (yearEl) {
    const year = new Date().getFullYear();
    yearEl.innerHTML = yearEl.innerHTML.replace('2025', year);
  }

})();
