import { usersData } from '../data/usersData';
import {
  apiRequest,
  clearApiNonce,
  isApiConfigured,
  setApiNonce,
  simulateDelay,
} from './apiClient';
import {
  readStorage,
  removeStorage,
  STORAGE_KEYS,
  writeStorage,
} from './storageClient';
import { ROLE_LABELS, ROLES } from '../utils/permissions';
import { generateId } from '../utils/helpers';

export function getStoredSession() {
  if (isApiConfigured) {
    return null;
  }

  const session = readStorage(STORAGE_KEYS.AUTH_SESSION, null);
  if (session && typeof session === 'object' && !Array.isArray(session)) {
    const safeSession = withoutCredentials(session);
    if (
      Object.prototype.hasOwnProperty.call(session, 'token')
      || Object.prototype.hasOwnProperty.call(session, 'nonce')
    ) {
      writeStorage(STORAGE_KEYS.AUTH_SESSION, safeSession);
    }
    return safeSession;
  }

  return session;
}

function withoutCredentials(session) {
  if (!session || typeof session !== 'object' || Array.isArray(session)) {
    return session;
  }

  const safeSession = { ...session };
  delete safeSession.token;
  delete safeSession.nonce;
  return safeSession;
}

export async function loginDemoByRole(role) {
  if (isApiConfigured) {
    throw new Error('Login demo hanya tersedia saat backend belum dikonfigurasi.');
  }
  if (!Object.values(ROLES).includes(role)) {
    throw new Error('Role tidak dikenal.');
  }
  await simulateDelay(200);
  const users = readStorage(STORAGE_KEYS.USERS, usersData);
  const matched = users.find((u) => u.role === role && u.aktif !== false);
  const session = {
    id: matched?.id || `demo-${role}`,
    nama: matched?.nama || `${ROLE_LABELS[role]} Demo`,
    email: matched?.email || `${role}@sdmuhnuril.demo`,
    role,
    roleLabel: ROLE_LABELS[role],
    loginPada: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
  return session;
}

export async function loginWithCredentials({ email, password }) {
  if (isApiConfigured) {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (!response || typeof response.nonce !== 'string' || response.nonce === '') {
      throw new Error('Respons login tidak menyertakan nonce WordPress yang valid.');
    }
    setApiNonce(response.nonce);
    removeStorage(STORAGE_KEYS.AUTH_SESSION);
    return withoutCredentials(response);
  }

  await simulateDelay(280);
  const cleanEmail = String(email || '').trim().toLowerCase();
  const users = readStorage(STORAGE_KEYS.USERS, usersData);
  const matched = users.find(
    (u) => u.email.toLowerCase() === cleanEmail && u.aktif !== false
  );

  if (!matched || !password) {
    throw new Error(
      'Mode demo: gunakan salah satu tombol demo di bawah, atau masukkan email pengguna demo yang terdaftar beserta kata sandi apa saja.'
    );
  }

  const session = {
    id: matched.id,
    nama: matched.nama,
    email: matched.email,
    role: matched.role,
    roleLabel: ROLE_LABELS[matched.role] || matched.role,
    loginPada: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
  return session;
}

export async function restoreApiSession() {
  if (!isApiConfigured) {
    return null;
  }

  const response = await apiRequest('/auth/session', { skipNonce: true });
  if (!response || typeof response.nonce !== 'string' || response.nonce === '') {
    throw new Error('Respons sesi tidak menyertakan nonce WordPress yang valid.');
  }

  setApiNonce(response.nonce);
  return withoutCredentials(response);
}

export async function logoutSession() {
  if (isApiConfigured) {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      clearApiNonce();
      removeStorage(STORAGE_KEYS.AUTH_SESSION);
    }
    return;
  }

  await simulateDelay(100);
  removeStorage(STORAGE_KEYS.AUTH_SESSION);
}

// --- CRUD Pengguna (Khusus Super Admin) ---
export async function getUsers() {
  if (isApiConfigured) {
    return apiRequest('/pengguna');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.USERS, usersData);
}

export async function createUser(payload) {
  if (isApiConfigured) {
    return apiRequest('/pengguna', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.USERS, usersData);
  const created = {
    ...payload,
    id: generateId('user'),
    dibuatPada: new Date().toISOString().slice(0, 10),
  };
  writeStorage(STORAGE_KEYS.USERS, [...list, created]);
  return created;
}

export async function updateUser(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/pengguna/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.USERS, usersData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.USERS, next);
  return next.find((item) => item.id === id);
}

export async function deleteUser(id) {
  if (isApiConfigured) {
    return apiRequest(`/pengguna/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.USERS, usersData);
  writeStorage(
    STORAGE_KEYS.USERS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
