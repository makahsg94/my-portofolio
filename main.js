/* THE CASE BOARD — main.js
   i18n (ar/en) · threads · pin-drag · reveal & stamps */

/* ─────────── i18n ─────────── */
const I18N = {
  'head.tape':   { ar:'بورتفوليو', en:'PORTFOLIO' },
  'head.hint':   { ar:'امسك الدبوس واسحب أي كارت', en:'GRAB A PIN · DRAG ANY CARD' },
  'hero.name':   { ar:'محمود عاطف', en:'Mahmoud Atef' },
  'hero.tagline':{ ar:'مش مجرد تنفيذ تكت. كل مشروع بيبدأ بسؤال واحد: «إيه المشكلة الحقيقية؟» — وبعدها بس بييجي الكود.',
                   en:'Not just executing tech. Every project starts with one question: “what is the real problem?” — only then comes the code.' },
  'hero.btn1':   { ar:'شوف المشاريع ↓', en:'SEE THE PROJECTS ↓' },
  'hero.btn2':   { ar:'ابدأ مشروعك ↗', en:'START A PROJECT ↗' },
  'hero.stamp':  { ar:'متاح لمشاريع جديدة', en:'OPEN FOR NEW PROJECTS' },
  'stat.years':  { ar:'سنتان دعم فني', en:'2 YEARS IT SUPPORT' },
  'stat.projects': { ar:'مشاريع وتجارب من الصفر', en:'PROJECTS & EXPERIMENTS FROM SCRATCH' },
  'stat.commit': { ar:'التزام بالتسليم', en:'SHIPS ON TIME' },
  'rcpt.exp':    { ar:'خبرة ميدانية: سنتان', en:'FIELD EXPERIENCE: 2 YEARS' },
  'rcpt.i1':     { ar:'استكشاف أعطال', en:'Troubleshooting' },
  'rcpt.i2':     { ar:'ويندوز', en:'Windows' },
  'rcpt.i3':     { ar:'شبكات', en:'Networks' },
  'rcpt.i4':     { ar:'هاردوير', en:'Hardware' },
  'rcpt.keep':   { ar:'احتفظ بالتيكيت', en:'KEEP THIS TICKET' },
  'about.label': { ar:'عني بالمختصر', en:'the short version' },
  'about.solv':  { ar:'بفكك كل مشكلة معقدة لخطوات صغيرة قابلة للتنفيذ والقياس، بدل ما أقفز على أول حل يظهر.',
                   en:'I break complex problems into small, doable, measurable steps — instead of jumping on the first solution that shows up.' },
  'about.think': { ar:'بتقييم كل قرار من زوايا متعددة قبل ما ألتزم بيه.',
                   en:'Every decision gets weighed from more than one angle before I commit to it.' },
  'about.extra': { ar:'الشغل في الدعم الفني علّمني إن المشكلة لازم تتحل كل يوم — والكود بقى أقوى أدواتي في ده.',
                   en:'IT support taught me problems must be solved daily — code just became my sharpest tool for it.' },
  'skills.label':{ ar:'الأدوات اللي بشتغل بيها', en:'the tools I work with' },
  'cases.label': { ar:'القضايا المحلولة', en:'cases solved' },
  'cases.live':  { ar:'زيارة الموقع', en:'VISIT' },
  'cases.p1.title': { ar:'منصة كوتش لغة إنجليزية', en:'English Coaching Platform' },
  'cases.p1.b1': { ar:'موقع تعليمي كامل لمدرّب معتمد من Cambridge DELTA وكورسات لطلاب من 8 دول',
                   en:'Full learning site for a Cambridge DELTA certified coach with students from 8 countries' },
  'cases.p1.b2': { ar:'واجهة عربي / إنجليزي قابلة للتبديل', en:'Bilingual AR / EN interface with one toggle' },
  'cases.p1.b3': { ar:'نظام باقات A1→B2 بأسعار وتفاصيل ديناميكية', en:'Dynamic A1→B2 pricing plans' },
  'cases.p1.b4': { ar:'شهادات ونتائج طلاب حقيقية + حجز حصة عبر واتساب', en:'Real student results & certificates + WhatsApp booking' },
  'cases.p1.b5': { ar:'منشور وشغّال على Cloudflare Workers', en:'Live on Cloudflare Workers' },
  'cases.p2.title': { ar:'موقع مدرّب IELTS — أحمد مسعود', en:'IELTS Coach Site — Ahmed Massoud' },
  'cases.p2.b1': { ar:'موقع مدرّب IELTS معتمد: Academic و General Training + تدريب محادثة وكتابة',
                   en:'Full site for a certified IELTS coach: Academic & General Training, plus speaking and writing' },
  'cases.p2.b2': { ar:'أقسام Home · About · IELTS · Programs · Results · Resources · Contact',
                   en:'Sections: Home · About · IELTS · Programs · Results · Resources · Contact' },
  'cases.p2.b3': { ar:'تبويبات تفاعلية للمهارات الأربع + باني خطة دراسية مخصصة',
                   en:'Interactive tabs for all four skills + a custom study-plan builder' },
  'cases.p2.b4': { ar:'قسم نتائج طلاب حقيقي: Overall 7.0 / 7.5 مع لقطات شهادة رسمية',
                   en:'Real student results: Overall 7.0 / 7.5 with official certificate snapshots' },
  'cases.p2.b5': { ar:'مكتبة موارد (IELTS · Grammar · Vocabulary · Speaking) + حجز واتساب ونموذج تواصل',
                   en:'Resource hub (IELTS · Grammar · Vocabulary · Speaking) + WhatsApp booking and contact form' },
  'cases.p2.b6': { ar:'تصميم داكن تحريري + SEO بـ JSON-LD، ومنشور على Cloudflare Pages',
                   en:'Dark editorial design + JSON-LD SEO, deployed on Cloudflare Pages' },
  'cases.p3.title': { ar:'رفيق كورس Speakout A2', en:'Speakout A2 Course Companion' },
  'cases.p3.b1': { ar:'رفيق دراسي لكورس Speakout A2 — النسخة الثالثة (Pearson / BBC Studios)',
                   en:'Study companion for the Speakout A2 course, 3rd Edition (Pearson / BBC Studios)' },
  'cases.p3.b2': { ar:'كل وحدة مقسّمة: Grammar · Vocabulary · Pronunciation · Skills مع صوت',
                   en:'Every unit split into grammar, vocabulary, pronunciation and skills — with audio' },
  'cases.p3.b3': { ar:'تمارين واختبارات بتصحيح فوري + حفظ التقدّم والسلاسل في المتصفح',
                   en:'Exercises and quizzes with instant scoring, plus progress and streaks saved locally' },
  'cases.p3.b4': { ar:'قسم مراجعة شامل للكورس كله + لوحة متابعة يومية',
                   en:'Full course-review section and a daily progress dashboard' },
  'cases.p3.b5': { ar:'تصدير ومشاركة بطاقة إنجاز صورة PNG + وضع ليلي ودعم RTL',
                   en:'Export and share a progress card as a PNG, dark mode and RTL support' },
  'cases.p3.b6': { ar:'تطبيق React + Tailwind ثابت على Cloudflare Pages — سريع وبلا سيرفر',
                   en:'Static React + Tailwind app on Cloudflare Pages — fast and serverless' },
  'cases.p4.title': { ar:'موقع جيم Pharaohs GYM', en:'Pharaohs GYM Website' },
  'cases.p4.b1': { ar:'موقع كامل لجيم محلي بفرعين في كفر الدوار: أقسام وبرامج واشتراكات ومواعيد',
                   en:'Full site for a local gym with two branches: sections, programs, memberships and hours' },
  'cases.p4.b2': { ar:'بيانات حقيقية من صفحة الجيم: الفروع ورقم التليفون ومواعيد العمل 8ص – 1ص',
                   en:'Real facts from the gym\u2019s page: branches, phone and 8 AM to 1 AM hours' },
  'cases.p4.b3': { ar:'حجز مباشر عبر واتساب + أقسام رجالي ونسائي وأطفال',
                   en:'Direct WhatsApp booking, with men, women and kids sections' },
  'cases.p4.b4': { ar:'تصميم فرعوني داكن مخصوص على هوية الجيم',
                   en:'Custom dark pharaonic design built on the gym\u2019s identity' },
  'cases.p4.b5': { ar:'منشور على Cloudflare Pages', en:'Live on Cloudflare Pages' },
  'cases.p5.title': { ar:'موقع مركز كيور للأسنان — العجمي', en:'Cure Dental Center Site — Agami' },
  'cases.p5.b1': { ar:'موقع كامل لمركز أسنان في العجمي، إسكندرية: تقويم وزراعة وتجميل ورعاية أطفال',
                   en:'Full site for a dental clinic in Agami, Alexandria: orthodontics, implants, cosmetics and kids care' },
  'cases.p5.b2': { ar:'سيستم حجز مواعيد لكل الخدمات — كبار وأطفال — برسالة واتساب جاهزة',
                   en:'Appointment booking for every service, adults and kids, via a prefilled WhatsApp message' },
  'cases.p5.b3': { ar:'أقسام الخدمات والأسئلة الشائعة وعيادة الأطفال وتواصل مع المركز',
                   en:'Services, FAQ, kids clinic and contact sections' },
  'cases.p5.b4': { ar:'تصميم فاتح مميز بألوان هوية العيادة، بعيد عن شكل القوالب الجاهزة',
                   en:'Distinctive light design in the clinic\u2019s brand colors, no template look' },
  'cases.p5.b5': { ar:'منشور على Cloudflare Pages', en:'Live on Cloudflare Pages' },
  'cases.p1.alt': { ar:'لقطة من موقع منصة كوتش اللغة الإنجليزية', en:'Screenshot of the English coaching platform' },
  'cases.p2.alt': { ar:'لقطة من موقع مدرّب IELTS أحمد مسعود', en:'Screenshot of the Ahmed Massoud IELTS coach site' },
  'cases.p3.alt': { ar:'لقطة من تطبيق رفيق كورس Speakout A2', en:'Screenshot of the Speakout A2 course companion app' },
  'cases.p4.alt': { ar:'لقطة من موقع جيم Pharaohs GYM', en:'Screenshot of the Pharaohs GYM website' },
  'cases.p5.alt': { ar:'لقطة من موقع مركز كيور للأسنان', en:'Screenshot of the Cure Dental Center website' },
  'cases.stamp': { ar:'تم الحل', en:'CASE CLOSED' },
  'cases.s4':    { ar:'قريبًا', en:'coming soon' },
  'cases.s5':    { ar:' مشروعك؟', en:'yours?' },
  'cases.s5btn': { ar:'اقترح مشروعك ↗', en:'SUGGEST YOUR PROJECT ↗' },
  'cases.slot':  { ar:'هنا هيتثبّت مشروع جديد', en:'a new project gets pinned here' },
  'contact.label': { ar:'قول أهو', en:'say hi' },
  'contact.mail':  { ar:'ابعتلي إيميل على', en:'drop me an email at' },
  'contact.wa':    { ar:'واتساب — أسرع رد', en:'WhatsApp — fastest reply' },
  'contact.cta':   { ar:'جاهز نشتغل على مشروعك؟ ابعتلي تفاصيل الفكرة، ونشوف مع بعض إزاي تتحول لمنتج شغّال.',
                     en:'Ready to build your project? Send me the idea — let us figure out how it becomes a working product.' },
  'contact.btn':   { ar:'ابدأ الحوار ↗', en:'SAY HI ↗' },
  'foot.tape':   { ar:'محمود عاطف · لوحة القضايا · © 2026 — مشكلة ← كود ← تسليم',
                   en:'Mahmoud Atef · The Case Board · © 2026 — problem → code → ship' },
};

const board    = document.getElementById('board');
const threads  = document.getElementById('threads');
const langBtn  = document.getElementById('langToggle');

function applyLang(lang){
  document.body.className = 'lang-' + lang;
  document.documentElement.lang  = lang;
  document.documentElement.dir   = (lang === 'ar') ? 'rtl' : 'ltr';
  langBtn.textContent = (lang === 'ar') ? 'EN' : 'ع';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const entry = I18N[el.getAttribute('data-i18n')];
    if (entry && entry[lang] != null) el.textContent = entry[lang];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const entry = I18N[el.getAttribute('data-i18n-alt')];
    if (entry && entry[lang] != null) el.setAttribute('alt', entry[lang]);
  });
  langBtn.setAttribute('aria-pressed', String(lang === 'en'));
  requestAnimationFrame(drawThreads);
}

let lang = 'ar';
try { lang = localStorage.getItem('mahmoud-lang') || 'ar'; } catch (e) {}
applyLang(lang);

langBtn.addEventListener('click', () => {
  lang = (lang === 'ar') ? 'en' : 'ar';
  try { localStorage.setItem('mahmoud-lang', lang); } catch (e) {}
  applyLang(lang);
  setTimeout(drawThreads, 120);
  setTimeout(drawThreads, 450);
});

/* ─────────── threads (yarn between pins) ─────────── */
const THREADS = [
  { from:'pin-solv',  to:'pin-receipt', color:'#c0392b' },
  { from:'pin-react', to:'pin-proj1',   color:'#c0392b' },
  { from:'pin-cf',    to:'pin-live',    color:'#2f8f83' },
  { from:'pin-web',   to:'pin-proj2',   color:'#c0392b' },
  { from:'pin-node',  to:'pin-proj3',   color:'#c0392b' },
  { from:'pin-sql',   to:'pin-live2',   color:'#2f8f83' },
  { from:'pin-api',   to:'pin-live3',   color:'#2f8f83' },
];

function drawThreads(){
  if (!board || !threads) return;
  const b = board.getBoundingClientRect();
  threads.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
  threads.setAttribute('width',  b.width);
  threads.setAttribute('height', b.height);
  let svg = '';
  for (const t of THREADS){
    const a = document.getElementById(t.from);
    const c = document.getElementById(t.to);
    if (!a || !c) continue;
    const ra = a.getBoundingClientRect(), rc = c.getBoundingClientRect();
    const x1 = ra.left - b.left + ra.width  / 2;
    const y1 = ra.top  - b.top  + ra.height / 2;
    const x2 = rc.left - b.left + rc.width  / 2;
    const y2 = rc.top  - b.top  + rc.height / 2;
    const dx = x2 - x1;
    const sag = Math.hypot(dx, y2 - y1) * 0.16 + 16;
    const wob = dx * 0.09;
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + wob).toFixed(1)} ${(y1 + sag).toFixed(1)}, ${(x2 - wob).toFixed(1)} ${(y2 + sag).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    const dark = t.color === '#c0392b' ? '#8e261a' : '#1c5a51';
    svg += `<path d="${d}" fill="none" stroke="${dark}" stroke-width="3.4" stroke-linecap="round" opacity=".22" transform="translate(0,1.6)"/>`;
    svg += `<path d="${d}" fill="none" stroke="${t.color}" stroke-width="2.8" stroke-linecap="round" opacity=".85"/>`;
    svg += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.5" fill="${t.color}" opacity=".9"/>`;
    svg += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${t.color}" opacity=".9"/>`;
  }
  threads.innerHTML = svg;
}

/* ─────────── pin drag ─────────── */
document.querySelectorAll('[data-pin]').forEach(pin => {
  const card = pin.parentElement;
  if (!card) return;

  function rotOf(el){
    const v = getComputedStyle(el).getPropertyValue('--rot').trim();
    const n = parseFloat(v);
    return isNaN(n) ? 0 : n;
  }

  pin.addEventListener('pointerdown', e => {
    e.preventDefault();
    const rect = card.getBoundingClientRect();
    const startX = e.clientX, startY = e.clientY;
    const baseLeft = rect.left, baseTop = rect.top;
    const rot = rotOf(card);
    card.classList.add('dragging');
    document.body.classList.add('dragging-active');

    function onMove(ev){
      let nx = baseLeft + (ev.clientX - startX);
      let ny = baseTop  + (ev.clientY - startY);
      const br = board.getBoundingClientRect();
      const m = 6;
      nx = Math.min(Math.max(nx, br.left + m), br.right  - rect.width  - m);
      ny = Math.min(Math.max(ny, br.top  + m), br.bottom - rect.height - m);
      const dx = nx - baseLeft, dy = ny - baseTop;
      card.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rot}deg)`;
      drawThreads();
    }
    function onUp(){
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      card.classList.remove('dragging');
      document.body.classList.remove('dragging-active');
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  });

  card.addEventListener('dblclick', () => {
    const rot = rotOf(card);
    card.style.transition = 'transform .45s ease';
    card.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => { card.style.transition = ''; card.style.transform = ''; drawThreads(); }, 460);
  });
});

/* ─────────── reveal + stamps ─────────── */
const io = new IntersectionObserver(entries => {
  for (const en of entries){
    if (!en.isIntersecting) continue;
    en.target.classList.add('revealed');
    requestAnimationFrame(drawThreads);
    io.unobserve(en.target);
  }
}, { threshold: .15, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

const so = new IntersectionObserver(entries => {
  for (const en of entries){
    if (!en.isIntersecting) continue;
    en.target.classList.add('stamped');
    so.unobserve(en.target);
  }
}, { threshold: .4 });
document.querySelectorAll('[data-stamp]').forEach(el => so.observe(el));

/* ─────────── redraw hooks ─────────── */
let rt;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(drawThreads, 120);
});
if ('ResizeObserver' in window) new ResizeObserver(() => drawThreads()).observe(board);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(drawThreads, 60));
window.addEventListener('load', () => { drawThreads(); setTimeout(drawThreads, 400); });
drawThreads();
