/**
 * IrkGeo Portal entry point (ES modules, bundled by Vite).
 */
import { initNav } from './nav.js';
import { initFilter } from './filter.js';
import { initModal } from './modal.js';
import { initMap } from './map.js';
import { initForm } from './form.js';

function init() {
  initNav();
  initModal();
  initFilter();
  initMap();
  initForm();

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
