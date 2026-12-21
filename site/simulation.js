// Circular restricted three-body model. In these units the stars have total
// mass 1, separation 1, and period 2π. The planet has negligible mass.
function showSimulation(dialog) {
  const panel = document.createElement('section');
  panel.className = 'simulation';
  panel.innerHTML =
    '<canvas width="960" height="580" aria-label="Two stars orbiting their center of mass and the path of a planet"></canvas><div><button>Pause</button><button>Restart</button></div><p>Browser illustration of the Python project. The blue planet orbits two equal-mass stars. Each step uses fourth-order Runge–Kutta integration.</p>';
  dialog.append(panel);
  const ctx = panel.querySelector('canvas').getContext('2d');
  const [pause, restart] = panel.querySelectorAll('button');
  let t, state, trail, frame, last;
  const h = 0.01;
  function rate([x, y, vx, vy], time) {
    let ax = 0,
      ay = 0;
    for (const r of [-0.5, 0.5]) {
      const dx = r * Math.cos(time) - x,
        dy = r * Math.sin(time) - y;
      const g = 0.5 / Math.hypot(dx, dy) ** 3;
      ax += g * dx;
      ay += g * dy;
    }
    return [vx, vy, ax, ay];
  }
  function step() {
    const offset = (k, s) => state.map((v, i) => v + k[i] * s);
    const a = rate(state, t),
      b = rate(offset(a, h / 2), t + h / 2);
    const c = rate(offset(b, h / 2), t + h / 2),
      d = rate(offset(c, h), t + h);
    state = state.map((v, i) => v + (h * (a[i] + 2 * b[i] + 2 * c[i] + d[i])) / 6);
    t += h;
    trail.push(state);
    if (trail.length > 2350) trail.shift();
  }
  function dot(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(480 + x * 91, 290 - y * 91, r, 0, 2 * Math.PI);
    ctx.fill();
  }
  function draw() {
    ctx.fillStyle = '#0d1224';
    ctx.fillRect(0, 0, 960, 580);
    for (let i = 0; i < trail.length; i += 3)
      dot(...trail[i].slice(0, 2), 1.7, 'rgba(124,158,255,' + i / trail.length + ')');
    for (const r of [-0.5, 0.5]) dot(r * Math.cos(t), r * Math.sin(t), 15, '#ffdb81');
    dot(state[0], state[1], 9, '#7ea1ff');
  }
  function tick(now) {
    if (last) for (let i = 0; i < Math.min(20, (now - last) * 0.25); i++) step();
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function reset() {
    t = 0;
    state = [2.5, 0, 0, 0.64];
    trail = [];
    last = 0;
    for (let i = 0; i < 1100; i++) step();
    draw();
  }
  function toggle() {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
    } else {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
    pause.textContent = frame ? 'Pause' : 'Play';
  }
  pause.onclick = toggle;
  restart.onclick = reset;
  reset();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) pause.textContent = 'Play';
  else toggle();
  dialog.addEventListener('close', () => cancelAnimationFrame(frame), { once: true });
}
