import { usersData } from '../data/usersData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import {
  readStorage,
  removeStorage,
  STORAGE_KEYS,
  writeStorage,
} from './storageClient';
import { ROLE_LABELS, ROLES } from '../utils/permissions';
import { generateId } from '../utils/helpers';

export function getStoredSession() {
  return readStorage(STORAGE_KEYS.AUTH_SESSION, null);
}

export async function loginDemoByRole(role) {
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
    token: `demo-token-${role}-${Date.now()}`,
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
    writeStorage(STORAGE_KEYS.AUTH_SESSION, response);
    return response;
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
    token: `demo-token-${matched.role}-${Date.now()}`,
    loginPada: new Date().toISOString(),
  };
  writeStorage(STORAGE_KEYS.AUTH_SESSION, session);
  return session;
}

export async function logoutSession() {
  if (isApiConfigured) {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {
      // Tetap hapus sesi lokal
    }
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
