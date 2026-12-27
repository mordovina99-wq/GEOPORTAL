/**
 * Static contact form: client-side validation, draft saved in localStorage.
 * Nothing is sent to a server.
 */
import { load, save, remove } from './storage.js';

const DRAFT_KEY = 'contact-draft';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter at least 2 characters.'),
  email: (v) => (EMAIL_RE.test(v.trim()) ? '' : 'Enter a valid email address.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Enter at least 10 characters.'),
};

export function initForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  // Restore the saved draft
  const draft = load(DRAFT_KEY, {});
  Object.entries(draft).forEach(([name, value]) => {
    if (form.elements[name]) form.elements[name].value = value;
  });

  function validateField(field) {
    const check = rules[field.name];
    if (!check) return true;
    const message = check(field.value);
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (message) field.setAttribute('aria-describedby', error.id);
    else field.removeAttribute('aria-describedby');
    error.textContent = message;
    return !message;
  }

  form.addEventListener('input', (event) => {
    const data = Object.fromEntries(new FormData(form));
    save(DRAFT_KEY, data);
    if (event.target.getAttribute('aria-invalid') === 'true') validateField(event.target);
    status.textContent = '';
  });

  form.addEventListener('focusout', (event) => {
    if (event.target.value) validateField(event.target);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = ['name', 'email', 'message'].map((n) => form.elements[n]);
    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
      firstInvalid.focus();
      status.textContent = '';
      return;
    }
    const name = form.elements.name.value.trim();
    form.reset();
    remove(DRAFT_KEY);
    status.textContent = `Thank you, ${name}! This is a static demo, so your message was checked but not sent.`;
  });
}
