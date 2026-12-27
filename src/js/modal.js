/**
 * Project details modal based on the native <dialog> element.
 * Details are loaded asynchronously from data/projects.json.
 */
import { getProject } from './data.js';

let dialog;
let lastTrigger = null;

function fill(project) {
  dialog.querySelector('#modal-type').textContent = `${project.typeLabel} · ${project.districtLabel}`;
  dialog.querySelector('#modal-title').textContent = project.title;
  dialog.querySelector('#modal-text').textContent = project.description;

  const facts = dialog.querySelector('#modal-facts');
  facts.replaceChildren();
  Object.entries(project.facts).forEach(([term, value]) => {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = term;
    dd.textContent = value;
    facts.append(dt, dd);
  });
}

export async function openProject(id, trigger = document.activeElement) {
  if (!dialog) return;
  lastTrigger = trigger;
  try {
    const project = await getProject(id);
    if (!project) return;
    fill(project);
  } catch {
    dialog.querySelector('#modal-title').textContent = 'Data unavailable';
    dialog.querySelector('#modal-text').textContent = 'Project details could not be loaded. Please try again later.';
    dialog.querySelector('#modal-facts').replaceChildren();
  }
  if (!dialog.open) dialog.showModal();
}

export function initModal() {
  dialog = document.getElementById('project-modal');
  if (!dialog) return;

  // Event delegation: any element with data-open opens the modal
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open]');
    if (trigger) openProject(trigger.dataset.open, trigger);
  });

  dialog.addEventListener('click', (event) => {
    // Close by the close button or by clicking the backdrop
    if (event.target.closest('[data-close]') || event.target === dialog) dialog.close();
  });

  // Return focus to the element that opened the dialog
  dialog.addEventListener('close', () => {
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  });
}
