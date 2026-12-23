import { ppdbData } from '../data/ppdbData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId } from '../utils/helpers';

export async function getPpdbInfo() {
  if (isApiConfigured) {
    return apiRequest('/ppdb/info');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.PPDB_INFO, ppdbData);
}

export async function savePpdbInfo(nextInfo) {
  if (isApiConfigured) {
    return apiRequest('/ppdb/info', {
      method: 'PUT',
      body: JSON.stringify(nextInfo),
    });
  }
  await simulateDelay(200);
  writeStorage(STORAGE_KEYS.PPDB_INFO, nextInfo);
  return nextInfo;
}

export async function getPpdbRegistrations() {
  if (isApiConfigured) {
    return apiRequest('/ppdb/pendaftaran');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, []);
}

export async function submitPpdbForm(payload) {
  if (isApiConfigured) {
    return apiRequest('/ppdb/pendaftaran', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(350);
  const list = readStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, []);
  const kodePendaftaran = `PPDB-${Date.now().toString().slice(-6)}`;
  const record = {
    ...payload,
    id: generateId('pendaftar'),
    kodePendaftaran,
    status: 'Baru',
    tanggalDaftar: new Date().toISOString().slice(0, 10),
  };
  writeStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, [record, ...list]);
  return {
    sukses: true,
    kodePendaftaran,
    pesan:
      'Pendaftaran berhasil disimpan secara lokal (mode simulasi) dan sudah masuk ke menu Data Pendaftar di panel admin.',
    data: record,
  };
}

export async function updatePpdbRegistration(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/ppdb/pendaftaran/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, []);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, next);
  return next.find((item) => item.id === id);
}

export async function deletePpdbRegistration(id) {
  if (isApiConfigured) {
    return apiRequest(`/ppdb/pendaftaran/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.PPDB_REGISTRATIONS, []);
  writeStorage(
    STORAGE_KEYS.PPDB_REGISTRATIONS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
