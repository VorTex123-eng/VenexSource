/*
 * ================================================================
 * Venex Source — Portfolio JavaScript
 * Coded by   : Eghosa
 * Assisted by: Claude AI (Anthropic)
 * Version    : 1.0  |  June 2026
 * ================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── LUCIDE ICONS (runs now + after load + delayed for dynamic content) ──
  function initIcons() { if (window.lucide) lucide.createIcons(); }
  initIcons();
  window.addEventListener('load', initIcons);
  setTimeout(initIcons, 600);



  // ── LOADER ──────────────────────────────────────────────────
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  let prog = 0;

  const tick = setInterval(() => {
    prog += Math.random() * 9 + 3;
    if (prog >= 90) { prog = 90; clearInterval(tick); }
    loaderFill.style.width = prog + '%';
  }, 55);

  const finishLoad = () => {
    clearInterval(tick);
    if (loaderFill) loaderFill.style.width = '100%';
    if (loader) setTimeout(() => loader.classList.add('out'), 460);
  };
  window.addEventListener('load', finishLoad);
  setTimeout(finishLoad, 3200);


  // ── NAV SCROLL ──────────────────────────────────────────────
  const nav = document.getElementById('nav');
  if (nav) window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });


  // ── MOBILE MENU ─────────────────────────────────────────────
  const menuBtn   = document.getElementById('menuBtn');
  const navDrawer = document.getElementById('navDrawer');

  menuBtn.addEventListener('click', () => {
    const open = navDrawer.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
  });
  document.querySelectorAll('.drawer-link').forEach(l =>
    l.addEventListener('click', () => {
      navDrawer.classList.remove('open');
      menuBtn.classList.remove('open');
    })
  );
  document.addEventListener('click', e => {
    if (navDrawer.classList.contains('open') &&
        !navDrawer.contains(e.target) &&
        !menuBtn.contains(e.target)) {
      navDrawer.classList.remove('open');
      menuBtn.classList.remove('open');
    }
  });


  // ── SCROLL HINT FADE ────────────────────────────────────────
  const scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint) {
    window.addEventListener('scroll', () => {
      scrollHint.style.opacity = window.scrollY > 100 ? '0' : '';
    }, { passive: true });
  }


  // ── REVEAL ON SCROLL ────────────────────────────────────────
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const parent   = entry.target.closest('section, .about-wrap, .tut-inner, .services-wrap, .contact-wrap') || entry.target.parentElement;
      const siblings = Array.from(parent.querySelectorAll('.reveal:not(.in)'));
      const idx      = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('in'), Math.min(idx * 90, 320));
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));


  // ── ACTIVE NAV LINKS ────────────────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const activeObs  = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id ? 'var(--white)' : '';
      });
    });
  }, { threshold: 0.45 });
  sections.forEach(s => activeObs.observe(s));


  // ── SMOOTH ANCHOR SCROLL ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 60,
        behavior: 'smooth'
      });
    });
  });


  // ── HERO PARALLAX ───────────────────────────────────────────
  const heroGlow = document.querySelector('.hero-glow');
  const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroGlow && !noMotion && window.innerWidth > 900) {
    window.addEventListener('scroll', () => {
      heroGlow.style.transform = `translateY(${window.scrollY * 0.2}px)`;
    }, { passive: true });
  }


  // ── TUTORIALS: Static fallback cards shown by default ────────
  // YouTube API integration shelved for now.
  // To enable later: add YT_CHANNEL_ID + YT_API_KEY and uncomment the fetch logic.
  const ytFallback = document.getElementById('tutFallback');
  if (ytFallback) {
    ytFallback.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
  }

}); // DOMContentLoaded
