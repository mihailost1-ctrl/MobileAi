/**
 * Общие для формы и серверного обработчика типы и проверки заявки.
 * Клиент проверяет значения, чтобы сразу показать ошибку рядом с полем,
 * сервер повторяет те же проверки перед доставкой.
 */

export const CONTACT_METHODS = ["telegram", "phone", "email"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const DEMO_SCENARIOS = ["coffee", "salon"] as const;
export type DemoScenario = (typeof DEMO_SCENARIOS)[number];

/** Где на странице стоит кнопка, с которой открыли форму. */
export const LEAD_CTA_LOCATIONS = ["header", "hero", "final_cta"] as const;
export type LeadCtaLocation = (typeof LEAD_CTA_LOCATIONS)[number];

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export const CONTACT_METHOD_LABELS: Record<ContactMethod, string> = {
  telegram: "Telegram",
  phone: "Телефон",
  email: "Email",
};

export const DEMO_SCENARIO_LABELS: Record<DemoScenario, string> = {
  coffee: "Кофейня",
  salon: "Салон красоты",
};

export type LeadFieldName = "name" | "contactMethod" | "contact" | "consent";
export type LeadFieldErrors = Partial<Record<LeadFieldName, string>>;

export type LeadFields = {
  name: string;
  contactMethod: ContactMethod;
  contact: string;
};

/** Тело запроса POST /api/lead. */
export type LeadRequest = LeadFields & {
  /** Согласие на обработку персональных данных. Без него заявку не принимаем. */
  consent: boolean;
  /** Демо, выбранное на странице в момент отправки. Сигнал интереса, не тип бизнеса. */
  demoScenario?: DemoScenario;
  /** Переключал ли посетитель демо сам (иначе это сценарий по умолчанию). */
  demoSwitched?: boolean;
  ctaLocation?: LeadCtaLocation;
  utm?: UtmParams;
};

export type LeadResponse =
  | { ok: true }
  | {
      ok: false;
      code: "validation" | "not_configured" | "delivery_failed" | "bad_request";
      errors?: LeadFieldErrors;
    };

export const NAME_MAX_LENGTH = 80;
const UTM_VALUE_MAX_LENGTH = 200;

const TELEGRAM_USERNAME = /^[A-Za-z][A-Za-z0-9_]{3,31}$/;
const TELEGRAM_LINK =
  /^(?:https?:\/\/)?(?:www\.)?(?:t\.me|telegram\.me)\/([^?#]+?)\/?(?:[?#].*)?$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** @username или ссылка t.me → «@username» (или ссылка по номеру телефона). */
function normalizeTelegram(raw: string): string | null {
  const value = raw.trim();

  if (value.startsWith("@")) {
    const username = value.slice(1);
    return TELEGRAM_USERNAME.test(username) ? `@${username}` : null;
  }

  const path = value.match(TELEGRAM_LINK)?.[1];
  if (!path) return null;
  if (TELEGRAM_USERNAME.test(path)) return `@${path}`;
  if (/^\+\d{7,15}$/.test(path)) return `https://t.me/${path}`;
  return null;
}

/** Допускаем привычную запись с пробелами, скобками и дефисами. */
function normalizePhone(raw: string): string | null {
  const value = raw.trim();
  if (!/^\+?[\d\s().-]+$/.test(value)) return null;

  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  return `${value.startsWith("+") ? "+" : ""}${digits}`;
}

function normalizeEmail(raw: string): string | null {
  const value = raw.trim();
  return value.length <= 254 && EMAIL.test(value) ? value : null;
}

const CONTACT_RULES: Record<
  ContactMethod,
  { normalize: (raw: string) => string | null; empty: string; invalid: string }
> = {
  telegram: {
    normalize: normalizeTelegram,
    empty: "Укажите ваш Telegram",
    invalid: "Введите @username или ссылку вида t.me/username",
  },
  phone: {
    normalize: normalizePhone,
    empty: "Укажите номер телефона",
    invalid: "Проверьте номер: нужен полный номер с кодом, например +7 900 000-00-00",
  },
  email: {
    normalize: normalizeEmail,
    empty: "Укажите email",
    invalid: "Проверьте адрес: он должен быть вида name@example.ru",
  },
};

export function isContactMethod(value: unknown): value is ContactMethod {
  return (
    typeof value === "string" &&
    (CONTACT_METHODS as readonly string[]).includes(value)
  );
}

export type LeadValidationResult =
  | { ok: true; values: LeadFields }
  | { ok: false; errors: LeadFieldErrors };

/** Проверяет обязательные поля и возвращает значения в нормализованном виде. */
export function validateLeadFields(input: {
  name: unknown;
  contactMethod: unknown;
  contact: unknown;
  consent: unknown;
}): LeadValidationResult {
  const errors: LeadFieldErrors = {};

  const name =
    typeof input.name === "string"
      ? input.name.trim().replace(/\s+/g, " ")
      : "";
  if (name.length < 2) {
    errors.name = "Укажите, как к вам обращаться";
  } else if (name.length > NAME_MAX_LENGTH) {
    errors.name = `Слишком длинное имя — сократите до ${NAME_MAX_LENGTH} символов`;
  }

  let contact = "";
  if (!isContactMethod(input.contactMethod)) {
    errors.contactMethod = "Выберите способ связи";
  } else {
    const rule = CONTACT_RULES[input.contactMethod];
    const raw = typeof input.contact === "string" ? input.contact.trim() : "";
    if (!raw) {
      errors.contact = rule.empty;
    } else {
      const normalized = rule.normalize(raw);
      if (normalized === null) errors.contact = rule.invalid;
      else contact = normalized;
    }
  }

  if (input.consent !== true) {
    errors.consent = "Нужно согласие на обработку персональных данных";
  }

  if (errors.name || errors.contactMethod || errors.contact || errors.consent) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    values: {
      name,
      contactMethod: input.contactMethod as ContactMethod,
      contact,
    },
  };
}

/** Оставляет только известные UTM-метки с непустыми значениями. */
export function sanitizeUtm(input: unknown): UtmParams {
  if (typeof input !== "object" || input === null) return {};

  const source = input as Record<string, unknown>;
  const utm: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = source[key];
    if (typeof value !== "string") continue;
    const trimmed = value.trim().slice(0, UTM_VALUE_MAX_LENGTH);
    if (trimmed) utm[key] = trimmed;
  }
  return utm;
}
