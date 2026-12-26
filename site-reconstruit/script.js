/* Page reconstruite — mécanismes décrits dans ../mechanisms/ */
(function () {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function headerOffset() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--sticky-header-height');
    const parsed = parseFloat(raw);
    return isNaN(parsed) ? 56 : parsed;
  }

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
    updateSpy();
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
  /* Repli de sécurité : tout devient visible après 1,5 s, même sans défilement. */
  window.setTimeout(showNow, 1500);

  /* --- Chapitres : barre active selon le contenu visible --- */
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

  /* --- Bouton « Copié ! » --- */
  const copyBtn = document.getElementById('copyEmail');
  const copyLabel = copyBtn.textContent;
  let copyTimer;

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function markCopied(ok) {
    clearTimeout(copyTimer);
    if (!ok) {
      showToast('Copie impossible — sélectionne l\u2019adresse');
      return;
    }
    copyBtn.textContent = 'Copié !';
    copyBtn.classList.add('is-copied');
    showToast('Adresse e-mail copiée');
    copyTimer = setTimeout(function () {
      copyBtn.textContent = copyLabel;
      copyBtn.classList.remove('is-copied');
    }, 2000);
  }

  copyBtn.addEventListener('click', function () {
    const email = copyBtn.getAttribute('data-email');
    if (fallbackCopy(email)) {
      markCopied(true);
      return;
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () {
        markCopied(true);
      }).catch(function () {
        markCopied(false);
      });
    } else {
      markCopied(false);
    }
  });

  /* --- Vidéo d'en-tête : pause / lecture --- */
  const heroVideo = document.getElementById('heroVideo');
  const videoToggle = document.getElementById('videoToggle');
  if (heroVideo && videoToggle) {
    if (reduceMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    }
    function syncVideo() {
      const playing = !heroVideo.paused;
      videoToggle.setAttribute('aria-pressed', String(playing));
      videoToggle.textContent = playing ? 'Mettre en pause' : 'Lire la vidéo';
    }
    videoToggle.addEventListener('click', function () {
      if (heroVideo.paused) {
        heroVideo.play();
      } else {
        heroVideo.pause();
      }
    });
    heroVideo.addEventListener('play', syncVideo);
    heroVideo.addEventListener('pause', syncVideo);
    syncVideo();
  }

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

  /* --- Lightbox clavier --- */
  const lightbox = document.getElementById('lightbox');
  const galleryBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (lightbox && typeof lightbox.showModal === 'function' && galleryBtns.length) {
    const lbImg = document.getElementById('lightboxImg');
    const lbCaption = document.getElementById('lightboxCaption');
    const lbCount = document.getElementById('lightboxCount');
    const lbPrev = document.getElementById('lightboxPrev');
    const lbNext = document.getElementById('lightboxNext');
    const lbClose = document.getElementById('lightboxClose');
    let lbIndex = 0;
    let lastTrigger = null;

    function renderLightbox() {
      const btn = galleryBtns[lbIndex];
      lbImg.src = btn.getAttribute('data-src');
      lbImg.alt = btn.querySelector('img') ? btn.querySelector('img').alt : '';
      lbImg.width = Number(btn.getAttribute('data-w')) || 1200;
      lbImg.height = Number(btn.getAttribute('data-h')) || 800;
      lbCaption.textContent = btn.getAttribute('data-caption') || '';
      lbCount.textContent = (lbIndex + 1) + ' / ' + galleryBtns.length;
    }
    function openLightbox(i) {
      lbIndex = (i + galleryBtns.length) % galleryBtns.length;
      renderLightbox();
      if (!lightbox.open) lightbox.showModal();
      html.style.overflow = 'hidden';
    }
    function stepLightbox(dir) {
      lbIndex = (lbIndex + dir + galleryBtns.length) % galleryBtns.length;
      renderLightbox();
    }
    function closeLightbox() {
      if (lightbox.open) lightbox.close();
    }
    galleryBtns.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        lastTrigger = btn;
        openLightbox(i);
      });
    });
    lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    lbNext.addEventListener('click', function () { stepLightbox(1); });
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
    });
    lightbox.addEventListener('close', function () {
      html.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    });
  }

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

  /* --- Scrollspy : aria-current + hash mis à jour --- */
  const spyLinks = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  const spyIds = [];
  spyLinks.forEach(function (l) {
    const id = l.getAttribute('data-spy');
    if (spyIds.indexOf(id) < 0) spyIds.push(id);
  });
  /* Sections dans l'ordre du document (et non l'ordre du menu). */
  const spySections = Array.prototype.slice
    .call(document.querySelectorAll('section[id], footer[id]'))
    .filter(function (sec) { return spyIds.indexOf(sec.id) >= 0; });
  const orderedSpy = spySections.map(function (sec) { return sec.id; });
  let currentSpy = null;

  function applySpy(active) {
    currentSpy = active;
    spyLinks.forEach(function (l) {
      if (l.getAttribute('data-spy') === active) {
        l.setAttribute('aria-current', 'true');
      } else {
        l.removeAttribute('aria-current');
      }
    });
    if (active && location.hash !== '#' + active) {
      history.replaceState(null, '', '#' + active);
    }
  }

  function updateSpy() {
    if (!spySections.length) return;
    const y = window.scrollY + Math.max(120, headerOffset() + 48);
    let active = '';
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= y) active = sec.id;
    });
    // Tout en bas de page : la dernière section (contact) est active.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      active = orderedSpy[orderedSpy.length - 1];
    }
    if (active !== currentSpy) applySpy(active);
  }

  /* --- Ancres : ferme les menus puis défile, hash mis à jour --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const href = a.getAttribute('href');
      if (!href || href.length < 2) {
        e.preventDefault();
        return;
      }
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      setSubmenu(false);
      setMobileMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.pushState(null, '', href);
      const spyId = href.slice(1);
      if (orderedSpy.indexOf(spyId) >= 0) applySpy(spyId);
    });
  });

  window.addEventListener('load', updateSpy);
  updateSpy();
})();
