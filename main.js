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

// ----- Photo orbit (home page hero) -----
// Photos circle around a glowing ring over the landscape. Pauses on hover, on keyboard
// focus, or with the Pause button. Clicking a photo opens that person's bio on the About page.
(function () {
  var root = document.querySelector('[data-orbit]');
  if (!root) return;

  var ring = root.querySelector('.orbit-ring');
  var sparksBox = root.querySelector('.orbit-sparks');
  var items = root.querySelectorAll('.orbit-item');
  var n = items.length;
  if (!n) return;

  var step = 360 / n;
  var angle = 0, target = null;
  var hovering = false, focused = false, paused = false;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pauseBtn = root.querySelector('[data-pause]');

  // each photo gets its own slight tilt, like prints laid around the ring
  var tilts = [];
  for (var i = 0; i < n; i++) tilts.push(((i * 37) % 9) - 4);   // -4..4 degrees

  var sparks = [];
  for (var k = 0; k < 6; k++) {
    var d = document.createElement('span');
    d.className = 'orbit-spark';
    sparksBox.appendChild(d);
    sparks.push({ el: d, offset: k * 60 + 15 });
  }

  function geometry() {
    var w = root.clientWidth, h = root.clientHeight;
    var small = w < 700;
    return {
      cx: w / 2,
      cy: h * (small ? 0.46 : 0.47),
      rx: small ? w * 0.44 : w * 0.42,
      ry: h * (small ? 0.2 : 0.2)
    };
  }

  function draw() {
    var g = geometry();
    ring.style.width = (g.rx * 2) + 'px';
    ring.style.height = (g.ry * 2) + 'px';
    ring.style.transform = 'translate(' + (g.cx - g.rx) + 'px,' + (g.cy - g.ry) + 'px)';

    for (var i = 0; i < n; i++) {
      var t = (angle + i * step) * Math.PI / 180;
      var depth = (Math.cos(t) + 1) / 2;              // 1 = front, 0 = back
      var x = g.cx + Math.sin(t) * g.rx;
      var y = g.cy + Math.cos(t) * g.ry;
      var scale = 0.25 + 0.75 * Math.pow(depth, 4);
      var turn = -Math.sin(t) * 18;
      items[i].style.transform =
        'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) perspective(900px) rotateY(' + turn.toFixed(1) + 'deg) rotate(' + tilts[i] + 'deg) scale(' + scale.toFixed(3) + ')';
      items[i].style.zIndex = 10 + Math.round(depth * 200);
      items[i].style.opacity = (0.75 + 0.25 * depth).toFixed(2);
      items[i].style.filter = depth < 0.45 ? 'blur(' + ((0.45 - depth) * 4).toFixed(2) + 'px)' : 'none';
    }

    for (var s = 0; s < sparks.length; s++) {
      var a = (angle * 1.8 + sparks[s].offset) * Math.PI / 180;
      var sd = (Math.cos(a) + 1) / 2;
      sparks[s].el.style.transform = 'translate(' + (g.cx + Math.sin(a) * g.rx).toFixed(1) + 'px,' + (g.cy + Math.cos(a) * g.ry).toFixed(1) + 'px) scale(' + (0.5 + 0.7 * sd).toFixed(2) + ')';
      sparks[s].el.style.opacity = (0.5 + 0.5 * sd).toFixed(2);
    }
  }

  function setPaused(p) {
    paused = p;
    pauseBtn.textContent = p ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
  }
  function goTo(index) {
    var want = -index * step;
    var diff = ((want - angle) % 360 + 540) % 360 - 180;
    target = angle + diff;
  }
  function frontIndex() { return ((Math.round(-angle / step) % n) + n) % n; }

  root.querySelector('[data-next]').addEventListener('click', function () { goTo(frontIndex() + 1); });
  root.querySelector('[data-prev]').addEventListener('click', function () { goTo(frontIndex() - 1); });
  pauseBtn.addEventListener('click', function () { setPaused(!paused); });
  var list = root.querySelector('.orbit-list');
  list.addEventListener('mouseover', function () { hovering = true; });
  list.addEventListener('mouseleave', function () { hovering = false; });
  for (var i2 = 0; i2 < n; i2++) {
    (function (idx) {
      var link = items[idx].querySelector('a');
      link.addEventListener('focus', function () { focused = true; goTo(idx); });
      link.addEventListener('blur', function () { focused = false; });
    })(i2);
  }

  if (reduceMotion) setPaused(true);

  var last = null;
  function tick(t) {
    var dt = last === null ? 0 : Math.min(t - last, 50);
    last = t;
    if (target !== null) {
      var d = target - angle;
      if (Math.abs(d) < 0.1) { angle = target; target = null; }
      else angle += d * (reduceMotion ? 1 : Math.min(1, dt / 140));
    } else if (!paused && !hovering && !focused) {
      angle -= dt * 0.006;   // spin speed (degrees per millisecond)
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
