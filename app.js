'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.match[data-status]');
  const empty = document.getElementById('empty');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let shown = 0;
      buttons.forEach((item) => item.classList.toggle('active', item === button));
      cards.forEach((card) => {
        const visible = filter === 'all' || card.dataset.status === filter;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      empty.style.display = shown ? 'none' : 'block';
    });
  });
});