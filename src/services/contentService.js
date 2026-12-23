import { newsData } from '../data/newsData';
import { galleryData } from '../data/galleryData';
import { downloadsData } from '../data/downloadsData';
import { apiRequest, isApiConfigured, simulateDelay } from './apiClient';
import { readStorage, STORAGE_KEYS, writeStorage } from './storageClient';
import { generateId, slugify } from '../utils/helpers';

// --- Berita ---
export async function getNewsList() {
  if (isApiConfigured) {
    return apiRequest('/berita');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.NEWS, newsData);
}

export async function getNewsBySlug(slug) {
  if (isApiConfigured) {
    return apiRequest(`/berita/${encodeURIComponent(slug)}`);
  }
  await simulateDelay(120);
  const list = readStorage(STORAGE_KEYS.NEWS, newsData);
  return list.find((item) => item.slug === slug) || null;
}

export async function createNews(payload) {
  if (isApiConfigured) {
    return apiRequest('/berita', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.NEWS, newsData);
  const baseSlug = slugify(payload.slug || payload.judul) || generateId('berita');
  const slugExists = list.some((item) => item.slug === baseSlug);
  const created = {
    ...payload,
    id: generateId('berita'),
    slug: slugExists ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug,
  };
  writeStorage(STORAGE_KEYS.NEWS, [created, ...list]);
  return created;
}

export async function updateNews(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/berita/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.NEWS, newsData);
  const next = list.map((item) =>
    item.id === id
      ? {
          ...item,
          ...payload,
          id,
          slug: slugify(payload.slug || payload.judul) || item.slug,
        }
      : item
  );
  writeStorage(STORAGE_KEYS.NEWS, next);
  return next.find((item) => item.id === id);
}

export async function deleteNews(id) {
  if (isApiConfigured) {
    return apiRequest(`/berita/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.NEWS, newsData);
  writeStorage(
    STORAGE_KEYS.NEWS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}

// --- Galeri ---
export async function getGalleryItems() {
  if (isApiConfigured) {
    return apiRequest('/galeri');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.GALLERY, galleryData);
}

export async function createGalleryItem(payload) {
  if (isApiConfigured) {
    return apiRequest('/galeri', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.GALLERY, galleryData);
  const created = { ...payload, id: generateId('galeri') };
  writeStorage(STORAGE_KEYS.GALLERY, [created, ...list]);
  return created;
}

export async function updateGalleryItem(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/galeri/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.GALLERY, galleryData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.GALLERY, next);
  return next.find((item) => item.id === id);
}

export async function deleteGalleryItem(id) {
  if (isApiConfigured) {
    return apiRequest(`/galeri/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.GALLERY, galleryData);
  writeStorage(
    STORAGE_KEYS.GALLERY,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}

// --- Unduhan ---
export async function getDownloads() {
  if (isApiConfigured) {
    return apiRequest('/unduhan');
  }
  await simulateDelay(120);
  return readStorage(STORAGE_KEYS.DOWNLOADS, downloadsData);
}

export async function createDownload(payload) {
  if (isApiConfigured) {
    return apiRequest('/unduhan', { method: 'POST', body: JSON.stringify(payload) });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.DOWNLOADS, downloadsData);
  const created = { ...payload, id: generateId('unduhan') };
  writeStorage(STORAGE_KEYS.DOWNLOADS, [created, ...list]);
  return created;
}

export async function updateDownload(id, payload) {
  if (isApiConfigured) {
    return apiRequest(`/unduhan/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  }
  await simulateDelay(180);
  const list = readStorage(STORAGE_KEYS.DOWNLOADS, downloadsData);
  const next = list.map((item) => (item.id === id ? { ...item, ...payload, id } : item));
  writeStorage(STORAGE_KEYS.DOWNLOADS, next);
  return next.find((item) => item.id === id);
}

export async function deleteDownload(id) {
  if (isApiConfigured) {
    return apiRequest(`/unduhan/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }
  await simulateDelay(150);
  const list = readStorage(STORAGE_KEYS.DOWNLOADS, downloadsData);
  writeStorage(
    STORAGE_KEYS.DOWNLOADS,
    list.filter((item) => item.id !== id)
  );
  return { sukses: true };
}
