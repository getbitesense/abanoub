window.__ve = 'start';
window.addEventListener('error', function (e) { window.__veErr = String(e.message); });
  /* ---------------- welcome entry: one tap starts the voice ---------------- */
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
    box.className = 'entry entry--tap';
    box.setAttribute('role', 'button');
    box.setAttribute('tabindex', '0');
    box.setAttribute('aria-label', ar ? 'ابدأ الترحيب بالصوت' : 'Start the welcome with sound');
    box.innerHTML =
      '<div class="entry-figure"><img class="entry-still" src="assets/welcome-figure-full-v1.png?v=1" alt="" aria-hidden="true"></div>' +
      '<div class="entry-body">' +
      '<p class="entry-line">' + (ar ? 'أهلاً. أنا أبانوب.' : "Hey. I'm Abanob.") + '</p>' +
      '<p class="entry-hint">' + (ar ? 'دوس في أي حتة تسمعني' : 'Tap anywhere to hear me') + '</p>' +
      '</div>';
    document.body.classList.add('is-entry');
    document.body.appendChild(box);

    var audioEl = getAudio();   /* warm the element now, so the tap can play it immediately */
    var done = false, endSpeaking = null;

    function dismiss() {
      if (audio && !audio.paused) { try { audio.pause(); } catch (e) {} }
      box.classList.add('is-out');
      document.body.classList.remove('is-entry');
      window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 560);
    }

    /* the tap is the gesture: play() is called synchronously inside it */
    function enter(withSound) {
      if (done) return;
      done = true;
      set(ENTERED, '1');
      box.classList.add('is-speaking');
      var over = false;
      endSpeaking = function () { if (over) return; over = true; dismiss(); };
      if (!withSound || !audioEl) { window.__entry = withSound ? 'muted' : 'no-tap'; window.setTimeout(endSpeaking, 2600); return; }
      var p = audioEl.play();
      if (p && p.then) {
        p.then(function () {
          window.__entry = 'played-on-tap';
          audioEl.addEventListener('ended', endSpeaking);
          var dur = (audioEl.duration && isFinite(audioEl.duration) && audioEl.duration > 0) ? audioEl.duration : 9;
          window.setTimeout(endSpeaking, Math.round((dur + 2) * 1000));
        }).catch(function (err) {
          window.__entry = 'blocked:' + (err && err.name ? err.name : 'error');
          window.setTimeout(endSpeaking, 2600);
        });
      } else {
        window.__entry = 'played-on-tap';
        audioEl.addEventListener('ended', endSpeaking);
        window.setTimeout(endSpeaking, 11000);
      }
    }

    box.addEventListener('touchend', function () { enter(true); }, { passive: true });
    box.addEventListener('click', function () { enter(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); enter(true); }
    });

    /* never trap anyone: no tap for a few seconds and the site opens silently */
    window.setTimeout(function () { enter(false); }, 6000);
  })();

window.__ve = 'done';
