import { programsData } from '../data/programsData';
import { extracurricularsData } from '../data/extracurricularsData';
import { achievementsData } from '../data/achievementsData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId } from '../utils/helpers';

// --- Program ---
export async function getPrograms() {
  if (isApiConfigured) {
    return apiRequest('/program');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.PROGRAMS, programsData);
}

export async function createProgram(payload) {
  if (isApiConfigured) {
    return apiRequest('/program', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.PROGRAMS, programsData);
  const created = { ...payload, id: generateId('program') };
  writeStorage(STORAGE_KEYS.PROGRAMS, [created, ...list]);
  return created;
}

export async function updateProgram(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/program/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.PROGRAMS, programsData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.PROGRAMS, next);
  return next.find((item) => item.id === id);
}

export async function deleteProgram(id) {
  if (isApiConfigured) {
    return apiRequest(`/program/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.PROGRAMS, programsData);
  writeStorage(
    STORAGE_KEYS.PROGRAMS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}

// --- Ekstrakurikuler ---
export async function getExtracurriculars() {
  if (isApiConfigured) {
    return apiRequest('/ekstrakurikuler');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.EXTRACURRICULARS, extracurricularsData);
}

export async function createExtracurricular(payload) {
  if (isApiConfigured) {
    return apiRequest('/ekstrakurikuler', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.EXTRACURRICULARS, extracurricularsData);
  const created = { ...payload, id: generateId('ekskul') };
  writeStorage(STORAGE_KEYS.EXTRACURRICULARS, [...list, created]);
  return created;
}

export async function updateExtracurricular(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/ekstrakurikuler/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.EXTRACURRICULARS, extracurricularsData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.EXTRACURRICULARS, next);
  return next.find((item) => item.id === id);
}

export async function deleteExtracurricular(id) {
  if (isApiConfigured) {
    return apiRequest(`/ekstrakurikuler/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.EXTRACURRICULARS, extracurricularsData);
  writeStorage(
    STORAGE_KEYS.EXTRACURRICULARS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}

// --- Prestasi ---
export async function getAchievements() {
  if (isApiConfigured) {
    return apiRequest('/prestasi');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.ACHIEVEMENTS, achievementsData);
}

export async function createAchievement(payload) {
  if (isApiConfigured) {
    return apiRequest('/prestasi', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.ACHIEVEMENTS, achievementsData);
  const created = { ...payload, id: generateId('prestasi') };
  writeStorage(STORAGE_KEYS.ACHIEVEMENTS, [created, ...list]);
  return created;
}

export async function updateAchievement(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/prestasi/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.ACHIEVEMENTS, achievementsData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.ACHIEVEMENTS, next);
  return next.find((item) => item.id === id);
}

export async function deleteAchievement(id) {
  if (isApiConfigured) {
    return apiRequest(`/prestasi/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.ACHIEVEMENTS, achievementsData);
  writeStorage(
    STORAGE_KEYS.ACHIEVEMENTS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
