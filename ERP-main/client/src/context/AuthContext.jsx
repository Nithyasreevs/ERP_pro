// Owns the current API session and restores it through the refresh cookie.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest, setAccessToken } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    apiRequest('/auth/refresh', { method: 'POST' })
      .then((session) => { if (active) { setAccessToken(session.accessToken); setUser(session.user); } })
      .catch(() => { if (active) { setAccessToken(null); setUser(null); } })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const value = useMemo(() => ({
    user, ready,
    async login(email, password) {
      const session = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      if (session.requires2FA) return session;
      setAccessToken(session.accessToken); setUser(session.user); return session;
    },
    async login2fa(tempToken, code) {
      const session = await apiRequest('/auth/login/2fa', { method: 'POST', body: JSON.stringify({ tempToken, code }) });
      setAccessToken(session.accessToken); setUser(session.user); return session;
    },
    async logout() {
      try { await apiRequest('/auth/logout', { method: 'POST' }); } finally { setAccessToken(null); setUser(null); }
    },
  }), [user, ready]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
