import { schoolInfo } from '../data/schoolData';
import { teachersData } from '../data/teachersData';
import { facilitiesData } from '../data/facilitiesData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId } from '../utils/helpers';

export async function getSchoolProfile() {
  if (isApiConfigured) {
    return apiRequest('/sekolah/profil');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.SCHOOL_PROFILE, schoolInfo);
}

export async function saveSchoolProfile(nextProfile) {
  if (isApiConfigured) {
    return apiRequest('/sekolah/profil', {
      method: 'PUT',
      body: JSON.stringify(nextProfile),
    });
  }
  await simulateDelay(220);
  writeStorage(STORAGE_KEYS.SCHOOL_PROFILE, nextProfile);
  return nextProfile;
}

// --- Guru & Staf ---
export async function getTeachers() {
  if (isApiConfigured) {
    return apiRequest('/guru-staf');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.TEACHERS, teachersData);
}

export async function createTeacher(payload) {
  if (isApiConfigured) {
    return apiRequest('/guru-staf', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.TEACHERS, teachersData);
  const created = { ...payload, id: generateId('guru') };
  const next = [created, ...list];
  writeStorage(STORAGE_KEYS.TEACHERS, next);
  return created;
}

export async function updateTeacher(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/guru-staf/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.TEACHERS, teachersData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.TEACHERS, next);
  return next.find((item) => item.id === id);
}

export async function deleteTeacher(id) {
  if (isApiConfigured) {
    return apiRequest(`/guru-staf/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.TEACHERS, teachersData);
  writeStorage(
    STORAGE_KEYS.TEACHERS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}

// --- Fasilitas ---
export async function getFacilities() {
  if (isApiConfigured) {
    return apiRequest('/fasilitas');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.FACILITIES, facilitiesData);
}

export async function createFacility(payload) {
  if (isApiConfigured) {
    return apiRequest('/fasilitas', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.FACILITIES, facilitiesData);
  const created = { ...payload, id: generateId('fasilitas') };
  writeStorage(STORAGE_KEYS.FACILITIES, [created, ...list]);
  return created;
}

export async function updateFacility(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/fasilitas/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.FACILITIES, facilitiesData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.FACILITIES, next);
  return next.find((item) => item.id === id);
}

export async function deleteFacility(id) {
  if (isApiConfigured) {
    return apiRequest(`/fasilitas/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.FACILITIES, facilitiesData);
  writeStorage(
    STORAGE_KEYS.FACILITIES,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
