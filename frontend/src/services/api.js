const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export const tokenStore = {
  get: () => localStorage.getItem("fintwin_token"),
  set: (token) => localStorage.setItem("fintwin_token", token),
  clear: () => localStorage.removeItem("fintwin_token")
};

async function request(path, options = {}) {
  const token = tokenStore.get();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || "Request failed");
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  signup: (payload) => request("/auth/signup", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  dashboard: () => request("/analytics/dashboard"),
  profile: () => request("/profile"),
  updateProfile: (payload) => request("/profile", { method: "PUT", body: JSON.stringify(payload) }),
  transactions: () => request("/transactions"),
  createTransaction: (payload) => request("/transactions", { method: "POST", body: JSON.stringify(payload) }),
  deleteTransaction: (id) => request(`/transactions/${id}`, { method: "DELETE" }),
  goals: () => request("/goals"),
  createGoal: (payload) => request("/goals", { method: "POST", body: JSON.stringify(payload) }),
  deleteGoal: (id) => request(`/goals/${id}`, { method: "DELETE" }),
  simulate: (payload) => request("/analytics/what-if", { method: "POST", body: JSON.stringify(payload) })
};

