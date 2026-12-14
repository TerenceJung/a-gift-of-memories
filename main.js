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

// ----- Spinning photo carousel (home page) -----
// Spins slowly on its own. Pauses on hover, on keyboard focus, or with the Pause button.
// Clicking a photo opens that person's bio on the About page.
(function () {
  var root = document.querySelector('[data-carousel]');
  if (!root) return;

  var stage = root.querySelector('.carousel-stage');
  var ring = root.querySelector('.carousel-ring');
  var items = ring.querySelectorAll('.carousel-item');
  var n = items.length;
  if (!n) return;

  var step = 360 / n;
  var angle = 0;          // current rotation
  var target = null;      // where the buttons are steering to (null = free spin)
  var hovering = false, focused = false, paused = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pauseBtn = root.querySelector('[data-pause]');

  // Lay the photos out on an imaginary turning ring. Photos in front are big and
  // bright; photos in back are smaller and faded. Every photo always faces you.
  function draw() {
    var w = stage.clientWidth;
    var cardW = items[0].offsetWidth;
    var rx = Math.min(w / 2 - cardW / 2 - 8, 430);   // how wide the ring is
    for (var i = 0; i < n; i++) {
      var theta = (angle + i * step) * Math.PI / 180;
      var depth = (Math.cos(theta) + 1) / 2;          // 1 = front, 0 = back
      var x = Math.sin(theta) * rx;
      var scale = 0.55 + 0.45 * depth;
      items[i].style.transform = 'translateX(' + x.toFixed(1) + 'px) scale(' + scale.toFixed(3) + ')';
      items[i].style.opacity = (0.35 + 0.65 * depth).toFixed(3);
      items[i].style.zIndex = Math.round(depth * 100);
      items[i].style.filter = depth < 0.5 ? 'blur(' + ((0.5 - depth) * 3).toFixed(2) + 'px)' : 'none';
    }
  }

  function setPaused(p) {
    paused = p;
    pauseBtn.textContent = p ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
  }

  // Rotate so a given photo faces the front
  function goTo(index) {
    var want = -index * step;
    // pick the nearest equivalent angle so it turns the short way
    var diff = ((want - angle) % 360 + 540) % 360 - 180;
    target = angle + diff;
  }
  function frontIndex() {
    return ((Math.round(-angle / step) % n) + n) % n;
  }

  root.querySelector('[data-next]').addEventListener('click', function () { goTo(frontIndex() + 1); });
  root.querySelector('[data-prev]').addEventListener('click', function () { goTo(frontIndex() - 1); });
  pauseBtn.addEventListener('click', function () { setPaused(!paused); });

  stage.addEventListener('mouseenter', function () { hovering = true; });
  stage.addEventListener('mouseleave', function () { hovering = false; });
  for (var i = 0; i < n; i++) {
    (function (idx) {
      var link = items[idx].querySelector('a');
      link.addEventListener('focus', function () { focused = true; goTo(idx); });
      link.addEventListener('blur', function () { focused = false; });
    })(i);
  }

  if (reduceMotion) setPaused(true);

  var last = null;
  function tick(t) {
    var dt = last === null ? 0 : Math.min(t - last, 50);
    last = t;
    if (target !== null) {
      var d = target - angle;
      if (Math.abs(d) < 0.1) { angle = target; target = null; }
      else angle += d * (reduceMotion ? 1 : Math.min(1, dt / 120));
    } else if (!paused && !hovering && !focused) {
      angle -= dt * 0.012;   // spin speed (degrees per millisecond)
    }
    draw();
    requestAnimationFrame(tick);
  }

  draw();
  window.addEventListener('resize', draw);
  requestAnimationFrame(tick);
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
