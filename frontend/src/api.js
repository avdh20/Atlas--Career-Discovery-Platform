// api.js — one tiny helper for every backend call.
// Vite's dev proxy (see vite.config.js) forwards /api → http://localhost:8000

export async function post(path, body) {
  const res = await fetch(`/api${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}

// ---- profile helpers (stored in localStorage, our simple "login") ----
export function getProfile() {
  try {
    return JSON.parse(localStorage.getItem("atlas_profile"));
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem("atlas_profile", JSON.stringify(profile));
}

export function clearProfile() {
  localStorage.removeItem("atlas_profile");
  localStorage.removeItem("atlas_degree_insights");
}

// Profile skills are stored as [{skill, level}] where level is
// "confident" | "somewhat" | "not yet". This converts them to a readable
// string for AI prompts, e.g. "Excel (confident), Tally (somewhat)".
export function skillsToString(profile, includeNotYet = false) {
  const skills = profile?.skills;
  if (!skills) return "";
  if (typeof skills === "string") return skills;
  return skills
    .filter((s) => includeNotYet || s.level !== "not yet")
    .map((s) => `${s.skill} (${s.level})`)
    .join(", ");
}
