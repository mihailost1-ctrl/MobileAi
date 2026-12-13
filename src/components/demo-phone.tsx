"use client";

import type { CSSProperties } from "react";

import { useLanding } from "@/components/landing-context";
import { CoffeeScreen, SalonScreen } from "@/components/phone-screens";
import {
  DEMO_SCENARIO_LABELS,
  DEMO_SCENARIOS,
  type DemoScenario,
} from "@/lib/lead";

/** Размер, под который свёрстаны экраны в phone-screens.tsx. */
const SCREEN_WIDTH = 246;
const SCREEN_HEIGHT = 500;
const BEZEL = 9;

const SCREEN_DESCRIPTION: Record<DemoScenario, string> = {
  coffee:
    "Пример приложения кофейни. Экран предзаказа: капучино и круассан, забрать к 8:45, кнопка «Заказать к 8:45 · 430 ₽».",
  salon:
    "Пример приложения салона красоты. Экран записи: услуга «Стрижка и укладка», мастер Анна, завтра в 13:00, кнопка «Записаться на завтра, 13:00».",
};

const phoneStyle: CSSProperties = {
  width: `calc(${SCREEN_WIDTH}px * var(--phone-scale) + ${BEZEL * 2}px)`,
  padding: BEZEL,
};

const screenStyle: CSSProperties = {
  width: `calc(${SCREEN_WIDTH}px * var(--phone-scale))`,
  height: `calc(${SCREEN_HEIGHT}px * var(--phone-scale))`,
};

const contentStyle: CSSProperties = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  transform: "scale(var(--phone-scale))",
  transformOrigin: "top left",
};

/** Переключатель «Кофейня / Салон красоты» и макет смартфона с экраном-примером. */
export function DemoPhone() {
  const { demoScenario, selectDemoScenario } = useLanding();

  return (
    <div className="stage relative isolate overflow-hidden rounded-[2rem] px-3 pb-7 pt-5 sm:px-6 sm:pt-6">
      <div
        aria-hidden="true"
        className="stage-tint stage-tint-coffee -z-10"
        data-active={demoScenario === "coffee"}
      />
      <div
        aria-hidden="true"
        className="stage-tint stage-tint-salon -z-10"
        data-active={demoScenario === "salon"}
      />

      <div className="flex flex-col items-center">
        <fieldset>
          <legend className="sr-only">Какой пример приложения показать</legend>
          <div className="flex rounded-full border border-white bg-white/70 p-1 shadow-[0_6px_20px_-12px_rgba(11,18,32,0.35)] backdrop-blur">
            {DEMO_SCENARIOS.map((scenario) => (
              <label
                key={scenario}
                className="flex h-10 items-center rounded-full px-4 text-[15px] font-medium text-ink-muted transition-colors hover:text-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand sm:px-5"
              >
                <input
                  type="radio"
                  name="demo-scenario"
                  value={scenario}
                  checked={demoScenario === scenario}
                  onChange={() => selectDemoScenario(scenario)}
                  className="sr-only"
                />
                {DEMO_SCENARIO_LABELS[scenario]}
              </label>
            ))}
          </div>
        </fieldset>

        <div
          className="relative mt-6 rounded-[44px] bg-ink shadow-[0_44px_70px_-36px_rgba(11,18,32,0.6)] [--phone-scale:1] min-[375px]:[--phone-scale:1.08] lg:[--phone-scale:1.1]"
          style={phoneStyle}
        >
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-28 h-9 w-[3px] rounded-l-sm bg-ink"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[3px] top-36 h-14 w-[3px] rounded-r-sm bg-ink"
          />

          <div
            className="relative overflow-hidden rounded-[35px] bg-white"
            style={screenStyle}
          >
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-ink"
            />
            <div
              key={demoScenario}
              role="img"
              aria-label={SCREEN_DESCRIPTION[demoScenario]}
              className="screen-enter"
            >
              {/* Экран описан в aria-label; сам макет скрыт от скринридеров. */}
              <div aria-hidden="true" style={contentStyle}>
                {demoScenario === "coffee" ? <CoffeeScreen /> : <SalonScreen />}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[13px] text-ink-muted">Пример приложения</p>
      </div>
    </div>
  );
}
