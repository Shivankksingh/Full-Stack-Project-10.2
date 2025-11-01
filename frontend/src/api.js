const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export function setToken(token) {
  if (token) window.localStorage.setItem("token", token);
  else window.localStorage.removeItem("token");
}

export function getToken() {
  return window.localStorage.getItem("token");
}

export async function request(path, options = {}) {
  const token = getToken();
  const headers = options.headers || {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  headers["Content-Type"] = headers["Content-Type"] || "application/json";

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data;
  return data;
}
