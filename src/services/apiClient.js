export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const isApiConfigured = Boolean(API_BASE_URL);

let apiNonce = '';

export function setApiNonce(nonce) {
  apiNonce = typeof nonce === 'string' ? nonce : '';
}

export function clearApiNonce() {
  apiNonce = '';
}

/**
 * Simulasi jeda jaringan saat masih menggunakan data contoh lokal.
 */
export function simulateDelay(ms = 250) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Helper HTTP untuk memudahkan pergantian dari data contoh ke backend nyata.
 * Saat VITE_API_URL kosong, pemanggil dapat langsung mengembalikan data contoh.
 */
export async function apiRequest(endpoint, options = {}) {
  if (!isApiConfigured) {
    throw new Error('VITE_API_URL belum dikonfigurasi.');
  }

  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const {
    body,
    headers: requestHeaders,
    skipNonce = false,
    ...fetchOptions
  } = options;
  const headers = new Headers(requestHeaders || {});
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (body !== undefined && body !== null && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (!skipNonce && apiNonce && !headers.has('X-WP-Nonce')) {
    headers.set('X-WP-Nonce', apiNonce);
  }

  const response = await fetch(url, {
    ...fetchOptions,
    body,
    credentials: 'include',
    headers,
  });

  if (!response.ok) {
    let errorMessage = `Permintaan gagal (${response.status})`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) errorMessage = errorBody.message;
    } catch {
      // Abaikan jika respons error bukan JSON
    }
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
