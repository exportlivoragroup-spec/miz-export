/* ===== میز صادرات — خریداران تازه (افزودنی به بخش خریداران) ===== */
(function () {
  'use strict';

  var EXTRA = [
    { n: 'گروه ساس (SAS Group)', f: '🇦🇲', c: 'ایروان، ارمنستان', r: 'واردات و خرده‌فروشی زنجیره‌ای', d: 'واردکننده و خرده‌فروش بزرگ در ارمنستان؛ رب گوجه‌فرنگی و تن ماهی در کاتالوگ محصولاتش هست. تماس واحد واردات: Edgar Margaryan، مدیر واردات و معاون COO. واتساپ و تلگرام: ‎+374 33 53 88 88.', t: ['رب گوجه‌فرنگی', 'تن ماهی', 'واردکننده'], e: 'info@sasgroup.am', p: '+374 10 55 05 05', w: 'https://sasgroup.am/en/contacts', wl: 'sasgroup.am/en/contacts', l: 'https://www.linkedin.com/in/edgarmargaryan1979' },
    { n: 'Nature Valley Foodstuff Trading LLC', f: '🇦🇪', c: 'دبی، امارات', r: 'بازرگانی و پخش عمدهٔ مواد غذایی', d: 'واردکننده و پخش‌کنندهٔ رب گوجه‌فرنگی؛ قوطی ۸۰۰ گرمی، شیشهٔ ۷۰۰ گرمی و فله (آسپتیک).', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'info@naturevalleyuae.com', p: '+971 4 399 1176', w: 'https://naturevalleyuae.com/contact-us', wl: 'naturevalleyuae.com' },
    { n: 'BlueScope Global Trading LLC', f: '🇦🇪', c: 'دبی، امارات', r: 'واردات، صادرات و پخش', d: 'رب گوجه‌فرنگی در بشکهٔ ۲۲۰ کیلوگرمی (آسپتیک)، قوطی ۸۰۰ گرمی و شیشه؛ واردکننده و توزیع‌کننده.', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'info@bluescope.ae', p: '+971 56 343 8586', w: 'https://bluescope.ae/contact', wl: 'bluescope.ae' },
    { n: 'Source International', f: '🇦🇪', c: 'دبی، امارات', r: 'واردکننده و توزیع‌کنندهٔ مواد غذایی', d: 'رب گوجه‌فرنگی کنسروی و فله برای بازارهای خلیج فارس؛ تأمین برای فودسرویس و تولیدکنندگان.', t: ['رب گوجه‌فرنگی', 'واردکننده'], e: 'info@sourceinternational.ae', p: '+971 50 664 3592', w: 'https://sourceinternational.ae/contact', wl: 'sourceinternational.ae' },
    { n: 'Al Attiyah LLC', f: '🇦🇪', c: 'شارجه، امارات', r: 'بازرگانی و پخش عمدهٔ کالاهای مصرفی', d: 'رب گوجه‌فرنگی در بستهٔ ۱۲ × ۸۰۰ گرمی؛ فروش به عمده‌فروشان، بازصادرکنندگان و فودسرویس.', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'alattiyahllc@outlook.com', p: '+971 50 280 1206', w: 'https://www.attiyahllc.com/products', wl: 'attiyahllc.com' },
    { n: 'Hazana Foods (Bab Alsahil Trading)', f: '🇦🇪', c: 'دبی، امارات', r: 'بازرگانی و پخش عمدهٔ مواد غذایی', d: 'رب گوجه‌فرنگی ۸۰۰ گرمی؛ توزیع به سوپرمارکت‌ها، رستوران‌ها و خریداران عمده.', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'info@alsahilfoods.com', p: '+971 50 355 8484', w: 'https://hazanafoods.com/product/41/canned-tomato-paste-800-g', wl: 'hazanafoods.com' },
    { n: 'Jawhar Al Rabea Trading Co.', f: '🇸🇦', c: 'ریاض و جده، عربستان', r: 'پخش و بازاریابی مواد غذایی', d: 'رب گوجه‌فرنگی معمولی و غلیظ برای خرده‌فروشی و فودسرویس؛ نشانی واحد خرید در سایت آمده است.', t: ['رب گوجه‌فرنگی', 'واحد خرید'], e: 'midlaj@jawharalrabea.com', p: '+966 59 754 9558', w: 'https://jawharalrabea.com/find', wl: 'jawharalrabea.com' },
    { n: 'Natur Agro LLC', f: '🇷🇺', c: 'مسکو، روسیه', r: 'عمده‌فروشی و واردات مواد اولیهٔ غذایی', d: 'رب گوجه‌فرنگی ۳۶ تا ۳۸ بریکس در بشکهٔ ۲۴۰ کیلوگرمی، از جمله با منشأ ایران؛ تأمین برای صنایع غذایی.', t: ['رب گوجه‌فرنگی', 'فله'], e: 'tomat@tomatpasta.ru', p: '+7 495 120 9484', w: 'https://tomatpasta.com/', wl: 'tomatpasta.com' },
    { n: 'Topaz LLC', f: '🇷🇺', c: 'سن‌پترزبورگ، روسیه', r: 'واردکننده و عمده‌فروش مواد اولیهٔ غذایی', d: 'رب گوجه‌فرنگی برای تولیدکنندگان مواد غذایی؛ واردکنندهٔ مواد اولیه از ایران از سال ۲۰۰۰.', t: ['رب گوجه‌فرنگی', 'واردکننده'], e: 'info@topaztomat.ru', p: '+7 812 312 43 41', w: 'https://topaztomat.ru/', wl: 'topaztomat.ru' },
    { n: 'Dutch CCS B.V.', f: '🇳🇱', c: 'فورسخوتن، هلند', r: 'بازرگانی عمده', d: 'رب گوجه‌فرنگی ۴۰۰ و ۸۰۰ گرمی و ۴ کیلویی و بستهٔ آسپتیک؛ حداقل سفارش یک کنتینر.', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'info@dutchccs.nl', p: '+31 85 400 0351', w: 'https://www.dutchccs.nl/contact', wl: 'dutchccs.nl' },
    { n: 'Meditalia', f: '🇿🇦', c: 'آفریقای جنوبی', r: 'واردکننده و پخش‌کننده', d: 'رب گوجه‌فرنگی ۲۸ تا ۳۰ بریکس در بستهٔ ۳ کیلویی؛ فروش به واردکنندگان و عمده‌فروشان جنوب آفریقا.', t: ['رب گوجه‌فرنگی', 'پخش عمده'], e: 'info@meditalia.co.za', p: '+27 21 554 5471', w: 'https://meditalia.co.za/contact.html', wl: 'meditalia.co.za' },
    { n: 'Mbaye & Brothers Trading Enterprise Ltd.', f: '🇬🇲', c: 'سرکوندا، گامبیا', r: 'واردکننده و پخش سراسری مواد غذایی', d: 'رب گوجه‌فرنگی بستهٔ ۷۰ گرمی برای فروشگاه‌ها و خرده‌فروشان.', t: ['رب گوجه‌فرنگی', 'خرده‌فروشی'], e: 'info@mbayebrotherstrading.com', p: '+220 252 1967', w: 'https://mbayebrotherstrading.com/', wl: 'mbayebrotherstrading.com' },
    { n: 'Al Zoba Co. W.L.L.', f: '🇰🇼', c: 'سالمیه، کویت', r: 'واردکننده و توزیع‌کنندهٔ کنسرو', d: 'واردات و پخش کنسرو تن ماهی ۱۶۰، ۱۷۰ و ۱۸۵ گرمی، از جمله با برند اختصاصی.', t: ['تن ماهی', 'برند اختصاصی'], e: 'info@alzoba.com', p: '+965 2571 2123', w: 'http://www.alzoba.com/contactus.html', wl: 'alzoba.com' },
    { n: 'OKAM', f: '🇸🇦', c: 'جده، عربستان', r: 'پخش مواد غذایی', d: 'توزیع‌کنندهٔ مواد غذایی؛ تن ماهی کنسروی ۱۸۵ و ۱۶۰ گرمی از برندهای مختلف.', t: ['تن ماهی', 'پخش عمده'], e: 'info@okam.com', p: '+966 12 668 5353', w: 'https://www.okam.com/category/tuna', wl: 'okam.com' },
    { n: 'Baazeem Trading Company', f: '🇸🇦', c: 'ریاض، عربستان', r: 'پخش کالاهای مصرفی', d: 'پخش‌کنندهٔ کالاهای مصرفی؛ تن ماهی برند ریو ماره در سبد محصولاتش است. ایمیل عمومی در سایت نیامده؛ با تلفن یا فرم تماس.', t: ['تن ماهی', 'خرده‌فروشی'], e: '', p: '+966 11 412 9999', w: 'https://baazeem.com/en/contact-us', wl: 'baazeem.com' },
    { n: 'Aloroq Food Import & Distribution', f: '🇮🇶', c: 'بغداد، عراق', r: 'واردکننده و پخش‌کنندهٔ مواد غذایی', d: 'واردات و پخش مواد غذایی در عراق؛ کنسرو تن ماهی و ساردین.', t: ['تن ماهی', 'واردکننده'], e: 'info@aloroq.com', p: '+964 786 300 4333', w: 'https://aloroq.com/en/contact.html', wl: 'aloroq.com' },
    { n: 'Yanabie Al-Ardan', f: '🇮🇶', c: 'اربیل، عراق', r: 'واردکننده و پخش‌کنندهٔ مواد غذایی', d: 'واردات و پخش مواد غذایی در سراسر عراق؛ تن ماهی کنسروی در سبد محصولات.', t: ['تن ماهی', 'واردکننده'], e: 'info@yanabie-alardan.com', p: '+964 750 203 2378', w: 'https://yanabie-alardan.com/', wl: 'yanabie-alardan.com' },
    { n: 'Maps Trading Co. W.L.L.', f: '🇶🇦', c: 'دوحه، قطر', r: 'بازرگانی و پخش', d: 'توزیع تن ماهی ۱۸۵ گرمی؛ تکه در آب نمک و ریش‌ریش در روغن آفتابگردان.', t: ['تن ماهی', 'پخش عمده'], e: 'sales@mapstrdg.com', p: '+974 4140 6003', w: 'http://www.mapstrdg.com/can-food', wl: 'mapstrdg.com' },
    { n: 'Greenland for Food Stuff WLL', f: '🇶🇦', c: 'دوحه، قطر', r: 'پخش و عمده‌فروشی مواد غذایی', d: 'تأمین تن ماهی ۱۸۵ گرمی در کارتن ۴۸ عددی برای عمده‌فروشی.', t: ['تن ماهی', 'پخش عمده'], e: 'sales@green-land.qa', p: '+974 5576 3330', w: 'https://greenlandfoodstuff.com/canned-food-supplier-qatar', wl: 'greenlandfoodstuff.com' },
    { n: 'Tulsidas Lalchand General Trading LLC', f: '🇦🇪', c: 'دبی، امارات', r: 'پخش و صادرات به کشورهای خلیج فارس', d: 'توزیع تن ماهی برای هتل و رستوران، خرده‌فروشی و صادرات؛ فروش کانتینری و کمتر از کانتینر.', t: ['تن ماهی', 'پخش عمده'], e: 'trade@tulsidas.com', p: '+971 4 353 3736', w: 'https://www.tulsidas.com/contact', wl: 'tulsidas.com' },
    { n: 'Tarafa Trading', f: '🇦🇪', c: 'دبی، امارات', r: 'بازرگانی و عمده‌فروشی', d: 'تن ماهی اسکیپ‌جک و تونگول؛ فروش عمده و برند اختصاصی.', t: ['تن ماهی', 'برند اختصاصی'], e: 'Tarafatrading@gmail.com', p: '+971 50 884 1771', w: 'https://tarafate.com/contact', wl: 'tarafate.com' },
    { n: 'A&S Moçambique Lda', f: '🇲🇿', c: 'ماپوتو، موزامبیک', r: 'واردکننده و پخش‌کنندهٔ مواد غذایی', d: 'واردات و پخش مواد غذایی؛ کنسرو تن ماهی (برند Boa Mesa) در سبد محصولات.', t: ['تن ماهی', 'واردکننده'], e: 'geral@asmocambique.com', p: '+258 21 470 659', w: 'https://asmocambique.co.mz/contactos', wl: 'asmocambique.co.mz' },
    { n: 'Otto Franck Import GmbH & Co. KG', f: '🇩🇪', c: 'آوگسبورگ، آلمان', r: 'واردکننده، عمده‌فروش و شریک برند اختصاصی', d: 'واردات و عمده‌فروشی کنسرو؛ تن ماهی در انواع و اندازه‌های مختلف، با امکان برند اختصاصی.', t: ['تن ماهی', 'واردکننده'], e: 'ofri@ottofranck.de', p: '+49 821 79 40 20', w: 'https://www.ottofranck.de/en/legal-notice', wl: 'ottofranck.de' },
    { n: 'JF Just Foods GmbH', f: '🇩🇪', c: 'برلین، آلمان', r: 'بازرگانی و تأمین‌کننده', d: 'تأمین تن ماهی ۱۶۰ و ۱۷۰ گرمی با برند اختصاصی؛ بدون انبارداری و سفارش مستقیم از تولیدکننده.', t: ['تن ماهی', 'برند اختصاصی'], e: 'admin@justfoods.info', p: '', w: 'https://justfoods.info/en', wl: 'justfoods.info' },
    { n: 'Moulin-Ville France', f: '🇫🇷', c: 'مارسی، فرانسه', r: 'واردکننده و عمده‌فروش کنسرو ماهی', d: 'واردات کنسرو ماهی از جمله تن ماهی برای عمده‌فروشان و سوپرمارکت‌ها. ایمیل عمومی ندارد؛ با تلفن یا فرم تماس.', t: ['تن ماهی', 'واردکننده'], e: '', p: '+33 4 96 12 23 33', w: 'https://moulin-ville.fr/en/contact', wl: 'moulin-ville.fr' },
    { n: 'Delico AG', f: '🇨🇭', c: 'گوسائو، سوئیس', r: 'بازرگانی و تأمین‌کننده', d: 'تأمین تن ماهی در قوطی یا پوش با دستور پخت سفارشی.', t: ['تن ماهی', 'تأمین‌کننده'], e: 'info@delico.ch', p: '+41 71 388 86 40', w: 'https://delico.ch/en/commodity/tuna', wl: 'delico.ch' },
    { n: 'Optimum / EKOL', f: '🇷🇺', c: 'دوموددوو، حومهٔ مسکو، روسیه', r: 'واردکننده', d: 'واردکنندهٔ تن ماهی کنسروی برند Dardanel؛ ایمیل عمومی پیدا نشد؛ شماره از دفترچهٔ نمایشگاه تجاری.', t: ['تن ماهی', 'واردکننده'], e: '', p: '+7 495 510-6311', w: 'https://www.prod-expo.ru/en/ci/ms/20020', wl: 'prod-expo.ru' }
  ];

  function card(b) {
    var lines = '';
    if (b.e) lines += '<li><small>ایمیل</small><a dir="ltr" href="mailto:' + b.e + '">' + b.e + '</a></li>';
    if (b.p) lines += '<li><small>تلفن</small><a dir="ltr" href="tel:' + b.p.replace(/[^\d+]/g, '') + '">' + b.p + '</a></li>';
    if (b.w) lines += '<li><small>وب‌سایت</small><a dir="ltr" href="' + b.w + '" target="_blank" rel="noopener">' + b.wl + '</a></li>';
    if (b.l) lines += '<li><small>لینکدین</small><a dir="ltr" href="' + b.l + '" target="_blank" rel="noopener">LinkedIn</a></li>';
    return '<article class="card buyer-card">' +
      '<div class="buyer-head"><span class="buyer-flag" aria-hidden="true">' + b.f + '</span>' +
      '<div><h3>' + b.n + '</h3><small>' + b.c + ' · ' + b.r + '</small></div></div>' +
      '<p>' + b.d + '</p>' +
      '<div class="market-tags">' + b.t.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
      '<ul class="buyer-lines">' + lines + '</ul></article>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.querySelector('#buyers .buyer-grid');
    if (!grid) return;
    grid.insertAdjacentHTML('beforeend', EXTRA.map(card).join(''));
    var head = document.querySelector('#buyers .section-head p');
    if (head) head.textContent = 'بیش از ۳۰ شرکت واقعی در ۱۴ کشور که تن ماهی یا رب گوجه‌فرنگی در سبد کالای آن‌ها هست.\nایمیل‌ها، شماره‌ها و نشانی‌ها از وب‌سایت رسمی شرکت‌ها یا صفحه‌های عمومی کسب‌وکار گرفته شده است.';
    var note = document.querySelector('#buyers .buyer-note');
    if (note) note.textContent = 'ایمیل‌ها و شماره‌ها از وب‌سایت رسمی شرکت‌ها یا صفحه‌های عمومی کسب‌وکار گرفته شده‌اند؛ پیش از تماس، به‌روز بودن آن‌ها را بررسی کنید. اندازهٔ قوطی برخی خریداران ۱۸۵ گرم است؛ پیش از ارسال پیش‌فاکتور، اندازهٔ ۱۸۰ گرمی را تأیید کنید.';
  });
})();
