/**
 * Interactive Constellation Particle Network for Hero Section
 * High-DPI HTML5 Canvas adapting dynamically to Light & Dark themes
 */
(function () {
  var canvas = document.getElementById("particles-canvas");
  var hero = document.getElementById("home");
  if (!canvas || !hero) return;

  var ctx = canvas.getContext("2d");
  var particles = [];
  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var animId = null;
  var isHeroVisible = true;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var mouse = {
    x: null,
    y: null,
    radius: 155
  };

  function getThemeColors() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      return {
        dot: "rgba(165, 196, 255, 0.82)",
        lineRgb: "143, 176, 255",
        lineMaxAlpha: 0.28,
        mouseRgb: "110, 231, 183"
      };
    }
    return {
      dot: "rgba(255, 255, 255, 0.9)",
      lineRgb: "255, 255, 255",
      lineMaxAlpha: 0.34,
      mouseRgb: "255, 255, 255"
    };
  }

  function createParticles() {
    particles = [];
    var count = width < 640 ? 42 : width < 1024 ? 64 : 88;
    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 0.22 + Math.random() * 0.42;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.3 + Math.random() * 1.9
      });
    }
  }

  function resize() {
    var rect = hero.getBoundingClientRect();
    width = Math.max(rect.width, 300);
    height = Math.max(rect.height, 400);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
    drawFrame(false);
  }

  function drawFrame(advance) {
    ctx.clearRect(0, 0, width, height);
    var colors = getThemeColors();
    var maxDist = width < 640 ? 115 : 148;
    var maxDistSq = maxDist * maxDist;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (advance) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = colors.dot;
      ctx.fill();

      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        var distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          var alpha = (1 - Math.sqrt(distSq) / maxDist) * colors.lineMaxAlpha;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "rgba(" + colors.lineRgb + "," + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        var mdx = p.x - mouse.x;
        var mdy = p.y - mouse.y;
        var mDistSq = mdx * mdx + mdy * mdy;
        var mMaxSq = mouse.radius * mouse.radius;
        if (mDistSq < mMaxSq) {
          var mAlpha = (1 - Math.sqrt(mDistSq) / mouse.radius) * 0.45;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(" + colors.mouseRgb + "," + mAlpha.toFixed(3) + ")";
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    if (!isHeroVisible || document.hidden || prefersReducedMotion) {
      animId = null;
      return;
    }
    drawFrame(true);
    animId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!animId && !prefersReducedMotion && isHeroVisible && !document.hidden) {
      animId = window.requestAnimationFrame(loop);
    }
  }

  hero.addEventListener("mousemove", function (e) {
    var rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    if (prefersReducedMotion) drawFrame(false);
  });

  hero.addEventListener("mouseleave", function () {
    mouse.x = null;
    mouse.y = null;
    if (prefersReducedMotion) drawFrame(false);
  });

  window.addEventListener("resize", function () {
    resize();
    startLoop();
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) startLoop();
  });

  if ("IntersectionObserver" in window) {
    var heroObserver = new IntersectionObserver(
      function (entries) {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible) startLoop();
      },
      { threshold: 0.02 }
    );
    heroObserver.observe(hero);
  }

  // Redraw immediately when theme toggles
  window.refreshParticlesTheme = function () {
    drawFrame(false);
  };

  resize();
  startLoop();
})();
