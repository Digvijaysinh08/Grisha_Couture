import { createContext, useContext, useEffect, useState } from 'react';
import { loginAdmin, getMe } from '../api/endpoints';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem('gc_admin_profile');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gc_admin_token');
    if (!token) {
      setLoading(false);
      return;
    }
    getMe()
      .then((res) => {
        setAdmin(res.admin);
        localStorage.setItem('gc_admin_profile', JSON.stringify(res.admin));
      })
      .catch(() => {
        localStorage.removeItem('gc_admin_token');
        localStorage.removeItem('gc_admin_profile');
        setAdmin(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await loginAdmin({ email, password });
    localStorage.setItem('gc_admin_token', res.token);
    localStorage.setItem('gc_admin_profile', JSON.stringify(res.admin));
    setAdmin(res.admin);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('gc_admin_token');
    localStorage.removeItem('gc_admin_profile');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
