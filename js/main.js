// Модальное окно
const modal = document.getElementById('starModal');
const openBtn = document.getElementById('openModal');
const closeBtn = document.getElementById('closeModal');
const overlay = document.getElementById('modalOverlay');

openBtn?.addEventListener('click', () => {
  modal.classList.add('active');
});

closeBtn?.addEventListener('click', () => {
  modal.classList.remove('active');
});

overlay?.addEventListener('click', () => {
  modal.classList.remove('active');
});

// Выбор звезды в списке
document.querySelectorAll('.star-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.star-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    document.getElementById('confirmStar').disabled = false;
  });
});