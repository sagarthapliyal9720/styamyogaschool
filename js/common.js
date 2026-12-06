/* Loads header + footer on every page, and handles shared behaviour.
   Each page sets <body data-root=""> (index) or data-root="../" (pages folder). */
(async function () {
  const root = document.body.dataset.root || '';
  const WA_NUMBER = '919720544184';

  async function include(id, file) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
      const res = await fetch(root + 'includes/' + file);
      el.innerHTML = (await res.text()).replaceAll('{{root}}', root);
    } catch (err) {
      console.error('Could not load ' + file + '. Use a local server (VS Code Live Server).', err);
    }
  }

  await Promise.all([include('site-header', 'header.html'), include('site-footer', 'footer.html')]);

  // active link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#mainNav a[href]').forEach(a => {
    if (a.getAttribute('href').split('/').pop() === current) {
      a.classList.add('active');
      const parent = a.closest('.dropdown');
      if (parent) parent.querySelector('.nav-link').classList.add('active');
    }
  });

  // header style on scroll
  const header = document.getElementById('siteHeader');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // enquiry form -> WhatsApp (no backend needed)
  const form = document.getElementById('enrollForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const note = document.getElementById('enNote');
      if (!form.checkValidity()) { note.hidden = false; return; }
      note.hidden = true;
      const v = id => document.getElementById(id).value.trim();
      const text = `Namaste, I want to enroll.%0AName: ${encodeURIComponent(v('enName'))}%0APhone: ${encodeURIComponent(v('enPhone'))}%0AEmail: ${encodeURIComponent(v('enEmail'))}%0AProgram: ${encodeURIComponent(v('enProgram'))}%0AMessage: ${encodeURIComponent(v('enMsg'))}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener');
      form.reset();
      bootstrap.Modal.getInstance(document.getElementById('enrollModal')).hide();
    });
  }
})();