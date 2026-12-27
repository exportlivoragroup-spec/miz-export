/* ===== میز صادرات — پیگیری ایمیل خریداران ===== */
(function () {
  'use strict';

  var KEY = 'miz_followups_v1';

  var BUYERS = [
    { n: 'محسن یاسین (Muhsen Yasin)', c: 'عراق', e: '' },
    { n: 'یونیون کوپ (Union Coop)', c: 'امارات', e: 'info@unioncoop.ae' },
    { n: 'لوولو هایپرمارکت (LuLu Hypermarket)', c: 'امارات', e: 'customercare@luluhypermarket.com' },
    { n: 'جی‌او گلوبال (GO GLOBAL)', c: 'امارات', e: 'Info@goglobaluae.com' },
    { n: 'ال‌میرا (Al Meera)', c: 'قطر', e: 'customerservice@almeera.com.qa' },
    { n: 'لنتا (Lenta)', c: 'روسیه', e: 'info@lenta.com' },
    { n: 'Nature Valley Foodstuff Trading LLC', c: 'امارات', e: 'info@naturevalleyuae.com' },
    { n: 'BlueScope Global Trading LLC', c: 'امارات', e: 'info@bluescope.ae' },
    { n: 'Source International', c: 'امارات', e: 'info@sourceinternational.ae' },
    { n: 'Al Attiyah LLC', c: 'امارات', e: 'alattiyahllc@outlook.com' },
    { n: 'Hazana Foods (Bab Alsahil Trading)', c: 'امارات', e: 'info@alsahilfoods.com' },
    { n: 'Jawhar Al Rabea Trading Co.', c: 'عربستان', e: 'midlaj@jawharalrabea.com' },
    { n: 'Natur Agro LLC', c: 'روسیه', e: 'tomat@tomatpasta.ru' },
    { n: 'Topaz LLC', c: 'روسیه', e: 'info@topaztomat.ru' },
    { n: 'Dutch CCS B.V.', c: 'هلند', e: 'info@dutchccs.nl' },
    { n: 'Meditalia', c: 'آفریقای جنوبی', e: 'info@meditalia.co.za' },
    { n: 'Mbaye & Brothers Trading Enterprise Ltd.', c: 'گامبیا', e: 'info@mbayebrotherstrading.com' },
    { n: 'Al Zoba Co. W.L.L.', c: 'کویت', e: 'info@alzoba.com' },
    { n: 'OKAM', c: 'عربستان', e: 'info@okam.com' },
    { n: 'Baazeem Trading Company', c: 'عربستان', e: '' },
    { n: 'Aloroq Food Import & Distribution', c: 'عراق', e: 'info@aloroq.com' },
    { n: 'Yanabie Al-Ardan', c: 'عراق', e: 'info@yanabie-alardan.com' },
    { n: 'Maps Trading Co. W.L.L.', c: 'قطر', e: 'sales@mapstrdg.com' },
    { n: 'Greenland for Food Stuff WLL', c: 'قطر', e: 'sales@green-land.qa' },
    { n: 'Tulsidas Lalchand General Trading LLC', c: 'امارات', e: 'trade@tulsidas.com' },
    { n: 'Tarafa Trading', c: 'امارات', e: 'Tarafatrading@gmail.com' },
    { n: 'A&S Moçambique Lda', c: 'موزامبیک', e: 'geral@asmocambique.com' },
    { n: 'Otto Franck Import GmbH & Co. KG', c: 'آلمان', e: 'ofri@ottofranck.de' },
    { n: 'JF Just Foods GmbH', c: 'آلمان', e: 'admin@justfoods.info' },
    { n: 'Moulin-Ville France', c: 'فرانسه', e: '' },
    { n: 'Delico AG', c: 'سوئیس', e: 'info@delico.ch' },
    { n: 'Optimum / EKOL', c: 'روسیه', e: '' }
  ];

  var STATUS = [
    { k: '', t: 'ارسال نشده' },
    { k: 'sent', t: 'ایمیل ارسال شد' },
    { k: 'followed', t: 'پیگیری شد' },
    { k: 'replied', t: 'پاسخ داد' },
    { k: 'deal', t: 'در مذاکره' },
    { k: 'won', t: 'مشتری شد' },
    { k: 'lost', t: 'رد کرد / بی‌پاسخ' }
  ];

  var CSS = '.fup-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:.8rem;margin-bottom:1.3rem}' +
    '.fup-kpi{background:#fff;border:1px solid var(--line);border-radius:14px;padding:.8rem 1rem;line-height:1.6}' +
    '.fup-kpi span{display:block;font-size:.76rem;color:var(--muted)}' +
    '.fup-kpi b{font-size:1.5rem;font-weight:800;color:var(--green-800)}' +
    '.fup-kpi.gold b{color:var(--gold-600)}' +
    '.fup-kpi.ok b{color:#1b8a5f}' +
    '.fup-toolbar{display:flex;flex-wrap:wrap;gap:.7rem;align-items:center;margin-bottom:1rem}' +
    '.fup-search{flex:1 1 240px;max-width:360px;padding:.62rem 1rem;border-radius:999px;border:1.5px solid var(--line);background:#fff;outline:none}' +
    '.fup-search:focus{border-color:var(--gold-500);box-shadow:0 0 0 4px rgba(201,149,46,.15)}' +
    '.fup-filter{padding:.62rem 1rem;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:600;color:var(--ink);cursor:pointer;outline:none}' +
    '.fup-filter:focus{border-color:var(--gold-500);box-shadow:0 0 0 4px rgba(201,149,46,.15)}' +
    '.fup-table-wrap{background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);overflow-x:auto}' +
    '.fup-table{width:100%;border-collapse:collapse;min-width:960px;font-size:.86rem}' +
    '.fup-table th{background:var(--green-900);color:#fff;font-size:.78rem;font-weight:700;padding:.75rem .8rem;text-align:right;white-space:nowrap}' +
    '.fup-table td{padding:.6rem .8rem;border-top:1px solid var(--line);vertical-align:middle}' +
    '.fup-table tbody tr:hover{background:#faf8f2}' +
    '.fup-table tr.due{background:#fff7e3}' +
    '.fup-table tr.due td:first-child{box-shadow:inset 4px 0 0 var(--gold-500)}' +
    '.fup-no{color:var(--muted);font-size:.78rem}' +
    '.fup-name b{display:block;font-weight:700;font-size:.86rem;line-height:1.5}' +
    '.fup-name small{color:var(--muted);font-size:.73rem}' +
    '.fup-mail{direction:ltr;color:var(--green-800);font-weight:600;font-size:.8rem;overflow-wrap:anywhere}' +
    '.fup-mail:hover{color:var(--gold-600);text-decoration:underline}' +
    '.fup-none{color:var(--muted);font-size:.78rem}' +
    '.fup-select{padding:.38rem .6rem;border-radius:9px;border:1.5px solid var(--line);background:#fcfbf8;font-size:.8rem;font-weight:600;cursor:pointer;min-width:140px;color:var(--ink)}' +
    '.fup-select:focus{outline:none;border-color:var(--gold-500)}' +
    '.fup-select.st-sent{border-color:#b9c9f0;background:#eef3ff}' +
    '.fup-select.st-followed{border-color:#e0b453;background:#fff6df}' +
    '.fup-select.st-replied{border-color:#7fc9a8;background:#e8f6ef}' +
    '.fup-select.st-deal{border-color:#5fb3d6;background:#e8f4fb}' +
    '.fup-select.st-won{border-color:#1b8a5f;background:#dff3e8;color:#0e4a37}' +
    '.fup-select.st-lost{border-color:#e6b3b0;background:#fdeceb;color:#a33a36}' +
    '.fup-date{width:132px;padding:.36rem .5rem;border-radius:9px;border:1.5px solid var(--line);background:#fcfbf8;font-size:.78rem;direction:ltr;outline:none;color:var(--ink)}' +
    '.fup-date:focus{border-color:var(--gold-500)}' +
    '.fup-note{width:100%;min-width:150px;padding:.36rem .6rem;border-radius:9px;border:1.5px solid var(--line);background:#fcfbf8;font-size:.8rem;outline:none;color:var(--ink)}' +
    '.fup-note:focus{border-color:var(--gold-500);background:#fff}' +
    '@media (max-width:860px){.fup-kpis{grid-template-columns:repeat(3,1fr)}}' +
    '@media (max-width:600px){.fup-kpis{grid-template-columns:1fr 1fr}}';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return iso(new Date()); }
  function after(days) { var d = new Date(); d.setDate(d.getDate() + days); return iso(d); }
  function faNum(n) { return Number(n).toLocaleString('fa-IR'); }
  function isDue(s) { return !!(s && s.next && s.next <= today() && (s.status === 'sent' || s.status === 'followed' || s.status === 'replied' || s.status === 'deal')); }
  function labelOf(k) { for (var i = 0; i < STATUS.length; i++) { if (STATUS[i].k === k) return STATUS[i].t; } return STATUS[0].t; }

  function init() {
    var anchor = document.getElementById('buyers');
    if (!anchor || document.getElementById('followup')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var navLink = document.querySelector('#mainNav a[href="#buyers"]');
    if (navLink) {
      var li = document.createElement('li');
      li.innerHTML = '<a href="#followup">پیگیری ایمیل</a>';
      navLink.parentNode.parentNode.insertBefore(li, navLink.parentNode.nextSibling);
    }
    var footLink = document.querySelector('.site-footer a[href="#buyers"]');
    if (footLink) {
      var fli = document.createElement('li');
      fli.innerHTML = '<a href="#followup">پیگیری ایمیل</a>';
      footLink.parentNode.parentNode.insertBefore(fli, footLink.parentNode.nextSibling);
    }

    var sec = document.createElement('section');
    sec.className = 'section section-cream';
    sec.id = 'followup';
    sec.innerHTML =
      '<div class="container">' +
        '<div class="section-head">' +
          '<span class="eyebrow">پیگیری فروش</span>' +
          '<h2>پیگیری ایمیل خریداران</h2>' +
          '<p>برای هر شرکت وضعیت ایمیل، تاریخ ارسال، تاریخ پیگیری بعدی و یادداشت را ثبت کنید. اطلاعات فقط در همین مرورگر ذخیره می‌شود.</p>' +
        '</div>' +
        '<div class="fup-kpis" id="fupKpis"></div>' +
        '<div class="fup-toolbar">' +
          '<input type="search" class="fup-search" id="fupSearch" placeholder="جستجوی شرکت، کشور یا ایمیل…" aria-label="جستجوی خریدار">' +
          '<select class="fup-filter" id="fupFilter" aria-label="فیلتر وضعیت">' +
            '<option value="">همهٔ وضعیت‌ها</option>' +
            '<option value="pending">ارسال‌نشده</option>' +
            '<option value="sent">ارسال‌شده</option>' +
            '<option value="followed">پیگیری‌شده</option>' +
            '<option value="replied">پاسخ‌داده</option>' +
            '<option value="due">سررسید پیگیری</option>' +
          '</select>' +
          '<button type="button" class="btn btn-outline btn-sm" id="fupExport">خروجی اکسل (CSV)</button>' +
        '</div>' +
        '<div class="fup-table-wrap">' +
          '<table class="fup-table">' +
            '<thead><tr><th>#</th><th>شرکت</th><th>ایمیل</th><th>وضعیت</th><th>تاریخ ارسال</th><th>پیگیری بعدی</th><th>یادداشت</th></tr></thead>' +
            '<tbody id="fupBody"></tbody>' +
          '</table>' +
        '</div>' +
        '<p class="buyer-note">تاریخ‌ها میلادی است. ردیف‌هایی که پیگیری آن‌ها امروز یا گذشته باشد، با رنگ کهربایی مشخص می‌شوند. با تغییر وضعیت به «ایمیل ارسال شد»، تاریخ ارسال امروز و پیگیری بعدی سه روز بعد خودکار پر می‌شود.</p>' +
      '</div>';

    anchor.parentNode.insertBefore(sec, anchor.nextSibling);

    var state = load();
    var body = document.getElementById('fupBody');
    var kpis = document.getElementById('fupKpis');
    var search = document.getElementById('fupSearch');
    var filter = document.getElementById('fupFilter');

    function selectHtml(id, cur) {
      var h = '<select class="fup-select fup-st' + (cur ? ' st-' + cur : '') + '" data-id="' + id + '" data-f="status" aria-label="وضعیت">';
      STATUS.forEach(function (s) { h += '<option value="' + s.k + '"' + (s.k === cur ? ' selected' : '') + '>' + s.t + '</option>'; });
      return h + '</select>';
    }

    function updateKpis() {
      var mail = 0, sent = 0, replied = 0, due = 0;
      BUYERS.forEach(function (b, i) {
        var s = state['b' + i] || {};
        if (b.e) mail++;
        if (s.status) sent++;
        if (s.status === 'replied' || s.status === 'deal' || s.status === 'won') replied++;
        if (isDue(s)) due++;
      });
      kpis.innerHTML =
        '<div class="fup-kpi"><span>کل خریداران</span><b>' + faNum(BUYERS.length) + '</b></div>' +
        '<div class="fup-kpi"><span>دارای ایمیل</span><b>' + faNum(mail) + '</b></div>' +
        '<div class="fup-kpi gold"><span>ایمیل ارسال‌شده</span><b>' + faNum(sent) + '</b></div>' +
        '<div class="fup-kpi ok"><span>پاسخ‌داده</span><b>' + faNum(replied) + '</b></div>' +
        '<div class="fup-kpi gold"><span>سررسید پیگیری</span><b>' + faNum(due) + '</b></div>';
    }

    function render() {
      var q = (search.value || '').trim().toLowerCase();
      var f = filter.value;
      var html = '';
      BUYERS.forEach(function (b, i) {
        var id = 'b' + i;
        var s = state[id] || {};
        var hay = (b.n + ' ' + b.c + ' ' + b.e).toLowerCase();
        if (q && hay.indexOf(q) === -1) return;
        if (f === 'pending') { if (s.status) return; }
        else if (f === 'sent') { if (!s.status) return; }
        else if (f === 'replied') { if (!(s.status === 'replied' || s.status === 'deal' || s.status === 'won')) return; }
        else if (f === 'followed') { if (s.status !== 'followed') return; }
        else if (f === 'due') { if (!isDue(s)) return; }

        html += '<tr' + (isDue(s) ? ' class="due"' : '') + '>' +
          '<td class="fup-no">' + faNum(i + 1) + '</td>' +
          '<td class="fup-name"><b>' + esc(b.n) + '</b><small>' + esc(b.c) + '</small></td>' +
          '<td>' + (b.e ? '<a class="fup-mail" dir="ltr" href="mailto:' + esc(b.e) + '">' + esc(b.e) + '</a>' : '<span class="fup-none">ایمیل ندارد</span>') + '</td>' +
          '<td>' + selectHtml(id, s.status || '') + '</td>' +
          '<td><input type="date" class="fup-date" dir="ltr" data-id="' + id + '" data-f="sent" value="' + esc(s.sent || '') + '" aria-label="تاریخ ارسال"></td>' +
          '<td><input type="date" class="fup-date" dir="ltr" data-id="' + id + '" data-f="next" value="' + esc(s.next || '') + '" aria-label="تاریخ پیگیری بعدی"></td>' +
          '<td><input type="text" class="fup-note" data-id="' + id + '" data-f="note" value="' + esc(s.note || '') + '" placeholder="مثلاً پیش‌فاکتور فرستادم"></td>' +
          '</tr>';
      });
      body.innerHTML = html || '<tr><td colspan="7" class="fup-none" style="text-align:center;padding:1.4rem">شرکتی با این فیلتر پیدا نشد.</td></tr>';
      updateKpis();
    }

    function saveField(el, rerender) {
      var id = el.getAttribute('data-id');
      var f = el.getAttribute('data-f');
      if (!id || !f) return;
      var s = state[id] || (state[id] = {});
      s[f] = el.value;
      if (f === 'status' && el.value === 'sent') {
        if (!s.sent) s.sent = today();
        if (!s.next) s.next = after(3);
      }
      save(state);
      if (rerender) render(); else updateKpis();
    }

    body.addEventListener('input', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('data-f') === 'note') saveField(e.target, false);
    });
    body.addEventListener('change', function (e) {
      var el = e.target;
      if (!el || !el.getAttribute || !el.getAttribute('data-id')) return;
      if (el.getAttribute('data-f') === 'note') return;
      saveField(el, true);
    });

    search.addEventListener('input', render);
    filter.addEventListener('change', render);

    document.getElementById('fupExport').addEventListener('click', function () {
      var lines = [['شرکت', 'کشور', 'ایمیل', 'وضعیت', 'تاریخ ارسال', 'پیگیری بعدی', 'یادداشت']];
      BUYERS.forEach(function (b, i) {
        var s = state['b' + i] || {};
        lines.push([b.n, b.c, b.e, labelOf(s.status || ''), s.sent || '', s.next || '', s.note || '']);
      });
      var csv = lines.map(function (row) {
        return row.map(function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }).join(',');
      }).join('\r\n');
      var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'miz-export-followups.csv';
      document.body.appendChild(a);
      a.click();
      a.parentNode.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
