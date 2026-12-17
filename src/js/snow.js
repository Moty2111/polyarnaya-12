import { rand, prefersReducedMotion } from './utils.js';

// Снег на Canvas 2D: два слоя (дальний и ближний), DPR ≤ 2, пауза в скрытой вкладке,
// статичная картинка при prefers-reduced-motion.

export function createSnow(canvas, options = {}) {
  const {
    count = 48,
    radius = [0.7, 1.9],
    speed = [10, 26],
    alpha = [0.3, 0.75],
    flakeRatio = 0,
    drift = 10,
    warmOnFinale = true,
  } = options;

  const ctx = canvas.getContext('2d');
  if (!ctx) return { start() {}, stop() {}, resize() {}, setFinale() {} };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let raf = 0;
  let last = 0;
  let running = false;
  let finale = false;
  const reduced = prefersReducedMotion();

  function spawn(initial) {
    const r = rand(radius[0], radius[1]);
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : -12 - Math.random() * 30,
      r,
      vy: rand(speed[0], speed[1]) * (0.7 + r / (radius[1] * 2)),
      vx: rand(-drift * 0.4, drift * 0.4),
      phase: Math.random() * Math.PI * 2,
      sway: rand(drift * 0.4, drift),
      alpha: rand(alpha[0], alpha[1]),
      flake: Math.random() < flakeRatio,
      rot: Math.random() * Math.PI,
      spin: rand(-0.5, 0.5),
    };
  }

  function populate() {
    const density = width < 700 ? 0.55 : 1;
    const total = Math.max(8, Math.round(count * density));
    particles = Array.from({ length: total }, () => spawn(true));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    populate();
    if (reduced) drawStatic();
  }

  function color(alphaValue) {
    return finale && warmOnFinale
      ? `rgba(255, 236, 198, ${alphaValue})`
      : `rgba(232, 241, 252, ${alphaValue})`;
  }

  function drawFlake(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.strokeStyle = color(p.alpha);
    ctx.lineWidth = Math.max(0.8, p.r * 0.34);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI) / 3;
      const dx = Math.cos(a) * p.r * 1.5;
      const dy = Math.sin(a) * p.r * 1.5;
      ctx.moveTo(-dx, -dy);
      ctx.lineTo(dx, dy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawDot(p) {
    ctx.beginPath();
    ctx.fillStyle = color(p.alpha);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      if (p.flake) drawFlake(p);
      else drawDot(p);
    }
  }

  function drawStatic() {
    if (!width) resize();
    for (const p of particles) {
      p.x = ((p.x % width) + width) % width;
    }
    render();
  }

  function tick(time) {
    if (!running) return;
    if (!last) last = time;
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;

    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.y += p.vy * dt;
      p.x += (Math.sin(p.phase + p.y * 0.012) * p.sway + p.vx) * dt;
      p.rot += p.spin * dt;
      if (p.y > height + 14) {
        particles[i] = spawn(false);
      } else if (p.x < -20) {
        p.x = width + 18;
      } else if (p.x > width + 20) {
        p.x = -18;
      }
      if (p.flake) drawFlake(p);
      else drawDot(p);
    }
    raf = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  return {
    start() {
      if (reduced) {
        drawStatic();
        return;
      }
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
    resize,
    setFinale(value) {
      finale = Boolean(value);
    },
  };
}
