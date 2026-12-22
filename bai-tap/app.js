(function () {
  'use strict';
  // Dán link Web App của Google Apps Script (kết thúc bằng /exec) vào đây.
  var ENDPOINT = '';
  var KEY = 'speak_bai_tap_v1';
  var LIST = window.SPEAK_BAI_TAP || [];
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var slug = (q.get('b') || '').toLowerCase();
  var source = q.get('s') === 'qr' ? 'qr' : 'web';
  var index = LIST.findIndex(function (x) { return x.slug === slug; });
  var ex = LIST[index];
  var link = function (x) { return '/bai-tap/?b=' + x.slug + '&s=web'; };

  if (!ex) { showList(); return; }

  document.title = ex.title + ' | Bài tập S-PEAK!';
  $('ex-ch').textContent = 'Bài tập chương ' + ex.ch;
  $('ex-title').textContent = ex.title;
  $('ex-desc').textContent = ex.desc;
  $('get').hidden = false;
  $('all-link').hidden = false;

  var form = $('lead-form');
  var saved = load();
  if (saved) {
    $('again-name').textContent = saved.name;
    $('again-email').textContent = saved.email;
    form.hidden = true;
    $('again').hidden = false;
  }

  var rules = {
    name: ['Vui lòng nhập họ và tên.', function (v) { return v.length >= 2; }],
    email: ['Vui lòng kiểm tra lại email.', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }],
    phone: ['Số điện thoại cần có 9 đến 15 chữ số.', function (v) { return /^\+?\d{9,15}$/.test(v.replace(/[\s.\-()]/g, '')); }],
    job: ['Vui lòng chọn một mục.', function (v) { return !!v; }]
  };
  function check(k) {
    var el = form.elements[k], ok = rules[k][1](el.value.trim());
    el.setAttribute('aria-invalid', String(!ok));
    $('e-' + k).textContent = ok ? '' : rules[k][0];
    return ok;
  }
  Object.keys(rules).forEach(function (k) {
    form.elements[k].addEventListener('change', function () { check(k); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (k) { return !check(k); });
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    var d = { marketing: form.elements.marketing.checked ? 'yes' : 'no', website: form.elements.website.value };
    Object.keys(rules).forEach(function (k) { d[k] = form.elements[k].value.trim(); });
    send(d, form);
  });
  $('again-send').addEventListener('click', function () { send(saved, $('again')); });
  $('again-change').addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (err) { /* trình duyệt chặn lưu trữ */ }
    $('again').hidden = true; form.hidden = false; form.elements.name.focus();
  });

  async function send(d, box) {
    var st = box.querySelector('.status'), btn = box.querySelector('button');
    var say = function (t, bad) { st.textContent = t; st.classList.toggle('bad', !!bad); };
    if (!ENDPOINT) { say('Form chưa được kết nối nên thông tin chưa được gửi đi.', true); return; }
    btn.disabled = true; say('Đang gửi file…');
    try {
      var body = new URLSearchParams({
        name: d.name, email: d.email, phone: d.phone, job: d.job,
        marketing: d.marketing, website: d.website || '', slug: ex.slug, source: source
      });
      var res = await fetch(ENDPOINT, { method: 'POST', body: body });
      var out = await res.json();
      if (!out.ok) {
        say(out.error === 'limit' ? 'Email này đã nhận nhiều file hôm nay. Bạn thử lại vào ngày mai nhé.'
          : 'Chưa gửi được file. Vui lòng kiểm tra lại thông tin rồi thử lại.', true);
        return;
      }
      save({ name: d.name, email: d.email, phone: d.phone, job: d.job, marketing: d.marketing });
      done(d.email, out.queued);
    } catch (err) {
      say('Chưa gửi được file. Bạn kiểm tra kết nối mạng rồi thử lại nhé.', true);
    } finally { btn.disabled = false; }
  }

  function done(email, queued) {
    form.hidden = true; $('again').hidden = true;
    $('done-title').textContent = queued ? 'Đã nhận thông tin' : 'File đã được gửi';
    $('done-text').textContent = queued
      ? 'File sẽ được gửi tới ' + email + ' trong vòng 24 giờ.'
      : 'Bạn mở email ' + email + ' để lấy file. Nếu chưa thấy, hãy xem mục Quảng cáo hoặc Thư rác.';
    var n = LIST[index + 1];
    if (n) { $('next').textContent = 'Bài tiếp theo: ' + n.title; $('next').href = link(n); $('next').hidden = false; }
    $('done').hidden = false; $('done').focus();
  }

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      return s && s.name && s.email && s.phone && s.job ? s : null;
    } catch (err) { return null; }
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (err) { /* bỏ qua */ } }

  function showList() {
    var groups = {}, root = $('groups');
    LIST.forEach(function (x) {
      if (!groups[x.ch]) {
        var g = document.createElement('div'), h = document.createElement('h2'), box = document.createElement('div');
        g.className = 'group'; h.textContent = 'Chương ' + x.ch;
        g.append(h, box); root.append(g); groups[x.ch] = box;
      }
      var a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span');
      a.href = link(x); b.textContent = x.title; s.textContent = x.desc;
      a.append(b, s); groups[x.ch].append(a);
    });
    $('missing').hidden = !slug;
    $('list').hidden = false;
  }
})();
