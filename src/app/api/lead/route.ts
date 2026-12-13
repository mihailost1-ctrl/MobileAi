import { NextResponse } from "next/server";

import { getLeadDeliveryConfig } from "@/config/server";
import {
  CONTACT_METHOD_LABELS,
  DEMO_SCENARIO_LABELS,
  DEMO_SCENARIOS,
  LEAD_CTA_LOCATIONS,
  sanitizeUtm,
  validateLeadFields,
  type DemoScenario,
  type LeadCtaLocation,
  type LeadFields,
  type LeadResponse,
  type UtmParams,
} from "@/lib/lead";

export const runtime = "nodejs";

const MAX_BODY_LENGTH = 10_000;
const WEBHOOK_TIMEOUT_MS = 8_000;

type LeadContext = {
  demoScenario?: DemoScenario;
  demoSwitched: boolean;
  ctaLocation?: LeadCtaLocation;
  utm: UtmParams;
};

function respond(body: LeadResponse, status: number) {
  return NextResponse.json(body, { status });
}

function pickOneOf<T extends string>(
  value: unknown,
  allowed: readonly T[],
): T | undefined {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined;
}

/** Текст заявки для каналов, которые показывают сообщение как есть. */
function formatLeadText(lead: LeadFields, context: LeadContext): string {
  const lines = [
    "Новая заявка с лендинга",
    `Имя: ${lead.name}`,
    `Способ связи: ${CONTACT_METHOD_LABELS[lead.contactMethod]}`,
    `Контакт: ${lead.contact}`,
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

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_LENGTH) throw new Error("body too large");
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("body is not an object");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return respond({ ok: false, code: "bad_request" }, 400);
  }

  const validation = validateLeadFields({
    name: body.name,
    contactMethod: body.contactMethod,
    contact: body.contact,
  });
  if (!validation.ok) {
    return respond(
      { ok: false, code: "validation", errors: validation.errors },
      400,
    );
  }

  const delivery = getLeadDeliveryConfig();
  if (!delivery) {
    // Не подтверждаем отправку, пока заявку некуда доставить.
    return respond({ ok: false, code: "not_configured" }, 503);
  }

  const lead = validation.values;
  const context: LeadContext = {
    demoScenario: pickOneOf(body.demoScenario, DEMO_SCENARIOS),
    demoSwitched: body.demoSwitched === true,
    ctaLocation: pickOneOf(body.ctaLocation, LEAD_CTA_LOCATIONS),
    utm: sanitizeUtm(body.utm),
  };

  try {
    const response = await fetch(delivery.webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(delivery.webhookSecret
          ? { Authorization: `Bearer ${delivery.webhookSecret}` }
          : {}),
      },
      body: JSON.stringify({
        type: "lead",
        submittedAt: new Date().toISOString(),
        ...lead,
        // Сигнал интереса: какое демо было выбрано на странице.
        // Не использовать как подтверждённый тип бизнеса.
        demoScenario: context.demoScenario ?? null,
        demoSwitched: context.demoSwitched,
        ctaLocation: context.ctaLocation ?? null,
        utm: context.utm,
        text: formatLeadText(lead, context),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`[lead] Webhook ответил статусом ${response.status}`);
      return respond({ ok: false, code: "delivery_failed" }, 502);
    }
  } catch (error) {
    // Логируем только причину сбоя, без данных заявки.
    console.error(
      "[lead] Не удалось доставить заявку:",
      error instanceof Error ? error.name : "unknown error",
    );
    return respond({ ok: false, code: "delivery_failed" }, 502);
  }

  return respond({ ok: true }, 200);
}
