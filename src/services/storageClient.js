export const STORAGE_KEYS = {
  SCHOOL_PROFILE: 'sdmni_school_profile_v1',
  TEACHERS: 'sdmni_teachers_v1',
  FACILITIES: 'sdmni_facilities_v1',
  PROGRAMS: 'sdmni_programs_v1',
  EXTRACURRICULARS: 'sdmni_extracurriculars_v1',
  ACHIEVEMENTS: 'sdmni_achievements_v1',
  NEWS: 'sdmni_news_v1',
  GALLERY: 'sdmni_gallery_v1',
  DOWNLOADS: 'sdmni_downloads_v1',
  PPDB_INFO: 'sdmni_ppdb_info_v1',
  PPDB_REGISTRATIONS: 'sdmni_ppdb_registrations_v1',
  CONTACT_MESSAGES: 'sdmni_contact_messages_v1',
  USERS: 'sdmni_users_v1',
  AUTH_SESSION: 'sdmni_auth_session_v1',
};

export const DATA_UPDATED_EVENT = 'sdmni:data-updated';

export function emitDataUpdated(key) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT, { detail: { key } }));
  }
}

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return structuredClone(fallback);
    }
    return JSON.parse(raw);
  } catch {
    return structuredClone(fallback);
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    emitDataUpdated(key);
  } catch (err) {
    if (err?.name === 'QuotaExceededError') {
      throw new Error(
        'Penyimpanan browser penuh. Gunakan gambar dengan ukuran lebih kecil atau tempel URL gambar.'
      );
    }
    throw new Error('Gagal menyimpan data ke penyimpanan browser.');
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    emitDataUpdated(key);
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}
