window.__ve = 'start';
window.addEventListener('error', function (e) { window.__veErr = String(e.message); });
  /* ---------------- voice welcome entry: auto-start ---------------- */
  (function voiceEntry() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', voiceEntry, { once: true }); return; }
    var ENTERED = 'ab-entered', MUTED = 'ab-muted';
    function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
    function isAr() { return (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0; }
    function muted() { return get(MUTED) === '1'; }

    var audio = null;
    function getAudio() {
      if (muted()) return null;
      if (!audio) {
        audio = document.createElement('audio');
        audio.preload = 'auto';
        audio.loop = false;
        audio.src = 'assets/welcome-' + (isAr() ? 'ar' : 'en') + '-v3.mp3?v=3';
        audio.style.display = 'none';
        document.body.appendChild(audio);
      }
      return audio;
    }
    window.__entryAudio = function () { return audio; };

    /* one-shot fallback: browsers block audible autoplay on a cold page */
    var armed = false;
    function armGesture() {
      if (armed) return;
      armed = true;
      /* WebKit only counts touchend, click, doubleclick and keydown as the gesture */
      var evs = ['touchend', 'click', 'pointerup', 'keydown', 'touchstart', 'pointerdown', 'wheel', 'scroll'];
      function off() { evs.forEach(function (n) { window.removeEventListener(n, fire, true); document.removeEventListener(n, fire, true); }); }
      function fire() {
        var a = getAudio();
        if (!a) { off(); armed = false; return; }
        if (!a.paused) { off(); armed = false; return; }
        a.play().then(function () { off(); armed = false; window.__entry = 'played-on-gesture'; }).catch(function () {});
      }
      evs.forEach(function (n) { window.addEventListener(n, fire, { capture: true, passive: true, once: false }); });
    }

    /* persistent mute control */
    var mute = document.createElement('button');
    mute.type = 'button';
    mute.className = 'mute-toggle';
    mute.setAttribute('aria-pressed', muted() ? 'true' : 'false');
    mute.setAttribute('aria-label', 'Sound');
    mute.innerHTML = '<svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
      '<svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>';
    mute.addEventListener('click', function () {
      var now = mute.getAttribute('aria-pressed') === 'true' ? '0' : '1';
      mute.setAttribute('aria-pressed', now === '1' ? 'true' : 'false');
      set(MUTED, now);
      if (now === '1' && audio) { try { audio.pause(); } catch (e) {} }
      if (now === '0') { var a = getAudio(); if (a) a.play().catch(function () {}); }
    });
    var headerTools = document.querySelector('.header-tools');
    if (headerTools && window.matchMedia('(max-width:760px)').matches) headerTools.insertBefore(mute, headerTools.firstChild);
    else document.body.appendChild(mute);

    var forced = /[?&]welcome=1(?:&|$)/.test(window.location.search);
    if (get(ENTERED) === '1' && !forced) return;

    var ar = isAr();
    var box = document.createElement('div');
    box.className = 'entry';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', ar ? 'أهلاً بيك' : 'Welcome');
    box.innerHTML =
      '<div class="entry-figure"><img class="entry-still" src="assets/welcome-figure-full-v1.png?v=1" alt="" aria-hidden="true"></div>' +
      '<div class="entry-body"><div class="entry-mark">AbanouB.BassilY<span>DIGITAL MARKETING</span></div>' +
      '<p class="entry-line">' + (ar ? 'أهلاً. أنا أبانوب.' : "Hey. I'm Abanob.") + '</p>' +
      '<button class="entry-skip" type="button" data-enter="skip">' + (ar ? 'تخطي' : 'Skip') + '</button>' +
      '</div>';
    document.body.classList.add('is-entry');
    document.body.appendChild(box);

    var done = false, endSpeaking = null;
    function dismiss() {
      if (audio && !audio.paused) { try { audio.pause(); } catch (e) {} }
      box.classList.add('is-out');
      document.body.classList.remove('is-entry');
      window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 560);
    }
    function finish() { if (endSpeaking) endSpeaking(); }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-enter]');
      if (!b) return;
      if (done) { finish(); return; }
      done = true;
      set(ENTERED, '1');
      dismiss();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (done) { finish(); return; }
      done = true; set(ENTERED, '1'); dismiss();
    });

    /* the entry moment: voice and figure start on load, nothing asked */
    function start() {
      if (done) return;
      done = true;
      set(ENTERED, '1');
      box.classList.add('is-speaking');
      var over = false;
      endSpeaking = function () { if (over) return; over = true; dismiss(); };

      var a = getAudio();
      if (!a) { window.setTimeout(endSpeaking, 2600); window.__entry = 'muted'; return; }
      var pr = a.play();
      if (pr && pr.then) {
        pr.then(function () {
          window.__entry = 'played';
          a.addEventListener('ended', endSpeaking);
          var dur = (a.duration && isFinite(a.duration) && a.duration > 0) ? a.duration : 9;
          window.setTimeout(endSpeaking, Math.round((dur + 2) * 1000));
        }).catch(function (err) {
          window.__entry = 'blocked:' + (err && err.name ? err.name : 'error');
          armGesture();
          window.setTimeout(endSpeaking, 2600);
        });
      } else {
        window.__entry = 'played';
        a.addEventListener('ended', endSpeaking);
        window.setTimeout(endSpeaking, 11000);
      }
    }
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  })();

window.__ve = 'done';
