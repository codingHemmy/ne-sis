/* =================================================================
   NOËSIS — MAIN JS
   Particle System, Animations, Interactions
   ================================================================= */

(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = window.innerWidth < 768;

  /* =================================================================
     LOADING CURTAIN
     ================================================================= */
  var curtain = document.getElementById('curtain');

  function liftCurtain() {
    if (curtain) curtain.classList.add('lifted');
  }

  // Lift after fonts + small delay
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      setTimeout(liftCurtain, 200);
    });
  } else {
    window.addEventListener('load', function () {
      setTimeout(liftCurtain, 200);
    });
  }

  /* =================================================================
     HERO — CHARACTER ANIMATION DELAYS
     ================================================================= */
  var chars = document.querySelectorAll('.hero-title .char');
  var baseDelay = 600; // ms after page load
  chars.forEach(function (c, i) {
    c.style.animationDelay = (baseDelay + i * 80) + 'ms';
  });

  /* =================================================================
     HERO — PARTICLE CANVAS
     ================================================================= */
  var canvas = document.getElementById('particleCanvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var particles = [];
  var mouseX = -9999;
  var mouseY = -9999;
  var pCount = isMobile ? 40 : 90;

  function sizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles = [];
    if (!canvas) return;
    for (var i = 0; i < pCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.2 + 0.4,
        o: Math.random() * 0.25 + 0.08,
        // Each particle drifts with a slow sinusoidal wobble
        phase: Math.random() * Math.PI * 2,
        wobble: 0.0005 + Math.random() * 0.001
      });
    }
  }

  var connectionDist = isMobile ? 90 : 110;

  function renderParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    var now = Date.now() * 0.001;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      // Mouse repulsion
      var dx = p.x - mouseX;
      var dy = p.y - mouseY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160 && dist > 0) {
        var force = (160 - dist) / 160 * 0.25;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      // Sinusoidal drift
      p.vx += Math.sin(now + p.phase) * 0.003;
      p.vy += Math.cos(now * 0.7 + p.phase) * 0.003;

      p.x += p.vx;
      p.y += p.vy;

      // Damping
      p.vx *= 0.988;
      p.vy *= 0.988;

      // Wrap edges
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.y > canvas.height + 10) p.y = -10;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(170,195,255,' + p.o + ')';
      ctx.fill();

      // Connections
      for (var j = i + 1; j < particles.length; j++) {
        var p2 = particles[j];
        var cdx = p.x - p2.x;
        var cdy = p.y - p2.y;
        var cd = cdx * cdx + cdy * cdy;
        if (cd < connectionDist * connectionDist) {
          var alpha = 0.05 * (1 - Math.sqrt(cd) / connectionDist);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = 'rgba(120,155,255,' + alpha + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    if (!reducedMotion) requestAnimationFrame(renderParticles);
  }

  sizeCanvas();
  initParticles();
  if (!reducedMotion) renderParticles();

  window.addEventListener('resize', function () {
    isMobile = window.innerWidth < 768;
    sizeCanvas();
    // Only reinit if count changed significantly
    var newCount = isMobile ? 40 : 90;
    if (newCount !== pCount) {
      pCount = newCount;
      initParticles();
    }
  });

  if (!isMobile) {
    window.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
  }

  /* =================================================================
     PHILOSOPHY — KNOWLEDGE GRAPH CANVAS
     ================================================================= */
  var gCanvas = document.getElementById('graphCanvas');
  var gCtx = gCanvas ? gCanvas.getContext('2d') : null;
  var gNodes = [];
  var gInitialized = false;

  function sizeGraphCanvas() {
    if (!gCanvas) return;
    var rect = gCanvas.parentElement.getBoundingClientRect();
    gCanvas.width = rect.width;
    gCanvas.height = rect.height;
  }

  function initGraph() {
    gNodes = [];
    if (!gCanvas) return;
    var cx = gCanvas.width / 2;
    var cy = gCanvas.height / 2;
    var total = 22;
    var maxR = Math.min(cx, cy) * 0.85;

    // Create nodes in organic clusters
    for (var i = 0; i < total; i++) {
      var layer = Math.floor(i / 7);
      var angle = (i / 7) * Math.PI * 2 + layer * 1.2 + Math.random() * 0.8;
      var radius = 40 + layer * (maxR / 3.5) + Math.random() * 30;

      gNodes.push({
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
        bx: cx + Math.cos(angle) * radius,
        by: cy + Math.sin(angle) * radius,
        r: 1.5 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.002 + Math.random() * 0.004,
        amp: 3 + Math.random() * 10
      });
    }
  }

  function drawGraph() {
    if (!gCtx) return;
    var t = Date.now();
    gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

    // Update positions
    for (var i = 0; i < gNodes.length; i++) {
      var n = gNodes[i];
      n.x = n.bx + Math.sin(t * n.speed + n.phase) * n.amp;
      n.y = n.by + Math.cos(t * n.speed * 0.8 + n.phase + 1) * n.amp;
    }

    // Edges
    for (var i = 0; i < gNodes.length; i++) {
      for (var j = i + 1; j < gNodes.length; j++) {
        var dx = gNodes[i].x - gNodes[j].x;
        var dy = gNodes[i].y - gNodes[j].y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          var alpha = 0.1 * (1 - d / 130);
          gCtx.beginPath();
          gCtx.moveTo(gNodes[i].x, gNodes[i].y);
          gCtx.lineTo(gNodes[j].x, gNodes[j].y);
          gCtx.strokeStyle = 'rgba(120,155,255,' + alpha + ')';
          gCtx.lineWidth = 0.5;
          gCtx.stroke();
        }
      }
    }

    // Nodes
    for (var i = 0; i < gNodes.length; i++) {
      var n = gNodes[i];

      // Glow halo
      gCtx.beginPath();
      gCtx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2);
      gCtx.fillStyle = 'rgba(120,155,255,0.03)';
      gCtx.fill();

      // Node
      gCtx.beginPath();
      gCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      gCtx.fillStyle = 'rgba(140,175,255,0.4)';
      gCtx.fill();
    }

    if (!reducedMotion) requestAnimationFrame(drawGraph);
  }

  /* =================================================================
     NAV — GLASS EFFECT ON SCROLL
     ================================================================= */
  var nav = document.getElementById('nav');

  function checkNavScroll() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('glass');
    } else {
      nav.classList.remove('glass');
    }
  }

  window.addEventListener('scroll', checkNavScroll, { passive: true });
  checkNavScroll();

  /* =================================================================
     MOBILE MENU
     ================================================================= */
  var navToggle = document.getElementById('navToggle');
  var mobileOverlay = document.getElementById('mobileOverlay');

  if (navToggle && mobileOverlay) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.classList.toggle('open');
      mobileOverlay.classList.toggle('open', open);
      mobileOverlay.setAttribute('aria-hidden', !open);
      navToggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileOverlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navToggle.classList.remove('open');
        mobileOverlay.classList.remove('open');
        mobileOverlay.setAttribute('aria-hidden', 'true');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* =================================================================
     INTERSECTION OBSERVER — REVEALS
     ================================================================= */
  var revealEls = document.querySelectorAll('[data-reveal]');

  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Stagger siblings with same parent
        var siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
        var idx = Array.from(siblings).indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 70) + 'ms';
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(function (el) { revealObs.observe(el); });

  /* =================================================================
     DIVIDER LINES
     ================================================================= */
  var dividerLines = document.querySelectorAll('.divider-line');

  var divObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        divObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  dividerLines.forEach(function (el) { divObs.observe(el); });

  /* =================================================================
     PHILOSOPHY CANVAS — LAZY INIT
     ================================================================= */
  if (gCanvas) {
    var gObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !gInitialized) {
          gInitialized = true;
          sizeGraphCanvas();
          initGraph();
          if (!reducedMotion) {
            drawGraph();
          } else {
            // Single static frame
            gNodes.forEach(function(n) {
              n.x = n.bx;
              n.y = n.by;
            });
            drawGraph();
          }
          gObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    gObs.observe(gCanvas);

    window.addEventListener('resize', function () {
      if (gInitialized) {
        sizeGraphCanvas();
        initGraph();
      }
    });
  }

  /* =================================================================
     METRIC COUNTERS
     ================================================================= */
  var counterEls = document.querySelectorAll('.metric-value[data-count-to]');

  var counterObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseFloat(el.dataset.countTo);
      var suffix = el.dataset.suffix || '';
      var decimals = parseInt(el.dataset.decimals) || 0;
      var duration = 2200;
      var start = performance.now();

      function tick(now) {
        var elapsed = now - start;
        var t = Math.min(elapsed / duration, 1);
        // Ease out expo
        var eased = 1 - Math.pow(1 - t, 3);
        var val = eased * target;
        el.textContent = (decimals > 0 ? val.toFixed(decimals) : Math.floor(val)) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counterEls.forEach(function (el) { counterObs.observe(el); });

  /* =================================================================
     SOLUTION TABS
     ================================================================= */
  var solTabs = document.querySelectorAll('.sol-tab');
  var solPanels = document.querySelectorAll('.sol-panel');

  solTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      solTabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      solPanels.forEach(function (p) { p.classList.remove('active'); });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      var panel = document.getElementById(tab.dataset.panel);
      if (panel) panel.classList.add('active');
    });
  });

  /* =================================================================
     SMOOTH ANCHOR SCROLL (offset for fixed nav)
     ================================================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = nav ? nav.offsetHeight + 20 : 80;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

})();
