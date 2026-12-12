(function () {
  'use strict';

  var DAY = 86400000;
  var KEY = 'saleh.items.v1';
  var NKEY = 'saleh.notified.v1';
  var WARN_DAYS = 30;

  var $ = function (id) { return document.getElementById(id); };
  var list = $('list'), empty = $('empty'), q = $('q'), sheet = $('sheet');
  var form = $('form'), fName = $('fName'), fBarcode = $('fBarcode'), fQty = $('fQty'), fDate = $('fDate');
  var formErr = $('formErr'), dateHint = $('dateHint'), quick = $('quick');
  var toast = $('toast'), toastTxt = $('toastTxt'), toastAct = $('toastAct');

  var df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });

  /* ---------- data ---------- */

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (x) { return x && x.date && x.name; }) : [];
    } catch (e) { return []; }
  }
  var items = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
  }

  function today0() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  function parseDate(s) {
    var p = String(s).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function iso(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }

  function daysLeft(s) { return Math.round((parseDate(s) - today0()) / DAY); }

  function statusOf(d) { return d < 0 ? 'bad' : (d <= WARN_DAYS ? 'warn' : 'ok'); }

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .trim();
  }

  /* ---------- render ---------- */

  var renderedDay = iso(today0());

  function counts() {
    var c = { bad: 0, warn: 0, ok: 0, act: 0 };
    items.forEach(function (it) {
      var d = daysLeft(it.date);
      c[statusOf(d)]++;
    });
    c.act = c.bad + c.warn;
    return c;
  }

  function summary() {
    var c = counts();
    var box = $('summary');
    $('sumNum').textContent = c.act;
    $('cBad').textContent = c.bad;
    $('cWarn').textContent = c.warn;
    $('cOk').textContent = c.ok;

    box.classList.remove('is-warn', 'is-clear');
    var lbl = 'محتاجين تدخل دلوقتي', ico = 'warn';
    if (c.act === 0) {
      box.classList.add('is-clear');
      lbl = items.length ? 'كله سليم، مفيش حاجة محتاجة تدخل' : 'ابدأ بإضافة أول منتج';
      ico = 'ok';
    } else if (c.bad === 0) {
      box.classList.add('is-warn');
      lbl = 'قربوا يخلصوا، محتاجين تدخل';
    } else {
      lbl = 'محتاجين تدخل دلوقتي';
    }
    $('sumLbl').textContent = lbl;
    $('sumIco').innerHTML = ico === 'ok'
      ? '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M8 12.2l2.8 2.8L16.2 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M12 8.5v5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.25" fill="currentColor"/><path d="M10.3 3.9L2.9 17a2 2 0 001.7 3h14.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>';
  }

  function badgeHtml(d) {
    if (d === 0) return '<b class="word">بينتهي</b> النهاردة';
    var n = Math.abs(d);
    var lead = d > 0 ? 'باقي' : 'فاته';
    if (n === 1) return lead + ' <b>يوم</b>';
    if (n === 2) return lead + ' <b>يومين</b>';
    return lead + ' <b>' + n + '</b> ' + (n <= 10 ? 'أيام' : 'يوم');
  }

  function notifPhrase(d) {
    if (d === 0) return 'تاريخه بيخلص النهاردة';
    var n = Math.abs(d);
    if (d === -1) return 'تاريخه خلص إمبارح';
    var unit = n === 2 ? 'يومين' : (n <= 10 ? 'أيام' : 'يوم');
    var num = n <= 2 ? '' : n + ' ';
    return d > 0 ? 'باقي ' + num + unit + ' على تاريخه' : 'تاريخه خلص من ' + num + unit;
  }

  function rowHtml(it) {
    var d = daysLeft(it.date), st = statusOf(d);
    var badge = badgeHtml(d);
    var meta = ['<span>' + df.format(parseDate(it.date)) + '</span>'];
    if (it.qty && it.qty > 1) meta.push('<span class="sep"></span><span>الكمية ' + it.qty + '</span>');
    if (it.barcode) meta.push('<span class="sep"></span><span class="bc">' + esc(it.barcode) + '</span>');

    return '<li class="item ' + st + '" data-id="' + it.id + '">' +
      '<div class="item-body">' +
        '<div class="item-name">' + esc(it.name) + '</div>' +
        '<div class="item-meta">' + meta.join('') + '</div>' +
      '</div>' +
      '<div class="item-days">' + badge + '</div>' +
      '<button class="del" type="button" data-del="' + it.id + '" aria-label="حذف ' + esc(it.name) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M6.5 7l.8 12a1.6 1.6 0 001.6 1.5h6.2a1.6 1.6 0 001.6-1.5L17.5 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button></li>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render() {
    renderedDay = iso(today0());
    var bare = items.length === 0;
    $('summary').hidden = bare;
    document.querySelector('.search').hidden = bare;
    if (!bare) summary();

    var term = norm(q.value);
    var view = items.slice().sort(function (a, b) {
      var x = parseDate(a.date), y = parseDate(b.date);
      return x - y;
    }).filter(function (it) {
      if (!term) return true;
      return norm(it.name).indexOf(term) > -1 || norm(it.barcode).indexOf(term) > -1;
    });

    list.innerHTML = view.map(rowHtml).join('');

    var noItems = items.length === 0;
    var noHits = !noItems && view.length === 0;
    empty.classList.toggle('show', noItems || noHits);
    $('emptyAdd').hidden = noHits;
    $('emptyTitle').textContent = noHits ? 'مفيش نتايج' : 'لسه مفيش منتجات';
    $('emptyTxt').textContent = noHits
      ? 'مفيش منتج بالاسم أو الباركود ده. جرّب كلمة تانية.'
      : 'أضف أول منتج، وهتلاقيه هنا مرتّب بالأقرب للانتهاء. البيانات بتتخزن على الجهاز ده والشغل بيكمل من غير نت.';
    document.querySelector('.foot').hidden = noItems;

    $('qClear').hidden = !q.value;
  }

  /* ---------- search ---------- */

  q.addEventListener('input', render);
  $('qClear').addEventListener('click', function () { q.value = ''; render(); q.focus(); });

  /* ---------- delete + undo ---------- */

  var undo = null;

  list.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-del]');
    if (!btn) return;
    var id = btn.getAttribute('data-del');
    var i = items.findIndex(function (x) { return x.id === id; });
    if (i < 0) return;
    var removed = items.splice(i, 1)[0];
    save(); render();
    showToast('اتحذف: ' + removed.name, 'رجّعه', function () {
      items.splice(Math.min(i, items.length), 0, removed);
      save(); render();
      showToast('رجّعناه');
    });
  });

  var toastTimer = null;
  function showToast(msg, actionLabel, action) {
    toastTxt.textContent = msg;
    clearTimeout(toastTimer);
    if (actionLabel) {
      toastAct.hidden = false;
      toastAct.textContent = actionLabel;
      toastAct.onclick = function () { hideToast(); action && action(); };
    } else {
      toastAct.hidden = true;
      toastAct.onclick = null;
    }
    toast.hidden = false;
    toastTimer = setTimeout(hideToast, actionLabel ? 6000 : 2600);
  }
  function hideToast() { toast.hidden = true; clearTimeout(toastTimer); }

  /* ---------- add form ---------- */

  function openSheet() {
    formErr.hidden = true;
    $('bellPop').hidden = true;
    if (!fDate.value) setHint();
    sheet.showModal();
    document.body.classList.add('lock');
    setTimeout(function () { fName.focus(); }, 60);
  }
  function closeSheet() {
    if (sheet.open) sheet.close();
    document.body.classList.remove('lock');
  }
  $('addBtn').addEventListener('click', openSheet);
  $('emptyAdd').addEventListener('click', openSheet);
  $('sheetClose').addEventListener('click', closeSheet);
  sheet.addEventListener('cancel', function () { document.body.classList.remove('lock'); });
  sheet.addEventListener('close', function () { document.body.classList.remove('lock'); });

  function setHint() {
    if (!fDate.value) {
      dateHint.textContent = 'اختار التاريخ، أو دوس على واحد من اللي فوق.';
      return;
    }
    var d = daysLeft(fDate.value);
    var t = d > 0 ? 'باقي ' + d + ' يوم' : (d === 0 ? 'بينتهي النهاردة' : 'فات ' + Math.abs(d) + ' يوم');
    dateHint.textContent = df.format(parseDate(fDate.value)) + ' — ' + t;
  }

  quick.addEventListener('click', function (e) {
    var b = e.target.closest('[data-days]');
    if (!b) return;
    var d = new Date(today0().getTime() + (+b.dataset.days) * DAY);
    fDate.value = iso(d);
    Array.prototype.forEach.call(quick.children, function (c) { c.classList.toggle('on', c === b); });
    setHint();
  });

  fDate.addEventListener('change', function () {
    Array.prototype.forEach.call(quick.children, function (c) { c.classList.remove('on'); });
    setHint();
  });

  function addItem(keepOpen) {
    var name = fName.value.trim();
    var date = fDate.value;
    if (!name) { fail('اكتب اسم المنتج الأول.'); fName.focus(); return false; }
    if (!date || isNaN(parseDate(date).getTime())) { fail('اختار تاريخ الانتهاء.'); fDate.focus(); return false; }

    items.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: name,
      barcode: fBarcode.value.trim(),
      qty: Math.max(1, parseInt(fQty.value, 10) || 1),
      date: date,
      added: Date.now()
    });
    save();
    formErr.hidden = true;

    if (keepOpen) {
      fName.value = ''; fBarcode.value = ''; fQty.value = '1';
      Array.prototype.forEach.call(quick.children, function (c) { c.classList.remove('on'); });
      setHint();
      render();
      sheetOk('اتحفظ: ' + name + ' — زوّد اللي بعده');
      fName.focus();
    } else {
      closeSheet();
      form.reset(); fQty.value = '1';
      Array.prototype.forEach.call(quick.children, function (c) { c.classList.remove('on'); });
      setHint();
      render();
      showToast('اتحفظ: ' + name);
    }
    return true;
  }

  function fail(msg) { formErr.textContent = msg; formErr.hidden = false; }

  var okTimer = null;
  function sheetOk(msg) {
    var el = $('sheetOk');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(okTimer);
    okTimer = setTimeout(function () { el.hidden = true; }, 3000);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); addItem(false); });
  $('saveNext').addEventListener('click', function () { addItem(true); });

  /* ---------- barcode scan ---------- */

  var stream = null, scanTimer = null;

  function stopScan() {
    clearTimeout(scanTimer);
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    var v = $('cam');
    v.srcObject = null;
    $('camWrap').hidden = true;
  }

  function startScan() {
    if (!('BarcodeDetector' in window)) {
      showToast('المتصفح ده مش بيدعم المسح بالكاميرا. اكتب الباركود بإيدك.');
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('الكاميرا مش متاحة هنا. اكتب الباركود بإيدك.');
      return;
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then(function (s) {
        stream = s;
        var v = $('cam');
        v.srcObject = s;
        $('camWrap').hidden = false;
        $('camHint').textContent = 'قرّب الباركود من الكاميرا';
        v.play().catch(function () {});
        var det;
        try {
          det = new BarcodeDetector({
            formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'code_93', 'itf', 'qr_code']
          });
        } catch (e) {
          try { det = new BarcodeDetector(); }
          catch (e2) { stopScan(); showToast('القراءة مش مدعومة هنا. اكتب الباركود بإيدك.'); return; }
        }
        var tick = function () {
          if (!stream) return;
          det.detect(v).then(function (codes) {
            if (codes && codes.length && codes[0].rawValue) {
              fBarcode.value = String(codes[0].rawValue).trim();
              stopScan();
              showToast('تم قراءة الباركود');
              return;
            }
            scanTimer = setTimeout(tick, 350);
          }).catch(function () { scanTimer = setTimeout(tick, 500); });
        };
        tick();
      })
      .catch(function () {
        showToast('مش قادر أفتح الكاميرا. اكتب الباركود بإيدك.');
      });
  }

  $('scanBtn').addEventListener('click', startScan);
  $('camClose').addEventListener('click', stopScan);

  /* ---------- reminders ---------- */

  function seen() {
    try { return new Set(JSON.parse(localStorage.getItem(NKEY) || '[]')); }
    catch (e) { return new Set(); }
  }

  function checkReminders() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    var known = seen(), changed = false, fresh = [];
    items.forEach(function (it) {
      var d = daysLeft(it.date), st = statusOf(d);
      if (st === 'ok') return;
      var k = it.id + ':' + st;
      if (!known.has(k)) { known.add(k); changed = true; fresh.push({ it: it, d: d, st: st }); }
    });
    if (!changed) return;
    try { localStorage.setItem(NKEY, JSON.stringify(Array.from(known))); } catch (e) {}

    fresh.slice(0, 3).forEach(function (x) {
      notify(x.it.name, notifPhrase(x.d), 'saleh-' + x.it.id);
    });
  }

  function notify(title, body, tag) {
    var opts = { body: body, tag: tag, icon: 'icon-192.png', badge: 'icon-192.png' };
    var viaCtor = function () {
      try { new Notification(title, opts); } catch (e) {}
    };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(function (reg) {
        if (reg && reg.showNotification) {
          try { reg.showNotification(title, opts); return; } catch (e) {}
        }
        viaCtor();
      }).catch(viaCtor);
    } else {
      viaCtor();
    }
  }

  function bellUi() {
    var pop = $('bellPop'), txt = $('bellText'), btn = $('bellEnable'), dot = $('bellDot');
    if (!('Notification' in window)) {
      txt.textContent = 'المتصفح ده مش بيدعم التنبيهات. القائمة والملخص فوق بيقولك إيه اللي محتاج تدخل.';
      btn.hidden = true; dot.hidden = true;
      return;
    }
    if (Notification.permission === 'granted') {
      txt.textContent = 'التنبيهات شغالة. هنبهّك أول ما منتج يدخل في فترة الخطر، طول ما الصفحة مفتوحة.';
      btn.hidden = false;
      btn.textContent = 'ابعت تجربة';
      btn.disabled = false;
      dot.hidden = true;
    } else if (Notification.permission === 'denied') {
      txt.textContent = 'التنبيهات مقفولة من إعدادات المتصفح. افتحها من إعدادات الموقع لو عايزها.';
      btn.hidden = true; dot.hidden = false;
    } else {
      txt.textContent = 'نبّهني أول ما منتج يقرّب من تاريخه، طول ما الصفحة مفتوحة.';
      btn.hidden = false; btn.textContent = 'شغّل التنبيهات'; btn.disabled = false;
      dot.hidden = false;
    }
  }

  $('bellBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    var pop = $('bellPop');
    bellUi();
    pop.hidden = !pop.hidden;
  });
  document.addEventListener('click', function (e) {
    var pop = $('bellPop');
    if (!pop.hidden && !pop.contains(e.target)) pop.hidden = true;
  });
  $('bellEnable').addEventListener('click', function () {
    if (!('Notification' in window)) return;
    if (Notification.permission === 'granted') {
      notify('صالح', 'التنبيهات شغالة. كده هتشوف تنبيه أول ما منتج يقرّب من تاريخه.', 'saleh-test');
      return;
    }
    Notification.requestPermission().then(function () {
      bellUi();
      checkReminders();
    });
  });

  /* ---------- boot ---------- */

  $('emptyAdd').hidden = false;
  render();
  bellUi();
  setTimeout(checkReminders, 1500);
  setInterval(function () {
    checkReminders();
    if (iso(today0()) !== renderedDay) render();
  }, 60000);

  window.addEventListener('storage', function (e) { if (e.key === KEY) { items = load(); render(); } });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
