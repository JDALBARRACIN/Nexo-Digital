/* Nexo Digital · JavaScript vanilla.
   Cada bloque se protege con comprobaciones, así el mismo archivo sirve
   para index.html y tarjeta.html sin errores de consola. */
(function () {
  'use strict';
  var WA = '573117141579'; // Número de WhatsApp (sin + ni espacios)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Año automático en el footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Menú móvil
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function closeMenu() { if (menu && burger) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  // Navegación suave (el CSS aporta scroll-padding para la barra fija)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      closeMenu();
    });
  });

  // Enlace activo según la sección visible
  var links = document.querySelectorAll('.menu a');
  if ('IntersectionObserver' in window && links.length) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (l) {
          l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var s = document.querySelector(l.getAttribute('href')); if (s) spy.observe(s); });
  }

  // Animaciones al hacer scroll
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('in'); });

  // Formulario: valida y abre WhatsApp con el mensaje
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = form.elements.nombre, m = form.elements.mensaje, ok = true;
      [[n, 'Escribe tu nombre (mínimo 2 letras).', n.value.trim().length >= 2],
       [m, 'Cuéntanos tu idea en al menos 10 caracteres.', m.value.trim().length >= 10]].forEach(function (c) {
        var bad = !c[2];
        c[0].setAttribute('aria-invalid', String(bad));
        document.getElementById('err-' + c[0].name).textContent = bad ? c[1] : '';
        if (bad) ok = false;
      });
      if (!ok) return;
      var txt = 'Hola Nexo Digital, soy ' + n.value.trim() + '. ' + m.value.trim();
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      form.reset();
    });
  }

  // Tarjeta digital: copiar enlace
  var copy = document.getElementById('copy-link'), toast = document.getElementById('toast');
  if (copy && toast) copy.addEventListener('click', function () {
    var done = function (msg) { toast.textContent = msg; setTimeout(function () { toast.textContent = ''; }, 2500); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { done('Enlace copiado.'); }, function () { done('No se pudo copiar. Cópialo desde la barra del navegador.'); });
    else done('Copia el enlace desde la barra del navegador.');
  });

  // Barra de progreso de lectura y botón "volver arriba"
  var bar = document.getElementById('progress'), top = document.getElementById('to-top');
  if (bar || top) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
      if (top) top.classList.toggle('show', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  }

  // Tarjetas de proyecto: ligera inclinación 3D siguiendo el cursor (solo con mouse)
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project').forEach(function (p) {
      p.addEventListener('pointermove', function (e) {
        var r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        p.style.transform = 'perspective(800px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg) translateY(-4px)';
      });
      p.addEventListener('pointerleave', function () { p.style.transform = ''; });
    });
  }

  // Hero: red de nodos que se conectan al acercar el cursor
  var cv = document.getElementById('net');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), nodes = [], mouse = { x: -999, y: -999 }, W, H, raf;
    var cols = ['#7C3AED', '#06B6D4', '#F97373', '#FACC15'];
    var size = function () {
      W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
      var count = Math.min(60, Math.floor(W / 22));
      nodes = [];
      for (var i = 0; i < count; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, c: cols[i % 4] });
    };
    var draw = function () {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(function (a, i) {
        if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; }
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.strokeStyle = 'rgba(148,163,184,' + (.22 * (1 - d / 120)) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        var m = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (m < 170) { ctx.strokeStyle = 'rgba(6,182,212,' + (.7 * (1 - m / 170)) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = a.c; ctx.globalAlpha = .85; ctx.beginPath(); ctx.arc(a.x, a.y, 2.6, 0, 6.283); ctx.fill(); ctx.globalAlpha = 1;
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    cv.parentElement.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); size(); draw(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) draw(); });
    size(); draw();
  }
})();
