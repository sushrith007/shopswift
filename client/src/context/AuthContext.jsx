import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // avoid flicker

  useEffect(() => {
    (async () => {
      try {
        // If a token exists, axios interceptor will attach it automatically
        const { data } = await api.get('/auth/me');
        setUser(data.user || data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    if (data?.token) {
      localStorage.setItem('shopswift_auth', JSON.stringify({ token: data.token }));
    }
    setUser(data.user || data);
    return data;
  };

  // ✅ NEW: register support (sign up + persist token)
  const register = async ({ name, email, password }) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    if (data?.token) {
      localStorage.setItem('shopswift_auth', JSON.stringify({ token: data.token }));
    }
    setUser(data.user || data);
    return data;
  };

  const logout = async () => {
    try { await api.post('/auth/logout'); } catch {}
    localStorage.removeItem('shopswift_auth');
    setUser(null);
  };

  return (
    <AuthCtx.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
