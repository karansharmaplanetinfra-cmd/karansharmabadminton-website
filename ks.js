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
