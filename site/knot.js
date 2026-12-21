// A trefoil swept with a circular cross-section. Keep the point grid in object
// space so rotating it preserves the fine lines around the tube.
(() => {
  const canvas = document.querySelector('.art canvas');
  const ctx = canvas.getContext('2d');
  const tau = Math.PI * 2;
  const { sin, cos, hypot } = Math;
  const points = [];
  const normalize = ([x, y, z]) => {
    const length = hypot(x, y, z);
    return [x / length, y / length, z / length];
  };
  const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
  for (let i = 0; i < 660; i++) {
    const t = (tau * i) / 660;
    const center = [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.24 * sin(3 * t)];
    const tangent = normalize([cos(t) + 4 * cos(2 * t), -sin(t) + 4 * sin(2 * t), -3.72 * cos(3 * t)]);
    const side = normalize(cross(tangent, [0, 0, 1]));
    const up = cross(side, tangent);
    for (let j = 0; j < 112; j++) {
      const a = (tau * j) / 112 + 2 * t;
      const n = side.map((v, k) => v * cos(a) + up[k] * sin(a));
      const pos = center.map((v, k) => v + 0.74 * n[k]);
      points.push([...pos, ...n]);
    }
  }
  let yaw = -0.17,
    pitch = 0.14;
  const roll = -0.37;
  function draw() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const w = canvas.width;
    const m = w / 8.45;
    const cx = cos(pitch),
      sx = sin(pitch),
      cy = cos(yaw),
      sy = sin(yaw);
    const cz = cos(roll),
      sz = sin(roll);
    const rotate = (x, y, z) => {
      const u = x * cy + z * sy,
        v = z * cy - x * sy,
        b = y * cx - v * sx;
      return [u * cz - b * sz, u * sz + b * cz, y * sx + v * cx];
    };
    ctx.clearRect(0, 0, w, w);
    // Keep only the front surface at crossings, using a coarse depth buffer.
    const depth = new Float32Array(256 * 256).fill(-5);
    const projected = [];
    const layers = Array.from({ length: 80 }, () => new Path2D());
    for (const [x, y, z, nx, ny, nz] of points) {
      const [u, v, d] = rotate(x, y, z);
      const [a, b, c] = rotate(nx, ny, nz);
      if (c < -0.03) continue;
      const bin = Math.floor((u + 4.3) * 29) + 256 * Math.floor((v + 4.3) * 29);
      projected.push([u, v, d, a, b, c, bin]);
      depth[bin] = Math.max(depth[bin], d);
    }
    for (const [u, v, d, a, b, c, bin] of projected) {
      if (
        depth[bin] > d + 0.4 ||
        depth[bin - 1] > d + 0.4 ||
        depth[bin + 1] > d + 0.4 ||
        depth[bin - 256] > d + 0.4 ||
        depth[bin + 256] > d + 0.4
      )
        continue;
      const X = w / 2 + m * u,
        Y = w * 0.51 + m * v;
      const light = Math.max(0, (-a - b + c) * 0.577);
      const r = m * (0.012 + 0.01 * (1 - light) + 0.001 * c);
      const path = layers[Math.floor((d + 4) * 10)];
      path.moveTo(X + r, Y);
      path.arc(X, Y, r, 0, tau);
    }
    layers.forEach((path, i) => {
      ctx.fillStyle = dark
        ? 'hsl(226 100% ' + (54 + i * 0.46) + '%)'
        : 'hsl(230 94% ' + (31 + i * 0.5) + '%)';
      ctx.fill(path);
    });
  }
  let pointer;
  canvas.addEventListener('pointerdown', (e) => {
    pointer = [e.clientX, e.clientY, yaw, pitch];
    canvas.setPointerCapture(e.pointerId);
  });
  let frame;
  canvas.addEventListener('pointermove', (e) => {
    if (!pointer) return;
    yaw = pointer[2] + (e.clientX - pointer[0]) * 0.008;
    pitch = pointer[3] - (e.clientY - pointer[1]) * 0.008;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  });
  canvas.addEventListener('lostpointercapture', () => (pointer = null));
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  draw();
})();
