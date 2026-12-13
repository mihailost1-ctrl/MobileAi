import type { ReactNode } from "react";

import { SectionHeading } from "@/components/section-heading";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 size-5 shrink-0 text-brand"
    >
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

/**
 * Рамка для фрагмента экрана. Скринридерам отдаёт краткое описание,
 * а сам макет от них скрывает: кнопки в нём нарисованные.
 */
function ExampleFrame({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`rounded-3xl border p-4 ${className}`}
    >
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/** Фрагмент экрана: гость повторяет заказ и видит бонусы. */
function CoffeeExample() {
  return (
    <ExampleFrame
      label="Пример приложения кофейни: карточка «Ваш обычный заказ» с кнопкой «Повторить» и баланс бонусов"
      className="border-coffee/10 bg-coffee-bg text-coffee"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs opacity-60">Ваш обычный заказ</p>
          <p className="mt-0.5 text-[15px] font-semibold leading-snug">
            Капучино и круассан
          </p>
          <p className="mt-0.5 text-xs opacity-60">430 ₽</p>
        </div>
        <span className="shrink-0 rounded-full bg-coffee px-4 py-2 text-sm font-semibold text-white">
          Повторить
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-coffee-soft px-3.5 py-2.5 text-sm">
        <span>Ваши бонусы</span>
        <span className="font-semibold">320</span>
      </div>
    </ExampleFrame>
  );
}

/** Фрагмент экрана: клиент получает напоминание и может перенести визит. */
function SalonExample() {
  return (
    <ExampleFrame
      label="Пример приложения салона: напоминание о визите завтра в 13:00 с кнопками «Перенести» и «Приду»"
      className="border-salon/10 bg-salon-bg text-salon"
    >
      <p className="text-xs opacity-60">Напоминание</p>
      <p className="mt-0.5 text-[15px] font-semibold leading-snug">
        Завтра в 13:00 — стрижка у Анны
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm font-semibold">
        <span className="rounded-full border border-salon/25 py-2">Перенести</span>
        <span className="rounded-full bg-salon py-2 text-white">Приду</span>
      </div>
    </ExampleFrame>
  );
}

const CARDS: {
  title: string;
  abilities: string[];
  scenario: string;
  example: ReactNode;
}[] = [
  {
    title: "Кофейня",
    abilities: [
      "Посмотреть меню",
      "Заказать к нужному времени",
      "Повторить любимый заказ",
      "Проверить бонусы",
    ],
    scenario:
      "Гость по дороге на работу открывает приложение, одним нажатием повторяет свой обычный заказ и забирает кофе к нужному времени.",
    example: <CoffeeExample />,
  },
  {
    title: "Салон красоты",
    abilities: [
      "Выбрать услугу и мастера",
      "Записаться",
      "Перенести визит",
      "Получить напоминание",
    ],
    scenario:
      "У клиентки изменились планы. Она сама переносит визит на другой день в приложении, а накануне получает напоминание.",
    example: <SalonExample />,
  },
];

export function Audience() {
  return (
    <section
      id="audience"
      aria-labelledby="audience-title"
      className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <SectionHeading
        id="audience-title"
        eyebrow="Для кого"
        title="Что клиент сможет сделать в приложении?"
      />

      <div className="mt-9 grid gap-5 lg:grid-cols-2">
        {CARDS.map((card) => (
          <article
            key={card.title}
            className="flex flex-col rounded-[2rem] bg-surface p-6 sm:p-8"
          >
            <h3 className="text-2xl font-semibold tracking-tight">
              {card.title}
            </h3>

            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {card.abilities.map((ability) => (
                <li key={ability} className="flex gap-2.5 text-[17px] leading-snug">
                  <CheckIcon />
                  {ability}
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-line-strong/60 pt-6">
              <p className="text-sm font-semibold">Как это выглядит</p>
              <p className="mt-1.5 leading-relaxed text-ink-muted">
                {card.scenario}
              </p>
            </div>

            <figure className="mt-auto pt-6">
              {card.example}
              <figcaption className="mt-3 text-[13px] text-ink-muted">
                Пример приложения
              </figcaption>
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
