/**
 * Helper deteksi nilai kosong agar halaman publik tidak pernah menampilkan [BELUM DIISI].
 */
export function isEmptyValue(value) {
  if (value === null || value === undefined) return true;
  if (Array.isArray(value)) {
    return value.length === 0 || value.every((item) => isEmptyValue(item));
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed === '' || trimmed.toUpperCase() === '[BELUM DIISI]';
  }
  return false;
}

export function cleanEmptyList(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((item) => !isEmptyValue(item));
}

export function displayOrSoon(value, fallback = 'Segera hadir') {
  return isEmptyValue(value) ? fallback : value;
}

/**
 * Mengubah teks judul menjadi slug URL yang aman.
 */
export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Membuat ID unik ringan untuk penyimpanan lokal.
 */
export function generateId(prefix = 'item') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Memformat tanggal YYYY-MM-DD menjadi format Indonesia singkat.
 */
export function formatDateId(dateStr) {
  if (isEmptyValue(dateStr)) return 'Segera hadir';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
