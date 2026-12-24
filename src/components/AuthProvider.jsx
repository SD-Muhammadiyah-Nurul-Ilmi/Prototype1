import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { clearApiNonce, isApiConfigured } from '../services/apiClient';
import {
  getStoredSession,
  loginDemoByRole,
  loginWithCredentials,
  logoutSession,
  restoreApiSession,
} from '../services/authService';
import { DATA_UPDATED_EVENT, removeStorage, STORAGE_KEYS } from '../services/storageClient';
import { hasPermission } from '../utils/permissions';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredSession());
  const [authLoading, setAuthLoading] = useState(isApiConfigured);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    function handleUpdate(event) {
      if (event.detail?.key === STORAGE_KEYS.AUTH_SESSION) {
        setUser(getStoredSession());
      }
    }
    window.addEventListener(DATA_UPDATED_EVENT, handleUpdate);

    if (!isApiConfigured) {
      return () => window.removeEventListener(DATA_UPDATED_EVENT, handleUpdate);
    }

    removeStorage(STORAGE_KEYS.AUTH_SESSION);
    let active = true;
    restoreApiSession()
      .then((session) => {
        if (active) {
          setUser(session);
          setAuthError('');
        }
      })
      .catch((error) => {
        clearApiNonce();
        if (active) {
          setUser(null);
          setAuthError(
            error?.status === 401
              ? ''
              : error?.message || 'Sesi backend tidak dapat dipulihkan.'
          );
        }
      })
      .finally(() => {
        if (active) {
          setAuthLoading(false);
        }
      });

    return () => {
      active = false;
      window.removeEventListener(DATA_UPDATED_EVENT, handleUpdate);
    };
  }, []);

  const loginDemo = useCallback(async (role) => {
    setAuthLoading(true);
    try {
      const session = await loginDemoByRole(role);
      setUser(session);
      setAuthError('');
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
      setAuthError('');
      return session;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setAuthLoading(true);
    let logoutError = '';
    try {
      await logoutSession();
      setAuthError('');
    } catch (error) {
      logoutError = error?.message || 'Sesi server tidak dapat diakhiri.';
      setAuthError(logoutError);
    } finally {
      setUser(null);
      setAuthLoading(false);
    }
    return logoutError;
  }, []);

  const can = useCallback(
    (permissionKey) => hasPermission(user?.role, permissionKey),
    [user?.role]
  );

  return (
    <AuthContext.Provider value={{ user, authLoading, authError, loginDemo, login, logout, can }}>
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
