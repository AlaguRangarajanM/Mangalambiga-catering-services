// Sri Mangalambiga Catering Service — site behaviour

document.addEventListener('DOMContentLoaded', () => {

  /* ---- mobile nav toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- menu category tabs (services page) ---- */
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });

  /* ---- contact form ---- */
  const form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const event = form.querySelector('#event').value;
      const date = form.querySelector('#date').value;
      const guests = form.querySelector('#guests').value.trim();
      const message = form.querySelector('#message').value.trim();

      const subject = encodeURIComponent(`Catering Enquiry — ${event || 'Event'} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEvent type: ${event}\nEvent date: ${date}\nGuest count: ${guests}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:mangalambigacatering@gmail.com?subject=${subject}&body=${body}`;

      const success = document.getElementById('form-success');
      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 8000);
      }
      form.reset();
    });
  }

  /* ---- footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
