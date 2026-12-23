import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId } from '../utils/helpers';

export async function getContactMessages() {
  if (isApiConfigured) {
    return apiRequest('/kontak/pesan');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
}

export async function submitContactForm(payload) {
  if (isApiConfigured) {
    return apiRequest('/kontak/pesan', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(350);
  const list = readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
  const record = {
    ...payload,
    id: generateId('pesan'),
    dibaca: false,
    tanggalKirim: new Date().toISOString().slice(0, 10),
  };
  writeStorage(STORAGE_KEYS.CONTACT_MESSAGES, [record, ...list]);
  return {
    sukses: true,
    pesan:
      'Pesan berhasil disimpan secara lokal (mode simulasi) dan sudah tampil di menu Pesan Masuk panel admin.',
    data: record,
  };
}

export async function markMessageRead(id, dibaca = true) {
  if (isApiConfigured) {
    return apiRequest(`/kontak/pesan/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ dibaca }),
    });
  }
  await simulateDelay(120);
  const list = readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
  const next = list.map((item) => (item.id === id ? { ...item, dibaca } : item));
  writeStorage(STORAGE_KEYS.CONTACT_MESSAGES, next);
  return next.find((item) => item.id === id);
}

export async function deleteContactMessage(id) {
  if (isApiConfigured) {
    return apiRequest(`/kontak/pesan/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.CONTACT_MESSAGES, []);
  writeStorage(
    STORAGE_KEYS.CONTACT_MESSAGES,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
