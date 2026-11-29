/* ═══ portfolio v7 — i18n · reveal · index accordion · cursor peek ═══ */
const I18N = {
  'skip':        { ar:'تخطَّ إلى الشغل', en:'Skip to work' },
  'nav.work':    { ar:'الشغل', en:'Work' },
  'nav.about':   { ar:'عني', en:'About' },
  'nav.contact': { ar:'تواصل', en:'Contact' },
  'hero.loc':    { ar:'دمنهور، مصر', en:'Damanhur, Egypt' },
  'hero.name':   { ar:'محمود عاطف', en:'Mahmoud Atef' },
  'hero.line':   { ar:'مش مجرد تنفيذ تكت. كل مشروع بيبدأ بسؤال واحد: «إيه المشكلة الحقيقية؟» — وبعدها بس بييجي الكود.',
                   en:'Not just closing tickets. Every project starts with one question: "what is the real problem?" — the code comes after.' },
  'spec.focus':  { ar:'مواقع ومنتجات ويب من الفكرة للتسليم', en:'web sites and products, idea to ship' },
  'spec.field':  { ar:'دعم فني ميداني — سنتان خبرة', en:'field IT support — two years in' },
  'spec.status': { ar:'متاح لمشاريع جديدة', en:'open to new projects' },
  'hero.cta1':   { ar:'شوف الشغل ↓', en:'SEE THE WORK ↓' },
  'hero.cta2':   { ar:'كلمّني واتساب ↗', en:'WHATSAPP ME ↗' },
  'work.title':  { ar:'الفهرس', en:'The Index' },
  'work.visit':  { ar:'زيارة الموقع', en:'VISIT SITE' },
  'work.yours':    { ar:'مشروعك الجاي؟', en:'Your project next?' },
  'work.yoursMeta':{ ar:'المكان فاضي', en:'open slot' },
  'p1.title': { ar:'منصة كوتش لغة إنجليزية', en:'English Coaching Platform' },
  'p1.b1': { ar:'موقع تعليمي كامل لمدرّب معتمد من Cambridge DELTA وكورسات لطلاب من 8 دول',
             en:'Full learning site for a Cambridge DELTA-certified trainer, with courses for students from 8 countries' },
  'p1.b2': { ar:'باقات A1←B2 ديناميكية + شهادات ونتائج طلاب حقيقية + حجز حصة عبر واتساب',
             en:'Dynamic A1-B2 plans, real student results and certificates, WhatsApp class booking' },
  'p1.b3': { ar:'واجهة عربي / إنجليزي قابلة للتبديل، منشورة على Cloudflare Workers',
             en:'Bilingual AR / EN interface, live on Cloudflare Workers' },
  'p1.alt': { ar:'لقطة من موقع منصة كوتش اللغة الإنجليزية', en:'Screenshot of the English coaching platform' },
  'p2.title': { ar:'موقع مدرّب IELTS — أحمد مسعود', en:'IELTS Coach Site — Ahmed Massoud' },
  'p2.b1': { ar:'Academic و General Training + تدريب محادثة وكتابة، بتبويبات تفاعلية للمهارات الأربع',
             en:'Academic and General Training plus speaking and writing, with interactive tabs for the four skills' },
  'p2.b2': { ar:'قسم نتائج طلاب حقيقي: Overall 7.0 / 7.5 مع لقطات شهادة رسمية',
             en:'Real student results section: Overall 7.0 / 7.5 with official certificate shots' },
  'p2.b3': { ar:'مكتبة موارد + حجز واتساب، تصميم داكن تحريري و SEO بـ JSON-LD',
             en:'Resource library and WhatsApp booking, dark editorial design with JSON-LD SEO' },
  'p2.alt': { ar:'لقطة من موقع مدرّب IELTS أحمد مسعود', en:'Screenshot of the Ahmed Massoud IELTS coach site' },
  'p3.title': { ar:'رفيق كورس Speakout A2', en:'Speakout A2 Course Companion' },
  'p3.b1': { ar:'كل وحدة مقسّمة: Grammar · Vocabulary · Pronunciation · Skills مع صوت',
             en:'Every unit split into Grammar, Vocabulary, Pronunciation and Skills with audio' },
  'p3.b2': { ar:'تمارين واختبارات بتصحيح فوري + حفظ التقدّم والسلاسل في المتصفح',
             en:'Instant-graded exercises and quizzes, progress and streaks saved in the browser' },
  'p3.b3': { ar:'تصدير بطاقة إنجاز PNG + وضع ليلي ودعم RTL — بلا سيرفر',
             en:'PNG achievement-card export, dark mode and RTL — fully serverless' },
  'p3.alt': { ar:'لقطة من تطبيق رفيق كورس Speakout A2', en:'Screenshot of the Speakout A2 course companion app' },
  'p4.title': { ar:'موقع جيم Pharaohs GYM', en:'Pharaohs GYM Website' },
  'p4.b1': { ar:'موقع كامل لجيم محلي بفرعين في كفر الدوار: أقسام وبرامج واشتراكات ومواعيد',
             en:'Full site for a local gym with two branches: sections, programs, memberships and hours' },
  'p4.b2': { ar:'بيانات حقيقية من صفحة الجيم: الفروع ورقم التليفون ومواعيد العمل 8ص – 1ص',
             en:'Real facts from the gym’s page: branches, phone and 8 AM to 1 AM hours' },
  'p4.b3': { ar:'حجز مباشر عبر واتساب + تصميم فرعوني داكن على هوية الجيم',
             en:'Direct WhatsApp booking and a custom dark pharaonic design on the gym’s identity' },
  'p4.alt': { ar:'لقطة من موقع جيم Pharaohs GYM', en:'Screenshot of the Pharaohs GYM website' },
  'p5.title': { ar:'موقع مركز كيور للأسنان — العجمي', en:'Cure Dental Center Site — Agami' },
  'p5.b1': { ar:'موقع كامل لمركز أسنان في العجمي، إسكندرية: تقويم وزراعة وتجميل ورعاية أطفال',
             en:'Full site for a dental clinic in Agami, Alexandria: orthodontics, implants, cosmetics and kids care' },
  'p5.b2': { ar:'سيستم حجز مواعيد لكل الخدمات — كبار وأطفال — برسالة واتساب جاهزة',
             en:'Appointment booking for every service, adults and kids, via a prefilled WhatsApp message' },
  'p5.b3': { ar:'تصميم فاتح مميز بألوان هوية العيادة، بعيد عن شكل القوالب الجاهزة',
             en:'Distinctive light design in the clinic’s brand colors, no template look' },
  'p5.alt': { ar:'لقطة من موقع مركز كيور للأسنان', en:'Screenshot of the Cure Dental Center website' },
  'about.title': { ar:'الملخص', en:'The summary' },
  'f.field':  { ar:'دعم فني ميداني سنتان: ويندوز، شبكات، هاردوير', en:'two years of field IT support: Windows, networks, hardware' },
  'f.method': { ar:'بفكك كل مشكلة معقدة لخطوات صغيرة قابلة للتنفيذ والقياس', en:'every complex problem broken into small, measurable steps' },
  'f.mind':   { ar:'بتقييم كل قرار من زوايا متعددة قبل ما ألتزم بيه', en:'every decision weighed from several angles before committing' },
  'contact.title': { ar:'تواصل', en:'Contact' },
  'contact.big': { ar:'عندك فكرة مشروع؟ خلينا نحوّلها لمنتج شغّال.', en:'Got a project idea? Let’s turn it into a working product.' },
  'contact.wa': { ar:'واتساب — أسرع رد', en:'WhatsApp — fastest reply' },
  'foot': { ar:'MAHMOUD ATEF © 2026 — PROBLEM → CODE → SHIP', en:'MAHMOUD ATEF © 2026 — PROBLEM → CODE → SHIP' },
};

const langBtn = document.getElementById('langToggle');
function applyLang(lang){
  document.body.className = 'lang-' + lang;
  document.documentElement.lang = lang;
  document.documentElement.dir  = (lang === 'ar') ? 'rtl' : 'ltr';
  langBtn.textContent = (lang === 'ar') ? 'EN' : 'ع';
  langBtn.setAttribute('aria-pressed', String(lang === 'en'));
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const entry = I18N[el.getAttribute('data-i18n')];
    if (entry && entry[lang] != null) el.innerHTML = entry[lang];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const entry = I18N[el.getAttribute('data-i18n-alt')];
    if (entry && entry[lang] != null) el.setAttribute('alt', entry[lang]);
  });
  syncOpenRows();
}
let lang = 'ar';
try { lang = localStorage.getItem('mahmoud-lang') || 'ar'; } catch (e) {}

/* ── index accordion ── */
function setRow(btn, open){
  const body = btn.parentElement.querySelector('.row-body');
  btn.setAttribute('aria-expanded', String(open));
  body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
}
function syncOpenRows(){
  document.querySelectorAll('.row-head[aria-expanded="true"]').forEach(btn => {
    const body = btn.parentElement.querySelector('.row-body');
    if (body) body.style.maxHeight = body.scrollHeight + 'px';
  });
}
document.querySelectorAll('button.row-head').forEach(btn => {
  btn.addEventListener('click', () => setRow(btn, btn.getAttribute('aria-expanded') !== 'true'));
});
window.addEventListener('resize', syncOpenRows);

applyLang(lang);
langBtn.addEventListener('click', () => {
  lang = (lang === 'ar') ? 'en' : 'ar';
  try { localStorage.setItem('mahmoud-lang', lang); } catch (e) {}
  applyLang(lang);
});
window.addEventListener('load', syncOpenRows);

/* ── reveal on scroll ── */
const io = new IntersectionObserver(entries => {
  for (const en of entries) {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }
}, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

/* ── cursor-follow screenshot peek (fine pointers, motion allowed) ── */
const fine = window.matchMedia('(pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const peek = document.querySelector('.peek');
if (fine && !reduced && peek) {
  const pimg = peek.querySelector('img');
  let tx = 0, ty = 0, x = 0, y = 0;
  document.querySelectorAll('.row-head[data-shot]').forEach(head => {
    head.addEventListener('mouseenter', () => { pimg.src = head.dataset.shot; peek.classList.add('on'); });
    head.addEventListener('mouseleave', () => peek.classList.remove('on'));
    head.addEventListener('mousemove', e => { tx = e.clientX - 150; ty = e.clientY - 100; });
  });
  (function follow(){
    x += (tx - x) * 0.14; y += (ty - y) * 0.14;
    peek.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    requestAnimationFrame(follow);
  })();
}
