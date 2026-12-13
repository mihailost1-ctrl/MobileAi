import { sanitizeUtm, UTM_KEYS, type UtmParams } from "@/lib/lead";

const STORAGE_KEY = "landing_utm";

function readFromUrl(): UtmParams {
  const params = new URLSearchParams(window.location.search);
  const raw: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) raw[key] = value;
  }
  return sanitizeUtm(raw);
}

/**
 * Запоминает UTM-метки визита на время сессии, чтобы они попали в заявку,
 * даже если посетитель обновил страницу уже без меток в адресе.
 */
export function captureUtm(): void {
  const utm = readFromUrl();
  if (Object.keys(utm).length === 0) return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utm));
  } catch {
    // Хранилище недоступно (например, приватный режим) — возьмём метки из адреса.
  }
}

export function getUtm(): UtmParams {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) return sanitizeUtm(JSON.parse(stored));
  } catch {
    // Игнорируем и читаем из адреса.
  }
  return readFromUrl();
}
