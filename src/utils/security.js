/**
 * Strict URL and input sanitization helpers for database-driven public links & media.
 * Prevents javascript:, data:, vbscript:, file:, and protocol-relative (//) injection.
 */

const SAFE_EXTERNAL_PROTOCOLS = new Set(['https:', 'http:']);

export function sanitizeExternalUrl(rawUrl, fallback = '') {
  if (typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  try {
    const parsed = new URL(trimmed);
    if (SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return parsed.href;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function sanitizePublicUrl(rawUrl, { allowRelative = true, fallback = '' } = {}) {
  if (typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  // Permit safe root-relative local asset paths (e.g. /images/projects/...), block protocol-relative //
  if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    const hasControlChar = Array.from(trimmed).some((ch) => {
      const code = ch.charCodeAt(0);
      return code <= 31 || code === 127;
    });
    if (hasControlChar) return fallback;
    return trimmed;
  }

  return sanitizeExternalUrl(trimmed, fallback);
}

export function sanitizeTelDigits(rawPhone) {
  return String(rawPhone || '').replace(/[^\d+]/g, '');
}

const memoryStorageFallback = new Map();

export function safeGetStorageItem(key) {
  if (typeof window !== 'undefined') {
    try {
      const val = window.localStorage.getItem(key);
      if (val !== null) return val;
    } catch {
      // Edge Tracking Prevention / private mode can block localStorage
    }
  }
  return memoryStorageFallback.get(key) ?? null;
}

export function safeSetStorageItem(key, value) {
  const str = String(value);
  memoryStorageFallback.set(key, str);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(key, str);
    } catch {
      // Gracefully keep in-memory cooldown when storage is blocked
    }
  }
}
