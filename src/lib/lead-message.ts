import {
  CONTACT_METHOD_LABELS,
  DEMO_SCENARIO_LABELS,
  type DemoScenario,
  type LeadCtaLocation,
  type LeadFields,
  type UtmParams,
} from "@/lib/lead";

export type LeadMessageContext = {
  demoScenario?: DemoScenario;
  demoSwitched: boolean;
  ctaLocation?: LeadCtaLocation;
  utm: UtmParams;
};

/** Текст заявки для письма и для каналов, которые показывают сообщение как есть. */
export function formatLeadText(
  lead: LeadFields,
  context: LeadMessageContext,
): string {
  const lines = [
    "Новая заявка с лендинга",
    `Имя: ${lead.name}`,
    `Способ связи: ${CONTACT_METHOD_LABELS[lead.contactMethod]}`,
    `Контакт: ${lead.contact}`,
    "Согласие на обработку персональных данных: получено",
  ];

  if (context.demoScenario) {
    const origin = context.demoSwitched
      ? "выбрано посетителем"
      : "сценарий по умолчанию, не переключался";
    lines.push(
      `Демо на странице: ${DEMO_SCENARIO_LABELS[context.demoScenario]} ` +
        `(${origin}; сигнал интереса, тип бизнеса не подтверждён)`,
    );
  }
  if (context.ctaLocation) lines.push(`Кнопка: ${context.ctaLocation}`);

  const utm = Object.entries(context.utm);
  if (utm.length > 0) {
    lines.push(`UTM: ${utm.map(([key, value]) => `${key}=${value}`).join(", ")}`);
  }

  return lines.join("\n");
}
