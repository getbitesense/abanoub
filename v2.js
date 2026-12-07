/* =========================================================================
   Abanob Bassily — Portfolio 2.0 behaviour
   i18n · entry · works + dialog · reveals · counters · nav · motion
   ========================================================================= */
(function () {
  'use strict';
  var html = document.documentElement;
  html.classList.add('js');

  var STORE = 'abanoub.lang';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isFine = window.matchMedia('(pointer:fine)').matches;

  function lang() { return (html.getAttribute('lang') === 'en') ? 'en' : 'ar'; }
  function t(ar, en) { return lang() === 'ar' ? ar : en; }

  /* ------------------------------------------------------------------ i18n */
  var TITLES = {
    ar: 'أبانوب باسيلي — بورتفوليو إبداعي',
    en: 'Abanob Bassily — Creative Portfolio'
  };
  var DESCS = {
    ar: 'أبانوب باسيلي، تسويق رقمي إبداعي. سوشيال ميديا، تصميم بصري، فيديو وموشن، وتجارب رقمية. أعمال مختارة، طريقة الشغل، وإزاي تتواصل معايا.',
    en: 'Abanob Bassily, creative digital marketer. Social media, visual design, video and motion, and digital experiences. Selected work, the way I work, and how to reach me.'
  };

  function applyLang(next, animate) {
    var l = (next === 'en') ? 'en' : 'ar';
    html.setAttribute('lang', l);
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
      var v = el.getAttribute('data-' + l);
      if (v !== null) el.textContent = v;
    });
    document.title = TITLES[l];
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', DESCS[l]);
    var tg = document.getElementById('langToggle');
    if (tg) {
      var on = tg.querySelector('.lang-on');
      if (on) { on.textContent = l === 'ar' ? 'EN' : 'العربية'; }
      tg.setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل للعربية');
    }
    try { localStorage.setItem(STORE, l); } catch (e) {}
    if (animate) { html.classList.add('lang-swap'); setTimeout(function () { html.classList.remove('lang-swap'); }, 320); }
    splitHero();
  }

  var langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.addEventListener('click', function () { applyLang(lang() === 'ar' ? 'en' : 'ar', true); });

  /* --------------------------------------------------------------- header */
  var header = document.getElementById('siteHeader');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var sections = [].slice.call(document.querySelectorAll('main section[id]'));

  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        document.body.classList.remove('nav-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-stuck', y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';

    var best = null, bestTop = -Infinity;
    sections.forEach(function (s) {
      var top = s.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.4 && top > bestTop) { bestTop = top; best = s.id; }
    });
    if (best && nav) {
      nav.querySelectorAll('a').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + best);
      });
    }

    if (!reduce) {
      document.querySelectorAll('[data-parallax]').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        var mid = r.top + r.height / 2 - window.innerHeight / 2;
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        el.style.transform = 'translate3d(0,' + (-mid * k).toFixed(2) + 'px,0)';
      });
    }
    fillSteps();
  }

  var stepsEl = document.getElementById('steps');
  var stepsFill = document.getElementById('stepsFill');
  function fillSteps() {
    if (!stepsEl || !stepsFill) return;
    var r = stepsEl.getBoundingClientRect();
    var p = (window.innerHeight * 0.75 - r.top) / (r.height * 0.9);
    stepsFill.style.width = Math.max(0, Math.min(1, p)) * 100 + '%';
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------------------------------------------------------------- entry */
  var MASCOT = { mode: 'still', still: 'assets/welcome-figure-full-v1.png?v=1' };
  /* Upgrade path: to animate the character beyond motion on the still, drop a
     looping video or sprite in here and set mode:'video' / 'sprite'. The entry
     only ever reads MASCOT, so the rest of the page needs no change. */
  window.__mascot = MASCOT;

  (function entry() {
    var box = document.getElementById('entry');
    if (!box) return;
    var skip = document.getElementById('entrySkip');
    var go = document.getElementById('entryGo');
    var hint = document.getElementById('entryHint');
    var closed = false, played = false, audio = null, guard = null, auto = null;

    document.body.classList.add('is-entry');

    /* the element is created and preloaded up front, so the first gesture only has to call play() */
    function warm() {
      if (audio) return audio;
      var src = 'assets/welcome-' + (lang() === 'ar' ? 'ar' : 'en') + '-v3.mp3?v=3';
      audio = new Audio();
      audio.preload = 'auto';
      audio.src = src;
      try { audio.load(); } catch (e) {}
      window.__entryAudio = function () { return audio; };
      return audio;
    }
    warm();

    /* closing the overlay never touches the sound; the visitor can still hear it after the site opens */
    function closeEntry() {
      if (guard) { clearTimeout(guard); guard = null; }
      if (auto) { clearTimeout(auto); auto = null; }
      if (closed || !box.parentNode) return;
      closed = true;
      box.classList.add('is-out');
      document.body.classList.remove('is-entry');
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 600);
    }
    function stopSound() {
      played = true;
      if (audio && !audio.paused) { try { audio.pause(); } catch (e) {} }
      closeEntry();
    }

    /* one voice, started by the first thing the visitor does anywhere on the page */
    function startSound(how) {
      if (played) return;
      if (audio && !audio.paused) return;
      if (auto) { clearTimeout(auto); auto = null; }
      if (hint) hint.style.opacity = '0';

      var a = warm();
      var p = a.play();                                 /* inside the gesture when there is one */
      if (p && p.then) {
        p.then(function () {
          played = true;
          window.__entry = 'playing:' + how;
          a.addEventListener('ended', closeEntry);
          var dur = (a.duration && isFinite(a.duration) && a.duration > 0) ? a.duration : 12;
          guard = setTimeout(closeEntry, Math.round((dur + 2) * 1000));
        }).catch(function (err) {
          /* the browser refused this attempt: the next gesture tries again */
          window.__entry = 'retry:' + (err && err.name ? err.name : 'error');
          if (hint) hint.style.opacity = '';
        });
      } else {
        played = true;
        window.__entry = 'playing:' + how;
        a.addEventListener('ended', closeEntry);
        guard = setTimeout(closeEntry, 13000);
      }
    }

    box.addEventListener('click', function (e) {
      if (e.target.closest('#entrySkip') || e.target.closest('#entryGo')) return;
      startSound('tap');
    });
    if (skip) skip.addEventListener('click', function (e) { e.stopPropagation(); stopSound(); });
    if (go) go.addEventListener('click', function (e) { e.stopPropagation(); stopSound(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { stopSound(); return; }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startSound('key'); }
    });

    /* any first interaction unlocks the sound: a scroll, a swipe, a wheel, a press, a key */
    ['pointerdown', 'touchstart', 'touchend', 'touchmove', 'wheel', 'mousewheel', 'keydown', 'scroll'].forEach(function (ev) {
      window.addEventListener(ev, function () { startSound('gesture:' + ev); }, { passive: true });
    });
    /* and if the browser happens to allow it, it starts with no gesture at all */
    setTimeout(function () { startSound('autoplay'); }, 350);
    /* nobody gets stuck behind the overlay */
    auto = setTimeout(function () { if (!played) closeEntry(); }, 7000);
  })();

  /* ---------------------------------------------------------------- works */
  var CATS = {
    social: { ar: 'سوشيال ومحتوى', en: 'Social & content' },
    design: { ar: 'تصميم وهوية', en: 'Design & branding' },
    video: { ar: 'فيديو وموشن', en: 'Video & motion' },
    web: { ar: 'تجارب رقمية', en: 'Digital experiences' }
  };
  var grid = document.getElementById('workGrid');
  var filters = document.getElementById('workFilters');
  var items = (window.WORK_ITEMS || []).slice();
  var currentFilter = 'all';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pair(v, fallback) {
    if (!v) v = fallback || '';
    if (typeof v === 'string') return { ar: v, en: v };
    return { ar: v.ar || v.en || '', en: v.en || v.ar || '' };
  }
  function avatarHTML(cls) {
    return '<span class="email-avatar ' + cls + '" aria-hidden="true">' +
      '<img class="avatar-layer avatar-portrait" src="assets/avatar-portrait.webp" alt="" width="240" height="240">' +
      '<img class="avatar-layer avatar-logo" src="assets/avatar-logo.webp" alt="" width="240" height="240">' +
      '</span>';
  }
  function langSpan(p, cls) {
    return '<span class="' + (cls || '') + '" data-ar="' + esc(p.ar) + '" data-en="' + esc(p.en) + '">' + esc(p[lang()]) + '</span>';
  }

  function cardHTML(it, i) {
    var title = pair(it.title);
    var cat = CATS[it.group] || CATS.design;
    var chip = it.chip ? pair(it.chip) : null;
    var isAnim = it.anim === 'email';
    var media = isAnim ? avatarHTML('email-avatar--lg')
      : (it.image ? '<img src="' + esc(it.image) + '" alt="' + esc(title[lang()]) + '" loading="' + (i < 4 ? 'eager' : 'lazy') + '">' : '');
    return '<article class="card" role="button" tabindex="0" data-index="' + i + '" aria-label="' + esc(title[lang()]) + '">' +
      '<span class="card-media' + (isAnim ? ' card-media--anim' : '') + '">' + media +
      (chip ? '<span class="card-chip">' + langSpan(chip) + '</span>' : '') +
      (it.skill === 'ai-ugc' ? '<span class="card-skill">AI UGC</span>' : '') +
      '</span>' +
      '<span class="card-body">' +
      '<span class="card-cat">' + langSpan(cat) + '</span>' +
      '<span class="card-title">' + langSpan(title) + '</span>' +
      '<span class="card-go">' + langSpan({ ar: 'اعرض الشغل', en: 'View project' }) +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>' +
      '</span></article>';
  }

  function renderWorks() {
    if (!grid) return;
    var shown = items.filter(function (it) { return currentFilter === 'all' || it.group === currentFilter; });
    grid.innerHTML = shown.map(function (it) { return cardHTML(it, items.indexOf(it)); }).join('');
    var all = document.getElementById('countAll');
    if (all) all.textContent = items.length;
    observeCards();
  }

  function observeCards() {
    var cards = grid ? [].slice.call(grid.querySelectorAll('.card')) : [];
    if (reduce || !('IntersectionObserver' in window)) {
      cards.forEach(function (c) { c.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var el = en.target;
          var i = cards.indexOf(el);
          setTimeout(function () { el.classList.add('in'); }, Math.min(i, 6) * 55);
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    cards.forEach(function (c) { io.observe(c); });
  }

  if (filters) {
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      currentFilter = b.getAttribute('data-filter');
      filters.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('is-on', c === b); });
      renderWorks();
    });
  }

  /* ---------------------------------------------------------------- modal */
  var modal = document.getElementById('modal');
  var modalBody = document.getElementById('modalBody');
  var modalClose = document.getElementById('modalClose');

  function boardHTML(it) {
    var b = it.board;
    var pal = (b.palette || []).map(function (p) {
      return '<div class="idb-sw"><span class="idb-chip" style="background:' + esc(p.hex) + '"></span>' +
        '<span class="idb-hex">' + esc(p.hex) + '</span><span class="idb-pct">' + esc(p.pct) + '</span></div>';
    }).join('');
    var apps = (b.apps || []).map(function (a) {
      return '<figure class="idb-app"><img src="' + esc(a.img) + '" alt="' + esc(pair(a.label)[lang()]) + '" loading="lazy">' +
        '<figcaption>' + langSpan(pair(a.label)) + '</figcaption></figure>';
    }).join('');
    return '<div class="idb">' +
      '<div class="idb-head">' +
        '<span class="modal-cat">' + langSpan(CATS[it.group] || CATS.design) + '</span>' +
        '<h2 class="modal-title" id="modalTitle">' + langSpan(pair(it.title)) + '</h2>' +
        '<p class="modal-desc">' + langSpan(pair(it.desc)) + '</p>' +
        '<p class="idb-note">' + langSpan(pair(b.note)) + '</p>' +
      '</div>' +
      '<div class="idb-grid">' +
        '<div class="idb-card idb-card--logo"><img src="' + esc(b.lockup) + '" alt="' + esc(pair(b.lockupCap)[lang()]) + '">' +
          '<span class="idb-cap">' + langSpan(pair(b.lockupCap)) + '</span></div>' +
        '<div class="idb-card"><span class="idb-cap">' + langSpan(pair(b.paletteCap)) + '</span>' +
          '<div class="idb-pal">' + pal + '</div></div>' +
      '</div>' +
      '<div class="idb-types">' +
        '<div class="idb-card"><img src="' + esc(b.latin) + '" alt="' + esc(pair(b.latinCap)[lang()]) + '">' +
          '<span class="idb-cap">' + langSpan(pair(b.latinCap)) + '</span></div>' +
        '<div class="idb-card"><img src="' + esc(b.arabic) + '" alt="' + esc(pair(b.arabicCap)[lang()]) + '">' +
          '<span class="idb-cap">' + langSpan(pair(b.arabicCap)) + '</span></div>' +
      '</div>' +
      '<div class="idb-apps-head"><span class="idb-cap idb-cap--plain">' + langSpan(pair(b.appsCap)) + '</span></div>' +
      '<div class="idb-apps">' + apps + '</div>' +
    '</div>';
  }

  function openModal(index) {
    var it = items[index];
    if (!it || !modal) return;
    if (it.board) {
      modalBody.innerHTML = boardHTML(it);
      modal.classList.add('is-board');
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { modal.classList.add('in'); });
      if (modalClose) modalClose.focus();
      return;
    }
    modal.classList.remove('is-board');
    var title = pair(it.title);
    var desc = pair(it.desc);
    var cat = CATS[it.group] || CATS.design;
    var meta = [];
    if (it.tag) meta.push(langSpan(pair(it.tag)));
    if (it.chip) meta.push(langSpan(pair(it.chip)));
    var link = '';
    if (it.href) {
      link = '<a class="modal-link" href="' + esc(it.href) + '" target="_blank" rel="noopener">' +
        langSpan({ ar: 'افتح المشروع', en: 'Open the project' }) + ' ↗</a>';
    }
    modalBody.innerHTML =
      (it.anim === 'email'
        ? '<div class="modal-media modal-media--anim">' + avatarHTML('email-avatar--lg') + '</div>'
        : '<div class="modal-media">' + (it.image ? '<img src="' + esc(it.image) + '" alt="' + esc(title[lang()]) + '">' : '') + '</div>') +
      '<div class="modal-copy">' +
      '<span class="modal-cat">' + langSpan(cat) + '</span>' +
      '<h2 class="modal-title" id="modalTitle">' + langSpan(title) + '</h2>' +
      '<p class="modal-desc">' + langSpan(desc) + '</p>' +
      (meta.length ? '<div class="modal-meta">' + meta.join('') + '</div>' : '') +
      link +
      '</div>';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { modal.classList.add('in'); });
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove('in');
    modal.classList.remove('is-board');
    document.body.style.overflow = '';
    setTimeout(function () { modal.hidden = true; modalBody.innerHTML = ''; }, 380);
  }

  if (grid) {
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.card');
      if (card) openModal(parseInt(card.getAttribute('data-index'), 10));
    });
    grid.addEventListener('keydown', function (e) {
      var card = e.target.closest('.card');
      if (card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openModal(parseInt(card.getAttribute('data-index'), 10));
      }
    });
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* -------------------------------------------------------------- reveals */
  var revealEls = [].slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { rio.observe(el); });
  }

  /* -------------------------------------------------------------- counters */
  var counters = [].slice.call(document.querySelectorAll('.count'));
  function runCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var prefix = el.getAttribute('data-prefix') || '';
    if (reduce) { el.textContent = prefix + target.toLocaleString('en-US'); return; }
    var start = null, dur = 1500;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCount);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (c) { cio.observe(c); });
    }
  }

  /* ---------------------------------------------------------------- cursor */
  var dot = document.getElementById('cursorDot');
  if (dot && isFine && !reduce) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      document.body.classList.add('has-cursor');
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      dot.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) raf = requestAnimationFrame(loop);
      else raf = null;
    }
    document.addEventListener('mouseleave', function () { document.body.classList.remove('has-cursor'); });
  }

  /* --------------------------------------------------------------- marquee */
  var mq = document.getElementById('marqueeTrack');
  if (mq) {
    var words = [
      { ar: 'سوشيال ميديا', en: 'SOCIAL MEDIA' },
      { ar: 'تصميم بصري', en: 'VISUAL DESIGN' },
      { ar: 'فيديو وموشن', en: 'VIDEO & MOTION' },
      { ar: 'محتوى إبداعي', en: 'CREATIVE CONTENT' },
      { ar: 'تجارب رقمية', en: 'DIGITAL EXPERIENCES' }
    ];
    var htmls = words.map(function (w) { return langSpan(w); }).join('');
    mq.innerHTML = htmls + htmls;
  }

  /* ------------------------------------------------------------ copy email */
  var copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var done = function () {
        var txt = copyBtn.querySelector('.copy-txt');
        copyBtn.classList.add('done');
        if (txt) { txt.setAttribute('data-ar', 'اتنسخ'); txt.setAttribute('data-en', 'Copied'); txt.textContent = t('اتنسخ', 'Copied'); }
        setTimeout(function () {
          copyBtn.classList.remove('done');
          if (txt) { txt.setAttribute('data-ar', 'انسخ'); txt.setAttribute('data-en', 'Copy'); txt.textContent = t('انسخ', 'Copy'); }
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, done);
      } else { done(); }
    });
  }

  /* --------------------------------------------------------- numbers band */
  function buildBand() {
    var host = document.getElementById('gauges');
    if (!host) return;
    var pieces = (window.WORK_ITEMS || []).length;
    var cats = 0;
    [].forEach.call(document.querySelectorAll('#workFilters [data-filter]'), function (c) {
      if (c.getAttribute('data-filter') !== 'all') cats++;
    });
    var services = document.querySelectorAll('#services .disc li').length;
    var certs = document.querySelectorAll('.cred-list li').length;
    var maxN = 1;
    var items = [
      { n: pieces, ar: 'شغل في الأعمال المختارة', en: 'selected works' },
      { n: cats, ar: 'تصنيفات للشغل', en: 'work categories' },
      { n: services, ar: 'خدمة في أربع مساحات', en: 'services across four disciplines' },
      { n: certs, ar: 'شهادة من إدراك', en: 'Edraak certificates' },
      { n: 2, ar: 'لغتين: عربي وإنجليزي', en: 'languages: Arabic and English' }
    ];
    items.forEach(function (it) { maxN = Math.max(maxN, it.n || 0); });
    var CIRC = 2 * Math.PI * 52;
    host.innerHTML = items.map(function (it) {
      var n = it.n || 0, ticks = '', i;
      /* tick weight scales with the count, so 2 big beads and 23 fine ticks carry the same presence */
      var bead = n <= 6, r = bead ? 6.4 : 0, w = n <= 12 ? 2.6 : 1.8;
      for (i = 0; i < n; i++) {
        var rot = (360 / n) * i;
        ticks += bead
          ? '<circle class="gauge-tick" cx="60" cy="12" r="' + r + '" transform="rotate(' + rot + ' 60 60)"></circle>'
          : '<line class="gauge-tick" x1="60" y1="6" x2="60" y2="17" stroke-width="' + w + '" transform="rotate(' + rot + ' 60 60)"></line>';
      }
      var frac = maxN ? n / maxN : 0;
      var off = (CIRC * (1 - frac)).toFixed(1);
      return '<div class="gauge">' +
        '<div class="gauge-figure">' +
        '<svg class="gauge-ring" viewBox="0 0 120 120" aria-hidden="true">' +
        '<circle class="gauge-track" cx="60" cy="60" r="52"></circle>' +
        '<circle class="gauge-arc" cx="60" cy="60" r="52" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="' + CIRC.toFixed(1) + '" data-to="' + off + '" transform="rotate(-90 60 60)"></circle>' + ticks + '</svg>' +
        '<span class="gauge-num" data-count="' + n + '">' + n + '</span>' +
        '</div>' +
        '<span class="gauge-label">' + langSpan({ ar: it.ar, en: it.en }) + '</span>' +
        '</div>';
    }).join('');

    var gauges = [].slice.call(host.querySelectorAll('.gauge'));

    function run(g) {
      var ticks = [].slice.call(g.querySelectorAll('.gauge-tick'));
      var numEl = g.querySelector('.gauge-num');
      var target = parseInt(numEl.getAttribute('data-count'), 10) || 0;
      if (reduce) {
        ticks.forEach(function (t) { t.classList.add('on'); });
        numEl.textContent = target;
        return;
      }
      var arc = g.querySelector('.gauge-arc');
      var total = 900, n = ticks.length || 1, step = total / n;
      if (arc) {
        if (reduce) { arc.style.strokeDashoffset = arc.getAttribute('data-to'); }
        else {
          var to = parseFloat(arc.getAttribute('data-to')), s0 = null;
          (function grow(ts) {
            if (!s0) s0 = ts;
            var q = Math.min(1, (ts - s0) / total);
            arc.style.strokeDashoffset = (CIRC - (CIRC - to) * (1 - Math.pow(1 - q, 2))).toFixed(1);
            if (q < 1) requestAnimationFrame(grow);
          })(performance.now());
          setTimeout(function () { arc.style.strokeDashoffset = to; }, total + 80);
        }
      }
      ticks.forEach(function (t, i) { setTimeout(function () { t.classList.add('on'); }, i * step); });
      numEl.textContent = '0';
      var start = null;
      function frame(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / total);
        numEl.textContent = Math.round(target * (1 - Math.pow(1 - p, 2)));
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
      /* the number always lands on the real figure, even if frames are starved */
      setTimeout(function () { numEl.textContent = target; }, total + 80);
    }

    function maybeRun() {
      gauges.forEach(function (g) {
        if (g.getAttribute('data-done')) return;
        var r = g.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.88 && r.bottom > 0) {
          g.setAttribute('data-done', '1');
          run(g);
        }
      });
    }
    if (reduce) { gauges.forEach(run); return; }
    window.addEventListener('scroll', maybeRun, { passive: true });
    window.addEventListener('resize', maybeRun);
    maybeRun();
    setTimeout(maybeRun, 400);
  }

  /* ------------------------------------------------------------------ boot */
  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  applyLang((q === 'en' || q === 'ar') ? q : lang(), false);
  renderWorks();
  /* ------------------------------------------------ cinematic reel for the works */
  (function cineWork() {
    var sec = document.getElementById('work');
    var grid = document.getElementById('workGrid');
    var rail = document.getElementById('cineRail');
    if (!sec || !grid || !rail) return;
    var bar = rail.querySelector('.cine-bar i');
    var count = document.getElementById('cineCount');
    var mq = window.matchMedia('(min-width:900px)');
    var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var travel = 0, ticking = false, RATIO = 0.55;

    function on() { return mq.matches && !rm.matches; }

    function paint() {
      ticking = false;
      if (!on() || travel <= 0) return;
      var r = sec.getBoundingClientRect();
      var span = sec.offsetHeight - window.innerHeight;
      var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      var rtl = document.documentElement.getAttribute('dir') === 'rtl';
      grid.style.transform = 'translate3d(' + ((rtl ? 1 : -1) * p * travel).toFixed(1) + 'px,0,0)';
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (count) {
        var n = [].filter.call(grid.children, function (c) { return c.offsetParent !== null; }).length;
        var i = Math.min(n, Math.max(1, Math.round(p * (n - 1)) + 1));
        count.textContent = ('0' + i).slice(-2) + ' / ' + ('0' + n).slice(-2);
      }
    }
    function queue() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }

    function measure() {
      if (!on()) {
        sec.classList.remove('cine-on');
        sec.style.removeProperty('--cine-h');
        [].forEach.call(grid.children, function (c) { c.style.opacity = ''; c.style.transform = ''; });
        grid.style.transform = '';
        if (bar) bar.style.transform = '';
        return;
      }
      sec.classList.add('cine-on');
      [].forEach.call(grid.children, function (c) { c.style.opacity = '1'; c.style.transform = 'none'; });
      grid.style.transform = 'translate3d(0,0,0)';
      requestAnimationFrame(function () {
        travel = Math.max(0, grid.scrollWidth - grid.clientWidth);
        sec.style.setProperty('--cine-h', Math.round(window.innerHeight + travel * RATIO) + 'px');
        paint();
      });
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    if (mq.addEventListener) { mq.addEventListener('change', measure); rm.addEventListener('change', measure); }
    var filters = document.getElementById('workFilters');
    if (filters) filters.addEventListener('click', function () { setTimeout(measure, 80); });
    if (window.ResizeObserver) new ResizeObserver(function () { if (on()) measure(); }).observe(grid);
    measure();
  })();

  buildBand();
  if (mq) {
    var words2 = [
      { ar: 'سوشيال ميديا', en: 'SOCIAL MEDIA' },
      { ar: 'تصميم بصري', en: 'VISUAL DESIGN' },
      { ar: 'فيديو وموشن', en: 'VIDEO & MOTION' },
      { ar: 'محتوى إبداعي', en: 'CREATIVE CONTENT' },
      { ar: 'تجارب رقمية', en: 'DIGITAL EXPERIENCES' }
    ];
    var h2 = words2.map(function (w) { return langSpan(w); }).join('');
    mq.innerHTML = h2 + h2;
  }

  /* ---------------------------------------------------------- craft: hero letters */
  var heroTitle = document.querySelector('.hero-title');
  function splitHero() {
    if (!heroTitle) return;
    var isAr = lang() === 'ar';
    heroTitle.classList.add('is-split');
    heroTitle.querySelectorAll('.line-in').forEach(function (line, li) {
      var raw = line.getAttribute('data-' + (isAr ? 'ar' : 'en'));
      var txt = String(raw == null ? line.textContent : raw).trim();
      line.textContent = '';
      var units = isAr ? txt.split(/\s+/) : txt.split('');
      units.forEach(function (u, i) {
        if (!u) return;
        var s = document.createElement('span');
        s.className = 'ch';
        s.style.setProperty('--d', (li * 110 + i * (isAr ? 85 : 32)) + 'ms');
        s.textContent = (u === ' ') ? '\u00A0' : u;
        line.appendChild(s);
        if (isAr && i < units.length - 1) line.appendChild(document.createTextNode(' '));
      });
    });
  }
  splitHero();

  /* ------------------------------------------------- craft: character reaction */
  (function characterReaction() {
    var fig = document.getElementById('heroFigure');
    if (!fig) return;
    var img = fig.querySelector('img');
    var glow = fig.querySelector('.hero-figure-glow');
    if (!img) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    var px = 0, py = 0, sy = 0, rx = 0, ry = 0, cpx = 0, cpy = 0, csy = 0, crx = 0, cry = 0, running = false;
    function tick() {
      cpx += (px - cpx) * 0.10; cpy += (py - cpy) * 0.10;
      csy += (sy - csy) * 0.07;
      crx += (rx - crx) * 0.10; cry += (ry - cry) * 0.10;
      img.style.transform = 'translate3d(' + cpx.toFixed(2) + 'px,' + (cpy + csy).toFixed(2) + 'px,0) rotateX(' + crx.toFixed(2) + 'deg) rotateY(' + cry.toFixed(2) + 'deg) rotate(' + (cry * 0.4).toFixed(2) + 'deg)';
      if (Math.abs(px - cpx) > 0.05 || Math.abs(py - cpy) > 0.05 || Math.abs(sy - csy) > 0.05 || Math.abs(rx - crx) > 0.05 || Math.abs(ry - cry) > 0.05) {
        requestAnimationFrame(tick);
      } else { running = false; }
    }
    function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }
    if (fine) {
      fig.addEventListener('pointermove', function (e) {
        var r = fig.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        dx = Math.max(-1, Math.min(1, dx)); dy = Math.max(-1, Math.min(1, dy));
        px = dx * 18; py = dy * 13; ry = dx * 10; rx = -dy * 8;
        if (glow) { glow.style.setProperty('--gx', (50 + dx * 24) + '%'); glow.style.setProperty('--gy', (52 + dy * 20) + '%'); }
        kick();
      }, { passive: true });
      fig.addEventListener('pointerleave', function () { px = 0; py = 0; rx = 0; ry = 0; kick(); });
    }
    var prevY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      var v = y - prevY; prevY = y;
      var hero = document.getElementById('hero');
      if (hero && hero.getBoundingClientRect().bottom < -120) return;
      sy = Math.max(-18, Math.min(18, v * 0.5));
      kick();
      clearTimeout(window.__charSettle);
      window.__charSettle = setTimeout(function () { sy = 0; kick(); }, 140);
    }, { passive: true });
  })();

  /* --------------------------------------------------- craft: red light sweeps */
  (function lightSweeps() {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var secs = document.querySelectorAll('.section, .band');
    if (!secs.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        setTimeout(function () { el.classList.add('sweep-in'); }, 90);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  })();

  requestAnimationFrame(function () { html.classList.add('ready'); });
  onScroll();
})();
