/**
 * Публичная конфигурация лендинга.
 *
 * Значения берутся из переменных окружения NEXT_PUBLIC_* (см. .env.example)
 * и попадают в клиентский код, поэтому секретов здесь быть не должно.
 * Серверные настройки доставки заявок лежат в src/config/server.ts.
 *
 * Переменные NEXT_PUBLIC_* подставляются на этапе сборки: после их изменения
 * проект нужно пересобрать.
 */

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/** Принимаем только прямую ссылку вида https://t.me/... */
function parseTelegramUrl(value: string | undefined): string | undefined {
  const url = clean(value);
  if (!url) return undefined;
  return /^https:\/\/t\.me\/[A-Za-z0-9_+][A-Za-z0-9_+/-]*$/.test(url)
    ? url
    : undefined;
}

/** Абсолютный http(s)-адрес или путь внутри сайта, например /privacy. */
function parseLinkUrl(value: string | undefined): string | undefined {
  const url = clean(value);
  if (!url) return undefined;
  if (/^\/(?!\/)/.test(url)) return url;
  return parseAbsoluteUrl(url);
}

function parseAbsoluteUrl(value: string | undefined): string | undefined {
  const url = clean(value);
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

function formatTelegramLabel(url: string): string {
  const username = url.match(/^https:\/\/t\.me\/([A-Za-z][A-Za-z0-9_]*)$/)?.[1];
  return username ? `@${username}` : url.replace(/^https:\/\//, "");
}

const telegramUrl = parseTelegramUrl(process.env.NEXT_PUBLIC_TELEGRAM_URL);

export const siteConfig = {
  /** Название компании: шапка, подвал, заголовок страницы. */
  companyName: clean(process.env.NEXT_PUBLIC_COMPANY_NAME) ?? "Mobile AI",

  /** Прямая ссылка на Telegram компании. Без неё кнопки Telegram не выводятся. */
  telegramUrl,

  /** Подпись для ссылки в подвале: «@username» или сама ссылка. */
  telegramLabel: telegramUrl ? formatTelegramLabel(telegramUrl) : undefined,

  /** Политика обработки персональных данных. Без URL ссылка не выводится. */
  privacyPolicyUrl: parseLinkUrl(process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL),

  /** Дополнительные контакты для подвала. Выводятся только заданные. */
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  contactPhone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),

  /** Адрес опубликованного сайта — для ссылок в превью при шеринге. */
  siteUrl: parseAbsoluteUrl(process.env.NEXT_PUBLIC_SITE_URL),
} as const;
