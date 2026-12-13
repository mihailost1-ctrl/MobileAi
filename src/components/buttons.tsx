"use client";

import type { ReactNode } from "react";

import { useLanding } from "@/components/landing-context";
import { siteConfig } from "@/config/site";
import { track, type TelegramCtaLocation } from "@/lib/analytics";
import type { LeadCtaLocation } from "@/lib/lead";

type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium " +
  "whitespace-nowrap transition-colors duration-150";

const SIZES: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-7 text-[17px]",
};

export const primaryButtonClass =
  "bg-brand text-white shadow-[0_10px_24px_-12px_rgba(31,79,224,0.75)] " +
  "hover:bg-brand-strong active:bg-brand-strong";

export const outlineButtonClass =
  "border border-line-strong bg-white text-ink hover:border-ink active:border-ink";

export function buttonClass(
  variant: "primary" | "outline",
  size: ButtonSize = "md",
  className = "",
): string {
  const variantClass =
    variant === "primary" ? primaryButtonClass : outlineButtonClass;
  return `${BASE} ${SIZES[size]} ${variantClass} ${className}`.trim();
}

/** Любая кнопка «Оставить заявку» открывает одну и ту же модальную форму. */
export function LeadButton({
  location,
  size = "md",
  className,
  children = "Оставить заявку",
}: {
  location: LeadCtaLocation;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}) {
  const { openLeadForm } = useLanding();

  return (
    <button
      type="button"
      className={buttonClass("primary", size, className)}
      onClick={(event) => openLeadForm(location, event.currentTarget)}
    >
      {children}
    </button>
  );
}

export function TelegramIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.4 3.3 2.9 10.4c-1.1.4-1.1 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L22.9 4.7c.3-1.3-.5-1.9-1.5-1.4ZM8.3 13l10-6.3c.5-.3.9-.1.5.2l-8.1 7.3-.3 3.6L8.3 13Z" />
    </svg>
  );
}

/**
 * Ссылка на Telegram компании: открывает заданный в конфигурации адрес
 * в новой вкладке. Пока адрес не задан, ничего не выводит.
 */
export function TelegramLink({
  location,
  variant = "outline",
  size = "md",
  className,
  children = "Написать в Telegram",
}: {
  location: TelegramCtaLocation;
  /** outline — кнопка с контуром, text — ссылка в тексте, plain — только className. */
  variant?: "outline" | "text" | "plain";
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}) {
  const { demoScenario, demoSwitched } = useLanding();

  if (!siteConfig.telegramUrl) return null;

  const classes = {
    outline: buttonClass("outline", size, className),
    text: `font-medium text-brand-strong underline decoration-brand/40 underline-offset-4 hover:decoration-brand ${className ?? ""}`,
    plain: className,
  }[variant];

  return (
    <a
      href={siteConfig.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={() =>
        track({
          name: "telegram_click",
          params: {
            cta_location: location,
            demo_scenario: demoScenario,
            demo_switched: demoSwitched,
          },
        })
      }
    >
      {variant === "outline" && <TelegramIcon className="size-5 text-brand" />}
      {children}
      <span className="sr-only"> (откроется в новой вкладке)</span>
    </a>
  );
}
