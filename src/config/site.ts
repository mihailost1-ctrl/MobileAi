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

function parseMetrikaId(value: string | undefined): string | undefined {
  const id = clean(value);
  return id && /^\d{5,12}$/.test(id) ? id : undefined;
}

const telegramUrl = parseTelegramUrl(process.env.NEXT_PUBLIC_TELEGRAM_URL);

export const siteConfig = {
  /** Название компании: шапка, подвал, заголовок страницы. */
  companyName: clean(process.env.NEXT_PUBLIC_COMPANY_NAME) ?? "Mobile AI",

  /** Прямая ссылка на Telegram компании. Без неё кнопки Telegram не выводятся. */
  telegramUrl,

  /** Подпись для ссылки в подвале: «@username» или сама ссылка. */
  telegramLabel: telegramUrl ? formatTelegramLabel(telegramUrl) : undefined,

  /** Политика обработки персональных данных. По умолчанию — страница /privacy. */
  privacyPolicyUrl:
    parseLinkUrl(process.env.NEXT_PUBLIC_PRIVACY_POLICY_URL) ?? "/privacy",

  /** Дополнительные контакты для подвала. Выводятся только заданные. */
  contactEmail:
    clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "moscow89@yandex.ru",
  contactPhone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),

  /** Кто обрабатывает заявки. Если не задано, используется название компании. */
  operatorName:
    clean(process.env.NEXT_PUBLIC_OPERATOR_NAME) ??
    clean(process.env.NEXT_PUBLIC_COMPANY_NAME) ??
    "Mobile AI",
  operatorInn: clean(process.env.NEXT_PUBLIC_OPERATOR_INN),

  /** Номер счётчика Яндекс Метрики. Без него счётчик не подключается. */
  yandexMetrikaId: parseMetrikaId(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID),

  /** Адрес опубликованного сайта — для ссылок в превью при шеринге. */
  siteUrl: parseAbsoluteUrl(process.env.NEXT_PUBLIC_SITE_URL),
} as const;
