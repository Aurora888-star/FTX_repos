/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */
(function () {
  const Fangtx_canvas = document.getElementById('Fangtx_canvas');
  if (!Fangtx_canvas) return;

  const Fangtx_ctx = Fangtx_canvas.getContext('2d');
  const Fangtx_reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Fangtx_particles = [];
  const Fangtx_palette = ['255,90,78', '255,138,110', '255,205,175', '168,180,255'];
  const Fangtx_pointer = { x: -1000, y: -1000 };
  let Fangtx_width = 0;
  let Fangtx_height = 0;
  let Fangtx_animationId = null;

  function Fangtx_resizeCanvas() {
    Fangtx_width = window.innerWidth;
    Fangtx_height = window.innerHeight;
    const Fangtx_dpr = Math.min(window.devicePixelRatio || 1, 2);
    Fangtx_canvas.width = Math.floor(Fangtx_width * Fangtx_dpr);
    Fangtx_canvas.height = Math.floor(Fangtx_height * Fangtx_dpr);
    Fangtx_canvas.style.width = Fangtx_width + 'px';
    Fangtx_canvas.style.height = Fangtx_height + 'px';
    Fangtx_ctx.setTransform(Fangtx_dpr, 0, 0, Fangtx_dpr, 0, 0);
    Fangtx_buildParticles();
  }

  function Fangtx_buildParticles() {
    Fangtx_particles.length = 0;
    const Fangtx_count = Math.min(88, Math.max(32, Math.floor(Fangtx_width * Fangtx_height / 16000)));
    for (let Fangtx_i = 0; Fangtx_i < Fangtx_count; Fangtx_i++) {
      Fangtx_particles.push({
        x: Math.random() * Fangtx_width,
        y: Math.random() * Fangtx_height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35 - 0.08,
        r: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.5 + 0.25,
        color: Fangtx_palette[Math.floor(Math.random() * Fangtx_palette.length)]
      });
    }
  }

  function Fangtx_drawFrame() {
    Fangtx_ctx.clearRect(0, 0, Fangtx_width, Fangtx_height);

    for (let Fangtx_i = 0; Fangtx_i < Fangtx_particles.length; Fangtx_i++) {
      const Fangtx_a = Fangtx_particles[Fangtx_i];
      for (let Fangtx_j = Fangtx_i + 1; Fangtx_j < Fangtx_particles.length; Fangtx_j++) {
        const Fangtx_b = Fangtx_particles[Fangtx_j];
        const Fangtx_dx = Fangtx_a.x - Fangtx_b.x;
        const Fangtx_dy = Fangtx_a.y - Fangtx_b.y;
        const Fangtx_dist = Math.sqrt(Fangtx_dx * Fangtx_dx + Fangtx_dy * Fangtx_dy);
        if (Fangtx_dist < 126) {
          const Fangtx_opacity = (1 - Fangtx_dist / 126) * 0.16;
          Fangtx_ctx.beginPath();
          Fangtx_ctx.strokeStyle = 'rgba(255,120,100,' + Fangtx_opacity.toFixed(3) + ')';
          Fangtx_ctx.lineWidth = 0.7;
          Fangtx_ctx.moveTo(Fangtx_a.x, Fangtx_a.y);
          Fangtx_ctx.lineTo(Fangtx_b.x, Fangtx_b.y);
          Fangtx_ctx.stroke();
        }
      }
    }

    for (let Fangtx_i = 0; Fangtx_i < Fangtx_particles.length; Fangtx_i++) {
      const Fangtx_p = Fangtx_particles[Fangtx_i];
      const Fangtx_glow = Fangtx_ctx.createRadialGradient(Fangtx_p.x, Fangtx_p.y, 0, Fangtx_p.x, Fangtx_p.y, Fangtx_p.r * 4);
      Fangtx_glow.addColorStop(0, 'rgba(' + Fangtx_p.color + ',' + Fangtx_p.alpha.toFixed(3) + ')');
      Fangtx_glow.addColorStop(1, 'rgba(' + Fangtx_p.color + ',0)');
      Fangtx_ctx.beginPath();
      Fangtx_ctx.fillStyle = Fangtx_glow;
      Fangtx_ctx.arc(Fangtx_p.x, Fangtx_p.y, Fangtx_p.r * 4, 0, Math.PI * 2);
      Fangtx_ctx.fill();

      Fangtx_ctx.beginPath();
      Fangtx_ctx.fillStyle = 'rgba(' + Fangtx_p.color + ',' + Math.min(Fangtx_p.alpha + 0.28, 0.9).toFixed(3) + ')';
      Fangtx_ctx.arc(Fangtx_p.x, Fangtx_p.y, Fangtx_p.r, 0, Math.PI * 2);
      Fangtx_ctx.fill();

      if (Fangtx_reducedMotion) continue;

      const Fangtx_mx = Fangtx_pointer.x - Fangtx_p.x;
      const Fangtx_my = Fangtx_pointer.y - Fangtx_p.y;
      const Fangtx_mouseDist = Math.sqrt(Fangtx_mx * Fangtx_mx + Fangtx_my * Fangtx_my);
      if (Fangtx_mouseDist < 170 && Fangtx_mouseDist > 1) {
        Fangtx_p.vx += (Fangtx_mx / Fangtx_mouseDist) * 0.012;
        Fangtx_p.vy += (Fangtx_my / Fangtx_mouseDist) * 0.012;
      }

      Fangtx_p.x += Fangtx_p.vx;
      Fangtx_p.y += Fangtx_p.vy;
      Fangtx_p.vx *= 0.995;
      Fangtx_p.vy *= 0.995;

      if (Fangtx_p.x < -20) Fangtx_p.x = Fangtx_width + 20;
      if (Fangtx_p.x > Fangtx_width + 20) Fangtx_p.x = -20;
      if (Fangtx_p.y < -20) Fangtx_p.y = Fangtx_height + 20;
      if (Fangtx_p.y > Fangtx_height + 20) Fangtx_p.y = -20;
    }

    if (!Fangtx_reducedMotion) {
      Fangtx_animationId = window.requestAnimationFrame(Fangtx_drawFrame);
    }
  }

  window.addEventListener('resize', function () {
    Fangtx_resizeCanvas();
    if (Fangtx_reducedMotion && Fangtx_animationId) {
      window.cancelAnimationFrame(Fangtx_animationId);
      Fangtx_drawFrame();
    }
  });

  window.addEventListener('pointermove', function (Fangtx_event) {
    Fangtx_pointer.x = Fangtx_event.clientX;
    Fangtx_pointer.y = Fangtx_event.clientY;
  });

  Fangtx_resizeCanvas();
  Fangtx_drawFrame();
})();
