const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
if (toggle && nav) {
  const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });
}
const quoteForm = document.querySelector('#quote-form');
if (quoteForm) {
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const data = new FormData(quoteForm);
    const lines = [
      'Hello Mazie Engineering, I would like a project quote.',
      `Project: ${data.get('project')}`,
      `Material preference: ${data.get('material')}`,
      `Approx. width: ${data.get('width') ? `${data.get('width')} m` : 'Not provided'}`,
      `Approx. height: ${data.get('height') ? `${data.get('height')} m` : 'Not provided'}`,
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Location: ${data.get('location') || 'Not provided'}`,
      `Details: ${data.get('details')}`
    ];
    const status = document.querySelector('#form-status');
    status.textContent = 'Your quote request is ready. WhatsApp will open so you can review and send it to Mazie Engineering.';
    window.open(`https://wa.me/263774781493?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  });
}
