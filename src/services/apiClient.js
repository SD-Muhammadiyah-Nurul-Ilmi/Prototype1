export const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const isApiConfigured = Boolean(API_BASE_URL);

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
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `Permintaan gagal (${response.status})`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) errorMessage = errorBody.message;
    } catch {
      // Abaikan jika respons error bukan JSON
    }
    throw new Error(errorMessage);
  }

  return response.json();
}
