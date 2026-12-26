/* Page reconstruite — mécanismes décrits dans ../mechanisms/ */
(function () {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- En-tête : masqué au défilement vers le bas, revient vers le haut --- */
  const header = document.getElementById('siteHeader');
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (y > 80) {
      header.classList.add('is-fixed');
    } else {
      header.classList.remove('is-fixed', 'is-hidden');
    }
    if (y > lastY + 4 && y > 160 && !document.body.classList.contains('menu-open')) {
      header.classList.add('is-hidden');
    } else if (y < lastY - 4) {
      header.classList.remove('is-hidden');
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  /* --- Apparition au défilement (data-reveal, masques, chapitres) --- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  revealEls.forEach(function (el, i) {
    el.style.setProperty('--reveal-delay', (i % 4) * 0.08 + 's');
  });

  function showNow() {
    revealEls.forEach(function (el) { el.classList.add('is-shown'); });
    document.querySelectorAll('.mask-animate').forEach(function (el) { el.classList.add('is-shown'); });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    showNow();
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-shown');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });

    const maskIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (0.2 + i * 0.15) + 's';
          entry.target.classList.add('is-shown');
          maskIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.mask-animate').forEach(function (el) { maskIo.observe(el); });
  }

  /* --- Chapitres : bouton actif selon le contenu visible --- */
  const chapters = document.querySelectorAll('[data-chapter]');
  if ('IntersectionObserver' in window) {
    const chIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          chapters.forEach(function (c) { c.classList.remove('is-active'); });
          entry.target.classList.add('is-active');
        }
      });
    }, { rootMargin: '-40% 0px -40% 0px' });
    chapters.forEach(function (c) { chIo.observe(c); });
  } else if (chapters[0]) {
    chapters[0].classList.add('is-active');
  }

  /* --- Sous-menu Travaux --- */
  const submenu = document.getElementById('workSubmenu');
  const workTrigger = document.getElementById('workTrigger');

  function setSubmenu(open) {
    submenu.classList.toggle('is-open', open);
    submenu.setAttribute('aria-hidden', String(!open));
    workTrigger.setAttribute('aria-expanded', String(open));
    body.classList.toggle('menu-open', open);
    html.style.overflow = open ? 'hidden' : '';
  }
  workTrigger.addEventListener('click', function () {
    setSubmenu(!submenu.classList.contains('is-open'));
  });
  submenu.querySelectorAll('[data-close-submenu]').forEach(function (el) {
    el.addEventListener('click', function () { setSubmenu(false); });
  });

  /* --- Menu mobile --- */
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMobileMenu(open) {
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    body.classList.toggle('menu-open', open);
    html.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () {
    setMobileMenu(!mobileMenu.classList.contains('is-open'));
  });
  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMobileMenu(false); });
  });

  /* --- Échap ferme tout --- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setSubmenu(false);
      setMobileMenu(false);
      setModal(false);
    }
  });

  /* --- Bascule de thème (transition de fond de page) --- */
  const themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function () {
    const light = body.classList.toggle('theme-light');
    body.classList.toggle('theme-dark', !light);
  });

  /* --- Toast --- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }
  document.getElementById('contactBtn').addEventListener('click', function () { showToast('Formulaire de contact (démo)'); });
  document.getElementById('footerContact').addEventListener('click', function () { showToast('Message envoyé (démo)'); });

  /* --- Panneau cookies --- */
  const consent = document.getElementById('consent');
  setTimeout(function () { consent.classList.add('is-visible'); }, 700);
  consent.querySelectorAll('[data-consent-choice]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      consent.classList.remove('is-visible');
      setTimeout(function () { consent.classList.add('is-hidden'); }, 320);
      showToast('Choix enregistré (démo)');
    });
  });
  document.getElementById('manageConsent').addEventListener('click', function () {
    showToast('Panneau détaillé (non inclus dans la démo)');
  });

  /* --- Curseur contextuel --- */
  const cursor = document.getElementById('cursor');
  const cursorLabel = cursor.querySelector('.cursor__label');
  let curX = -100, curY = -100, tx = -100, ty = -100;

  window.addEventListener('pointermove', function (e) {
    tx = e.clientX; ty = e.clientY;
    const target = e.target.closest('[data-cursor]');
    if (target) {
      cursorLabel.textContent = target.getAttribute('data-cursor');
      cursor.classList.add('is-visible');
    } else {
      cursor.classList.remove('is-visible');
    }
  }, { passive: true });

  function cursorLoop() {
    curX += (tx - curX) * 0.18;
    curY += (ty - curY) * 0.18;
    cursor.style.transform = 'translate3d(' + (curX + 12) + 'px, ' + (curY + 12) + 'px, 0)';
    window.requestAnimationFrame(cursorLoop);
  }
  if (!reduceMotion) { cursorLoop(); }

  /* --- Modale média --- */
  const modal = document.getElementById('mediaModal');
  function setModal(open) {
    modal.classList.toggle('is-open', open);
    modal.setAttribute('aria-hidden', String(!open));
    html.style.overflow = open ? 'hidden' : '';
  }
  document.querySelectorAll('.hero__media, .mask-animate, .card').forEach(function (el) {
    el.addEventListener('click', function () { setModal(true); });
  });
  modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', function () { setModal(false); });
  });

  /* --- Ancres : ferme le menu mobile puis défile --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setSubmenu(false);
      setMobileMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });
})();
