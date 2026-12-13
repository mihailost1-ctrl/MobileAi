import "server-only";

/**
 * Серверные настройки доставки заявок. Читаются при каждом запросе,
 * в клиентский код не попадают.
 */

export type LeadDeliveryConfig = {
  /** Адрес, на который сервер отправляет заявку POST-запросом с JSON. */
  webhookUrl: string;
  /** Необязательный секрет: уходит в заголовке Authorization: Bearer <секрет>. */
  webhookSecret?: string;
};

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

/** Возвращает null, пока доставка не настроена или адрес задан некорректно. */
export function getLeadDeliveryConfig(): LeadDeliveryConfig | null {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) return null;

  if (!isAllowedWebhookUrl(webhookUrl)) {
    console.error(
      "[lead] LEAD_WEBHOOK_URL задан некорректно: нужен адрес https://… " +
        "(http допустим только для localhost). Заявки не доставляются.",
    );
    return null;
  }

  return {
    webhookUrl,
    webhookSecret: process.env.LEAD_WEBHOOK_SECRET?.trim() || undefined,
  };
}
