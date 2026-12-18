import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem('token')) api('/auth/me').then(d => setUser(d.user)).catch(() => { localStorage.removeItem('token'); setUser(null); }).finally(() => setLoading(false)); else setLoading(false); }, []);
  async function authenticate(mode, payload) { const data = await api(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(payload) }); localStorage.setItem('token', data.token); setUser(data.user); }
  function logout() { localStorage.removeItem('token'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, authenticate, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
