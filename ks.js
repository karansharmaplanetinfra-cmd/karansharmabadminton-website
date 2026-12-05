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
