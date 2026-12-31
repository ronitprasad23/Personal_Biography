/**
 * Centralized API configuration for connecting the React frontend
 * to the Django REST Framework backend (/api/v1/).
 *
 * Set VITE_API_BASE_URL in the root `.env` file, e.g.:
 *   VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
 */
const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const API_CONFIG = {
  baseUrl: RAW_BASE_URL,
  // Render Free Tier can take ~30s to wake from sleep on first load
  timeoutMs: 45000,
  isEnabled: Boolean(RAW_BASE_URL),
};

async function request(endpoint, options = {}) {
  if (!API_CONFIG.isEnabled) {
    throw new Error('VITE_API_BASE_URL is not configured.');
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), API_CONFIG.timeoutMs);

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
      ...options,
      cache: options.method === 'GET' ? 'no-store' : options.cache,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(
        payload?.message || payload?.detail || `Request failed with status ${response.status}.`
      );
      error.status = response.status;
      error.errors = payload?.errors || null;
      throw error;
    }

    return payload;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export const apiClient = {
  get: (endpoint) => request(endpoint, { method: 'GET' }),
  post: (endpoint, body) =>
    request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};
