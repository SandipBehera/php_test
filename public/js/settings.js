import { fetchProfile } from './api.js';

// Fills the account settings form.
export async function renderSettings(userId) {
  const { display_name, email, plan } = await fetchProfile(userId);

  document.querySelector('#name-input').value = display_name;
  document.querySelector('#email-input').value = email;
  document.querySelector('#plan-badge').textContent = plan.toUpperCase();
}
