/* Portfolio reconstruit — mécanismes décrits dans ../mechanisms/ */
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
    if (header) {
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
    }
    updateSpy();
    updateChapterActive();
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

  /* --- Chapitres : titres cliquables (sticky sur bureau) / accordéon (mobile) --- */
  const chapterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-chapter-btn]'));
  const desktopChapters = window.matchMedia('(min-width: 1024px)');

  function chapterPanel(btn) {
    return document.getElementById(btn.getAttribute('aria-controls'));
  }
  function setChapterOpen(btn, open) {
    btn.setAttribute('aria-expanded', String(open));
    const panel = chapterPanel(btn);
    if (panel) panel.hidden = !open;
    const article = btn.closest('[data-chapter]');
    if (article) article.classList.toggle('is-open', open);
  }
  function chapterBarHeight() {
    return chapterBtns[0] ? chapterBtns[0].offsetHeight : 36;
  }
  function updateChapterActive(forceIndex) {
    if (!chapterBtns.length) return;
    let activeIndex = 0;
    if (desktopChapters.matches && typeof forceIndex !== 'number') {
      /* Sur bureau : le chapitre dont le contenu a dépassé la pile de titres. */
      const line = headerOffset() + chapterBarHeight() * chapterBtns.length + 48;
      chapterBtns.forEach(function (btn, i) {
        const panel = chapterPanel(btn);
        if (panel && panel.getBoundingClientRect().top <= line) activeIndex = i;
      });
    } else if (!desktopChapters.matches) {
      chapterBtns.forEach(function (btn, i) {
        if (btn.getAttribute('aria-expanded') === 'true') activeIndex = i;
      });
    } else {
      activeIndex = forceIndex;
    }
    chapterBtns.forEach(function (btn, i) {
      const active = i === activeIndex;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    });
  }
  function syncChapters() {
    chapterBtns.forEach(function (btn, i) {
      setChapterOpen(btn, desktopChapters.matches || i === 0);
    });
    updateChapterActive(desktopChapters.matches ? 0 : undefined);
  }
  chapterBtns.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      if (desktopChapters.matches) {
        const panel = chapterPanel(btn);
        if (panel) {
          panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
        updateChapterActive(i);
      } else {
        const wasOpen = btn.getAttribute('aria-expanded') === 'true';
        chapterBtns.forEach(function (b) { setChapterOpen(b, false); });
        if (!wasOpen) setChapterOpen(btn, true);
        updateChapterActive();
      }
    });
  });
  if (desktopChapters.addEventListener) {
    desktopChapters.addEventListener('change', syncChapters);
  } else if (desktopChapters.addListener) {
    desktopChapters.addListener(syncChapters);
  }
  syncChapters();

  /* --- Sous-menu Travaux --- */
  const submenu = document.getElementById('workSubmenu');
  const workTrigger = document.getElementById('workTrigger');

  function setSubmenu(open) {
    if (!submenu || !workTrigger) return;
    submenu.classList.toggle('is-open', open);
    submenu.setAttribute('aria-hidden', String(!open));
    workTrigger.setAttribute('aria-expanded', String(open));
    body.classList.toggle('menu-open', open);
    html.style.overflow = open ? 'hidden' : '';
  }
  if (workTrigger) {
    workTrigger.addEventListener('click', function () {
      setSubmenu(!submenu.classList.contains('is-open'));
    });
  }
  if (submenu) {
    submenu.querySelectorAll('[data-close-submenu]').forEach(function (el) {
      el.addEventListener('click', function () { setSubmenu(false); });
    });
  }

  /* --- Menu mobile --- */
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function setMobileMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    body.classList.toggle('menu-open', open);
    html.style.overflow = open ? 'hidden' : '';
  }
  if (burger) {
    burger.addEventListener('click', function () {
      setMobileMenu(!mobileMenu.classList.contains('is-open'));
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMobileMenu(false); });
    });
  }

  /* --- Échap ferme tout --- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setSubmenu(false);
      setMobileMenu(false);
    }
  });

  /* --- Bascule de thème (transition de fond de page) --- */
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const light = body.classList.toggle('theme-light');
      body.classList.toggle('theme-dark', !light);
    });
  }

  /* --- Toast --- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }

  /* --- Bouton « Copié ! » --- */
  const copyBtn = document.getElementById('copyEmail');
  const copyLabel = copyBtn ? copyBtn.textContent : '';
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

  if (copyBtn) {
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
  }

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
  /* Mouvement réduit : toutes les vidéos restent en pause. */
  if (reduceMotion) {
    document.querySelectorAll('video').forEach(function (v) {
      v.removeAttribute('autoplay');
      try { v.pause(); } catch (e) {}
    });
  }
  /* Lecteur des chapitres : les vidéos ne chargent que lorsqu'elles sont visibles. */
  if ('IntersectionObserver' in window) {
    const videoIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        const v = entry.target;
        if (entry.isIntersecting) {
          if (v.dataset.autoplay === 'true' && !reduceMotion) v.play().catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('.chapter__media video').forEach(function (v) { videoIo.observe(v); });
  }

  /* --- Curseur contextuel --- */
  const cursor = document.getElementById('cursor');
  const cursorLabel = cursor ? cursor.querySelector('.cursor__label') : null;
  let curX = -100, curY = -100, tx = -100, ty = -100;

  if (cursor && cursorLabel) {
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
  }

  /* --- Panneau cookies --- */
  const consent = document.getElementById('consent');
  if (consent) {
    setTimeout(function () { consent.classList.add('is-visible'); }, 700);
    consent.querySelectorAll('[data-consent-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        consent.classList.remove('is-visible');
        setTimeout(function () { consent.classList.add('is-hidden'); }, 320);
        showToast('Choix enregistré');
      });
    });
    const manageConsent = document.getElementById('manageConsent');
    if (manageConsent) {
      manageConsent.addEventListener('click', function () {
        showToast('Panneau détaillé (non inclus dans la démo)');
      });
    }
  }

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

  /* --- Accueil : timecode HUD (décor) --- */
  const hudTime = document.getElementById('hudTime');
  if (hudTime && !reduceMotion) {
    const start = performance.now();
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tickHud() {
      const t = (performance.now() - start) / 1000;
      const h = Math.floor(t / 3600);
      const m = Math.floor((t % 3600) / 60);
      const s = Math.floor(t % 60);
      const f = Math.floor((t % 1) * 25);
      hudTime.textContent = pad(h) + ':' + pad(m) + ':' + pad(s) + ':' + pad(f);
      window.requestAnimationFrame(tickHud);
    }
    window.requestAnimationFrame(tickHud);
  }

  /* --- Accueil : parallaxe douce du portrait --- */
  const parallaxEl = document.querySelector('[data-parallax]');
  if (parallaxEl && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', function (e) {
      const rx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ry = (e.clientY / window.innerHeight - 0.5) * 2;
      parallaxEl.style.setProperty('--par-x', (-rx * 8).toFixed(2));
      parallaxEl.style.setProperty('--par-y', (-ry * 8).toFixed(2));
    }, { passive: true });
  }

  /* --- Accueil : filet vert de la ligne de temps (parcours) --- */
  const timelineWrap = document.querySelector('.timeline-wrap');
  const tlFill = document.getElementById('tl-fill');
  if (timelineWrap && tlFill) {
    if (reduceMotion) {
      tlFill.style.transform = 'scaleY(1)';
    } else {
      const updateRail = function () {
        const r = timelineWrap.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.74 - r.top) / Math.max(1, r.height * 0.92)));
        tlFill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      };
      window.addEventListener('scroll', updateRail, { passive: true });
      window.addEventListener('resize', updateRail, { passive: true });
      updateRail();
    }
  }
})();
