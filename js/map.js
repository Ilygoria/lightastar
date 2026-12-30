(function () {
  const canvas = document.getElementById('skyCanvas');
  if (!canvas) {
    console.error('Canvas не найден');
    return;
  }

  const ctx = canvas.getContext('2d');
  const container = document.getElementById('skyMap');

  let width = 0;
  let height = 0;
  let offsetX = 0;
  let offsetY = 0;
  let scale = 1.1;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  const stars = [];
  const STAR_COUNT = 2500;

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: (Math.random() - 0.5) * 6000,
      y: (Math.random() - 0.5) * 4000,
      size: Math.random() * 1.7 + 0.3,
      brightness: Math.random()
    });
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    draw();
  }

  function draw() {
    ctx.fillStyle = '#030308';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      const sx = cx + (star.x + offsetX) * scale;
      const sy = cy + (star.y + offsetY) * scale;

      if (sx < -30 || sx > width + 30 || sy < -30 || sy > height + 30) continue;

      const alpha = Math.min(1, star.brightness * (0.4 + scale * 0.7));
      if (alpha < 0.13) continue;

      const size = star.size * (0.65 + scale * 0.4);

      ctx.beginPath();
      ctx.arc(sx, sy, size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(240, 245, 255, ' + alpha + ')';
      ctx.fill();
    }
  }

  canvas.addEventListener('mousedown', function (e) {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mouseup', function () {
    isDragging = false;
  });

  window.addEventListener('mousemove', function (e) {
    if (!isDragging) return;
    offsetX += (e.clientX - lastX) / scale;
    offsetY += (e.clientY - lastY) / scale;
    lastX = e.clientX;
    lastY = e.clientY;
    draw();
  });

  canvas.addEventListener('wheel', function (e) {
    e.preventDefault();
    scale *= (e.deltaY > 0 ? 0.9 : 1.12);
    scale = Math.max(0.4, Math.min(scale, 6));
    draw();
  }, { passive: false });

  resize();
  window.addEventListener('resize', resize);

  console.log('Карта запущена, звёзд:', stars.length);
})();