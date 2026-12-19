import "server-only";

/**
 * Серверные настройки доставки заявок. Читаются при каждом запросе,
 * в клиентский код не попадают.
 */

export type LeadEmailConfig = {
  /** Ящик, на который приходят заявки. */
  to: string;
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
};

export type LeadWebhookConfig = {
  /** Адрес, на который сервер отправляет заявку POST-запросом с JSON. */
  webhookUrl: string;
  /** Необязательный секрет: уходит в заголовке Authorization: Bearer <секрет>. */
  webhookSecret?: string;
};

export type LeadDeliveryConfig =
  | { mode: "email"; email: LeadEmailConfig }
  | { mode: "webhook"; webhook: LeadWebhookConfig };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_SMTP_HOST = "smtp.yandex.ru";
const DEFAULT_SMTP_PORT = 465;

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function isEmail(value: string): boolean {
  return value.length <= 254 && EMAIL.test(value);
}

function isAllowedWebhookUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol === "https:") return true;
    // http разрешён только для локальной отладки.
    return (
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

function parseSmtpPort(value: string | undefined): number | null {
  if (!value) return DEFAULT_SMTP_PORT;
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  return port;
}

function getEmailDeliveryConfig(): LeadDeliveryConfig | null {
  const to = clean(process.env.LEAD_EMAIL_TO);
  if (!to) return null;

  if (!isEmail(to)) {
    console.error(
      "[lead] LEAD_EMAIL_TO задан некорректно: нужен адрес вида name@example.ru. " +
        "Заявки не доставляются.",
    );
    return null;
  }

  const user = clean(process.env.SMTP_USER) ?? to;
  const pass = clean(process.env.SMTP_PASS);
  const host = clean(process.env.SMTP_HOST) ?? DEFAULT_SMTP_HOST;
  const port = parseSmtpPort(clean(process.env.SMTP_PORT));
  const from = clean(process.env.SMTP_FROM) ?? user;

  if (!pass) {
    console.error(
      "[lead] Для отправки заявок на почту нужен SMTP_PASS " +
        "(пароль приложения Яндекса). Заявки не доставляются.",
    );
    return null;
  }

  if (!user || !isEmail(from) || port === null) {
    console.error(
      "[lead] SMTP_USER, SMTP_FROM или SMTP_PORT заданы некорректно. " +
        "Заявки не доставляются.",
    );
    return null;
  }

  return {
    mode: "email",
    email: { to, host, port, user, pass, from },
  };
}

function getWebhookDeliveryConfig(): LeadDeliveryConfig | null {
  const webhookUrl = clean(process.env.LEAD_WEBHOOK_URL);
  if (!webhookUrl) return null;

  if (!isAllowedWebhookUrl(webhookUrl)) {
    console.error(
      "[lead] LEAD_WEBHOOK_URL задан некорректно: нужен адрес https://… " +
        "(http допустим только для localhost). Заявки не доставляются.",
    );
    return null;
  }

  return {
    mode: "webhook",
    webhook: {
      webhookUrl,
      webhookSecret: clean(process.env.LEAD_WEBHOOK_SECRET),
    },
  };
}

/**
 * Почта имеет приоритет: если задан LEAD_EMAIL_TO, заявка уходит письмом.
 * Иначе используется webhook. Возвращает null, пока доставка не настроена.
 */
export function getLeadDeliveryConfig(): LeadDeliveryConfig | null {
  if (clean(process.env.LEAD_EMAIL_TO)) return getEmailDeliveryConfig();
  return getWebhookDeliveryConfig();
}
