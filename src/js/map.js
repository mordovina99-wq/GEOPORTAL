/**
 * Interactive SVG map: hover/focus shows a tooltip, click/Enter pins it
 * and highlights the matching project card.
 */
import { getProject } from './data.js';
import { openProject } from './modal.js';

export function initMap() {
  const frame = document.querySelector('.geo-map__frame');
  const svg = frame?.querySelector('svg');
  const tooltip = document.getElementById('map-tooltip');
  if (!frame || !svg || !tooltip) return;

  const sites = [...svg.querySelectorAll('.geo-map__site')];
  let pinned = null;

  // Place the tooltip above the marker, kept inside the frame
  function position(site) {
    const box = site.getBoundingClientRect();
    const host = frame.getBoundingClientRect();
    const half = Math.min(120, host.width / 2);
    const x = Math.min(Math.max(box.left + box.width / 2 - host.left, half), host.width - half);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${box.top - host.top}px`;
  }

  async function show(site) {
    const project = await getProject(site.dataset.id).catch(() => null);
    const title = project ? project.title : site.getAttribute('aria-label');
    const info = project ? `${project.typeLabel} · ${project.districtLabel}` : '';
    tooltip.innerHTML = '';
    const strong = document.createElement('strong');
    strong.textContent = title;
    const span = document.createElement('span');
    span.textContent = info;
    tooltip.append(strong, span);
    if (pinned === site) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Open details';
      button.addEventListener('click', () => openProject(site.dataset.id, site));
      tooltip.append(document.createElement('br'), button);
    }
    tooltip.hidden = false;
    position(site);
  }

  function hide() {
    if (pinned) return;
    tooltip.hidden = true;
  }

  function highlightCard(id) {
    document.querySelectorAll('.card.is-highlighted').forEach((card) => card.classList.remove('is-highlighted'));
    const card = document.querySelector(`.card[data-id="${id}"]`);
    if (card) {
      card.classList.add('is-highlighted');
      window.setTimeout(() => card.classList.remove('is-highlighted'), 2500);
    }
  }

  function pin(site) {
    sites.forEach((s) => s.classList.toggle('is-active', s === site));
    pinned = site;
    show(site);
    highlightCard(site.dataset.id);
  }

  function unpin() {
    sites.forEach((s) => s.classList.remove('is-active'));
    pinned = null;
    tooltip.hidden = true;
  }

  sites.forEach((site) => {
    site.addEventListener('mouseenter', () => { if (!pinned) show(site); });
    site.addEventListener('mouseleave', hide);
    site.addEventListener('focus', () => { if (!pinned) show(site); });
    site.addEventListener('blur', (event) => {
      if (!tooltip.contains(event.relatedTarget)) hide();
    });
    site.addEventListener('click', (event) => {
      event.stopPropagation();
      if (pinned === site) unpin();
      else pin(site);
    });
    site.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        pin(site);
      }
    });
  });

  // Clicking elsewhere or pressing Escape releases the pinned tooltip
  document.addEventListener('click', (event) => {
    if (pinned && !tooltip.contains(event.target)) unpin();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && pinned) {
      const site = pinned;
      unpin();
      site.focus();
    }
  });
  window.addEventListener('resize', () => { if (pinned) position(pinned); });
}
