import "server-only";

import nodemailer from "nodemailer";

import type { LeadEmailConfig } from "@/config/server";
import type { LeadFields } from "@/lib/lead";

const SMTP_TIMEOUT_MS = 8_000;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatLeadHtml(text: string): string {
  const body = escapeHtml(text).replaceAll("\n", "<br>");
  return `<p>${body}</p>`;
}

/** Отправляет заявку письмом. Бросает ошибку, если SMTP не принял письмо. */
export async function sendLeadEmail(
  config: LeadEmailConfig,
  lead: LeadFields,
  text: string,
): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: SMTP_TIMEOUT_MS,
    greetingTimeout: SMTP_TIMEOUT_MS,
    socketTimeout: SMTP_TIMEOUT_MS,
  });

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: lead.contactMethod === "email" ? lead.contact : undefined,
    subject: `Новая заявка с лендинга: ${lead.name}`,
    text,
    html: formatLeadHtml(text),
  });
}
