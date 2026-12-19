import { NextResponse } from "next/server";

import { getLeadDeliveryConfig } from "@/config/server";
import {
  DEMO_SCENARIOS,
  LEAD_CTA_LOCATIONS,
  sanitizeUtm,
  validateLeadFields,
  type LeadResponse,
} from "@/lib/lead";
import { sendLeadEmail } from "@/lib/lead-email";
import { formatLeadText, type LeadMessageContext } from "@/lib/lead-message";

export const runtime = "nodejs";

const MAX_BODY_LENGTH = 10_000;
const WEBHOOK_TIMEOUT_MS = 8_000;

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
    consent: body.consent,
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
  const context: LeadMessageContext = {
    demoScenario: pickOneOf(body.demoScenario, DEMO_SCENARIOS),
    demoSwitched: body.demoSwitched === true,
    ctaLocation: pickOneOf(body.ctaLocation, LEAD_CTA_LOCATIONS),
    utm: sanitizeUtm(body.utm),
  };
  const text = formatLeadText(lead, context);

  try {
    if (delivery.mode === "email") {
      await sendLeadEmail(delivery.email, lead, text);
    } else {
      const response = await fetch(delivery.webhook.webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(delivery.webhook.webhookSecret
            ? { Authorization: `Bearer ${delivery.webhook.webhookSecret}` }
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
          text,
        }),
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
        cache: "no-store",
      });

      if (!response.ok) {
        console.error(`[lead] Webhook ответил статусом ${response.status}`);
        return respond({ ok: false, code: "delivery_failed" }, 502);
      }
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
