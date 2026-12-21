// Monospaced block alphabet. Each cell is one character of the banner.
(() => {
  const letters = {
    K: ['##...##', '##..##.', '##.##..', '####...', '####...', '##.##..', '##..##.', '##...##'],
    R: ['######.', '##...##', '##...##', '##...##', '######.', '##.##..', '##..##.', '##...##'],
    I: ['######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '######'],
    S: ['.#####.', '##...##', '##.....', '.#####.', '.....##', '.....##', '##...##', '.#####.'],
    H: ['##...##', '##...##', '##...##', '#######', '##...##', '##...##', '##...##', '##...##'],
    N: ['##....##', '###...##', '####..##', '##.##.##', '##.##.##', '##..####', '##...###', '##....##'],
    A: ['..###..', '.##.##.', '##...##', '##...##', '#######', '##...##', '##...##', '##...##'],
    G: ['.#####.', '##...##', '##.....', '##.....', '##..###', '##...##', '##...##', '.#####.'],
    U: ['##...##', '##...##', '##...##', '##...##', '##...##', '##...##', '##...##', '.#####.'],
    D: ['#####..', '##..##.', '##...##', '##...##', '##...##', '##...##', '##..##.', '#####..'],
    M: ['##....##', '###..###', '########', '##.##.##', '##....##', '##....##', '##....##', '##....##'],
    E: ['#######', '##.....', '##.....', '######.', '##.....', '##.....', '##.....', '#######'],
    ' ': Array(8).fill('...'),
  };
  const canvas = document.getElementById('name');
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let start = performance.now(),
    raf;
  let hover = -1;
  function draw(now) {
    if (!canvas.clientWidth) return;
    const lines = matchMedia('(max-width:790px)').matches ? ['KRISHNA', 'GUNDIMEDA'] : ['KRISHNA GUNDIMEDA'];
    const width = Math.max(...lines.map((line) => Array.from(line, (l) => letters[l][0]).join('.').length));
    const w = canvas.width / (width + 1),
      h = canvas.height / (lines.length === 1 ? 9 : 20);
    const sweep = still.matches ? -1 : (now - start) / 1250;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    lines.forEach((line, i) => {
      for (const shadow of [true, false]) {
        const y0 = i * 11 * h;
        const color = ctx.createLinearGradient(0, y0, 0, y0 + h * 8);
        color.addColorStop(0, '#ffba78');
        color.addColorStop(0.58, '#ff9149');
        color.addColorStop(1, '#fc7434');
        for (let j = 0; j < 8; j++) {
          const row = Array.from(line, (l) => letters[l][j]).join('.');
          for (let k = 0; k < row.length; k++) {
            if (row[k] !== '#') continue;
            const x = k * w,
              y = y0 + j * h;
            const p = k / width + j * 0.01;
            if (shadow) {
              ctx.fillStyle = '#81381d';
              ctx.fillRect(x + w * 0.58, y + h * 0.74, w + 0.3, h + 0.3);
              ctx.fillStyle = '#b64a20';
              ctx.fillRect(x + w * 0.29, y + h * 0.37, w + 0.3, h + 0.3);
            } else {
              const dist = Math.min(
                Math.abs(sweep * 1.35 - 0.14 - p),
                hover < 0 ? 1 : Math.abs(k / width - hover),
              );
              ctx.fillStyle = dist < 0.035 ? '#ffeac3' : dist < 0.075 ? '#ffcb91' : color;
              if (sweep >= 0 && sweep < 0.8 && p > sweep * 1.35 - 0.14 && p < sweep * 1.35 + 0.024) {
                ctx.fillStyle = '#ffd196';
                ctx.font = Math.round(h) + 'px monospace';
                ctx.fillText('@%#*/01'[Math.floor(Math.random() * 7)], x, y + h * 0.87, w);
              } else ctx.fillRect(x, y, w + 0.3, h + 0.3);
            }
          }
        }
      }
    });
    ctx.fillStyle = 'rgba(36,15,7,.19)';
    for (let y = 0; y < canvas.height; y += 4) ctx.fillRect(0, y, canvas.width, 1);
    if (sweep >= 0 && sweep < 1) raf = requestAnimationFrame(draw);
  }
  function fit() {
    const ratio = Math.max(devicePixelRatio, 2);
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    cancelAnimationFrame(raf);
    draw(performance.now());
  }
  new ResizeObserver(fit).observe(canvas);
  canvas.onpointermove = (e) => {
    if (still.matches) return;
    hover = e.offsetX / canvas.clientWidth;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  canvas.onpointerleave = () => {
    hover = -1;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  canvas.onclick = () => {
    start = performance.now();
    fit();
  };
  still.addEventListener('change', fit);
})();
