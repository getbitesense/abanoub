(function () {
  'use strict';

  var html = document.documentElement;
  var STORE_KEY = 'abanoub.lang';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TITLES = {
    ar: 'أبانوب باسيلي — ماركتنج وهوية بصرية',
    en: 'Abanob Bassily — Marketing & Visual Identity'
  };
  var DESCS = {
    ar: 'أبانوب باسيلي: مونتاج فيديو، تصميم، بريزنتيشن، بناء براند من الصفر، هوية بصرية كاملة، وسكريبتات وأفكار.',
    en: 'Abanob Bassily: video editing, design, presentations, brand building from scratch, full visual identity, scripts and ideas.'
  };

  /* ---------------- work grid ---------------- */

  var ART = {
    identity:
      '<img class="work-logo" src="assets/logo-mark.png" alt="" loading="lazy">',
    video:
      '<div class="filmstrip"></div>' +
      '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>',
    web:
      '<div class="browser"><i></i><i></i><i></i></div>' +
      '<div class="browser-body"><b>BMI</b><span></span><span></span><em></em></div>',
    script:
      '<div class="script-lines"><i></i><i></i><i></i><i></i><i></i></div>'
  };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function curLang() {
    return html.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }

  function bi(value) {
    if (value && typeof value === 'object') {
      return '<span data-ar="' + esc(value.ar) + '" data-en="' + esc(value.en) + '">' + esc(value[curLang()] || value.en) + '</span>';
    }
    return esc(value);
  }

  // skill badges: a label on the work, not a claim about how it was made
  var SPARK = '<svg class="skill-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" fill="currentColor"/></svg>';
  var SKILLS = {
    'ai-ugc': '<span class="skill-badge" dir="ltr">' + SPARK + 'AI UGC Creator</span>'
  };

  function renderWork() {
    var grid = document.getElementById('workGrid');
    var items = window.WORK_ITEMS || [];
    if (!grid || !items.length) return;

    grid.innerHTML = items.map(function (item, index) {
      var art = item.art || 'script';
      var media = '';
      if (item.video) {
        media = '<video class="work-media" src="' + esc(item.video) + '" muted loop playsinline autoplay preload="metadata"></video>';
      } else if (item.image) {
        media = '<img class="work-media" src="' + esc(item.image) + '" alt="" loading="lazy">';
      } else {
        media = ART[art] || ART.script;
      }
      var chip = item.chip ? '<span class="work-chip" dir="auto">' + bi(item.chip) + '</span>' : '';
      var skill = SKILLS[item.skill] || '';
      var kicker = '<div class="work-kicker">' + skill + '<span class="work-tag">' + bi(item.tag) + '</span></div>';
      var card =
        '<div class="work-visual work-visual--' + esc(art) + '">' + media + chip + '</div>' +
        '<div class="work-meta">' +
          kicker +
          '<h3>' + bi(item.title) + '</h3>' +
          '<p>' + bi(item.desc) + '</p>' +
        '</div>';
      var tag = item.href ? 'a' : 'article';
      var href = item.href ? ' href="' + esc(item.href) + '" target="_blank" rel="noopener"' : '';
      var meta = ' data-cat="' + esc(item.cat || 'design') + '" data-index="' + index + '"';
      var role = item.href ? '' : ' tabindex="0" role="button"';
      return '<' + tag + ' class="work-card reveal' + (item.wide ? ' is-wide' : '') + '"' + href + meta + role + '>' + card + '</' + tag + '>';
    }).join('');

    // playing videos should not start before they are on screen
    if ('IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target;
          if (entry.isIntersecting) { v.play().catch(function () {}); } else { v.pause(); }
        });
      }, { threshold: 0.25 });
      grid.querySelectorAll('video').forEach(function (v) { vo.observe(v); });
    }
  }

  /* ---------------- marquee ---------------- */

  var MARQUEE = [
    ['إدارة سوشيال ميديا', 'Social media management'],
    ['استراتيجية محتوى', 'Content strategy'],
    ['تصميم جرافيك', 'Graphic design'],
    ['مونتاج فيديو', 'Video editing'],
    ['بريزنتيشن', 'Presentations'],
    ['كوبي وسيو', 'Copy and SEO'],
    ['تحليل أداء', 'Performance analysis'],
    ['بناء مواقع', 'Website building']
  ];

  function renderMarquee() {
    var track = document.getElementById('marqueeTrack');
    if (!track) return;
    var one = MARQUEE.map(function (pair) {
      return '<span data-ar="' + pair[0] + '" data-en="' + pair[1] + '">' + pair[1] + '</span><i>✦</i>';
    }).join('');
    track.innerHTML = one + one;
  }

  /* ---------------- language ---------------- */

  var langToggle = document.getElementById('langToggle');

  function applyLang(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
      var value = el.getAttribute('data-' + lang);
      if (value !== null) el.textContent = value;
    });

    document.title = TITLES[lang] || TITLES.en;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', DESCS[lang] || DESCS.en);

    if (langToggle) {
      var label = langToggle.querySelector('.lang-on') || langToggle;
      label.textContent = lang === 'ar' ? 'EN' : 'العربية';
      langToggle.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل للعربية');
    }

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  /* ---------------- categories + filters ---------------- */

  var CATS = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'social', ar: 'سوشيال ميديا وماركتنج', en: 'Social media & marketing' },
    { id: 'video', ar: 'فيديو وموشن', en: 'Video & motion' },
    { id: 'design', ar: 'تصميم جرافيك', en: 'Graphic design' },
    { id: 'presentation', ar: 'بريزنتيشن', en: 'Presentation design' },
    { id: 'strategy', ar: 'استراتيجية وحملات', en: 'Strategy & campaigns' }
  ];

  function renderFilters() {
    var bar = document.getElementById('workFilters');
    if (!bar) return;
    bar.innerHTML = CATS.map(function (c, i) {
      return '<button class="filter-btn' + (i === 0 ? ' is-active' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + (i === 0) + '">' +
        '<span data-ar="' + c.ar + '" data-en="' + c.en + '">' + c.en + '</span></button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (btn) applyFilter(btn.getAttribute('data-cat'));
    });
  }

  function applyFilter(cat) {
    var bar = document.getElementById('workFilters');
    if (bar) {
      Array.prototype.forEach.call(bar.querySelectorAll('.filter-btn'), function (b) {
        var on = b.getAttribute('data-cat') === cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#workGrid .work-card'), function (card) {
      card.classList.toggle('is-hidden', !(cat === 'all' || card.getAttribute('data-cat') === cat));
    });
  }

  /* ---------------- preview modal ---------------- */

  var modal = null;
  var modalInner = null;
  var lastFocus = null;

  function buildModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'ab-modal';
    modal.id = 'abModal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Preview');
    modal.innerHTML = '<button class="ab-modal-close" type="button" aria-label="Close preview">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="ab-modal-inner"></div>';
    document.body.appendChild(modal);
    modalInner = modal.querySelector('.ab-modal-inner');
    modal.querySelector('.ab-modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  function openModal(markup) {
    buildModal();
    modalInner.innerHTML = markup;
    modal.hidden = false;
    window.requestAnimationFrame(function () { modal.classList.add('is-open'); });
    document.body.classList.add('modal-open');
    lastFocus = document.activeElement;
    modal.querySelector('.ab-modal-close').focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    modal.hidden = true;
    modalInner.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  var NOTE_LABELS = {
    objective: { ar: 'الهدف', en: 'Objective' },
    concept: { ar: 'الفكرة', en: 'Concept' },
    execution: { ar: 'التنفيذ', en: 'Execution' },
    deliverables: { ar: 'التسليمات', en: 'Deliverables' }
  };

  function openWorkDetail(index) {
    var item = (window.WORK_ITEMS || [])[index];
    if (!item) return;
    var media = item.video
      ? '<video class="ab-modal-media" src="' + esc(item.video) + '" controls muted loop playsinline></video>'
      : '<img class="ab-modal-media" src="' + esc(item.image) + '" alt="">';
    var notes = '';
    if (item.notes) {
      notes = ['objective', 'concept', 'execution', 'deliverables'].map(function (k) {
        if (!item.notes[k]) return '';
        return '<div class="ab-note"><h4>' + bi(NOTE_LABELS[k]) + '</h4><p>' + bi(item.notes[k]) + '</p></div>';
      }).join('');
    }
    openModal('<figure class="ab-modal-figure">' + media + '</figure>' +
      '<div class="ab-modal-copy">' +
        '<span class="work-tag">' + bi(item.tag) + '</span>' +
        '<h3>' + bi(item.title) + '</h3>' +
        '<p>' + bi(item.desc) + '</p>' + notes +
      '</div>');
  }

  var workGridEl = document.getElementById('workGrid');
  if (workGridEl) {
    workGridEl.addEventListener('click', function (e) {
      var card = e.target.closest('.work-card');
      if (!card || card.tagName === 'A') return;
      openWorkDetail(Number(card.getAttribute('data-index')));
    });
    workGridEl.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.work-card');
      if (!card || card.tagName === 'A') return;
      e.preventDefault();
      openWorkDetail(Number(card.getAttribute('data-index')));
    });
  }

  // full-screen preview for the certificates
  document.addEventListener('click', function (e) {
    var zoom = e.target.closest('[data-zoom]');
    if (!zoom) return;
    openModal('<figure class="ab-modal-figure"><img class="ab-modal-media" src="' + esc(zoom.getAttribute('data-zoom')) + '" alt="' + esc(zoom.getAttribute('data-zoom-title') || '') + '"></figure>');
  });

  /* ---------------- case studies (only when material exists) ---------------- */

  function renderCases() {
    var all = (window.CASES || []).filter(function (c) {
      return c && c.published && c.summary && (c.summary.en || c.summary.ar);
    });
    var section = document.getElementById('cases');
    var wrap = document.getElementById('casesGrid');
    if (!section || !wrap || !all.length) return;
    section.hidden = false;
    wrap.innerHTML = all.map(function (c) {
      var rows = [['overview', 'Overview'], ['challenge', 'The challenge'], ['research', 'Research and insights'], ['strategy', 'Creative strategy'], ['execution', 'Execution'], ['deliverables', 'Deliverables'], ['results', 'Results']]
        .filter(function (r) { return c[r[0]] && (c[r[0]].en || c[r[0]].ar); })
        .map(function (r) {
          return '<div class="case-row"><h4>' + esc(r[1]) + '</h4><p>' + bi(c[r[0]]) + '</p></div>';
        }).join('');
      return '<article class="case-card">' +
        (c.cover ? '<div class="case-cover"><img src="' + esc(c.cover) + '" alt="" loading="lazy"></div>' : '') +
        '<div class="case-body"><span class="work-tag">' + bi(c.kind) + '</span>' +
        '<h3>' + esc(c.client) + '</h3><p class="case-summary">' + bi(c.summary) + '</p>' + rows + '</div></article>';
    }).join('');
  }

  /* ---------------- boot ---------------- */

  // section numbers follow the sections that are actually on the page
  function renumber() {
    var n = 0;
    Array.prototype.forEach.call(document.querySelectorAll('section[id]'), function (sec) {
      if (sec.hidden) return;
      var num = sec.querySelector('.num');
      if (!num) return;
      n += 1;
      num.textContent = (n < 10 ? '0' : '') + n;
    });
  }

  renderMarquee();
  renderWork();
  renderFilters();
  renderCases();
  renumber();

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  var fromUrl = null;
  try { fromUrl = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
  applyLang(fromUrl === 'en' || fromUrl === 'ar' ? fromUrl : (saved === 'ar' ? 'ar' : 'en'));

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLang(html.getAttribute('lang') === 'ar' ? 'en' : 'ar');
    });
  }

  /* ---------------- nav ---------------- */

  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  /* ---------------- header + progress ---------------- */

  var header = document.querySelector('.site-header');
  var progress = document.getElementById('progress');
  var glow = document.getElementById('heroGlow');

  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    if (glow && !reduceMotion) {
      glow.style.transform = 'translate(-50%,' + Math.round(y * 0.18) + 'px)';
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- reveal on scroll ---------------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealNow(el) {
    el.style.transitionDelay = el.style.getPropertyValue('--d') || '0s';
    el.classList.add('is-in');
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentNode.children).filter(function (n) {
          return n.classList && n.classList.contains('reveal');
        });
        var index = Math.max(0, siblings.indexOf(el));
        if (!el.style.getPropertyValue('--d')) {
          el.style.transitionDelay = Math.min(index * 70, 350) + 'ms';
        }
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealItems.forEach(function (el) { io.observe(el); });

    // safety net: if nothing revealed (observer never fired), show everything
    setTimeout(function () {
      if (!document.querySelector('.reveal.is-in')) {
        revealItems.forEach(function (el) { el.classList.add('is-in'); });
      }
    }, 2500);
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- service visuals: run only while on screen ---------------- */

  var menu = document.querySelector('.menu');
  if (menu && 'IntersectionObserver' in window) {
    var mo = new IntersectionObserver(function (entries) {
      var seen = entries.some(function (e) { return e.isIntersecting; });
      menu.classList.toggle('is-live', seen);
    }, { rootMargin: '160px 0px' });
    mo.observe(menu);
  }

  /* ---------------- parallax ---------------- */

  var parallaxItems = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (parallaxItems.length && !reduceMotion) {
    var ticking = false;
    var runParallax = function () {
      ticking = false;
      var vh = window.innerHeight;
      parallaxItems.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        var factor = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        var offset = (rect.top + rect.height / 2 - vh / 2) * factor;
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
    };
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(runParallax);
    }, { passive: true });
    runParallax();
  }

  /* ---------------- card tilt ---------------- */

  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.work-card');
      if (!card) return;
      var rect = card.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--ry', (px * 7).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-py * 7).toFixed(2) + 'deg');
    }, { passive: true });
    document.addEventListener('pointerleave', function () {
      document.querySelectorAll('.work-card').forEach(function (card) {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    }, { passive: true });
  }

  /* ---------------- copy email ---------------- */

  var copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    var label = copyBtn.querySelector('.copy-label');
    var resetTimer = null;
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var done = function () {
        if (!label) return;
        var ar = html.getAttribute('lang') === 'ar';
        label.textContent = ar ? 'اتنسخ ✓' : 'Copied ✓';
        copyBtn.classList.add('is-done');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          label.textContent = ar ? 'انسخ الإيميل' : 'Copy email';
          copyBtn.classList.remove('is-done');
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () { fallback(value, done); });
      } else {
        fallback(value, done);
      }
    });
  }

  function fallback(value, done) {
    var ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------------- animated email avatar ---------------- */

  var emailCard = document.getElementById('contactEmail');
  if (emailCard && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        emailCard.classList.toggle('is-live', entry.isIntersecting);
      });
    }, { threshold: 0.25 }).observe(emailCard);
  }

  window.__abReady = true;
})();


  /* ---------------- boldness pass: cursor light + work parallax ---------------- */

  (function heroCursorLight() {
    var hero = document.querySelector('.hero');
    var light = document.getElementById('heroCursor');
    if (!hero || !light) return;
    if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, started = false;
    function loop() {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      light.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0) translate(-50%,-50%)';
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) raf = window.requestAnimationFrame(loop);
      else raf = null;
    }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!started) { started = true; cx = tx; cy = ty; light.classList.add('is-on'); }
      if (!raf) raf = window.requestAnimationFrame(loop);
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { light.classList.remove('is-on'); });
  })();

  (function workMediaParallax() {
    if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.work-card');
      if (!card) return;
      var media = card.querySelector('.work-media');
      if (!media) return;
      var r = card.getBoundingClientRect();
      media.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * -14);
      media.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * -14);
    }, { passive: true });
    document.addEventListener('pointerleave', function () {
      document.querySelectorAll('.work-media').forEach(function (m) {
        m.style.setProperty('--mx', 0); m.style.setProperty('--my', 0);
      });
    }, { passive: true });
  })();

  /* ---------------- hero greeting clip: still frame where alpha video cannot play ---------------- */
  (function greetFallback() {
    var v = document.querySelector('.hero-greet-video');
    if (!v) return;
    var ua = navigator.userAgent || '';
    var isSafari = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|Android|Edg/.test(ua);
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isSafari && !still) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); return; }
    var img = document.createElement('img');
    img.src = 'assets/hero-greeting-poster.png?v=1';
    img.alt = 'Abanob waving hello';
    img.className = 'hero-greet-video';
    v.replaceWith(img);
  })();

  /* ---------------- voice welcome entry ---------------- */
  (function voiceEntry() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', voiceEntry, { once: true }); return; }
    var ENTERED = 'ab-entered', MUTED = 'ab-muted';
    function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
    function isAr() { return (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0; }

    var audio = null;
    function playWelcome() {
      if (get(MUTED) === '1') return;
      if (!audio) {
        audio = document.createElement('audio');
        audio.preload = 'none';
        audio.loop = false;
        audio.src = 'assets/welcome-' + (isAr() ? 'ar' : 'en') + '.mp3?v=1';
      }
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    }

    /* persistent mute control */
    var mute = document.createElement('button');
    mute.type = 'button';
    mute.className = 'mute-toggle';
    mute.setAttribute('aria-pressed', get(MUTED) === '1' ? 'true' : 'false');
    mute.setAttribute('aria-label', 'Sound');
    mute.innerHTML = '<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
      '<svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
    mute.addEventListener('click', function () {
      var now = mute.getAttribute('aria-pressed') === 'true' ? '0' : '1';
      mute.setAttribute('aria-pressed', now === '1' ? 'true' : 'false');
      set(MUTED, now);
      if (now === '1' && audio) audio.pause();
    });
    document.body.appendChild(mute);

    if (get(ENTERED) === '1') return;

    var ar = isAr();
    var box = document.createElement('div');
    box.className = 'entry';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', ar ? 'أهلاً بيك' : 'Welcome');
    box.innerHTML =
      '<div class="entry-mark">AbanouB.BassilY<span>DIGITAL MARKETING</span></div>' +
      '<p class="entry-line">' + (ar ? 'أهلاً. أنا أبانوب.' : "Hey. I'm Abanob.") + '</p>' +
      '<div class="entry-actions">' +
        '<button class="entry-btn entry-btn--solid" type="button" data-enter="sound">' + (ar ? 'ادخل بالصوت' : 'Enter with sound') + '</button>' +
        '<button class="entry-btn" type="button" data-enter="quiet">' + (ar ? 'ادخل من غير صوت' : 'Enter without sound') + '</button>' +
      '</div>' +
      '<button class="entry-skip" type="button" data-enter="skip">' + (ar ? 'تخطي' : 'Skip') + '</button>';
    document.body.classList.add('is-entry');
    document.body.appendChild(box);

    var done = false;
    function close(withSound) {
      if (done) return;
      done = true;
      set(ENTERED, '1');
      if (withSound) playWelcome();
      box.classList.add('is-out');
      document.body.classList.remove('is-entry');
      window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 500);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-enter]');
      if (!b) return;
      close(b.getAttribute('data-enter') === 'sound');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close(false);
    });
    window.setTimeout(function () { close(false); }, 9000);
  })();
