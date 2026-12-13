"use client";

import { createContext, useContext } from "react";

import type { DemoScenario, LeadCtaLocation } from "@/lib/lead";

export type LandingContextValue = {
  /** Демо, которое сейчас показано на смартфоне. */
  demoScenario: DemoScenario;
  /** Переключал ли посетитель демо сам (иначе это сценарий по умолчанию). */
  demoSwitched: boolean;
  selectDemoScenario: (scenario: DemoScenario) => void;
  /** Открывает общую форму заявки. trigger — кнопка, на которую вернётся фокус. */
  openLeadForm: (location: LeadCtaLocation, trigger?: HTMLElement) => void;
};

export const LandingContext = createContext<LandingContextValue | null>(null);

export function useLanding(): LandingContextValue {
  const value = useContext(LandingContext);
  if (!value) {
    throw new Error("useLanding должен вызываться внутри <LandingProvider>");
  }
  return value;
}
