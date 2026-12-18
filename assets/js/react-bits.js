/**
 * react-bits.js - Modern creative UI effects inspired by React Bits
 * Features:
 * 1. Background Interactive Constellation / Particle Web (Canvas)
 * 2. Spotlight Card Glow (Mouse-following radial gradient)
 * 3. Click Spark (Subtle geometric particle burst on interaction)
 * 
 * Vanilla JS, lightweight, responsive, respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  var isHome = document.body.classList.contains('profile--home');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktop = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  var effects;

  /* ==========================================================================
     1. Interactive Particles Canvas Background (React Bits Particles/Canvas)
     ========================================================================== */
  function initParticlesBackground(lightMode, signal) {
    var canvas = document.createElement('canvas');
    canvas.id = 'react-bits-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    canvas.style.opacity = lightMode ? '0.38' : '0.55';

    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    document.body.prepend(canvas);

    var width, height, dpr, frame, timer;
    var particles = [];
    var maxDistance = isHome ? 145 : 120;
    var mouse = { x: -9999, y: -9999, radius: 100 };

    function resize() {
      // Navigation also dispatches resize when only the language changes.
      var ratio = lightMode ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      if (width === window.innerWidth && height === window.innerHeight && dpr === ratio) return;
      dpr = ratio;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      createParticles();
    }

    function createParticles() {
      var particleCount = lightMode ? 14 : (width < 768 ? 22 : 45);
      particles = [];
      for (var i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 1.6 + 0.8
        });
      }
    }

    function getThemeColors() {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var rgb = isDark ? '0, 200, 215' : '0, 146, 202';
      if (isHome) rgb = isDark ? '102, 216, 202' : '3, 107, 112';
      return {
        dot: 'rgba(' + rgb + ', 0.45)',
        line: 'rgba(' + rgb + ', '
      };
    }

    function animate() {
      if (signal.aborted || document.hidden) return;
      ctx.clearRect(0, 0, width, height);

      var colors = getThemeColors();

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce on boundary
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction
        var dxMouse = mouse.x - p.x;
        var dyMouse = mouse.y - p.y;
        var distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse > 0 && distMouse < mouse.radius) {
          var force = (mouse.radius - distMouse) / mouse.radius;
          p.x -= (dxMouse / distMouse) * force * 1.5;
          p.y -= (dyMouse / distMouse) * force * 1.5;
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = colors.dot;
        ctx.fill();

        // Phones only draw drifting dots, not the connection network.
        if (lightMode) continue;
        for (var j = i + 1; j < particles.length; j++) {
          var p2 = particles[j];
          var dx = p.x - p2.x;
          var dy = p.y - p2.y;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            var alpha = (1 - dist / maxDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = colors.line + alpha + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (lightMode) timer = setTimeout(nextFrame, 50);
      else nextFrame();
    }

    function nextFrame() {
      frame = requestAnimationFrame(animate);
    }

    function pause() {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    }

    window.addEventListener('resize', resize, { signal: signal });
    if (!lightMode) {
      window.addEventListener('mousemove', function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { signal: signal });
      document.addEventListener('mouseleave', function () {
        mouse.x = -9999;
        mouse.y = -9999;
      }, { signal: signal });
    }

    document.addEventListener('visibilitychange', function () {
      pause();
      if (!document.hidden) nextFrame();
    }, { signal: signal });
    signal.addEventListener('abort', function () {
      pause();
      canvas.remove();
    });

    resize();
    if (!document.hidden) nextFrame();
  }

  /* ==========================================================================
     2. Spotlight Card Glow (React Bits Spotlight Card)
     ========================================================================== */
  function initSpotlightCards(signal) {
    var cards = document.querySelectorAll(isHome ? '.profile-links a' :
      '.archive__item, .page__content > blockquote, .notice--info, .spotlight-card'
    );

    cards.forEach(function (card) {
      var added = !card.classList.contains('spotlight-card');
      if (added) card.classList.add('spotlight-card');

      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px');
      }, { signal: signal });
      signal.addEventListener('abort', function () {
        if (added) card.classList.remove('spotlight-card');
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  }

  /* ==========================================================================
     3. Click Spark (React Bits Click Spark)
     ========================================================================== */
  function initClickSpark(signal) {
    var sparkCanvas = document.createElement('canvas');
    sparkCanvas.id = 'react-bits-spark-canvas';
    sparkCanvas.setAttribute('aria-hidden', 'true');
    sparkCanvas.style.position = 'fixed';
    sparkCanvas.style.top = '0';
    sparkCanvas.style.left = '0';
    sparkCanvas.style.width = '100vw';
    sparkCanvas.style.height = '100vh';
    sparkCanvas.style.pointerEvents = 'none';
    sparkCanvas.style.zIndex = '9999';
    var ctx = sparkCanvas.getContext('2d');
    if (!ctx) return;
    document.body.appendChild(sparkCanvas);

    var sparks = [];
    var sparkFrame;

    function resizeSparkCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (sparkCanvas.width === Math.floor(window.innerWidth * dpr) &&
          sparkCanvas.height === Math.floor(window.innerHeight * dpr)) return;
      sparkCanvas.width = window.innerWidth * dpr;
      sparkCanvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    }
    window.addEventListener('resize', resizeSparkCanvas, { signal: signal });
    resizeSparkCanvas();

    function createSparks(x, y) {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var color = isDark ? '#00e1ec' : '#0092ca';
      if (isHome) color = isDark ? '#66d8ca' : '#036b70';
      var count = isHome ? 6 : 8;

      for (var i = 0; i < count; i++) {
        var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        var speed = Math.random() * 2.5 + 1.5;
        sparks.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2 + 1.2,
          alpha: 1,
          color: color
        });
      }

      if (!sparkFrame) sparkFrame = requestAnimationFrame(updateSparks);
    }

    function updateSparks() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (var i = sparks.length - 1; i >= 0; i--) {
        var s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05; // slight gravity
        s.alpha -= 0.035;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      sparkFrame = sparks.length ? requestAnimationFrame(updateSparks) : null;
    }

    function clearSparks() {
      cancelAnimationFrame(sparkFrame);
      sparkFrame = null;
      sparks = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

    window.addEventListener('click', function (e) {
      if (isHome && (!e.detail || e.pointerType === 'touch')) return;
      createSparks(e.clientX, e.clientY);
    }, { signal: signal });
    document.addEventListener('visibilitychange', clearSparks, { signal: signal });
    signal.addEventListener('abort', function () {
      clearSparks();
      sparkCanvas.remove();
    });
  }

  // Replace the active effects when input type, viewport or motion settings change.
  function initAll() {
    if (effects) effects.abort();
    if (reducedMotion.matches) return;

    var lightMode = isHome && !desktop.matches;
    effects = new AbortController();
    initParticlesBackground(lightMode, effects.signal);
    if (!lightMode) {
      initSpotlightCards(effects.signal);
      initClickSpark(effects.signal);
    }
  }

  reducedMotion.addEventListener('change', initAll);
  if (isHome) desktop.addEventListener('change', initAll);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
