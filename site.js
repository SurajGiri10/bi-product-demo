// SaarBI website. Contact details and the form destination live here, in one place.
const SITE = {
  phone: '',          // e.g. '+91 98765 43210'  (shown on the site; leave '' to hide)
  whatsapp: '',       // digits only with country code, e.g. '919876543210'
  email: '',          // e.g. 'hello@saarbi.in'
  // Where demo requests go. Leave '' until a form service is set up:
  // the form then opens WhatsApp (or email) with the details filled in.
  // Later: a Web3Forms / Formspree endpoint, or our own app.saarbi.in/api/enquiry.
  formEndpoint: '',
  formAccessKey: ''   // only needed for Web3Forms
};

// Mobile menu
document.querySelectorAll('.menu').forEach(btn => btn.addEventListener('click', () => {
  const nav = document.getElementById(btn.getAttribute('aria-controls'));
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
}));

// Fill in contact details wherever the page asks for them
document.querySelectorAll('[data-contact]').forEach(el => {
  const kind = el.dataset.contact, v = SITE[kind];
  if (!v) { (el.closest('[data-contact-row]') || el).hidden = true; return; }
  if (kind === 'phone') { el.textContent = v; el.href = 'tel:' + v.replace(/\s/g, ''); }
  if (kind === 'email') { el.textContent = v; el.href = 'mailto:' + v; }
  if (kind === 'whatsapp') { el.href = 'https://wa.me/' + v; }
});
if (!SITE.phone && !SITE.email && !SITE.whatsapp) {
  document.querySelectorAll('[data-contact-empty]').forEach(el => el.hidden = false);
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// Book a demo form
const form = document.getElementById('demo-form');
if (form) {
  const msg = document.getElementById('form-msg');
  const show = (cls, html) => { msg.className = cls; msg.innerHTML = html; msg.hidden = false; msg.focus(); };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return; // spam trap
    const d = Object.fromEntries(new FormData(form));
    const text = [
      'Demo request for SaarBI',
      'Name: ' + d.name, 'Company: ' + d.company, 'Phone: ' + d.phone,
      d.email && 'Email: ' + d.email, d.city && 'City: ' + d.city,
      d.software && 'Accounting software: ' + d.software,
      d.users && 'People who need dashboards: ' + d.users,
      d.message && 'Message: ' + d.message
    ].filter(Boolean).join('\n');

    if (SITE.formEndpoint) {
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const body = { ...d, subject: 'SaarBI demo request from ' + d.company, message_full: text };
        if (SITE.formAccessKey) body.access_key = SITE.formAccessKey;
        delete body.website;
        const r = await fetch(SITE.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
        if (!r.ok) throw new Error();
        form.reset();
        show('ok', '<b>Thank you, ' + escapeHtml(d.name) + '.</b> We have your request and will call you within one working day to fix a time.');
      } catch {
        show('err', 'Sorry, that did not go through. Please try again, or reach us using the details on this page.');
      } finally { btn.disabled = false; btn.textContent = 'Request a demo'; }
      return;
    }
    if (SITE.whatsapp) { window.open('https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); show('ok', 'WhatsApp has opened with your details. Press send there and we will reply soon.'); return; }
    if (SITE.email) { location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('SaarBI demo request from ' + d.company) + '&body=' + encodeURIComponent(text); show('ok', 'Your email app has opened with your details. Press send there and we will reply soon.'); return; }
    show('ok', '<b>Thank you, ' + escapeHtml(d.name) + '.</b> Demo booking opens very soon. Please check back in a few days.');
  });
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
