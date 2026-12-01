/* ═══ portfolio v12 "craft" — i18n · preloader · WebGL · GSAP/Lenis · cursor · magnetic ═══ */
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
  'work.visit':  { ar:'شوف المشروع لايف', en:'View live' },
  'work.hint':   { ar:'كمّل سكرول — المشاريع بتتحرك بالعرض ←', en:'Keep scrolling — the projects move sideways →' },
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
  'about.p3': { ar:'وعلى مدار الشغل ده بصمّم وبطوّر مواقع ويب كاملة من الفكرة للنشر: واجهات سريعة، متجاوبة، وشكلها يليق بالبراند — زي اللي شايفه هنا بالظبط. سلّمت مواقع لعملاء في مجالات مختلفة: جيم، عيادة أسنان، وتعليم.',
                en:'Along the way I have been designing and building complete websites, from idea to launch: fast, responsive interfaces that do the brand justice — like the one you are looking at. I have shipped sites for clients across fields: a gym, a dental clinic, and education.' },
  'skills.title': { ar:'عدّة الشغل', en:'Toolbox' },
  'skills.ps':  { ar:'حلّ المشاكل', en:'Problem Solving' },
  'skills.web': { ar:'مواقع ويب', en:'Websites' },
  'contact.kicker': { ar:'GET IN TOUCH', en:'GET IN TOUCH' },
  'contact.big': { ar:'عندك فكرة مشروع؟<br>خلينا نحوّلها لمنتج شغّال.', en:'Got a project idea?<br>Let’s turn it into a working product.' },
  'contact.wa': { ar:'واتساب — أسرع رد', en:'WhatsApp — fastest reply' },
  'foot': { ar:'محمود عاطف © 2026 — اتبنى بإتقان', en:'Mahmoud Atef © 2026 — built with care' },
  'foot.en': { ar:'MAHMOUD ATEF · PROBLEM → CODE → SHIP', en:'MAHMOUD ATEF · PROBLEM → CODE → SHIP' },
};

/* ── i18n ── */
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
  if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
}
let lang = 'ar';
try { lang = localStorage.getItem('mahmoud-lang') || 'ar'; } catch (e) {}
applyLang(lang);
langBtn.addEventListener('click', () => {
  lang = (lang === 'ar') ? 'en' : 'ar';
  try { localStorage.setItem('mahmoud-lang', lang); } catch (e) {}
  applyLang(lang);
});

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer:fine)').matches;

/* ── preloader ── */
const loader = document.getElementById('loader');
const loadCount = document.getElementById('loadCount');
let loadPct = 0, pageLoaded = false;
window.addEventListener('load', () => { pageLoaded = true; });
function finishLoading(){
  loader.classList.add('done');
  document.body.classList.add('ready');
  heroIntro();
}
const countTimer = setInterval(() => {
  const target = pageLoaded ? 100 : 88;
  loadPct = Math.min(target, loadPct + Math.max(1, Math.round((target - loadPct) * 0.14)));
  loadCount.textContent = loadPct + '%';
  if (loadPct >= 100) { clearInterval(countTimer); setTimeout(finishLoading, 250); }
}, 40);
setTimeout(() => { clearInterval(countTimer); if (!loader.classList.contains('done')) finishLoading(); }, 4500);

/* ── WebGL shader hero (vanilla, no library) ── */
(function(){
  const canvas = document.getElementById('gl');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl || reduced) { canvas.style.background = 'radial-gradient(900px 480px at 80% 0%, #05966915, transparent 60%), radial-gradient(700px 500px at 10% 30%, #0d948810, transparent 60%), #f3faf6'; return; }
  const vsrc = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const fsrc = [
    'precision highp float;',
    'uniform vec2 u_res;uniform float u_time;uniform vec2 u_mouse;',
    'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}',
    'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7);a*=.5;}return v;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/u_res.xy;',
    ' vec2 p=(gl_FragCoord.xy-.5*u_res)/min(u_res.x,u_res.y);',
    ' p*=1.5;',
    ' vec2 m=(u_mouse-.5)*vec2(u_res.x/u_res.y,1.);',
    ' float t=u_time*.05;',
    ' vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));',
    ' vec2 r=vec2(fbm(p+2.2*q+vec2(1.7,9.2)+.14*t),fbm(p+2.2*q+vec2(8.3,2.8)-.11*t));',
    ' r+=.35*exp(-3.5*length(p-m));',
    ' float f=fbm(p+2.4*r);',
    ' vec3 col=vec3(.953,.98,.965);',
    ' col=mix(col,vec3(.45,.85,.62),smoothstep(.28,.78,f)*.5);',
    ' col=mix(col,vec3(.5,.87,.78),smoothstep(.42,.92,length(q))*.32);',
    ' col=mix(col,vec3(.62,.92,.82),smoothstep(.48,.96,r.x)*.26);',
    ' col=mix(col,vec3(.953,.98,.965),smoothstep(.35,1.05,length(uv-.5)*1.15));',
    ' gl_FragColor=vec4(col,1.);}'
  ].join('\n');
  function sh(type, src){ const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vsrc));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fsrc));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.style.background = '#f7f8fa'; return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  let mx = .5, my = .5, tmx = .5, tmy = .5;
  window.addEventListener('mousemove', e => { tmx = e.clientX / innerWidth; tmy = 1 - e.clientY / innerHeight; }, { passive: true });
  function resize(){
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);
  let visible = true;
  new IntersectionObserver(en => { visible = en[0].isIntersecting; }).observe(canvas);
  const t0 = performance.now();
  (function frame(){
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - t0) / 1000);
    gl.uniform2f(uMouse, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  })();
})();

/* ── hero intro (GSAP if present) ── */
function heroIntro(){
  if (!window.gsap || reduced) return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.hero .li', { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.14 }, 0.1)
    .fromTo('.hero-pill', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7 }, 0.15)
    .fromTo('.hero-sub', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7 }, 0.5)
    .fromTo('.hero-cta', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7 }, 0.65)
    .fromTo('.hero-stats', { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7 }, 0.8);
}

/* ── GSAP + Lenis + ScrollTrigger ── */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (window.Lenis && finePointer) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -20 }); }
      });
    });
  }

  /* scroll progress bar */
  const prog = document.getElementById('progress');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => { prog.style.width = (self.progress * 100) + '%'; } });

  /* pinned horizontal work (desktop) */
  ScrollTrigger.matchMedia({
    '(min-width: 860px)': function(){
      const track = document.getElementById('htrack');
      const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 60);
      gsap.to(track, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: '#hscroll', pin: true, scrub: 1,
          start: 'top top', end: () => '+=' + getDist(),
          invalidateOnRefresh: true, anticipatePin: 1
        }
      });
    }
  });

  /* reveals */
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.fromTo(el, { y: 44, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: .9, ease: 'power3.out',
      delay: (parseFloat(getComputedStyle(el).getPropertyValue('--i')) || 0) * 0.09,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
} else {
  document.querySelectorAll('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
}

/* ── magnetic buttons ── */
if (finePointer && !reduced) {
  document.querySelectorAll('.mag').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = 'translate(' + x * 0.22 + 'px,' + y * 0.32 + 'px)';
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ── custom cursor ── */
if (finePointer && !reduced) {
  const dot = document.querySelector('.cur-dot');
  const ring = document.querySelector('.cur-ring');
  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function loop(){
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('big'));
    el.addEventListener('mouseleave', () => ring.classList.remove('big'));
  });
}

/* ── nav shadow ── */
const navfloat = document.getElementById('navfloat');
function onScroll(){ navfloat.classList.toggle('scrolled', window.scrollY > 24); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
