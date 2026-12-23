import { fetchProfile } from './api.js';

// Renders the greeting and avatar in the top bar.
export async function renderHeader(userId) {
  const profile = await fetchProfile(userId);

  const greeting = document.querySelector('#greeting');
  greeting.textContent = `Hi, ${profile.display_name}`;

  const avatar = document.querySelector('#avatar');
  avatar.src = profile.avatar_url;
  avatar.alt = profile.display_name;
}
