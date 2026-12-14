// A Gift of Memories — small helpers. The site still works without this file;
// it adds the mobile menu, the fade-in on scroll, and the contact form behavior.

document.documentElement.classList.add('js');

// ----- Mobile menu -----
(function () {
  var btn = document.querySelector('.gm-menu-btn');
  var nav = document.getElementById('gm-nav');
  if (!btn || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
})();

// ----- Fade-in on scroll -----
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });

  // Safety net: never leave anything hidden for long.
  setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 4000);
})();

// ----- Contact form (no server needed) -----
// Opens the visitor's email app with the message filled in. Nothing is stored by this site.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var TO = 'eternalecho456@gmail.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var f = form.elements;
    var name = f['name'].value.trim();
    var subject = 'A Gift of Memories: ' + f['topic'].value + (name ? ' (from ' + name + ')' : '');
    var body =
      'Name: ' + name + '\n' +
      'Email: ' + f['email'].value.trim() + '\n' +
      (f['phone'].value.trim() ? 'Phone: ' + f['phone'].value.trim() + '\n' : '') +
      'Topic: ' + f['topic'].value + '\n\n' +
      f['message'].value.trim() + '\n';

    window.location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    var status = document.getElementById('form-status');
    if (status) {
      status.textContent = 'Your email app should open with your message ready to send. ' +
        'If it does not, please email us directly at ' + TO + '.';
    }
  });
})();
