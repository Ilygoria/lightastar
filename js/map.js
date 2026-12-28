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
let scale = 1.2;
let isDragging = false;
let lastX = 0;
let lastY = 0;

const stars = [];
const STAR_COUNT = 2200;

for (let i = 0; i < STAR_COUNT; i++) {
stars.push({
x: (Math.random() - 0.5) * 5000,
y: (Math.random() - 0.5) * 3000,
size: Math.random() * 1.6 + 0.4,
brightness: Math.random()
});
}

function resize() {
width = container.clientWidth;
height = container.clientHeight;
canvas.width = width;
canvas.height = height;
ctx.setTransform(1, 0, 0, 1, 0, 0);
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

  if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
    continue;
  }

  const alpha = Math.min(1, star.brightness * (0.35 + scale * 0.8));
  if (alpha < 0.12) continue;

  const size = star.size * (0.6 + scale * 0.5);

  ctx.beginPath();
  ctx.arc(sx, sy, size, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(235, 240, 255, ' + alpha + ')';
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
const dx = e.clientX - lastX;
const dy = e.clientY - lastY;
offsetX += dx / scale;
offsetY += dy / scale;
lastX = e.clientX;
lastY = e.clientY;
draw();
});

canvas.addEventListener('wheel', function (e) {
e.preventDefault();
const zoomFactor = e.deltaY > 0 ? 0.88 : 1.14;
scale = Math.min(Math.max(0.35, scale * zoomFactor), 7);
draw();
}, { passive: false });

const btnIn = document.getElementById('zoomIn');
const btnOut = document.getElementById('zoomOut');
const btnReset = document.getElementById('resetView');

if (btnIn) {
btnIn.addEventListener('click', function () {
scale = Math.min(scale * 1.3, 7);
draw();
});
}

if (btnOut) {
btnOut.addEventListener('click', function () {
scale = Math.max(scale * 0.75, 0.35);
draw();
});
}

if (btnReset) {
btnReset.addEventListener('click', function () {
scale = 1.2;
offsetX = 0;
offsetY = 0;
draw();
});
}

resize();
window.addEventListener('resize', resize);

setTimeout(function () {
const hint = document.querySelector('.map-hint');
if (hint) hint.style.opacity = '0.3';
}, 6000);

console.log('Карта неба запущена. Звёзд:', stars.length);
})();