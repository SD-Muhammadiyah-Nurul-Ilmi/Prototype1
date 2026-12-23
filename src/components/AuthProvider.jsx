import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  getStoredSession,
  loginDemoByRole,
  loginWithCredentials,
  logoutSession,
} from '../services/authService';
import { DATA_UPDATED_EVENT, STORAGE_KEYS } from '../services/storageClient';
import { hasPermission } from '../utils/permissions';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    function handleUpdate(event) {
      if (event.detail?.key === STORAGE_KEYS.AUTH_SESSION) {
        setUser(getStoredSession());
      }
    }
    window.addEventListener(DATA_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(DATA_UPDATED_EVENT, handleUpdate);
  }, []);

  const loginDemo = useCallback(async (role) => {
    setAuthLoading(true);
    try {
      const session = await loginDemoByRole(role);
      setUser(session);
      return session;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    setAuthLoading(true);
    try {
      const session = await loginWithCredentials(credentials);
      setUser(session);
      return session;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthLoading(true);
    try {
      await logoutSession();
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const can = useCallback(
    (permissionKey) => hasPermission(user?.role, permissionKey),
    [user?.role]
  );

  return (
    <AuthContext.Provider value={{ user, authLoading, loginDemo, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return context;
}
