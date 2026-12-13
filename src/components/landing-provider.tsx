"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  LandingContext,
  type LandingContextValue,
} from "@/components/landing-context";
import { LeadFormDialog } from "@/components/lead-form-dialog";
import { track } from "@/lib/analytics";
import type { DemoScenario, LeadCtaLocation } from "@/lib/lead";
import { captureUtm } from "@/lib/utm";

/**
 * Общее состояние страницы: выбранное демо и единственная форма заявки,
 * которую открывают все кнопки «Оставить заявку».
 */
export function LandingProvider({ children }: { children: ReactNode }) {
  const [demoScenario, setDemoScenario] = useState<DemoScenario>("coffee");
  const [demoSwitched, setDemoSwitched] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [formLocation, setFormLocation] = useState<LeadCtaLocation>("hero");
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    captureUtm();
    track({ name: "page_view" });
  }, []);

  const selectDemoScenario = useCallback((scenario: DemoScenario) => {
    setDemoScenario(scenario);
    setDemoSwitched(true);
    track({ name: "demo_switch", params: { demo_scenario: scenario } });
  }, []);

  const openLeadForm = useCallback(
    (location: LeadCtaLocation, trigger?: HTMLElement) => {
      triggerRef.current = trigger ?? null;
      setFormLocation(location);
      setFormOpen(true);
      track({
        name: "lead_form_open",
        params: {
          cta_location: location,
          demo_scenario: demoScenario,
          demo_switched: demoSwitched,
        },
      });
    },
    [demoScenario, demoSwitched],
  );

  const closeLeadForm = useCallback(() => {
    setFormOpen(false);
    // Возвращаем фокус на кнопку, с которой открыли форму, не сдвигая страницу.
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }, []);

  const value = useMemo<LandingContextValue>(
    () => ({ demoScenario, demoSwitched, selectDemoScenario, openLeadForm }),
    [demoScenario, demoSwitched, selectDemoScenario, openLeadForm],
  );

  return (
    <LandingContext value={value}>
      {children}
      <LeadFormDialog
        open={formOpen}
        onClose={closeLeadForm}
        ctaLocation={formLocation}
      />
    </LandingContext>
  );
}
