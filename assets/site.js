/* ---- CONFIG: empty values hide their buttons ---- */
const CONFIG = {
  name: { ar: 'عصام الشاعر', en: 'Essam AlShaaer' },
  whatsapp: '',            // e.g. '9665XXXXXXXX' (digits only)
  email: '',               // e.g. 'name@example.com'
  phone: '',
  linkedin: 'https://www.linkedin.com/in/essamalshaaer/',
  activity: 'https://www.linkedin.com/in/essamalshaaer/recent-activity/all/',
  BASE_URL: 'https://nouraldeentofi.github.io/essam-alshaaer/',
  MAKER: 'https://nouraldeentofi.com'
};
const WA_TEXT = {
  ar: 'مرحبًا أستاذ عصام، اطلعت على موقعك وأود التواصل معك.',
  en: 'Hello Mr. Essam, I visited your website and would like to get in touch.'
};
const META = {
  ar: { title: 'عصام الشاعر · حوكمة الشركات ومأسسة الشركات العائلية' },
  en: { title: 'Essam AlShaaer · Corporate Governance & Family Business Institutionalization',
        desc: 'Essam AlShaaer: 20+ years in Saudi Arabia in corporate governance, executive operations and family business institutionalization, working with Boards, Chairmen and CEOs. Al Khobar.' }
};
/* English copy (Arabic lives in index.html) */
const EN = {
  skip: 'Skip to content', mailLabel: 'Email', navLabel: 'Sections', idxLabel: 'Page index',
  nTop: 'Top', nPr: 'Principles', nJr: 'Career', nIn: 'Insights', nCt: 'Contact', name: 'Essam AlShaaer',
  hk: 'Corporate governance · Family business institutionalization',
  ht: 'Turning family businesses into institutions that outlast their founders',
  hs: '20+ years in Saudi Arabia, working alongside Boards, Chairmen and CEOs.',
  hc1: 'Start a conversation on LinkedIn', hc2: 'Walk through the four phases',
  loc: 'Al Khobar, Eastern Province', alt: 'Essam AlShaaer in a dark navy suit, arms crossed',
  hb: 'Boards & Audit Committees',
  i1: 'Al-Rajhi Group', i2: 'Future Investment', i3: 'Al Abdulkarim Tower', i4: 'Al Abdulkarim Holding',
  prT: 'Three principles I lead by',
  prL: 'Transforming family businesses and holding groups takes a rare blend of governance discipline, operational agility and hands-on execution, most of all at the pivotal moments of restructuring and institutionalization.',
  p1t: 'From boardroom to execution', p1d: 'Connecting boardroom strategy with disciplined execution on the ground.',
  p2t: 'Governance without bureaucracy', p2d: 'Strong governance and a clear delegation of authority, without weighing the organization down.',
  p3t: 'Systems that outlast individuals', p3d: 'Resilient operating systems that keep working, whoever holds the role.',
  foT: 'Core focus', fo1: 'Executive operations', fo2: 'Corporate governance & DoA', fo3: 'Organizational transformation',
  fo4: 'Financial restructuring execution', fo5: 'Family business institutionalization',
  jrT: 'Four phases of organizational maturity',
  jrL: 'Over 20 years in Saudi Arabia, one philosophy carried me through four distinct phases: from institutional foundations to financial reorganization.',
  ryd: 'Riyadh', dmm: 'Dammam',
  c1t: 'Institutional foundation & governance', c1o: 'Mohammed Abdul Aziz Al Rajhi Group',
  c1x: 'Thirteen years, progressing from working alongside senior family leadership to architecting the governance frameworks, through a major institutional transformation.',
  c1f1: 'Architected corporate governance frameworks', c1f2: 'Managed 10+ Boards and Audit Committees',
  c1f3: 'Established and ran private investment entities', c1c: 'Boards & Audit Committees',
  c2t: 'Structural & governance refinement', c2o: 'Future Investment',
  c2x: 'At an Awqaf-sector investment organization, the work moved from building governance to refining it and designing structures.',
  c2f1: 'Institutional design methodologies', c2f2: 'Organizational structuring and governance frameworks',
  c2f3: 'Set up a new Awqaf organization and represented it at the 3rd Endowment Forum, 2016',
  c2g: 'Institutional design', c2c: 'in the Awqaf sector',
  c3t: 'Operational & commercial leadership', c3o: 'Al Abdulkarim Tower',
  c3x: 'Readiness and facilities set-up of the tallest tower in Dammam as the Group’s headquarters: about 150 m high, with 57,280 m² built-up.',
  c3f1: 'Lifted occupancy from 81% to 92%', c3f2: 'Secured multi-million SAR lease agreements',
  c3f3: 'Organized Aramco’s Tanajib Project event', c3c: 'Occupancy, up from 81%',
  c4t: 'Financial reorganization & turnaround', c4o: 'Al Abdulkarim Holding Company',
  c4x: 'Corporate operations and restructuring through Financial Reorganization Procedures (FRP), with executive dashboards and AI-enabled workflows.',
  c4f1: 'Multi-million SAR in recurring annual savings', c4f2: 'Liquidity unlocked through asset rationalization',
  c4f3: 'Audited 18+ commercial registrations and 24+ regulatory licenses', c4c: 'Departmental overhead',
  inT: 'Putting the house in order',
  inL: 'Where I publish my writing on family business, governance and leadership, in Arabic and English.',
  a1m: 'Leadership · in Arabic', a1s: '3,874 reactions · 1,534 reposts', a1k: 'Read the discussion on LinkedIn',
  a2m: 'Family business · in English', a2k: 'Read the post on LinkedIn',
  a3m: 'Articles · Arabic & English', a3t: 'Long-form articles will be published here',
  a3x: 'On institutionalizing family businesses, governing them well, and managing through restructuring.',
  a3s: 'Until then, I post on LinkedIn', a3k: 'Follow my posts on LinkedIn',
  ctT: 'Write to me', ctS: 'To Chairmen, CEOs and family-business owners,',
  ctB: 'I partner with Boards, Chairmen and CEOs across Saudi Arabia to turn operational complexity into clarity, accountability and sustainable growth. If your organization is going through restructuring or institutionalization, I would be glad to talk.',
  ctC: 'Message me on LinkedIn', ctW: 'Message on WhatsApp', ctE: 'Send an email',
  ftR: 'Corporate governance & family business institutionalization · Al Khobar',
  credit: 'Designed &amp; built by <a data-maker target="_blank" rel="noopener">Nour Aldeen Tofi</a>'
};

(() => {
  const html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

  /* ---- contacts from CONFIG ---- */
  function applyConfig() {
    const l = html.lang;
    $$('[data-contact]').forEach(a => {
      const k = a.dataset.contact, v = CONFIG[k];
      a.hidden = !v;
      if (!v) return;
      if (k === 'whatsapp') a.href = `https://wa.me/${v.replace(/\D/g, '')}?text=${encodeURIComponent(WA_TEXT[l])}`;
      else if (k === 'email') { a.href = 'mailto:' + v; const t = $('.mail-txt', a); if (t) t.textContent = v; }
      else if (k === 'phone') a.href = 'tel:' + v;
      else a.href = v;
    });
    $$('[data-maker]').forEach(a => (a.href = CONFIG.MAKER));
  }

  /* ---- language ---- */
  const AR = {}, AR_ATTR = new Map();
  $$('[data-i18n]').forEach(e => (AR[e.dataset.i18n] = e.innerHTML));
  $$('[data-i18n-alt],[data-i18n-label]').forEach(e => AR_ATTR.set(e, { alt: e.getAttribute('alt'), label: e.getAttribute('aria-label') }));
  const metaDesc = $('meta[name=description]'), AR_DESC = metaDesc.content;
  const toggle = $('[data-lang-toggle]');

  function setLang(l) {
    html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(e => {
      const v = l === 'ar' ? AR[e.dataset.i18n] : EN[e.dataset.i18n];
      if (v != null && e.innerHTML !== v) e.innerHTML = v;
    });
    AR_ATTR.forEach((o, e) => {
      if (e.dataset.i18nAlt) e.setAttribute('alt', l === 'ar' ? o.alt : EN[e.dataset.i18nAlt]);
      if (e.dataset.i18nLabel) e.setAttribute('aria-label', l === 'ar' ? o.label : EN[e.dataset.i18nLabel]);
    });
    document.title = META[l].title;
    metaDesc.content = l === 'ar' ? AR_DESC : META.en.desc;
    toggle.innerHTML = l === 'ar' ? '<span lang="en">EN</span>' : '<span lang="ar">ع</span>';
    toggle.setAttribute('aria-label', l === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    applyConfig();
  }

  toggle.addEventListener('click', () => {
    const next = html.lang === 'ar' ? 'en' : 'ar';
    // keep the reader at the same relative point of the section under the header
    const line = $('.hdr').offsetHeight + 8;
    const anchor = $$('main section, .ftr').find(el => el.getBoundingClientRect().bottom > line);
    const r0 = anchor && anchor.getBoundingClientRect(), frac = r0 ? clamp((line - r0.top) / r0.height) : 0;
    html.classList.add('lang-fade');
    setTimeout(() => {
      setLang(next);
      try { localStorage.setItem('ea-lang', next); } catch (e) {}
      if (anchor) {
        const r = anchor.getBoundingClientRect(), d = r.top + frac * r.height - line;
        if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' });
      }
      onScroll(); sizeArt();
      requestAnimationFrame(() => html.classList.remove('lang-fade'));
    }, reduce ? 0 : 260);
  });

  setLang(html.lang === 'en' ? 'en' : 'ar');

  /* ---- scroll: header glass, progress, active section ---- */
  const hdrEl = $('.hdr'), bar = $('.progress'), fill = $('.index-fill'), layout = $('.layout'), strip = $('.chip-strip');
  const secs = $$('[data-sec]'), phases = $$('.chapter[data-phase]');
  let curSec = '', curPhase = '', ticking = false;

  function markActive(sec, phase) {
    if (sec !== curSec) {
      curSec = sec;
      $$('[data-go]').forEach(a => a.classList.toggle('is-active', a.dataset.go === sec));
      const chip = $(`.chip[data-go="${sec}"]`);
      if (chip && strip.offsetParent) {
        const c = chip.getBoundingClientRect(), s = strip.getBoundingClientRect();
        strip.scrollBy({ left: (c.left + c.width / 2) - (s.left + s.width / 2), behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    if (phase !== curPhase) {
      curPhase = phase;
      $$('.index [data-phase]').forEach(a => a.classList.toggle('is-active', a.dataset.phase === phase));
    }
  }

  function onScroll() {
    ticking = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hdrEl.classList.toggle('scrolled', y > 10);
    bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    const line = innerHeight * 0.4;
    let sec = secs[0].dataset.sec;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= line) sec = s.dataset.sec; });
    if (y >= max - 4) sec = secs[secs.length - 1].dataset.sec;
    let phase = '';
    if (sec === 'journey') phases.forEach(p => { if (p.getBoundingClientRect().top <= line) phase = p.dataset.phase; });
    markActive(sec, phase);
    if (fill) {
      const r = layout.getBoundingClientRect();
      fill.style.setProperty('--p', clamp((line - r.top) / r.height).toFixed(3));
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { onScroll(); sizeArt(); });

  /* ---- smooth anchor scrolling (JS, so programmatic scrolls stay instant) ---- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    const t = a && $(a.getAttribute('href') === '#top' ? '#top' : a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (a.classList.contains('skip')) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    history.replaceState(null, '', a.getAttribute('href'));
  });

  /* ---- reveal on scroll + count-up ---- */
  function countUp(el) {
    const to = +el.dataset.to;
    el.style.minWidth = String(to).length + 'ch';
    if (reduce) return;
    const t0 = performance.now(), dur = 1800;
    const step = t => {
      const k = clamp((t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  }
  const revealIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    revealIO.unobserve(el);
    $$('.count', el).forEach(countUp);
    // hand transitions back to the element's own (hover) timing once revealed
    setTimeout(() => el.removeAttribute('data-reveal'), 1500 + (+getComputedStyle(el).getPropertyValue('--i') || 0) * 140);
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach(el => revealIO.observe(el));

  /* ---- hero drawing: a family tree that re-forms into a governance chart ---- */
  const svg = $('.tree');
  const NS = 'http://www.w3.org/2000/svg';
  // art box = 2x portrait width; portrait sits at x 200–600, y 68–568, so every node frames the arch
  // family tree: patriarch → three sons → grandchildren
  const T = [[400, 24], [140, 150], [660, 150], [400, 190], [80, 330], [180, 440], [720, 330], [622, 440], [330, 648], [470, 648]];
  // governance chart: board + two committees → executive management → six departments
  const C = [[400, 24], [168, 24], [632, 24], [400, 330], [90, 648], [214, 648], [710, 648], [586, 648], [338, 648], [462, 648]];
  const ET = [[0, 1, 0], [0, 2, 0], [0, 3, 0], [1, 4, 1], [1, 5, 1], [2, 6, 1], [2, 7, 1], [3, 8, 1], [3, 9, 1]];
  const EC = [[0, 1, 0], [0, 2, 0], [0, 3, 1], [3, 4, 2], [3, 5, 2], [3, 6, 2], [3, 7, 2], [3, 8, 2], [3, 9, 2]];
  const R = [11, 9, 9, 9, 8, 8, 8, 8, 8, 8];
  const BOX = [[88, 26], [68, 22], [68, 22], [80, 26], [58, 21], [58, 21], [58, 21], [58, 21], [58, 21], [58, 21]];
  const mk = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const gE = mk('g', {}), gN = mk('g', {});
  const pT = ET.map(() => gE.appendChild(mk('path', { pathLength: 1 })));
  const pC = EC.map(() => gE.appendChild(mk('path', { pathLength: 1 })));
  const nodes = T.map((_, i) => gN.appendChild(mk('rect', i < 2 ? { class: 'lead' } : {})));
  svg.append(gE, gN);
  const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;

  function draw(u, intro) {
    const P = T.map((p, i) => [lerp(p[0], C[i][0], u), lerp(p[1], C[i][1], u)]);
    const s = ease(clamp((u - 0.2) / 0.6));
    nodes.forEach((n, i) => {
      const w = lerp(R[i] * 2, BOX[i][0], s), h = lerp(R[i] * 2, BOX[i][1], s);
      n.setAttribute('x', (P[i][0] - w / 2).toFixed(1)); n.setAttribute('y', (P[i][1] - h / 2).toFixed(1));
      n.setAttribute('width', w.toFixed(1)); n.setAttribute('height', h.toFixed(1));
      n.setAttribute('rx', lerp(R[i], 4, s).toFixed(1));
      n.style.opacity = intro == null ? 1 : clamp((intro - (i === 0 ? 0 : i < 4 ? 0.6 : 1.3)) / 0.8);
    });
    ET.forEach(([a, b, d], k) => {
      const [ax, ay] = P[a], [bx, by] = P[b], dy = by - ay;
      pT[k].setAttribute('d', `M${ax} ${ay}C${ax + (bx - ax) * 0.55} ${ay + dy * 0.04} ${bx} ${ay + dy * 0.35} ${bx} ${by}`);
      const prog = intro != null ? clamp((intro - 0.3 - d * 0.7) / 1.3) : 1 - clamp((u - (d ? 0 : 0.14)) / 0.3);
      pT[k].style.strokeDashoffset = 1 - prog;
    });
    EC.forEach(([a, b, d], k) => {
      const [ax, ay] = P[a], [bx, by] = P[b], my = ay + (by - ay) * 0.86, mx = (ax + bx) / 2;
      pC[k].setAttribute('d', `M${ax} ${ay}C${ax} ${my} ${ax} ${my} ${mx} ${my}C${bx} ${my} ${bx} ${my} ${bx} ${by}`);
      pC[k].style.strokeDashoffset = 1 - clamp((u - 0.5 - d * 0.12) / 0.26);
    });
  }
  function sizeArt() {
    const w = svg.getBoundingClientRect().width;
    if (w) svg.style.setProperty('--sw', (1.2 * 800 / w).toFixed(2));
  }
  sizeArt();

  // timeline (seconds): 3.2 intro draw · 7 tree · 5 re-form · 8 chart · 5 back
  const INTRO = 3.2, PERIOD = 25;
  const phaseU = x => (x < 7 ? 0 : x < 12 ? ease((x - 7) / 5) : x < 20 ? 1 : 1 - ease((x - 20) / 5));
  let raf = 0, last = 0, clock = 0, heroVisible = true;
  function tick(now) {
    clock += Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (clock < INTRO) draw(0, clock); else draw(phaseU((clock - INTRO) % PERIOD));
    raf = requestAnimationFrame(tick);
  }
  const run = () => { if (!raf && !reduce && heroVisible && !document.hidden && html.classList.contains('ready')) { last = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  if (reduce) draw(1); else draw(0, 0);
  const hero = $('.hero');
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    hero.classList.toggle('paused', !heroVisible);
    heroVisible ? run() : stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : run()));

  /* ---- start: wait for fonts so nothing reflows while visible ---- */
  const ready = () => { if (html.classList.contains('ready')) return; html.classList.add('ready'); onScroll(); sizeArt(); run(); };
  const F = document.fonts;
  const fonts = F ? Promise.all(['700 1em "Scheherazade New"', '400 1em "Noto Naskh Arabic"', '600 1em "Noto Naskh Arabic"', '400 1em Literata', '300 1em Literata']
    .map(f => F.load(f, 'عصام Essam 0123').catch(() => 0))).then(() => F.ready) : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 1800))]).then(() => requestAnimationFrame(ready));
})();
