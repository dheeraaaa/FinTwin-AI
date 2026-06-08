/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";
import { api, tokenStore } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(tokenStore.get());
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("fintwin_user");
    return saved ? JSON.parse(saved) : null;
  });

  async function authenticate(mode, payload) {
    const result = mode === "signup" ? await api.signup(payload) : await api.login(payload);
    tokenStore.set(result.access_token);
    localStorage.setItem("fintwin_user", JSON.stringify(result.user));
    setToken(result.access_token);
    setUser(result.user);
  }

  function logout() {
    tokenStore.clear();
    localStorage.removeItem("fintwin_user");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({ token, user, authenticate, logout, isAuthenticated: Boolean(token) }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
