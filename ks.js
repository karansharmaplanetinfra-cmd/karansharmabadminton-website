/* Google tag (GTM-56SCG93X) – loaded on every page */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());
(function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-56SCG93X';document.head.appendChild(s);})();
/* ===== Site settings: fill these in ===== */
window.KS = {
  EMAIL: 'kk.sharma@hotmail.co.uk',          // business email, e.g. 'collab@karansharmabadminton.in'
  TOPMATE: '',        // your Topmate profile, e.g. 'https://topmate.io/karansharma'
  TOPMATE_SERVICES: { // optional: service links from Topmate, else the profile link is used
    brand: '', it: '', oracle: '', racket: ''
  }
};
/* ===== Wiring (no need to edit) ===== */
(function(){
  const K = window.KS, contact = '/consulting.html#contact';
  const mail = (subj, body) => K.EMAIL ? 'mailto:' + K.EMAIL + '?subject=' + encodeURIComponent(subj) + (body ? '&body=' + encodeURIComponent(body) : '') : contact;
  document.querySelectorAll('[data-book]').forEach(a => {
    const s = a.dataset.book, t = (K.TOPMATE_SERVICES || {})[s] || K.TOPMATE;
    if (t) { a.href = t; a.target = '_blank'; a.rel = 'noopener'; }
    else a.href = mail('Booking request: ' + a.dataset.title, 'Hi Karan,\n\nI would like to book: ' + a.dataset.title + '.\n\nName:\nPreferred dates/times:\n');
  });
  document.querySelectorAll('[data-mail]').forEach(a => { a.href = mail(a.dataset.mail, a.dataset.body || ''); });
  document.querySelectorAll('[data-email-text]').forEach(e => { if (K.EMAIL) { e.textContent = K.EMAIL; e.href = 'mailto:' + K.EMAIL; } else e.closest('li') && e.closest('li').remove(); });
  // close dropdown after choosing an item
  document.querySelectorAll('.ddm a').forEach(a => a.addEventListener('click', () => a.blur()));
  const f = document.getElementById('brief');
  if (f) f.addEventListener('submit', ev => {
    ev.preventDefault();
    const d = new FormData(f), del = d.getAll('deliverables').join(', ') || '-';
    const body = ['Brand: ' + d.get('brand'), 'Contact: ' + d.get('name'), 'Email: ' + d.get('email'), 'Phone: ' + (d.get('phone') || '-'),
      'Product category: ' + d.get('category'), 'Campaign budget: ' + d.get('budget'), 'Deliverables: ' + del,
      'Target campaign date: ' + (d.get('date') || '-'), '', d.get('notes') || ''].join('\n');
    const out = f.querySelector('.msg');
    if (K.EMAIL) { location.href = mail('Collaboration brief: ' + d.get('brand'), body); out.textContent = 'Your email app should open with the brief filled in. Just press send.'; }
    else { navigator.clipboard && navigator.clipboard.writeText(body); out.innerHTML = 'Brief copied. Please paste it in a DM on <a href="https://www.instagram.com/karan.sharma.badminton/">Instagram</a> or <a href="https://www.linkedin.com/in/karan-kumar-sharma-a69728159/">LinkedIn</a>.'; }
  });
})();

/* Mobile sticky buy bar on review pages: shows once the Quick facts buttons are off screen. */
(function(){
  var src=document.querySelector('.rv .facts .buy'); if(!src||!window.IntersectionObserver) return;
  var css=document.createElement('style');
  css.textContent='.ksbar{display:none}@media(max-width:820px){.ksbar{position:fixed;left:8px;right:8px;bottom:8px;z-index:60;display:flex;gap:6px;align-items:center;padding:8px;border-radius:14px;background:rgba(13,16,21,.96);border:1px solid #262e3a;box-shadow:0 10px 30px rgba(0,0,0,.5);transform:translateY(130%);transition:transform .25s}.ksbar.on{transform:none}.ksbar b{flex:1 1 auto;min-width:0;font-size:13px;line-height:1.15;color:#f3f5f8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ksbar a{flex:0 0 auto;display:flex;align-items:center;justify-content:center;min-height:40px;padding:0 12px;border-radius:10px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap}.ksbar .a{background:#ff9900;color:#111}.ksbar .f{background:#2874f0;color:#fff}.ksbar .s{background:#ff5a1f;color:#fff}}';
  document.head.appendChild(css);
  var bar=document.createElement('div'); bar.className='ksbar'; bar.setAttribute('aria-label','Buy links');
  var h1=document.querySelector('h1'), name=h1?h1.textContent.replace(/\s*(Review|vs).*$/i,'').trim():'';
  var w=name.split(' '); if(w.length>2) name=w.slice(1).join(' '); var b=document.createElement('b'); b.textContent=name; bar.appendChild(b);
  ['a.s','a.a','a.f'].forEach(function(sel){ var a=src.querySelector(sel); if(!a) return; var c=a.cloneNode(true);
    if(sel==='a.s') c.textContent='Brand + code'; if(sel==='a.f'&&/Compare/.test(a.textContent)) c.textContent='Search Flipkart'; bar.appendChild(c); });
  document.body.appendChild(bar);
  var srcSeen=true, pastTop=false;
  function upd(){ bar.classList.toggle('on', pastTop && !srcSeen); }
  new IntersectionObserver(function(e){ srcSeen=e[0].isIntersecting; upd(); }).observe(src);
  var vid=document.querySelector('.rv .vid')||h1;
  new IntersectionObserver(function(e){ pastTop=!e[0].isIntersecting && e[0].boundingClientRect.top<0; upd(); }).observe(vid);
})();


/* ============================================================
   ks-motion  ·  Karan Sharma Badminton
   Icons + badminton animations, layered on top of the existing site.
   Runs on every page that loads ks.js.
   Visitors who prefer reduced motion get the icons without the movement.
   Preview with motion on: add ?motion=on to any page URL.
   ============================================================ */
(function () {
  'use strict';
  if (window.__ksMotion) return; window.__ksMotion = 1;

  var D = document, R = D.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (/[?&]motion=on/.test(location.search)) reduce = false;   // preview: add ?motion=on to any URL
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ORANGE = '#ff5a1f', BLUE = '#19b5fe';

  /* ---------- 1. Icon set (24px, stroke style; brand icons filled) ---------- */
  var S = function (p) { return '<svg class="ksi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var F = function (p) { return '<svg class="ksi" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + p + '</svg>'; };
  var I = {
    search: S('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    bag: S('<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),
    store: S('<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v1.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/>'),
    cal: S('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h2M14 14h2M8 17h2"/>'),
    send: S('<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>'),
    copy: S('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
    check: S('<path d="M20 6 9 17l-5-5"/>'),
    tag: S('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>'),
    pin: S('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
    video: S('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>'),
    phone: S('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),
    trophy: S('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 6h3v1a4 4 0 0 1-3.5 4M7 6H4v1a4 4 0 0 0 3.5 4"/>'),
    bulb: S('<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>'),
    racket: S('<g transform="rotate(35 12 12)"><ellipse cx="12" cy="7.2" rx="4.6" ry="5.6"/><path d="M9.6 4.4h4.8M8.3 7.2h7.4M9.6 10h4.8M12 1.8v10.8" stroke-width="1"/><path d="M10.3 12.4 12 15.4l1.7-3M12 15.4V22"/><path d="M12 18.5V22" stroke-width="3.2"/></g>'),
    shuttle: S('<path d="M5 3l5.5 11h3L19 3"/><path d="M8.6 3l2.6 11M15.4 3l-2.6 11M12 3v11"/><path d="M10.5 14h3v2.5a1.5 1.5 0 0 1-3 0z"/>'),
    rupee: S('<path d="M6 4h12M6 9h12M6 4h3a5 5 0 0 1 0 10H6l8 7"/>'),
    star: S('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
    home: S('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>'),
    user: S('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    mail: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    mega: S('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>'),
    clip: S('<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9zM9 14l2 2 4-4"/>'),
    zap: S('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    arrow: S('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    chat: S('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z"/>'),
    yt: '<svg class="ksi" viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff0033" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8z"/><path fill="#fff" d="M9.8 15.3V8.7l5.8 3.3z"/></svg>',
    ig: S('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor"/>'),
    x: F('<path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>'),
    fb: F('<path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.6 2 14.4 2c-2.5 0-4.2 1.5-4.2 4.3v2.2H7.5V12h2.7v10H14V12h2.7l.4-3.5z"/>'),
    li: F('<path d="M5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z"/>')
  };
  /* Flying shuttlecock (points right; cork on the right) */
  var SHUTTLE = '<svg viewBox="0 0 64 32" aria-hidden="true"><path d="M43 10.5 6 2.5Q1.5 16 6 29.5l37-8z" fill="#f6f8fb"/><path d="M43 12.5 9 6M43 16H4M43 19.5 9 26" stroke="#c9d1dc" stroke-width="1.2"/><rect x="40" y="10" width="5" height="12" rx="1" fill="' + BLUE + '"/><path d="M45 10h3a6 6 0 0 1 0 12h-3z" fill="' + ORANGE + '"/></svg>';

  /* ---------- 2. Styles ---------- */
  var css = [
    '.ksi{width:1.1em;height:1.1em;flex:none;vertical-align:-.18em}',
    '.ksic{display:inline-flex;align-items:center;gap:.5em}',
    '.btn.ksic,.navcta.ksic{flex-direction:row!important}',
    '.btn.ksic .ksi,.navcta.ksic .ksi{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}',
    '.btn.ksic:hover .ksi,.navcta.ksic:hover .ksi{transform:translateX(2px) rotate(-8deg) scale(1.15)}',
    /* primary button: shine sweep */
    '.btn.p,.navcta{position:relative;overflow:hidden;isolation:isolate}',
    '.btn.p::after,.navcta::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-120%)}',
    '.btn.p:hover::after,.navcta:hover::after{transform:translateX(120%);transition:transform .7s ease}',
    '.ksm .hero .btn.p{animation:kspulse 2.8s ease-in-out infinite}',
    '@keyframes kspulse{0%,100%{box-shadow:0 8px 28px rgba(255,90,31,.45),0 0 0 0 rgba(255,90,31,0)}50%{box-shadow:0 8px 28px rgba(255,90,31,.45),0 0 0 7px rgba(255,90,31,.2)}}',
    /* dropdown icons */
    '.ddm a.ksic .ksi{color:' + ORANGE + ';opacity:.9}',
    /* stats icons */
    '.stats .ksst{display:block;color:' + BLUE + ';margin-bottom:4px;font-size:20px}',
    /* code cards */
    '.code h3.ksic .ksi{color:' + ORANGE + '}',
    '.copy.ksic{gap:.35em}',
    '.copy.ksdone{background:#1fbf6a!important;border-color:#1fbf6a!important;color:#fff!important}',
    /* work cards + steps */
    '.wc .ksbadge{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:12px;margin:0 10px 10px 0;vertical-align:middle;color:' + ORANGE + ';background:rgba(255,90,31,.12);border:1px solid rgba(255,90,31,.35);font-size:20px;transition:transform .35s cubic-bezier(.3,1.6,.5,1),background .3s}',
    '.wc:hover .ksbadge{transform:rotate(-10deg) scale(1.1);background:rgba(255,90,31,.22)}',
    '.steps li .ksi{color:' + BLUE + ';margin-right:6px;font-size:18px}',
    '.chip.ksic .ksi{color:' + ORANGE + '}',
    /* social pills */
    '.ksocial{display:flex!important;flex-wrap:wrap;gap:10px;list-style:none;padding:0!important;margin:16px 0 0!important}',
    '.ksocial li{margin:0!important}',
    '.ksocial a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:1px solid var(--bd,#262e3a);background:var(--card,#161b23);color:var(--ink,#f3f5f8);text-decoration:none;font-weight:600;font-size:14px;transition:transform .2s,border-color .2s,background .2s}',
    '.ksocial a .ksi{font-size:18px}',
    '.ksocial a:hover{transform:translateY(-3px)}',
    '.ksocial a[data-n=yt]:hover{border-color:#ff0033}.ksocial a[data-n=ig]:hover{border-color:#e1306c;color:#fff;background:linear-gradient(45deg,#f9a825,#e1306c,#833ab4)}',
    '.ksocial a[data-n=x]:hover{border-color:#fff}.ksocial a[data-n=fb]:hover{border-color:#1877f2;background:#1877f2}.ksocial a[data-n=li]:hover{border-color:#0a66c2;background:#0a66c2}',
    '.ksfoot{display:flex;gap:14px;justify-content:center;margin-top:12px;width:100%}',
    '.ksfoot a{color:var(--mut,#a7b0bd);font-size:20px;transition:color .2s,transform .2s}.ksfoot a:hover{color:' + ORANGE + ';transform:translateY(-3px) rotate(-8deg)}',
    /* h2: court-line underline that draws in */
    '.ksh2{position:relative;padding-bottom:10px}',
    '.ksh2::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:72px;border-radius:3px;background:linear-gradient(90deg,' + ORANGE + ',' + BLUE + ');transform-origin:left;transform:scaleX(var(--ksl,1));transition:transform .9s cubic-bezier(.2,.8,.2,1) .15s}',
    '.ksm .ksh2:not(.ksin){--ksl:0}',
    /* scroll reveal */
    '.ksm .ksr{opacity:0;transform:translateY(28px) scale(.98);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1);transition-delay:var(--kd,0s)}',
    '.ksm .ksr.ksin{opacity:1;transform:none}',
    /* 3D tilt cards */
    '.kstilt{transition:transform .25s ease;transform-style:preserve-3d;will-change:transform}',
    /* scroll progress: court line with shuttle */
    '#ksprog{position:fixed;left:0;top:0;height:3px;width:100%;z-index:9999;pointer-events:none;background:linear-gradient(90deg,' + ORANGE + ',' + BLUE + ');transform-origin:left;transform:scaleX(0)}',
    '#ksprogS{position:fixed;top:-7px;left:0;width:30px;height:15px;z-index:10000;pointer-events:none;filter:drop-shadow(0 0 6px rgba(255,90,31,.7))}',
    /* floating shuttles in hero */
    '.ksfloat{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}',
    '.ksfloat i{position:absolute;width:34px;height:17px;opacity:.16;animation:ksdrift linear infinite}',
    '.ksfloat i svg{width:100%;height:100%}',
    '@keyframes ksdrift{0%{transform:translate(-10vw,0) rotate(-12deg)}50%{transform:translate(50vw,-40px) rotate(8deg)}100%{transform:translate(110vw,20px) rotate(-12deg)}}',
    '.hero>*:not(.ksfloat){position:relative;z-index:1}',
    /* rally shuttle that flies across a section when it scrolls in */
    '.ksrally{position:absolute;left:0;top:0;width:44px;height:22px;pointer-events:none;z-index:5;offset-rotate:auto;filter:drop-shadow(0 0 8px rgba(25,181,254,.55))}',
    '.ksrally svg{width:100%;height:100%;display:block}',
    /* copy burst */
    '.ksburst{position:fixed;width:20px;height:10px;pointer-events:none;z-index:10001;animation:ksburst .9s cubic-bezier(.2,.7,.3,1) forwards}',
    '.ksburst svg{width:100%;height:100%}',
    '@keyframes ksburst{0%{transform:translate(0,0) rotate(var(--r)) scale(.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(calc(var(--r) + 220deg)) scale(1);opacity:0}}',
    '.kstoast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;z-index:10002;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;background:#1fbf6a;color:#fff;font-weight:700;box-shadow:0 8px 30px rgba(0,0,0,.4);transition:all .35s cubic-bezier(.3,1.5,.5,1)}',
    '.kstoast.on{transform:translate(-50%,0);opacity:1}',
    /* back to top: shuttle */
    '#kstop{position:fixed;right:16px;bottom:16px;z-index:70;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,90,31,.5);background:rgba(13,16,21,.85);backdrop-filter:blur(6px);display:grid;place-items:center;cursor:pointer;opacity:0;transform:translateY(16px);transition:opacity .3s,transform .3s,border-color .2s}',
    '#kstop.on{opacity:1;transform:none}#kstop:hover{border-color:' + ORANGE + '}',
    '#kstop svg{width:30px;height:15px;transform:rotate(-90deg);transition:transform .3s}',
    '#kstop:hover svg{transform:rotate(-90deg) translateX(3px)}',
    '#kstop.fly svg{animation:ksup .6s ease-in forwards}',
    '@keyframes ksup{to{transform:rotate(-90deg) translateX(60px);opacity:0}}',
    /* click ripple on court (desktop) */
    '.ksrip{position:fixed;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;border:2px solid ' + ORANGE + ';pointer-events:none;z-index:10003;animation:ksrip .6s ease-out forwards}',
    '@keyframes ksrip{to{transform:scale(6);opacity:0}}',
    '@media(max-width:820px){#kstop{bottom:76px}}'
  ].join('\n');
  var st = D.createElement('style'); st.id = 'ks-motion-css'; st.textContent = css; D.head.appendChild(st);

  /* ---------- 3. Helpers ---------- */
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  function prepend(el, svg) {
    if (!el || el.querySelector('.ksi')) return;
    el.insertAdjacentHTML('afterbegin', svg); el.classList.add('ksic');
  }
  function iconForLink(a) {
    var h = (a.getAttribute('href') || '').toLowerCase(), t = (a.textContent || '').toLowerCase();
    if (/racket-finder/.test(h) || /finder/.test(t)) return I.search;
    if (/\/store/.test(h)) return I.store;
    if (/sub_confirmation|youtube\.com/.test(h) || /subscribe|youtube/.test(t)) return I.yt;
    if (/instagram/.test(h)) return I.ig;
    if (/#shop|shop/.test(h) || /shop/.test(t)) return I.bag;
    if (/brief|enquiry/.test(h) || /brief/.test(t)) return I.send;
    if (/book|mailto|consult/.test(h) || /book|call/.test(t)) return I.cal;
    if (/#codes/.test(h)) return I.tag;
    if (/#work/.test(h)) return I.mega;
    if (/#about/.test(h)) return I.user;
    if (/contact/.test(h)) return I.mail;
    if (/under-1000|under-2000|under-5000|under-10000/.test(h)) return I.rupee;
    if (/premium/.test(h)) return I.star;
    if (/best-/.test(h)) return I.racket;
    if (h === '/' || h === '/index.html') return I.home;
    return null;
  }

  /* ---------- 4. Apply icons ---------- */
  function icons() {
    $$('.btn, .navcta').forEach(function (a) { var s = iconForLink(a); if (s) prepend(a, s); });
    $$('.ddm a').forEach(function (a) { var s = iconForLink(a); if (s) prepend(a, s); });
    $$('#reviews .chip, a.chip[href*="best-"]').forEach(function (a) { var s = iconForLink(a); if (s) prepend(a, s); });

    var statIcons = [I.racket, I.tag, I.pin];
    $$('.hero .stats > div').forEach(function (d, i) {
      if (statIcons[i] && !d.querySelector('.ksst')) d.insertAdjacentHTML('afterbegin', '<span class="ksst">' + statIcons[i] + '</span>');
    });

    $$('.code h3').forEach(function (h) { prepend(h, I.tag); });
    $$('.copy').forEach(function (b) { prepend(b, I.copy); });

    var wcIcons = [I.video, I.phone, I.tag, I.trophy, I.bulb];
    $$('.wc').forEach(function (c, i) {
      if (!c.querySelector('.ksbadge')) c.insertAdjacentHTML('afterbegin', '<span class="ksbadge">' + (wcIcons[i] || I.shuttle) + '</span>');
    });
    var stepIcons = [I.clip, I.racket, I.zap];
    $$('.steps li > b').forEach(function (b, i) { if (!b.querySelector('.ksi')) b.insertAdjacentHTML('afterbegin', stepIcons[i] || I.check); });

    /* About: turn the plain social list into icon pills */
    var map = [[/youtube/, 'yt', 'YouTube'], [/instagram/, 'ig', 'Instagram'], [/x\.com|twitter/, 'x', 'X'], [/facebook/, 'fb', 'Facebook'], [/linkedin/, 'li', 'LinkedIn']];
    var found = [];
    $$('#about ul').forEach(function (ul) {
      var links = $$('a', ul); if (!links.length) return;
      var all = links.every(function (a) { return map.some(function (m) { return m[0].test(a.href); }); });
      if (!all) return;
      ul.classList.add('ksocial');
      links.forEach(function (a) {
        var m = map.filter(function (m) { return m[0].test(a.href); })[0];
        a.dataset.n = m[1]; a.title = a.textContent.trim();
        a.innerHTML = I[m[1]] + '<span>' + m[2] + '</span>';
        a.target = '_blank'; a.rel = 'noopener';
        found.push({ href: a.href, n: m[1], label: m[2] });
      });
    });
    /* Footer: small social icon row */
    var fw = D.querySelector('footer .wrap');
    if (fw && found.length && !D.querySelector('.ksfoot')) {
      fw.style.flexWrap = 'wrap';
      fw.insertAdjacentHTML('beforeend', '<div class="ksfoot">' + found.map(function (f) {
        return '<a href="' + f.href + '" target="_blank" rel="noopener" aria-label="' + f.label + '">' + I[f.n] + '</a>';
      }).join('') + '</div>');
    }
  }

  /* ---------- 5. Copy-code celebration ---------- */
  function toast(msg) {
    var t = D.querySelector('.kstoast');
    if (!t) { t = D.createElement('div'); t.className = 'kstoast'; t.setAttribute('role', 'status'); D.body.appendChild(t); }
    t.innerHTML = I.check + '<span>' + msg + '</span>';
    requestAnimationFrame(function () { t.classList.add('on'); });
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }
  function burst(x, y) {
    if (reduce) return;
    for (var i = 0; i < 10; i++) {
      var s = D.createElement('span'); s.className = 'ksburst'; s.innerHTML = SHUTTLE;
      var a = (Math.PI * 2 * i) / 10 + Math.random() * .4, d = 60 + Math.random() * 60;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
      s.style.setProperty('--r', (a * 57.3) + 'deg');
      D.body.appendChild(s); setTimeout(s.remove.bind(s), 950);
    }
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.copy'); if (!b) return;
    var code = b.dataset.c || '';
    setTimeout(function () {           // let the site's own copy handler run first
      if (code && navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {});
      var r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2);
      b.classList.add('ksdone');
      b.innerHTML = I.check + 'Copied';
      toast('Code ' + code + ' copied. Paste it at checkout!');
      setTimeout(function () { b.classList.remove('ksdone'); b.innerHTML = I.copy + 'Copy'; }, 2100);
    }, 150);
  });

  if (reduce) {   // icons, progress bar and back-to-top only; nothing that moves on its own
    var go0 = function () { icons(); try { progress(); } catch (e) {} };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go0); else go0();
    return;
  }
  R.classList.add('ksm');

  /* ---------- 6. Animations ---------- */
  function heroFloat() {
    var h = D.querySelector('.hero'); if (!h || h.querySelector('.ksfloat')) return;
    if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
    var f = D.createElement('div'); f.className = 'ksfloat';
    for (var i = 0; i < 5; i++) {
      var s = D.createElement('i'); s.innerHTML = SHUTTLE;
      s.style.top = (12 + i * 17) + '%';
      s.style.animationDuration = (18 + i * 5) + 's';
      s.style.animationDelay = (-i * 6) + 's';
      s.style.transform = 'scale(' + (0.7 + (i % 3) * 0.25) + ')';
      f.appendChild(s);
    }
    h.insertBefore(f, h.firstChild);
  }

  function reveals() {
    var groups = ['.code', '.wc', '#reviews .chip', '.steps li', '.wrow > div', '.stats > div', '.btns .btn', '.ytstore', '#shop article.p', '.cc', '#about img', '#about .duo', '.lead'];
    groups.forEach(function (sel) {
      var seen = new Map();
      $$(sel).forEach(function (el) {
        if (el.closest('.hero .fig') || el.classList.contains('ksr')) return;
        var p = el.parentNode, n = seen.get(p) || 0; seen.set(p, n + 1);
        el.classList.add('ksr'); el.style.setProperty('--kd', Math.min(n * 0.08, 0.6) + 's');
      });
    });
    $$('section h2, .band h2').forEach(function (h) { h.classList.add('ksh2'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ksin'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.ksr, .ksh2').forEach(function (el) { io.observe(el); });
    /* Safety net: anything still hidden after 4s is shown */
    setTimeout(function () { $$('.ksr:not(.ksin)').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('ksin'); }); }, 4000);
  }

  function countUp() {
    $$('.hero .stats b').forEach(function (b) {
      var m = (b.textContent || '').match(/^(\d+)(\D*)$/); if (!m) return;
      var end = +m[1], suf = m[2], t0 = null, dur = 1400;
      var go = function (t) {
        if (!t0) t0 = t; var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(go);
      };
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); b.textContent = '0' + suf; requestAnimationFrame(go); }
      }); io.observe(b);
    });
  }

  function progress() {
    var bar = D.createElement('div'); bar.id = 'ksprog';
    var sh = D.createElement('div'); sh.id = 'ksprogS'; sh.innerHTML = SHUTTLE;
    D.body.appendChild(bar); D.body.appendChild(sh);
    var top = D.createElement('button'); top.id = 'kstop'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); top.innerHTML = SHUTTLE;
    top.addEventListener('click', function () {
      top.classList.add('fly'); scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(function () { top.classList.remove('fly'); }, 700);
    });
    D.body.appendChild(top);
    var tick = false;
    function upd() {
      tick = false;
      var max = R.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
      bar.style.transform = 'scaleX(' + p + ')';
      sh.style.transform = 'translateX(' + Math.max(0, p * innerWidth - 26) + 'px)';
      sh.style.opacity = p > 0.005 ? 1 : 0;
      top.classList.toggle('on', scrollY > innerHeight * 0.8);
    }
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  /* A shuttle "rally": flies in a high clear arc across each section's heading the first time it appears */
  function rally() {
    if (!('offsetPath' in D.body.style)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var sec = e.target, h = sec.querySelector('h2'); if (!h) return;
        if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
        var W = sec.clientWidth, hr = h.getBoundingClientRect(), sr = sec.getBoundingClientRect();
        var y = hr.top - sr.top + hr.height / 2, ltr = (Array.prototype.indexOf.call(sec.parentNode.children, sec) % 2) === 0;
        var x0 = ltr ? -60 : W + 60, x1 = ltr ? W + 60 : -60, peak = Math.max(y - 140, -40);
        var s = D.createElement('div'); s.className = 'ksrally'; s.innerHTML = SHUTTLE;
        s.style.offsetPath = 'path("M' + x0 + ' ' + (y + 30) + ' Q' + (W / 2) + ' ' + peak + ' ' + x1 + ' ' + (y + 60) + '")';
        sec.appendChild(s);
        var a = s.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: 1700, easing: 'cubic-bezier(.3,.1,.6,1)', fill: 'forwards' });
        a.onfinish = function () { s.remove(); };
      });
    }, { threshold: 0.25 });
    $$('section.band').forEach(function (s) { io.observe(s); });
  }

  function tilt() {
    if (!fine) return;
    $$('.code, .wc, .cc').forEach(function (c) {
      c.classList.add('kstilt');
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = 'perspective(800px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-4px)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  function ripple() {
    if (!fine) return;
    D.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('a,button,.btn,.chip')) return;
      var r = D.createElement('span'); r.className = 'ksrip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      D.body.appendChild(r); setTimeout(r.remove.bind(r), 650);
    });
  }

  function init() {
    icons();
    try { heroFloat(); } catch (e) {}
    if ('IntersectionObserver' in window) { try { reveals(); countUp(); rally(); } catch (e) { $$('.ksr').forEach(function (el) { el.classList.add('ksin'); }); } }
    try { progress(); tilt(); ripple(); } catch (e) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


/* ============================================================
   ks-motion v2  ·  smooth feel
   Smooth scrolling, auto-hiding glass menu, page transitions,
   smash-in headline, spotlight cards, magnetic buttons,
   brand ticker and product image zoom.
   Skipped for visitors who prefer reduced motion (?motion=on previews it).
   ============================================================ */
(function () {
  'use strict';
  if (window.__ksMotion2) return; window.__ksMotion2 = 1;
  var D = document, R = D.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (/[?&]motion=on/.test(location.search)) reduce = false;
  if (reduce) return;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };

  var css = [
    /* page transitions between pages (Chrome, Edge, Safari 18+) */
    '@view-transition{navigation:auto}',
    '::view-transition-old(root){animation:ksvtOut .28s cubic-bezier(.4,0,1,1) both}',
    '::view-transition-new(root){animation:ksvtIn .45s cubic-bezier(.2,.8,.2,1) both}',
    '@keyframes ksvtOut{to{opacity:0;transform:translateY(-14px) scale(.99)}}',
    '@keyframes ksvtIn{from{opacity:0;transform:translateY(18px)}}',
    /* smooth scroll engine */
    'html.lenis,html.lenis body{height:auto}',
    '.lenis.lenis-smooth{scroll-behavior:auto!important}',
    '.lenis.lenis-stopped{overflow:hidden}',
    /* glass menu that hides on scroll down and returns on scroll up */
    'nav.mnav{transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .3s,background-color .3s,backdrop-filter .3s}',
    'nav.mnav.ksnav-s{background-color:rgba(10,12,16,.72)!important;backdrop-filter:blur(16px) saturate(160%)!important;-webkit-backdrop-filter:blur(16px) saturate(160%)!important;box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 -1px 0 rgba(255,90,31,.35)}',
    'nav.mnav.ksnav-h{transform:translateY(-110%)}',
    /* headline smash-in */
    'ks-c{display:inline-block;opacity:0;transform:translateY(-.9em) rotate(-8deg) scale(1.3);filter:blur(4px);animation:kschar .55s cubic-bezier(.2,1.4,.4,1) forwards;animation-delay:var(--cd)}',
    '@keyframes kschar{to{opacity:1;transform:none;filter:none}}',
    '.kshit{animation:kshit .4s ease-out}',
    '@keyframes kshit{0%{transform:translateX(0)}20%{transform:translateX(-4px) skewX(-3deg)}45%{transform:translateX(3px)}70%{transform:translateX(-1px)}100%{transform:none}}',
    '.hero h1 .kshl{position:relative;display:block;width:fit-content}',
    'ks-w{display:inline-block;white-space:nowrap}',
    '.ksshow ks-c{animation:none!important;opacity:1!important;transform:none!important;filter:none!important}',
    '.hero h1 .kshl::after{content:"";position:absolute;left:0;right:0;bottom:-.06em;height:.08em;border-radius:9px;background:linear-gradient(90deg,#ff5a1f,#19b5fe);transform:scaleX(0);transform-origin:left;transition:transform .8s cubic-bezier(.2,.8,.2,1)}',
    '.hero h1.ksdone .kshl::after{transform:scaleX(1)}',
    /* spotlight glow that follows the cursor on cards */
    '.ksspot{position:relative;isolation:isolate}',
    '.ksglow{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;opacity:0;transition:opacity .35s;background:radial-gradient(260px circle at var(--mx,50%) var(--my,50%),rgba(255,90,31,.16),transparent 65%)}',
    '.ksspot:hover>.ksglow{opacity:1}',
    '.ksspot::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:1px;opacity:0;transition:opacity .35s;background:radial-gradient(200px circle at var(--mx,50%) var(--my,50%),rgba(255,90,31,.9),rgba(25,181,254,.5) 40%,transparent 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}',
    '.ksspot:hover::after{opacity:1}',
    /* product cards: lift, image zoom, review badge slide */
    '#shop article.p{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,opacity .7s ease}',
    '#shop article.p:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(0,0,0,.45)}',
    '#shop article.p .thumb{overflow:hidden}',
    '#shop article.p .thumb img{transition:transform .7s cubic-bezier(.2,.8,.2,1),filter .4s}',
    '#shop article.p:hover .thumb img{transform:scale(1.08);filter:saturate(1.15)}',
    '#shop article.p .play{transition:transform .35s cubic-bezier(.3,1.5,.5,1),background .3s}',
    '#shop article.p:hover .play{transform:translateY(-3px) scale(1.06)}',
    /* buttons: press feel + magnetic pull */
    '.btn,.navcta,.chip,.copy{transition:transform .25s cubic-bezier(.3,1.5,.5,1),box-shadow .25s,background .2s,border-color .2s}',
    '.ksm .btn.ksr.ksin{transition:transform .25s cubic-bezier(.3,1.5,.5,1),opacity .7s ease,box-shadow .25s}',
    '.btn:active,.navcta:active,.chip:active,.copy:active{transform:scale(.95)!important}',
    /* brand ticker */
    '.ksticker{overflow:hidden;max-width:100%;min-width:0;-webkit-mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}',
    '.ksticker>.kstrack{display:flex;gap:inherit;width:max-content;flex-wrap:nowrap!important;animation:kstick 22s linear infinite}',
    '.ksticker>.kstrack>*{flex:none;white-space:nowrap}',
    '.ksticker:hover>.kstrack{animation-play-state:paused}',
    '@keyframes kstick{to{transform:translateX(-50%)}}'
  ].join('\n');
  var st = D.createElement('style'); st.id = 'ks-motion2-css'; st.textContent = css; D.head.appendChild(st);

  /* 1. Smooth scrolling (desktop mouse/trackpad only; phones already scroll smoothly) */
  function smooth() {
    if (!fine) return;
    var s = D.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js';
    s.onload = function () {
      if (!window.Lenis) return;
      R.style.scrollBehavior = 'auto';
      var nav = D.querySelector('nav.mnav'), off = -((nav && nav.offsetHeight) || 0) - 8;
      var lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true, anchors: { offset: off } });
      window.ksLenis = lenis;
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
      $$('#kstop').forEach(function (b) { b.addEventListener('click', function () { lenis.scrollTo(0, { duration: 1.4 }); }); });
    };
    D.head.appendChild(s);
  }

  /* 2. Glass menu: blurs once you scroll, hides going down, slides back going up */
  function navFx() {
    var nav = D.querySelector('nav.mnav'); if (!nav) return;
    var last = scrollY, tick = false;
    function upd() {
      tick = false;
      var y = scrollY, down = y > last + 4, up = y < last - 4;
      nav.classList.toggle('ksnav-s', y > 20);
      if (down && y > 320 && !nav.matches(':focus-within, :hover')) nav.classList.add('ksnav-h');
      else if (up || y < 320) nav.classList.remove('ksnav-h');
      if (down || up) last = y;
    }
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  /* 3. Headline letters smash in one by one */
  function headline() {
    var h = D.querySelector('.hero h1'); if (!h || h.dataset.kssplit) return;
    h.dataset.kssplit = 1;
    var label = h.textContent.replace(/\s+/g, ' ').trim();
    h.setAttribute('aria-label', label);
    $$(':scope > span', h).forEach(function (sp) { sp.classList.add('kshl'); });
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = D.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (word) {
            if (!word) return;
            if (/^\s+$/.test(word)) { frag.appendChild(D.createTextNode(' ')); return; }
            var w = D.createElement('ks-w'); w.setAttribute('aria-hidden', 'true');
            word.split('').forEach(function (ch) {
              var s = D.createElement('ks-c'); s.textContent = ch;
              s.style.setProperty('--cd', (0.15 + i++ * 0.045) + 's'); w.appendChild(s);
            });
            frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(h);
    var total = (0.15 + i * 0.045 + 0.45) * 1000;
    setTimeout(function () { h.classList.add('kshit', 'ksdone'); }, total);
    setTimeout(function () { h.classList.add('ksshow'); }, total + 1500);   // safety: never leave the headline hidden
  }

  /* 4. Spotlight glow + glowing border that follows the cursor */
  function spotlight() {
    if (!fine) return;
    $$('.code, .wc, .cc, #shop article.p, .ytstore').forEach(function (c) {
      if (c.classList.contains('ksspot')) return;
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      c.classList.add('ksspot');
      var g = D.createElement('span'); g.className = 'ksglow'; c.insertBefore(g, c.firstChild);
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* 5. Magnetic buttons: drift toward the cursor a few pixels */
  function magnetic() {
    if (!fine) return;
    $$('.btn, .navcta').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = 'translate(' + (x * 8).toFixed(1) + 'px,' + (y * 6 - 2).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* 6. "Also reviewed" brands scroll as an endless ticker */
  function ticker() {
    $$('.wrow > div').forEach(function (d) {
      var lbl = d.querySelector('.lbl'), b = d.querySelector('.brands');
      if (!lbl || !b || !/also/i.test(lbl.textContent) || b.classList.contains('ksticker')) return;
      var items = Array.prototype.slice.call(b.children); if (items.length < 4) return;
      var track = D.createElement('div'); track.className = 'kstrack';
      items.forEach(function (it) { track.appendChild(it); });
      items.forEach(function (it) { var c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
      b.appendChild(track); b.classList.add('ksticker');
    });
  }

  function init() {
    try { headline(); } catch (e) {}
    try { navFx(); } catch (e) {}
    try { spotlight(); magnetic(); } catch (e) {}
    try { ticker(); } catch (e) {}
    try { smooth(); } catch (e) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


/* ============================================================
   ks-analytics  ·  GoatCounter (karansharma123)
   Counts page visits on every page, plus clicks on:
   Amazon / Flipkart / Myntra buy links, discount-code copies,
   booking + brand-brief buttons, YouTube / Instagram / socials,
   YouTube Store, Racket Finder and review pages.
   Dashboard: https://karansharma123.goatcounter.com
   ============================================================ */
(function () {
  'use strict';
  if (window.__ksGC) return; window.__ksGC = 1;
  var D = document;
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;

  var s = D.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://karansharma123.goatcounter.com/count');
  D.head.appendChild(s);

  function slug(t) { return String(t || '').toLowerCase().replace(/₹/g, 'rs').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'item'; }
  function productName(el) {
    var card = el.closest('article, .rv, .facts, .card, .pc, .p');
    var h = card && card.querySelector('h1, h2, h3');
    return h ? h.textContent.trim() : D.title.replace(/\s*[|·-].*$/, '');
  }
  function send(path, title) {
    var go = function () {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title || path, event: true });
    };
    if (window.goatcounter && window.goatcounter.count) go(); else setTimeout(go, 800);
  }

  D.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;

    var copy = t.closest('.copy');
    if (copy) { var code = copy.dataset.c || copy.textContent.trim(); send('code-copy-' + slug(code), 'Copied code ' + code); return; }

    var a = t.closest('a[href]'); if (!a) return;
    var h = a.href || '', txt = a.textContent.replace(/\s+/g, ' ').trim();
    var host = ''; try { host = new URL(h, location.href).hostname; } catch (err) {}

    if (/amazon\.|amzn\./.test(host)) return send('buy-amazon-' + slug(productName(a)), 'Amazon: ' + productName(a));
    if (/flipkart\.|fktr\.in|ekaro|earnkaro/.test(host)) return send('buy-flipkart-' + slug(productName(a)), 'Flipkart: ' + productName(a));
    if (/myntra\./.test(host)) return send('buy-myntra-' + slug(productName(a)), 'Myntra: ' + productName(a));
    if (/hundred|li-?ning|maxbolt/.test(host)) return send('brand-store-' + slug(host), 'Brand store: ' + host);
    if (/topmate\.io/.test(host) || a.hasAttribute('data-book') || /^mailto:.*booking/i.test(h)) return send('book-' + slug(a.dataset.book || a.dataset.title || txt), 'Booking: ' + (a.dataset.title || txt));
    if (/^mailto:/i.test(h)) return send('email-' + slug(txt), 'Email: ' + txt);
    if (/youtube\.com/.test(host) && /\/store/.test(h)) return send('youtube-store', 'YouTube Store');
    if (/youtube\.com|youtu\.be/.test(host)) return send(/sub_confirmation/.test(h) ? 'youtube-subscribe' : 'youtube-' + slug(txt), 'YouTube: ' + txt);
    if (/instagram\.com/.test(host)) return send('social-instagram', 'Instagram');
    if (/(^|\.)x\.com|twitter\.com/.test(host)) return send('social-x', 'X');
    if (/facebook\.com/.test(host)) return send('social-facebook', 'Facebook');
    if (/linkedin\.com/.test(host)) return send('social-linkedin', 'LinkedIn');
    if (host === location.hostname) {
      if (/brand-enquiry|#brief/.test(h)) return send('brand-brief', 'Brand brief');
      if (/racket-finder/.test(h)) return send('racket-finder', 'Racket Finder');
    }
  }, true);

  D.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'brief') send('brand-brief-submitted', 'Brand brief submitted');
  }, true);
})();

/* lightweight YouTube player: swap thumbnail for the real player on click */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.yt[data-id]');if(!a)return;e.preventDefault();var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.id+'?autoplay=1&rel=0';f.title=a.getAttribute('aria-label')||'YouTube video';f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';f.allowFullscreen=true;a.replaceWith(f);try{gtag('event','video_play',{video_id:a.dataset.id})}catch(_){}} );
