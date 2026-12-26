import { schoolInfo } from '../data/schoolData';
import { teachersData } from '../data/teachersData';
import { facilitiesData } from '../data/facilitiesData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId, isEmptyValue } from '../utils/helpers';

const TEACHERS_SEED_KEY = 'sdmni_teachers_seed_v3';
const FACILITIES_SEED_KEY = 'sdmni_facilities_seed_v1';
const legacyTeacherNames = {
  'guru-juli': 'Juli',
  'guru-ariz': 'Ariz',
  'guru-mahmud': 'Mahmud',
  'guru-alfian': 'Alfian',
  'guru-dwi-astuti': 'Dwi Astuti',
  'guru-anisah-harini': 'Anisah Harini',
  'guru-azizah': 'Azizah',
  'guru-nuning': 'Nuning',
  'guru-anis': 'Anis',
  'guru-sofi': 'Sofi',
  'guru-padmi': 'Padmi',
  'guru-mega': 'Mega',
  'guru-nur': 'Nur',
  'guru-ranti': 'Ranti',
  'guru-jeki': 'Jeki',
  'guru-suci': 'Suci',
  'guru-ayu': 'Ayu',
  'guru-akbar': 'Akbar',
  'guru-toni': 'Toni',
};

function ensureSeededTeachers() {
  const stored = readStorage(STORAGE_KEYS.TEACHERS, null);
  let seeded = false;
  try {
    seeded = window.localStorage.getItem(TEACHERS_SEED_KEY) === '1';
  } catch {
    seeded = false;
  }

  if (!Array.isArray(stored) || stored.length === 0) {
    const initial = structuredClone(teachersData);
    try {
      window.localStorage.setItem(TEACHERS_SEED_KEY, '1');
      writeStorage(STORAGE_KEYS.TEACHERS, initial);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return initial;
  }

  if (!seeded) {
    const existingIds = new Set(stored.map((item) => item.id));
    const existingNames = new Set(
      stored.map((item) => `${item.nama || ''}`.trim().toLowerCase())
    );
    const migrated = stored.map((person) => {
      const updated = teachersData.find((item) => item.id === person.id);
      if (!updated || legacyTeacherNames[person.id] !== person.nama) return person;
      return { ...person, ...updated, foto: person.foto || updated.foto };
    });
    const missing = teachersData.filter((item) => {
      return (
        !existingIds.has(item.id) &&
        !existingNames.has(item.nama.trim().toLowerCase())
      );
    });
    const merged = [...missing, ...migrated];
    try {
      window.localStorage.setItem(TEACHERS_SEED_KEY, '1');
      writeStorage(STORAGE_KEYS.TEACHERS, merged);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return merged;
  }

  return stored;
}

function ensureSeededFacilities() {
  const stored = readStorage(STORAGE_KEYS.FACILITIES, null);
  let seeded = false;
  try {
    seeded = window.localStorage.getItem(FACILITIES_SEED_KEY) === '1';
  } catch {
    seeded = false;
  }

  if (!Array.isArray(stored) || (stored.length === 0 && !seeded)) {
    const initial = structuredClone(facilitiesData);
    try {
      window.localStorage.setItem(FACILITIES_SEED_KEY, '1');
      writeStorage(STORAGE_KEYS.FACILITIES, initial);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return initial;
  }

  if (!seeded) {
    const existingIds = new Set(stored.map((item) => item.id));
    const existingNames = new Set(
      stored.map((item) => `${item.nama || ''}`.trim().toLowerCase())
    );
    const missing = facilitiesData.filter(
      (item) =>
        !existingIds.has(item.id) &&
        !existingNames.has(item.nama.trim().toLowerCase())
    );
    const merged = [...missing, ...stored];
    try {
      window.localStorage.setItem(FACILITIES_SEED_KEY, '1');
      writeStorage(STORAGE_KEYS.FACILITIES, merged);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
    return merged;
  }
  return stored;
}

export async function getSchoolProfile() {
  if (isApiConfigured) {
    return apiRequest('/sekolah/profil');
  }
  await simulateDelay(120);
  const stored = readStorage(STORAGE_KEYS.SCHOOL_PROFILE, schoolInfo);
  if (!stored) return structuredClone(schoolInfo);
  const storedProfile = stored.profil || {};
  const storedWelcome = storedProfile.sambutanKepalaSekolah || {};
  return {
    ...schoolInfo,
    ...stored,
    whatsapp: isEmptyValue(stored.whatsapp) ? schoolInfo.whatsapp : stored.whatsapp,
    urlPetaEmbed: isEmptyValue(stored.urlPetaEmbed)
      ? schoolInfo.urlPetaEmbed
      : stored.urlPetaEmbed,
    sosialMedia: {
      ...schoolInfo.sosialMedia,
      ...(stored.sosialMedia || {}),
    },
    profil: {
      ...schoolInfo.profil,
      ...storedProfile,
      sambutanKepalaSekolah: {
        ...schoolInfo.profil.sambutanKepalaSekolah,
        ...storedWelcome,
        nama: isEmptyValue(storedWelcome.nama)
          ? schoolInfo.profil.sambutanKepalaSekolah.nama
          : storedWelcome.nama,
        pesan: isEmptyValue(storedWelcome.pesan)
          ? schoolInfo.profil.sambutanKepalaSekolah.pesan
          : storedWelcome.pesan,
      },
      sejarah: isEmptyValue(storedProfile.sejarah)
        ? schoolInfo.profil.sejarah
        : storedProfile.sejarah,
      visi: isEmptyValue(storedProfile.visi)
        ? schoolInfo.profil.visi
        : storedProfile.visi,
    },
  };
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
  return ensureSeededTeachers();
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
  return ensureSeededFacilities();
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
