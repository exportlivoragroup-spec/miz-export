/* ===== میز صادرات — منطق صفحه ===== */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const fa = (n, d = 0) => Number(n).toLocaleString('fa-IR', { maximumFractionDigits: d, minimumFractionDigits: d });
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function seeded(str) {
    let h = 2166136261;
    for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => {
      h += 0x6D2B79F5;
      let t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- data (نمایشی) ---------- */
  const CATEGORIES = {
    all: 'همه',
    nuts: 'خشکبار و مغزها',
    spice: 'ادویه و گیاهی',
    packaged: 'کنسرو و بسته‌بندی',
    dairy: 'لبنیات و عسل',
    fresh: 'میوه و سبزی تازه',
  };

  const MARKETS = {
    russia: { name: 'روسیه', factor: 2.0, growth: 9, tariff: 5, days: 22, gateway: 'بندر آستاراخان و ماخاچ‌کالا / مرز آستارا', tip: 'بازار بزرگ و حساس به قیمت؛ بسته‌بندی مقاوم به سرمای مسیر و برچسب روسی اهمیت دارد.' },
    uae: { name: 'امارات', factor: 1.6, growth: 7, tariff: 5, days: 6, gateway: 'بندر جبل‌علی و بندر راشد', tip: 'دروازهٔ بازصادرات به آفریقا و آسیا؛ نمایشگاه‌های غذایی و کیفیت بسته‌بندی مزیت اصلی است.' },
    iraq: { name: 'عراق', factor: 1.8, growth: 12, tariff: 10, days: 4, gateway: 'مرز مهران، شلمچه و پرویزخان', tip: 'نزدیک‌ترین بازار زمینی؛ سرعت تحویل و قیمت رقابتی، عامل اصلی بردن سفارش است.' },
    china: { name: 'چین', factor: 2.4, growth: 6, tariff: 8, days: 28, gateway: 'بندر شانگهای / مسیر دریایی از چابهار و بندرعباس', tip: 'بازار عمدهٔ کالاهای فله؛ استانداردهای فیتوسانیتری و آنالیز آفت‌کش الزامی است.' },
    turkey: { name: 'ترکیه', factor: 1.2, growth: 4, tariff: 8, days: 5, gateway: 'مرز بازرگان / بندر مرسین', tip: 'بازار رقابتی و بازصادرکننده؛ روی تمایز کیفیت و برندسازی حساب کنید.' },
    germany: { name: 'آلمان', factor: 1.5, growth: 5, tariff: 4, days: 30, gateway: 'بندر هامبورگ', tip: 'بازار حرفه‌ای با الزامات سخت برچسب و باقی‌ماندهٔ سموم؛ قیمت بالا اما خریدار وفادار.' },
    india: { name: 'هند', factor: 1.1, growth: 8, tariff: 10, days: 14, gateway: 'بندر نهاوا / مسیر دریایی از چابهار', tip: 'بازار فله و قیمت‌محور؛ حجم بالا و قراردادهای بلندمدت رایج است.' },
    qatar: { name: 'قطر', factor: 0.7, growth: 11, tariff: 5, days: 7, gateway: 'بندر حمد / مسیر ترکیبی زمینی-دریایی', tip: 'بازار کوچک اما پردرآمد؛ بسته‌بندی خرده‌فروشی و گواهی حلال مزیت است.' },
  };

  const PRODUCTS = {
    pistachio: { name: 'پسته', emoji: '🥜', cat: 'nuts', hs: '0802.52', origin: 'کرمان، رفسنجان، دامغان', season: 'شهریور تا آبان', base: 60, moq: '۲۰ تن (کنتینر ۲۰ فوت)', markets: ['russia', 'uae', 'china', 'germany', 'india'], desc: 'پستهٔ اکبری، احمدآقایی و فندقی؛ بازار اصلی روسیه، امارات و چین.' },
    dates: { name: 'خرما', emoji: '🫘', cat: 'nuts', hs: '0804.10', origin: 'خوزستان، کرمان، بوشهر، فارس', season: 'شهریور تا بهمن', base: 80, moq: '۲۰ تن', markets: ['iraq', 'uae', 'turkey', 'qatar', 'russia'], desc: 'ارقام مضافتی، پیارم و کبکاب؛ صادرات زمینی سریع به عراق و امارات.' },
    raisins: { name: 'کشمش', emoji: '🍇', cat: 'nuts', hs: '0806.20', origin: 'خراسان، آذربایجان شرقی، ملایر', season: 'شهریور تا مهر', base: 50, moq: '۲۰ تن', markets: ['russia', 'turkey', 'iraq', 'germany', 'uae'], desc: 'کشمش تیزابی، پلویی و سبز؛ کالای حجمی با تقاضای پایدار در روسیه و ترکیه.' },
    driedfig: { name: 'انجیر خشک', emoji: '🍈', cat: 'nuts', hs: '0804.20', origin: 'فارس (استهبان و نی‌ریز)', season: 'تیر تا شهریور', base: 15, moq: '۵ تن', markets: ['turkey', 'uae', 'germany', 'russia', 'qatar'], desc: 'انجیر دیم استهبان؛ محصولی متمایز برای بازارهای حرفه‌ای اروپا و خلیج فارس.' },
    saffron: { name: 'زعفران', emoji: '🌸', cat: 'spice', hs: '0910.20', origin: 'خراسان جنوبی و رضوی', season: 'آبان', base: 20, moq: '۵۰ کیلوگرم', markets: ['uae', 'china', 'germany', 'qatar', 'india'], desc: 'زعفران سرگل و پوشال؛ حساس به بسته‌بندی، اصالت و گواهی آزمایشگاهی.' },
    tea: { name: 'چای', emoji: '🍵', cat: 'spice', hs: '0902.30', origin: 'گیلان و مازندران', season: 'اردیبهشت تا شهریور', base: 40, moq: '۱۰ تن', markets: ['iraq', 'uae', 'russia', 'turkey', 'qatar'], desc: 'چای سیاه ایرانی با عطر متمایز؛ فرصت برندسازی در بازارهای همسایه.' },
    rosewater: { name: 'گلاب و اسانس', emoji: '🌹', cat: 'spice', hs: '3301.90', origin: 'کاشان و قمصر', season: 'اردیبهشت', base: 8, moq: '۵ تن', markets: ['uae', 'iraq', 'qatar', 'turkey', 'germany'], desc: 'گلاب دوآتشه و اسانس گل محمدی؛ مکمل سبد زعفران در بازارهای خلیج فارس.' },
    tomatoPasteCan: { name: 'رب گوجه‌فرنگی ۸۰۰ گرمی (قوطی)', emoji: '🍅', cat: 'packaged', hs: '2002.90', origin: 'خراسان، فارس، آذربایجان', season: 'مرداد تا مهر', base: 55, moq: '۲۰ تن', markets: ['iraq', 'uae', 'russia', 'turkey', 'qatar'], desc: 'قوطی ۸۰۰ گرمی رب گوجه‌فرنگی؛ بستهٔ پرتقاضا برای خرده‌فروشی و آشپزخانه‌های صنعتی.' },
    tomatoPasteJar: { name: 'رب گوجه‌فرنگی ۷۰۰ گرمی (شیشه)', emoji: '🫙', cat: 'packaged', hs: '2002.90', origin: 'خراسان، فارس، آذربایجان', season: 'مرداد تا مهر', base: 40, moq: '۱۰ تن', markets: ['uae', 'qatar', 'iraq', 'germany', 'turkey'], desc: 'شیشهٔ ۷۰۰ گرمی رب خانگی؛ مناسب بازارهای پردرآمد خلیج فارس و اروپا.' },
    tuna: { name: 'تن ماهی ۱۸۰ گرمی', emoji: '🐟', cat: 'packaged', hs: '1604.14', origin: 'بوشهر، هرمزگان، گیلان، مازندران', season: 'در طول سال', base: 45, moq: '۱۰ تن', markets: ['iraq', 'uae', 'qatar', 'russia', 'germany'], desc: 'کنسرو تن ماهی ۱۸۰ گرمی در روغن یا آب؛ آمادهٔ قفسهٔ خرده‌فروشی با عمر طولانی.' },
    canned: { name: 'کنسرو و ترشی', emoji: '🥫', cat: 'packaged', hs: '2005.99', origin: 'سراسر کشور', season: 'در طول سال', base: 35, moq: '۱۰ تن', markets: ['iraq', 'russia', 'uae', 'qatar', 'germany'], desc: 'خیارشور، زیتون‌پرورده و کنسرو سبزیجات؛ مناسب قفسهٔ خرده‌فروشی مقصد.' },
    olive: { name: 'زیتون', emoji: '🫒', cat: 'packaged', hs: '2005.70', origin: 'گیلان، زنجان، قزوین', season: 'پاییز', base: 12, moq: '۱۰ تن', markets: ['uae', 'iraq', 'russia', 'turkey', 'qatar'], desc: 'زیتون کنسروی و روغن زیتون؛ بازار در حال رشد در خلیج فارس.' },
    honey: { name: 'عسل طبیعی', emoji: '🍯', cat: 'dairy', hs: '0409.00', origin: 'آذربایجان، کردستان، مازندران', season: 'بهار و تابستان', base: 25, moq: '۵ تن', markets: ['uae', 'qatar', 'iraq', 'germany', 'turkey'], desc: 'عسل ارگانیک کوهی و مرتعی؛ محصول پردرآمد با تقاضای رو به رشد در خلیج فارس.' },
    dairy: { name: 'لبنیات', emoji: '🧀', cat: 'dairy', hs: '0406.90', origin: 'آذربایجان، خراسان، اصفهان', season: 'در طول سال', base: 30, moq: '۲۰ تن یخچالی', markets: ['iraq', 'uae', 'russia', 'qatar', 'turkey'], desc: 'پنیر، کشک و محصولات لبنی؛ وابسته به زنجیرهٔ سرد و مجوزهای بهداشتی مقصد.' },
    freshProduce: { name: 'میوه و سبزی تازه', emoji: '🍎', cat: 'fresh', hs: '0808.10', origin: 'آذربایجان، زنجان، کرمانشاه', season: 'مرداد تا بهمن', base: 70, moq: '۲۰ تن', markets: ['iraq', 'russia', 'uae', 'india', 'qatar'], desc: 'سیب، کیوی و صیفی جات؛ صادرات سریع زمینی به عراق و دریایی به روسیه و هند.' },
  };

  const MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const SHORT_MONTHS = ['فرو', 'ارد', 'خرد', 'تیر', 'مرد', 'شهر', 'مهر', 'آبا', 'آذر', 'دی', 'بهم', 'اسف'];

  /* ---------- header ---------- */
  function initHeader() {
    const header = $('#siteHeader');
    const toggle = $('#navToggle');
    const nav = $('#mainNav');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- counters ---------- */
  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    const animate = (el) => {
      const target = Number(el.dataset.count);
      const dur = 1200;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = fa(val) + (p === 1 && target === 31 ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(animate); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- market model ---------- */
  function marketModel(productKey, marketKey) {
    const p = PRODUCTS[productKey];
    const m = MARKETS[marketKey];
    const rnd = seeded(productKey + '|' + marketKey);
    const value = Math.max(3, Math.round(p.base * m.factor * (0.9 + rnd() * 0.2)));
    const growth = Math.round((m.growth + (rnd() * 6 - 3)) * 10) / 10;
    const monthly = [];
    const weights = [];
    for (let i = 0; i < 12; i++) { weights.push(0.72 + rnd() * 0.56 + (i / 11) * (growth / 100) * 2); }
    const sumW = weights.reduce((a, b) => a + b, 0);
    weights.forEach((w) => monthly.push(Math.max(0.1, (value * w) / sumW)));
    return { p, m, value, growth, tariff: m.tariff, days: m.days, gateway: m.gateway, tip: m.tip, monthly };
  }

  /* ---------- products ---------- */
  function initProducts() {
    const grid = $('#productGrid');
    const chips = $('#productChips');
    const search = $('#productSearch');
    const empty = $('#productEmpty');
    let activeCat = 'all';
    let query = '';

    Object.entries(CATEGORIES).forEach(([key, label], i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip' + (i === 0 ? ' active' : '');
      btn.textContent = label;
      btn.dataset.cat = key;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(i === 0));
      chips.appendChild(btn);
    });

    function render() {
      const q = query.trim();
      const list = Object.entries(PRODUCTS).filter(([, p]) => {
        const okCat = activeCat === 'all' || p.cat === activeCat;
        const okQ = !q || p.name.includes(q) || p.desc.includes(q) || p.origin.includes(q);
        return okCat && okQ;
      });
      grid.innerHTML = '';
      empty.hidden = list.length > 0;
      list.forEach(([key, p]) => {
        const topMarkets = p.markets.slice(0, 3).map((mk) => `<span>${MARKETS[mk].name}</span>`).join('');
        const card = document.createElement('article');
        card.className = 'card product-card';
        card.innerHTML =
          '<div class="product-top"><span class="product-emoji" aria-hidden="true">' + p.emoji + '</span>' +
          '<div><h3>' + p.name + '</h3><span class="product-cat">' + CATEGORIES[p.cat] + '</span></div></div>' +
          '<p class="product-desc">' + p.desc + '</p>' +
          '<div class="product-meta">' +
          '<div class="meta-item"><small>کد HS</small><b dir="ltr">' + p.hs + '</b></div>' +
          '<div class="meta-item"><small>فصل برداشت</small><b>' + p.season + '</b></div>' +
          '<div class="meta-item"><small>حداقل سفارش</small><b>' + p.moq + '</b></div>' +
          '<div class="meta-item"><small>خاستگاه</small><b>' + p.origin.split('،')[0] + '</b></div>' +
          '</div>' +
          '<div class="market-tags" aria-label="بازارهای اصلی">' + topMarkets + '</div>';
        grid.appendChild(card);
      });
    }

    chips.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      $$('.chip', chips).forEach((c) => {
        const on = c === btn;
        c.classList.toggle('active', on);
        c.setAttribute('aria-selected', String(on));
      });
      render();
    });

    let t;
    search.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => { query = search.value; render(); }, 140);
    });

    render();
  }

  /* ---------- market dashboard ---------- */
  function initMarket() {
    const selP = $('#mProduct');
    const selM = $('#mMarket');
    const kpiGrid = $('#kpiGrid');
    const barChart = $('#barChart');
    const chartTitle = $('#chartTitle');
    const topDest = $('#topDest');

    Object.entries(PRODUCTS).forEach(([k, p]) => selP.add(new Option(p.name, k)));
    Object.entries(MARKETS).forEach(([k, m]) => selM.add(new Option(m.name, k)));
    selP.value = 'pistachio';
    selM.value = 'russia';

    function update() {
      const data = marketModel(selP.value, selM.value);
      const { p, m } = data;

      const growthClass = data.growth >= 0 ? 'up' : 'down';
      const growthSign = data.growth >= 0 ? '+' : '−';
      kpiGrid.innerHTML =
        '<div class="kpi"><span>ارزش واردات ' + m.name + '</span><b>' + fa(data.value) + ' <small>میلیون دلار</small></b></div>' +
        '<div class="kpi"><span>رشد سالانه</span><b class="' + growthClass + '">' + growthSign + fa(Math.abs(data.growth), 1) + '٪</b></div>' +
        '<div class="kpi"><span>تعرفهٔ تخمینی ورود</span><b>' + fa(data.tariff) + '٪</b></div>' +
        '<div class="kpi"><span>زمان تقریبی حمل</span><b>' + fa(data.days) + ' <small>روز</small></b></div>';

      chartTitle.textContent = 'روند ماهانهٔ واردات ' + p.name + ' به ' + m.name;

      const max = Math.max(...data.monthly);
      barChart.innerHTML = '';
      data.monthly.forEach((v, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.title = MONTHS[i] + ': ' + fa(v, 1) + ' میلیون دلار';
        bar.innerHTML =
          '<div class="bar-fill" style="height:' + Math.max(4, (v / max) * 100) + '%">' +
          '<span class="bar-tip">' + fa(v, 1) + '</span></div>' +
          '<span class="bar-label">' + SHORT_MONTHS[i] + '</span>';
        barChart.appendChild(bar);
      });
      barChart.setAttribute('aria-label', 'نمودار ماهانهٔ واردات ' + p.name + ' به ' + m.name);

      const shares = [34, 24, 16, 11, 8];
      const others = 100 - shares.reduce((a, b) => a + b, 0);
      topDest.innerHTML = '';
      p.markets.forEach((mk, i) => {
        const share = i < shares.length ? shares[i] : others;
        const row = document.createElement('div');
        row.className = 'hbar-row';
        row.innerHTML =
          '<div class="hbar-top"><b>' + MARKETS[mk].name + '</b><span>' + fa(share) + '٪</span></div>' +
          '<div class="hbar-track"><div class="hbar-fill" data-w="' + share + '"></div></div>';
        topDest.appendChild(row);
      });
      requestAnimationFrame(() => {
        $$('.hbar-fill', topDest).forEach((el) => { el.style.width = Math.max(6, Number(el.dataset.w) * 2.2) + '%'; });
      });
    }

    selP.addEventListener('change', update);
    selM.addEventListener('change', update);
    update();
  }

  /* ---------- buyers (هم‌راستا با بخش «خریداران» در صفحه) ---------- */
  const BUYERS = [
    { name: 'محسن یاسین', country: 'عراق', market: 'iraq', tag: 'پخش‌کنندهٔ مواد غذایی', tel: '+964 770 197 8892', href: 'tel:+9647701978892' },
    { name: 'یونیون کوپ', country: 'امارات', market: 'uae', tag: 'فروشگاه زنجیره‌ای', tel: '800 8889', href: 'tel:8008889' },
    { name: 'لوولو هایپرمارکت', country: 'امارات', market: 'uae', tag: 'هایپرمارکت', tel: '+971 600 540048', href: 'tel:+971600540048' },
    { name: 'جی‌او گلوبال', country: 'امارات', market: 'uae', tag: 'بازرگانی', tel: '+971 50 727 7168', href: 'tel:+971507277168' },
    { name: 'ال‌میرا', country: 'قطر', market: 'qatar', tag: 'فروشگاه زنجیره‌ای', tel: '+974 4011 9011', href: 'tel:+97440119011' },
    { name: 'لنتا', country: 'روسیه', market: 'russia', tag: 'خرده‌فروشی زنجیره‌ای', tel: '+7 (812) 380-61-31', href: 'tel:+78123806131' },
  ];
  const BUYER_PRODUCTS = { tuna: true, tomatoPasteCan: true, tomatoPasteJar: true };

  /* ---------- AI assistant (نمایشی) ---------- */
  function answerFor(text) {
    const t = text || '';
    let productKey = null;
    let marketKey = null;
    for (const [k, p] of Object.entries(PRODUCTS)) {
      if (t.includes(p.name)) { productKey = k; break; }
    }
    if (!productKey) {
      const aliases = { 'پسته': 'pistachio', 'زعفران': 'saffron', 'خرما': 'dates', 'کشمش': 'raisins', 'عسل': 'honey', 'چای': 'tea', 'گلاب': 'rosewater', 'تن ماهی': 'tuna', 'شیشه': 'tomatoPasteJar', 'قوطی': 'tomatoPasteCan', 'رب': 'tomatoPasteCan', 'کنسرو': 'canned', 'زیتون': 'olive', 'لبنیات': 'dairy', 'میوه': 'freshProduce', 'انجیر': 'driedfig' };
      for (const [alias, k] of Object.entries(aliases)) { if (t.includes(alias)) { productKey = k; break; } }
    }
    for (const [k, m] of Object.entries(MARKETS)) {
      const short = m.name.split(' ')[0];
      if (t.includes(short)) { marketKey = k; break; }
    }

    if (productKey && BUYER_PRODUCTS[productKey] && /خریدار|خرید|مشتری|می‌خرد|شماره|تماس|ارتباط|بفروشم|بگیرم|پخش/.test(t)) {
      const p = PRODUCTS[productKey];
      let list = marketKey ? BUYERS.filter((b) => b.market === marketKey) : BUYERS;
      let intro;
      if (!list.length) {
        list = BUYERS;
        intro = '<p>برای بازار <strong>' + MARKETS[marketKey].name + '</strong> در بخش خریداران شماره‌ای ثبت نشده؛ فهرست خریداران <strong>' + p.name + '</strong> در دیگر کشورها:</p>';
      } else {
        intro = '<p>خریداران <strong>' + p.name + '</strong>' + (marketKey ? ' در ' + MARKETS[marketKey].name : '') + ' از بخش خریداران سایت:</p>';
      }
      const rows = list.map((b) =>
        '<li><strong>' + b.name + '</strong> (' + b.country + '، ' + b.tag + '): <a href="' + b.href + '">' + b.tel + '</a></li>'
      ).join('');
      return intro + '<ul>' + rows + '</ul>' +
        '<p class="muted">شماره‌ها از وب‌سایت رسمی شرکت‌هاست. برای فروشگاه‌های زنجیره‌ای، درخواست شما به واحد خرید ارجاع می‌شود. جزئیات بیشتر در بخش «خریداران تن ماهی و رب گوجه‌فرنگی» صفحه است.</p>' +
        '<span class="src">منبع: وب‌سایت رسمی شرکت‌ها · بخش خریداران</span>';
    }

    if (productKey && !marketKey) {
      const p = PRODUCTS[productKey];
      const best = p.markets.slice(0, 3).map((mk) => {
        const d = marketModel(productKey, mk);
        return '<li><strong>' + MARKETS[mk].name + '</strong>: ارزش واردات ' + fa(d.value) + ' میلیون دلار، رشد ' + fa(d.growth, 1) + '٪</li>';
      }).join('');
      return '<p>بهترین بازارهای <strong>' + p.name + '</strong> بر اساس دادهٔ نمایشی:</p><ul>' + best + '</ul>' +
        '<p class="muted">برای تحلیل کامل، یک کشور مقصد هم بگویید؛ مثلاً «' + p.name + ' به ' + MARKETS[p.markets[0]].name + '».</p>' +
        '<span class="src">منبع: UN Comtrade · دادهٔ نمایشی</span>';
    }

    if (productKey && marketKey) {
      const d = marketModel(productKey, marketKey);
      const sign = d.growth >= 0 ? '+' : '−';
      return '<p><strong>' + d.p.name + ' در ' + d.m.name + '</strong> — ارزش واردات: <strong>' + fa(d.value) + ' میلیون دلار</strong> با رشد سالانهٔ ' + sign + fa(Math.abs(d.growth), 1) + '٪.</p>' +
        '<ul><li>تعرفهٔ تخمینی: ' + fa(d.tariff) + '٪</li><li>زمان حمل: حدود ' + fa(d.days) + ' روز</li><li>مسیر اصلی: ' + d.gateway + '</li><li>کد HS: ' + d.p.hs + '</li></ul>' +
        '<p class="muted">' + d.tip + '</p>' +
        '<span class="src">منبع: UN Comtrade · دادهٔ نمایشی</span>';
    }

    if (marketKey && !productKey) {
      const m = MARKETS[marketKey];
      return '<p><strong>بازار ' + m.name + '</strong> — تعرفهٔ تخمینی ' + fa(m.tariff) + '٪ و زمان حمل حدود ' + fa(m.days) + ' روز.</p>' +
        '<p class="muted">' + m.tip + '</p>' +
        '<p>برای دیدن عدد دقیق، نام کالا را هم بنویسید؛ مثلاً «پسته به ' + m.name + '».</p>' +
        '<span class="src">منبع: UN Comtrade · دادهٔ نمایشی</span>';
    }

    return '<p>نام کالا و کشور مقصد را بنویسید تا تحلیل کوتاه بازار را ببینید. مثال: «تحلیل بازار پسته در روسیه» یا «زعفران به امارات».</p>' +
      '<span class="src">دستیار نمایشی · دادهٔ نمونه</span>';
  }

  function initHeroChat() {
    const body = $('#heroChat');
    const chips = $('#heroChips');
    const scenarios = [
      { q: 'تحلیل بازار پسته در روسیه', reply: () => answerFor('پسته روسیه') },
      { q: 'زعفران به امارات', reply: () => answerFor('زعفران امارات') },
      { q: 'خرما به عراق', reply: () => answerFor('خرما عراق') },
      { q: 'کشمش به ترکیه', reply: () => answerFor('کشمش ترکیه') },
      { q: 'خریداران تن ماهی', reply: () => answerFor('خریداران تن ماهی') },
      { q: 'خریدار رب گوجه‌فرنگی', reply: () => answerFor('خریدار رب گوجه‌فرنگی') },
    ];
    let idx = 0;
    let stopped = false;
    let timer = null;

    function addUser(text) {
      const el = document.createElement('div');
      el.className = 'msg msg-user';
      el.textContent = text;
      body.appendChild(el);
    }
    function addTyping() {
      const el = document.createElement('div');
      el.className = 'typing';
      el.setAttribute('aria-label', 'دستیار در حال نوشتن است');
      el.innerHTML = '<i></i><i></i><i></i>';
      body.appendChild(el);
      return el;
    }
    function addAI(html) {
      const el = document.createElement('div');
      el.className = 'msg msg-ai';
      el.innerHTML = html;
      body.appendChild(el);
    }
    function reset() { body.innerHTML = ''; }

    function play(index) {
      const sc = scenarios[index % scenarios.length];
      reset();
      addUser(sc.q);
      const typing = addTyping();
      body.scrollTop = body.scrollHeight;
      setTimeout(() => {
        if (stopped) return;
        typing.remove();
        addAI(sc.reply());
      }, 950);
    }

    scenarios.forEach((sc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = sc.q;
      btn.addEventListener('click', () => {
        stopped = true;
        clearInterval(timer);
        reset();
        addUser(sc.q);
        const typing = addTyping();
        setTimeout(() => { typing.remove(); addAI(answerFor(sc.q)); }, 700);
      });
      chips.appendChild(btn);
    });

    play(0);
    timer = setInterval(() => {
      if (stopped) return;
      idx += 1;
      play(idx);
    }, 4800);
  }

  /* ---------- calculator ---------- */
  function initCalc() {
    const ids = ['cPrice', 'cPack', 'cTruck', 'cWeight', 'cRate', 'cProfit', 'cComm'];
    const inp = {};
    ids.forEach((id) => { inp[id] = $('#' + id); });

    const colors = ['#c9952e', '#1b7a5c', '#4fb08a', '#8a6d2f', '#e0b453'];

    function num(id) { const v = parseFloat(inp[id].value); return isFinite(v) && v >= 0 ? v : 0; }

    function update() {
      const price = num('cPrice');
      const pack = num('cPack');
      const truck = num('cTruck');
      const weight = num('cWeight');
      const rate = Math.max(1, num('cRate'));
      const profit = num('cProfit') / 100;
      const comm = num('cComm') / 100;

      const truckPerKg = weight > 0 ? (truck * weight) / (weight * 1000) : truck / 1000;
      const baseCost = price + pack + truckPerKg;
      const priceToman = baseCost * (1 + profit + comm);
      const usdKg = priceToman / rate;
      const usdTon = usdKg * 1000;
      const totalUsd = usdKg * weight * 1000;
      const profitToman = priceToman - baseCost;

      $('#rUsdKg').textContent = fa(usdKg, 2);
      $('#rTomanKg').textContent = fa(priceToman);
      $('#rUsdTon').textContent = fa(usdTon);
      $('#rTotalUsd').textContent = fa(totalUsd);
      $('#rProfit').textContent = weight > 0 ? fa((profitToman * weight * 1000) / 1e6, 1) : '۰';

      const parts = [
        { label: 'خرید کالا', v: price },
        { label: 'بسته‌بندی', v: pack },
        { label: 'حمل داخلی', v: truckPerKg },
        { label: 'سود', v: baseCost * profit },
        { label: 'کمیسیون', v: baseCost * comm },
      ];
      const total = parts.reduce((a, b) => a + b.v, 0) || 1;
      const stack = $('#stackBar');
      const legend = $('#calcLegend');
      stack.innerHTML = '';
      legend.innerHTML = '';
      parts.forEach((part, i) => {
        const pct = (part.v / total) * 100;
        const seg = document.createElement('i');
        seg.style.width = pct + '%';
        seg.style.background = colors[i % colors.length];
        seg.title = part.label + ': ' + fa(pct, 1) + '٪';
        stack.appendChild(seg);

        const li = document.createElement('li');
        li.innerHTML = '<i style="background:' + colors[i % colors.length] + '"></i>' + part.label + ' ' + fa(pct, 1) + '٪';
        legend.appendChild(li);
      });
    }

    ids.forEach((id) => inp[id].addEventListener('input', update));
    update();
  }

  /* ---------- contact form ---------- */
  function initForm() {
    const form = $('#leadForm');
    const success = $('#formSuccess');
    const errorBox = $('#formError');
    const productSel = $('#fProduct');
    const marketSel = $('#fMarket');

    Object.entries(PRODUCTS).forEach(([k, p]) => productSel.add(new Option(p.name, k)));
    Object.entries(MARKETS).forEach(([k, m]) => marketSel.add(new Option(m.name, k)));

    const phonePattern = /^(\+?98|0)?9\d{9}$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorBox.hidden = true;
      const name = $('#fName');
      const phone = $('#fPhone');
      const product = $('#fProduct');
      [name, phone, product].forEach((el) => el.classList.remove('invalid'));

      const digits = phone.value.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[\s\-()]/g, '');
      let err = '';
      if (name.value.trim().length < 3) { name.classList.add('invalid'); err = 'نام و نام خانوادگی را کامل وارد کنید.'; }
      else if (!phonePattern.test(digits)) { phone.classList.add('invalid'); err = 'شماره تماس را درست وارد کنید؛ مثلاً ۰۹۱۲۱۲۳۴۵۶۷.'; }
      else if (!product.value) { product.classList.add('invalid'); err = 'کالای صادراتی را انتخاب کنید.'; }

      if (err) {
        errorBox.textContent = err;
        errorBox.hidden = false;
        return;
      }

      const productName = PRODUCTS[product.value].name;
      const marketName = marketSel.value ? MARKETS[marketSel.value].name : 'بازار پیشنهادی تیم';
      $('#successText').textContent =
        name.value.trim() + ' عزیز، درخواست بررسی بازار «' + productName + '» برای ' + marketName +
        ' آماده شد. در نسخهٔ نهایی، این درخواست به ایمیل یا CRM شما ارسال می‌شود. (این فرم نمایشی است و اطلاعاتی ذخیره نشد.)';
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    $('#resetForm').addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- faq: only one open ---------- */
  function initFaq() {
    const items = $$('.faq-list details');
    items.forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) items.forEach((o) => { if (o !== d) o.open = false; });
    }));
  }

  /* ---------- year ---------- */
  function initYear() {
    const el = $('#year');
    if (!el) return;
    try {
      const y = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', { year: 'numeric' }).format(new Date()).replace(/\D/g, '');
      if (y.length === 4) el.textContent = y.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
    } catch (_) { /* keep fallback */ }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initReveal();
    initCounters();
    initProducts();
    initMarket();
    initHeroChat();
    initCalc();
    initForm();
    initFaq();
    initYear();
  });
})();
