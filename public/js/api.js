// Thin wrapper around the PHP API.
export async function fetchProfile(userId) {
  const res = await fetch(`/api/profile.php?id=${userId}`);
  if (!res.ok) throw new Error(`Profile request failed: ${res.status}`);
  return res.json();
}
