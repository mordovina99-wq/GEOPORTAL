/**
 * Project filter by district.
 * Cards carry data-region; the chosen filter is stored in localStorage
 * and also dims map markers of other districts.
 */
import { load, save } from './storage.js';

const STORAGE_KEY = 'project-filter';
const ANIMATION_MS = 250;

export function initFilter() {
  const buttons = [...document.querySelectorAll('.filter__btn')];
  const cards = [...document.querySelectorAll('.card')];
  const counter = document.getElementById('projects-count');
  const markers = [...document.querySelectorAll('.geo-map__site')];
  if (!buttons.length || !cards.length) return;

  const valid = new Set(buttons.map((btn) => btn.dataset.filter));

  function apply(filter, { animate = true } = {}) {
    if (!valid.has(filter)) filter = 'all';

    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
    });

    let visible = 0;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.region === filter;
      if (match) {
        visible += 1;
        card.classList.remove('is-hidden');
        // Next frame: remove the fade class so the card fades in
        requestAnimationFrame(() => card.classList.remove('is-hiding'));
      } else if (animate) {
        card.classList.add('is-hiding');
        window.setTimeout(() => {
          if (card.classList.contains('is-hiding')) card.classList.add('is-hidden');
        }, ANIMATION_MS);
      } else {
        card.classList.add('is-hiding', 'is-hidden');
      }
    });

    markers.forEach((marker) => {
      const match = filter === 'all' || marker.dataset.region === filter;
      marker.classList.toggle('is-dimmed', !match);
    });

    if (counter) counter.textContent = `Showing ${visible} of ${cards.length} projects`;
    save(STORAGE_KEY, filter);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.dataset.filter));
  });

  // Restore the last used filter without animation
  apply(load(STORAGE_KEY, 'all'), { animate: false });
}
