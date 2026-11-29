/* ═══ portfolio v11 "motion" — i18n · reveal · nav · cursor · live preview ═══ */
const I18N = {
  'skip':        { ar:'تخطَّ إلى المشاريع', en:'Skip to work' },
  'brand':       { ar:'محمود عاطف', en:'Mahmoud Atef' },
  'nav.work':    { ar:'المشاريع', en:'Work' },
  'nav.process': { ar:'طريقة الشغل', en:'Process' },
  'nav.about':   { ar:'عني', en:'About' },
  'nav.cta':     { ar:'تواصل معايا', en:'Get in touch' },
  'hero.pill':   { ar:'متاح لمشاريع جديدة', en:'Available for new projects' },
  'hero.h1a':    { ar:'ببني مواقع ومنتجات ويب', en:'I build websites and web products' },
  'hero.h1b':    { ar:'تحل مشاكل حقيقية.', en:'that solve real problems.' },
  'hero.sub':    { ar:'أنا محمود عاطف، مطوّر ويب. خلفيتي دعم فني ميداني — يعني بفهم المشكلة من أول مرة، وبسلّم شغل سريع ومتقَن من الفكرة للنشر.',
                   en:'I’m Mahmoud Atef, a web developer. My background is field IT support — so I get the real problem first, and ship fast, polished work from idea to launch.' },
  'hero.cta1':   { ar:'شوف المشاريع', en:'See the work' },
  'hero.cta2':   { ar:'كلمّني واتساب', en:'WhatsApp me' },
  'stat.years':    { ar:'سنين خبرة', en:'years of experience' },
  'stat.projects': { ar:'مشاريع مسلّمة', en:'projects shipped' },
  'stat.countries':{ ar:'دول وصلها الشغل', en:'countries reached' },
  'stat.commit':   { ar:'تسليم في المعاد', en:'on-time delivery' },
  'work.kicker': { ar:'SELECTED WORK', en:'SELECTED WORK' },
  'work.title':  { ar:'مشاريع مختارة', en:'Selected work' },
  'work.sub':    { ar:'شغل حقيقي لعملاء حقيقيين — نتائج ممكن تتقاس.', en:'Real work for real clients — results you can measure.' },
  'work.visit':  { ar:'زيارة الموقع', en:'Visit site' },
  'work.hint':   { ar:'مرّر على أي مشروع لتشوف معاينة حية ↖', en:'Hover any project for a live preview ↗' },
  'strip':       { ar:'من الفكرة للنشر · مواقع سريعة · نتائج حقيقية · SEO مظبوط ·', en:'IDEA TO LAUNCH · FAST SITES · REAL RESULTS · SOLID SEO ·' },
  'work.yours':    { ar:'مشروعك الجاي؟', en:'Your project next?' },
  'work.yoursSub': { ar:'احكيلي عن الفكرة، وأنا أظبط الباقي.', en:'Tell me the idea — I’ll handle the rest.' },
  'work.yoursCta': { ar:'ابدأ المحادثة ↗', en:'Start the conversation ↗' },
  'p1.title': { ar:'منصة كوتش لغة إنجليزية', en:'English Coaching Platform' },
  'p1.b1': { ar:'موقع تعليمي كامل لمدرّب معتمد من Cambridge DELTA وكورسات لطلاب من 8 دول',
             en:'Full learning site for a Cambridge DELTA-certified trainer, with courses for students from 8 countries' },
  'p1.b2': { ar:'باقات A1←B2 ديناميكية + شهادات ونتائج طلاب حقيقية + حجز حصة عبر واتساب',
             en:'Dynamic A1-B2 plans, real student results and certificates, WhatsApp class booking' },
  'p1.alt': { ar:'لقطة من موقع منصة كوتش اللغة الإنجليزية', en:'Screenshot of the English coaching platform' },
  'p2.title': { ar:'موقع مدرّب IELTS — أحمد مسعود', en:'IELTS Coach Site — Ahmed Massoud' },
  'p2.b1': { ar:'Academic و General Training + تدريب محادثة وكتابة، بتبويبات تفاعلية للمهارات الأربع',
             en:'Academic and General Training plus speaking and writing, with interactive tabs for the four skills' },
  'p2.b2': { ar:'قسم نتائج طلاب حقيقي: Overall 7.0 / 7.5 مع لقطات شهادة رسمية',
             en:'Real student results section: Overall 7.0 / 7.5 with official certificate shots' },
  'p2.alt': { ar:'لقطة من موقع مدرّب IELTS أحمد مسعود', en:'Screenshot of the Ahmed Massoud IELTS coach site' },
  'p3.title': { ar:'رفيق كورس Speakout A2', en:'Speakout A2 Course Companion' },
  'p3.b1': { ar:'كل وحدة مقسّمة: Grammar · Vocabulary · Pronunciation · Skills مع صوت',
             en:'Every unit split into Grammar, Vocabulary, Pronunciation and Skills with audio' },
  'p3.b2': { ar:'تمارين واختبارات بتصحيح فوري + حفظ التقدّم والسلاسل في المتصفح',
             en:'Instant-graded exercises and quizzes, progress and streaks saved in the browser' },
  'p3.alt': { ar:'لقطة من تطبيق رفيق كورس Speakout A2', en:'Screenshot of the Speakout A2 course companion app' },
  'p4.title': { ar:'موقع جيم Pharaohs GYM', en:'Pharaohs GYM Website' },
  'p4.b1': { ar:'موقع كامل لجيم محلي بفرعين في كفر الدوار: أقسام وبرامج واشتراكات ومواعيد',
             en:'Full site for a local gym with two branches: sections, programs, memberships and hours' },
  'p4.b2': { ar:'حجز مباشر عبر واتساب + بيانات حقيقية: الفروع والتليفون ومواعيد العمل 8ص – 1ص',
             en:'Direct WhatsApp booking plus real data: branches, phone and 8 AM to 1 AM hours' },
  'p4.alt': { ar:'لقطة من موقع جيم Pharaohs GYM', en:'Screenshot of the Pharaohs GYM website' },
  'p5.title': { ar:'موقع مركز كيور للأسنان — العجمي', en:'Cure Dental Center Site — Agami' },
  'p5.b1': { ar:'موقع كامل لمركز أسنان في العجمي، إسكندرية: تقويم وزراعة وتجميل ورعاية أطفال',
             en:'Full site for a dental clinic in Agami, Alexandria: orthodontics, implants, cosmetics and kids care' },
  'p5.b2': { ar:'سيستم حجز مواعيد لكل الخدمات — كبار وأطفال — برسالة واتساب جاهزة',
             en:'Appointment booking for every service, adults and kids, via a prefilled WhatsApp message' },
  'p5.alt': { ar:'لقطة من موقع مركز كيور للأسنان', en:'Screenshot of the Cure Dental Center website' },
  'process.kicker': { ar:'HOW I WORK', en:'HOW I WORK' },
  'process.title':  { ar:'طريقة الشغل', en:'How I work' },
  'pr1.t': { ar:'نفهم المشكلة', en:'Understand the problem' },
  'pr1.d': { ar:'قبل أي كود، بنتكلم عن الهدف والجمهور وإيه اللي لازم يتقاس. السؤال الأول دايمًا: «إيه المشكلة الحقيقية؟»',
             en:'Before any code, we talk goals, audience and what should be measured. The first question is always: what is the real problem?' },
  'pr2.t': { ar:'نبني ونتابع', en:'Build and review' },
  'pr2.d': { ar:'تصميم وتطوير بخطوات واضحة، ورابط معاينة بتشوفه أول بأول — مفيش مفاجآت في التسليم.',
             en:'Design and development in clear steps, with a preview link you follow along — no surprises at delivery.' },
  'pr3.t': { ar:'نسلّم وندعم', en:'Ship and support' },
  'pr3.d': { ar:'تسليم كامل في المعاد: موقع سريع، SEO مظبوط، ودعم بعد النشر لو احتجت أي تعديل.',
             en:'Full on-time delivery: a fast site, solid SEO, and support after launch whenever you need a change.' },
  'about.kicker': { ar:'ABOUT', en:'ABOUT' },
  'about.title': { ar:'عني بالمختصر', en:'About, briefly' },
  'about.p1': { ar:'سنتان خبرة ميدانية في الدعم الفني: استكشاف أعطال، ويندوز، شبكات، هاردوير. الشغل ده علّمني إن المشكلة لازم تتحل كل يوم — والكود بقى أقوى أدواتي.',
                en:'Two years of field IT support: troubleshooting, Windows, networks, hardware. That job taught me problems get solved every day — and code became my strongest tool.' },
  'about.p2': { ar:'بفكك كل مشكلة معقدة لخطوات صغيرة قابلة للتنفيذ والقياس، وبتقييم كل قرار من زوايا متعددة قبل ما ألتزم بيه.',
                en:'I break every complex problem into small, measurable steps, and weigh each decision from several angles before committing.' },
  'skills.title': { ar:'عدّة الشغل', en:'Toolbox' },
  'skills.ps':  { ar:'حلّ المشاكل', en:'Problem Solving' },
  'skills.web': { ar:'مواقع ويب', en:'Websites' },
  'contact.kicker': { ar:'GET IN TOUCH', en:'GET IN TOUCH' },
  'contact.big': { ar:'عندك فكرة مشروع؟<br>خلينا نحوّلها لمنتج شغّال.', en:'Got a project idea?<br>Let’s turn it into a working product.' },
  'contact.wa': { ar:'واتساب — أسرع رد', en:'WhatsApp — fastest reply' },
  'foot': { ar:'محمود عاطف © 2026 — اتبنى بإتقان', en:'Mahmoud Atef © 2026 — built with care' },
  'foot.en': { ar:'MAHMOUD ATEF · PROBLEM → CODE → SHIP', en:'MAHMOUD ATEF · PROBLEM → CODE → SHIP' },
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
}, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

/* ── floating nav: shadow on scroll ── */
const navfloat = document.getElementById('navfloat');
function onScroll(){ navfloat.classList.toggle('scrolled', window.scrollY > 24); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── custom cursor + live hover preview (fine pointers only) ── */
if (window.matchMedia('(pointer:fine)').matches) {
  const dot = document.querySelector('.cur-dot');
  const ring = document.querySelector('.cur-ring');
  const pview = document.getElementById('pview');
  const pviewImg = document.getElementById('pviewImg');
  const pviewUrl = document.getElementById('pviewUrl');
  let mx = -100, my = -100, rx = -100, ry = -100, px = 0, py = 0;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function loop(){
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    px += (mx - px) * 0.12;
    py += (my - py) * 0.12;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    pview.style.transform = 'translate(' + (px + 28) + 'px,' + (py - 40) + 'px)' + (pview.classList.contains('show') ? ' scale(1)' : ' scale(.85)');
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('big'));
    el.addEventListener('mouseleave', () => ring.classList.remove('big'));
  });
  document.querySelectorAll('.prow[data-preview]').forEach(row => {
    row.addEventListener('pointerenter', () => {
      pviewImg.src = row.getAttribute('data-preview');
      pviewUrl.textContent = row.getAttribute('data-site');
      pview.classList.add('show');
    });
    row.addEventListener('pointerleave', () => pview.classList.remove('show'));
  });
}
