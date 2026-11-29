/* ═══ portfolio v6 — i18n (ar/en) · reveal · thread draw ═══ */
const I18N = {
  'skip':        { ar:'تخطَّ إلى الشغل', en:'Skip to work' },
  'mark':        { ar:'م.ع', en:'M.A' },
  'nav.work':    { ar:'الملفات', en:'Files' },
  'nav.about':   { ar:'عني', en:'About' },
  'nav.contact': { ar:'تواصل', en:'Contact' },
  'avail':       { ar:'متاح لمشاريع', en:'Open to projects' },
  'hero.desk':   { ar:'مكتب محلّل المشاكل', en:'the problem-solver desk' },
  'hero.name':   { ar:'محمود عاطف', en:'Mahmoud Atef' },
  'hero.pre':    { ar:'مش مجرد تنفيذ تكت. كل مشروع بيبدأ بـ', en:'Not just closing tickets. Every project starts with' },
  'hero.word':   { ar:'سؤال واحد', en:'one question' },
  'hero.post':   { ar:': «إيه المشكلة الحقيقية؟» — وبعدها بس بييجي الكود.', en:' — "what is the real problem?" The code comes after.' },
  'hero.note':   { ar:'شغل حقيقي، مش قوالب جاهزة ↙', en:'real work, no off-the-shelf templates ↙' },
  'hero.cta1':   { ar:'افتح الملفات ↓', en:'OPEN THE FILES ↓' },
  'hero.cta2':   { ar:'كلمّني واتساب ↗', en:'WHATSAPP ME ↗' },
  'hero.sticky': { ar:'متاح لشغل جديد — ابعتلي «أهلاً»', en:'Open for new work — just say hi' },
  'stat.years':    { ar:'سنين دعم فني ميداني', en:'years of field IT support' },
  'stat.projects': { ar:'مشاريع من الصفر', en:'projects built from scratch' },
  'stat.commit':   { ar:'التزام بالتسليم', en:'delivery commitment' },
  'work.title':  { ar:'ملفات الشغل', en:'The case files' },
  'work.open':   { ar:'افتح الملف', en:'OPEN FILE' },
  'work.yours':    { ar:'مشروعك الجاي؟', en:'Your project next?' },
  'work.yoursCta': { ar:'احكيلي عنه ↗', en:'TELL ME ABOUT IT ↗' },
  'case.label':    { ar:'الملف رقم', en:'FILE NO.' },
  'stamp.shipped': { ar:'تم التسليم ✓', en:'SHIPPED ✓' },
  'stamp.open':    { ar:'لسه فاضي', en:'OPEN SLOT' },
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
  'about.title': { ar:'الملف الشخصي', en:'The profile file' },
  'about.exp': { ar:'سنتان خبرة ميدانية في الدعم الفني', en:'Two years of field experience in IT support' },
  'about.i1': { ar:'استكشاف أعطال', en:'troubleshooting' },
  'about.i3': { ar:'شبكات', en:'networks' },
  'about.i4': { ar:'هاردوير', en:'hardware' },
  'about.solv': { ar:'بفكك كل مشكلة معقدة لخطوات صغيرة قابلة للتنفيذ والقياس، بدل ما أقفز على أول حل يظهر.',
                  en:'I break every complex problem into small steps that can be executed and measured, instead of jumping at the first fix that shows up.' },
  'about.think': { ar:'بتقييم كل قرار من زوايا متعددة قبل ما ألتزم بيه.',
                   en:'I weigh every decision from several angles before committing to it.' },
  'about.extra': { ar:'الدعم الفني علّمني إن المشكلة لازم تتحل كل يوم — والكود بقى أقوى أدواتي.',
                   en:'IT support taught me that problems get solved every day — and code became my strongest tool.' },
  'skills.title': { ar:'عدّة الشغل', en:'Tools of the trade' },
  'skills.ps':  { ar:'حلّ المشاكل', en:'Problem Solving' },
  'skills.web': { ar:'مواقع ويب', en:'Websites' },
  'contact.title': { ar:'نفتح ملف جديد؟', en:'Open a new file?' },
  'contact.big': { ar:'عندك فكرة مشروع؟<br>خلينا نحوّلها لمنتج شغّال.', en:'Got a project idea?<br>Let’s turn it into a working product.' },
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
}

let lang = 'ar';
try { lang = localStorage.getItem('mahmoud-lang') || 'ar'; } catch (e) {}
applyLang(lang);

langBtn.addEventListener('click', () => {
  lang = (lang === 'ar') ? 'en' : 'ar';
  try { localStorage.setItem('mahmoud-lang', lang); } catch (e) {}
  applyLang(lang);
});

/* ── reveal on scroll ── */
const io = new IntersectionObserver(entries => {
  for (const en of entries) {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

/* ── red thread draws while scrolling through the files ── */
const threadPath = document.getElementById('threadPath');
const workSec = document.querySelector('.work');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (threadPath && workSec && !reduced) {
  let tick = false;
  const drawThread = () => {
    tick = false;
    const r = workSec.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height * 0.9)));
    threadPath.style.strokeDashoffset = String(100 * (1 - p));
  };
  const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(drawThread); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  drawThread();
} else if (threadPath) {
  threadPath.style.strokeDashoffset = '0';
}
