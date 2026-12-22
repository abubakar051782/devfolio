import { createContext, useContext, useEffect, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

// Keeps the logged-in user available to every page.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ask PHP if a session already exists (for example after refreshing the page).
  useEffect(() => {
    authService.checkSession()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    const handleSessionEnd = () => setUser(null);
    window.addEventListener('session-ended', handleSessionEnd);
    return () => window.removeEventListener('session-ended', handleSessionEnd);
  }, []);

  async function login(form) {
    setUser(await authService.login(form));
  }

  async function register(form) {
    setUser(await authService.register(form));
  }

  async function logout() {
    await authService.logout();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
