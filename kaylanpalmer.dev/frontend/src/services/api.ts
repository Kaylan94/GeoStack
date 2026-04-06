// Main api switchboard for the frontend. 
// This is where all api calls should be made, and then the data can be passed down to components as needed. 
// This way we have a single source of truth for all api calls, and we can easily mock this file for testing purposes.

// const API_BASE = "http://api.kaylanpalmer.dev";
const API_BASE = "http://localhost:4000"; 

// TODO: Add error handling and loading states to all api calls.
export const fetchSkills = async () => {
  const response = await fetch(`${API_BASE}/api/skills`);
  if (!response.ok) {
    throw new Error('Failed to fetch skills')
  }
  return response.json()
}

export async function fetchProjects() {
  const res = await fetch(`${API_BASE}/api/projects`);
  return res.json();
}

export async function fetchProfile() {
  const res = await fetch(`${API_BASE}/api/profile`);
  return res.json();
}
