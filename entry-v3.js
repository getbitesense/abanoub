window.__ve = 'start';
window.addEventListener('error', function (e) { window.__veErr = String(e.message); });
  /* ---------------- voice welcome entry ---------------- */
  (function voiceEntry() {
    if (!document.body) { document.addEventListener('DOMContentLoaded', voiceEntry, { once: true }); return; }
    var ENTERED = 'ab-entered', MUTED = 'ab-muted';
    function get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
    function isAr() { return (document.documentElement.lang || '').toLowerCase().indexOf('ar') === 0; }

    var audio = null;
    function playWelcome() {
      if (get(MUTED) === '1') return null;
      if (!audio) {
        audio = document.createElement('audio');
        audio.preload = 'none';
        audio.loop = false;
        audio.src = 'assets/welcome-' + (isAr() ? 'ar' : 'en') + '-v3.mp3?v=3';
        audio.style.display = 'none';
        document.body.appendChild(audio);
      }
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      return audio;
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
'<div class="entry-figure"><video class="entry-vid" src="assets/hero-greeting-v2.webm?v=3" muted playsinline preload="auto" aria-hidden="true"></video></div>' +
      '<div class="entry-mark">AbanouB.BassilY<span>DIGITAL MARKETING</span></div>' +
      '<p class="entry-line">' + (ar ? 'أهلاً. أنا أبانوب.' : "Hey. I'm Abanob.") + '</p>' +
      '<div class="entry-actions">' +
        '<button class="entry-btn entry-btn--solid" type="button" data-enter="sound">' + (ar ? 'ادخل بالصوت' : 'Enter with sound') + '</button>' +
        '<button class="entry-btn" type="button" data-enter="quiet">' + (ar ? 'ادخل من غير صوت' : 'Enter without sound') + '</button>' +
      '</div>' +
      '<button class="entry-skip" type="button" data-enter="skip">' + (ar ? 'تخطي' : 'Skip') + '</button>';
    document.body.classList.add('is-entry');
    document.body.appendChild(box);
    var entryVid = box.querySelector('.entry-vid');
    if (entryVid) {
      entryVid.addEventListener('playing', function () { entryVid.classList.add('on'); });
      var vp = entryVid.play();
      if (vp && vp.catch) vp.catch(function () {});
      window.setTimeout(function () { entryVid.classList.add('on'); }, 900);
    }

    var done = false, endSpeaking = null;
    function dismiss() {
      if (audio && !audio.paused) { try { audio.pause(); } catch (e) {} }
      box.classList.add('is-out');
      document.body.classList.remove('is-entry');
      window.setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 560);
    }
    function close(withSound) {
      if (done) { if (endSpeaking) endSpeaking(); return; }
      done = true;
      set(ENTERED, '1');
      if (withSound) {
        var a = playWelcome();
        var ev = box.querySelector('.entry-vid');
        if (ev) { ev.muted = true; try { ev.currentTime = 0; } catch (e) {} var vp = ev.play(); if (vp && vp.catch) vp.catch(function () {}); }
        box.classList.add('is-speaking');
        var over = false;
        endSpeaking = function () {
          if (over) return;
          over = true;
          if (ev) { try { ev.pause(); } catch (e) {} }
          dismiss();
        };
        if (a) {
          a.addEventListener('ended', endSpeaking);
          var dur = (a.duration && isFinite(a.duration) && a.duration > 0) ? a.duration : 9;
          window.setTimeout(endSpeaking, Math.round((dur + 2) * 1000));
        } else {
          window.setTimeout(endSpeaking, 4800);
        }
        return;
      }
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
    window.setTimeout(function () { if (!done) close(false); }, 9000);
  })();

window.__ve = 'done';
