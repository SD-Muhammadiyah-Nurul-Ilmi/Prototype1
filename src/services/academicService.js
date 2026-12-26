import { programsData } from '../data/programsData';
import { extracurricularsData } from '../data/extracurricularsData';
import { achievementsData } from '../data/achievementsData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId, isEmptyValue } from '../utils/helpers';

const EXTRACURRICULARS_SEED_KEY = 'sdmni_extracurriculars_seed_v2';
const ACHIEVEMENTS_SEED_KEY = 'sdmni_achievements_seed_v1';

function ensureSeededItems(storageKey, seedKey, defaults, updateEmptyDescriptions = false) {
  const stored = readStorage(storageKey, null);
  let seeded = false;
  try {
    seeded = window.localStorage.getItem(seedKey) === '1';
  } catch {
    seeded = false;
  }

  if (!Array.isArray(stored) || (stored.length === 0 && !seeded)) {
    const initial = structuredClone(defaults);
    try {
      window.localStorage.setItem(seedKey, '1');
      writeStorage(storageKey, initial);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return initial;
  }

  if (seeded) return stored;

  const existingIds = new Set(stored.map((item) => item.id));
  const existingNames = new Set(
    stored.map((item) => `${item.nama || item.judul || ''}`.trim().toLowerCase())
  );
  const mergedStored = updateEmptyDescriptions
    ? stored.map((item) => {
        const updated = defaults.find((entry) => entry.id === item.id);
        if (!updated || !isEmptyValue(item.deskripsi)) return item;
        return {
          ...updated,
          ...item,
          deskripsi: updated.deskripsi,
          unggulan: updated.unggulan,
        };
      })
    : stored;
  const missing = defaults.filter((item) => {
    const name = `${item.nama || item.judul || ''}`.trim().toLowerCase();
    return !existingIds.has(item.id) && !existingNames.has(name);
  });
  const merged = [...missing, ...mergedStored];
  try {
    window.localStorage.setItem(seedKey, '1');
    writeStorage(storageKey, merged);
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
  return merged;
}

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
  return ensureSeededItems(
    STORAGE_KEYS.EXTRACURRICULARS,
    EXTRACURRICULARS_SEED_KEY,
    extracurricularsData,
    true
  );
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
  return ensureSeededItems(
    STORAGE_KEYS.ACHIEVEMENTS,
    ACHIEVEMENTS_SEED_KEY,
    achievementsData
  );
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
