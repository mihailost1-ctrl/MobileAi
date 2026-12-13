import type { ContactMethod, DemoScenario, LeadCtaLocation } from "@/lib/lead";

/**
 * События для проверки гипотезы.
 *
 * Счётчик в проекте не подключён: события складываются в window.dataLayer —
 * стандартную очередь, которую читает Google Tag Manager. Чтобы отправлять их
 * в другой счётчик (например, в Яндекс Метрику), достаточно дополнить track().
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
  }
}

export function track(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: event.name,
    ...("params" in event ? event.params : {}),
  });
}
