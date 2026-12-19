import { siteConfig } from "@/config/site";
import type { ContactMethod, DemoScenario, LeadCtaLocation } from "@/lib/lead";

/**
 * События для проверки гипотезы.
 *
 * События складываются в window.dataLayer и, если задан номер счётчика,
 * уходят в Яндекс Метрику как цели reachGoal. Идентификаторы целей:
 * lead_form_open, lead_submit_success, telegram_click.
 *
 * Типы событий намеренно не содержат имени и контакта: персональные данные
 * в аналитику не передаются.
 *
 * demo_scenario — демо, выбранное на странице в момент события. Это сигнал
 * интереса, а не подтверждённый тип бизнеса. demo_switched показывает,
 * выбирал ли посетитель демо сам или видел сценарий по умолчанию.
 */

export type TelegramCtaLocation =
  | "hero"
  | "final_cta"
  | "footer"
  | "lead_form";

type DemoContext = {
  demo_scenario: DemoScenario;
  demo_switched: boolean;
};

export type AnalyticsEvent =
  | { name: "page_view" }
  | { name: "demo_switch"; params: { demo_scenario: DemoScenario } }
  | {
      name: "lead_form_open";
      params: DemoContext & { cta_location: LeadCtaLocation };
    }
  | {
      name: "lead_submit_success";
      params: DemoContext & {
        cta_location: LeadCtaLocation;
        contact_method: ContactMethod;
      };
    }
  | {
      name: "telegram_click";
      params: DemoContext & { cta_location: TelegramCtaLocation };
    };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    ym?: (counterId: number, method: string, ...args: unknown[]) => void;
  }
}

const METRIKA_GOALS = new Set([
  "lead_form_open",
  "lead_submit_success",
  "telegram_click",
]);

export function track(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: event.name,
    ...("params" in event ? event.params : {}),
  });

  const counterId = siteConfig.yandexMetrikaId;
  if (!counterId || !METRIKA_GOALS.has(event.name)) return;
  if (typeof window.ym !== "function") return;

  window.ym(Number(counterId), "reachGoal", event.name);
}
