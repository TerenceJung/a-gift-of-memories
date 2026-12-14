// A Gift of Memories — small helpers. The site works without this file;
// it only adds the mobile menu button and the contact form behavior.

document.documentElement.classList.add('js');

// ----- Mobile menu toggle -----
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
      toggle.focus();
    }
  });
})();

// ----- Contact form (no server needed) -----
// Builds an email from the form fields and opens the visitor's email app,
// addressed to A Gift of Memories. Nothing is stored or sent by this website itself.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var TO = 'eternalecho456@gmail.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var name = form.elements['name'].value.trim();
    var email = form.elements['email'].value.trim();
    var phone = form.elements['phone'].value.trim();
    var topic = form.elements['topic'].value;
    var message = form.elements['message'].value.trim();

    var subject = 'A Gift of Memories: ' + topic + (name ? ' (from ' + name + ')' : '');
    var body =
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      (phone ? 'Phone: ' + phone + '\n' : '') +
      'Topic: ' + topic + '\n\n' +
      message + '\n';

    var url = 'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    window.location.href = url;

    var status = document.getElementById('form-status');
    if (status) {
      status.textContent =
        'Your email app should open with your message ready to send. ' +
        'If it does not, please email us directly at ' + TO + '.';
    }
  });
})();
