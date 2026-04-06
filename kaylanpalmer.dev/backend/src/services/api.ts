const API_BASE = "https://api.kaylanpalmer.dev";

export async function fetchSkills() {
  const res = await fetch(`${API_BASE}/api/skills`);
  return res.json();
}

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/api/projects`);
  return res.json();
}

export async function fetchProfile() {
  const res = await fetch(`${API_BASE}/api/profile`);
  return res.json();
}
