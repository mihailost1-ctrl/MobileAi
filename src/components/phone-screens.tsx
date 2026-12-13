import type { ReactNode } from "react";

/**
 * Экраны-примеры для макета смартфона. Свёрстаны под размер 246×500 px;
 * макет масштабирует их целиком, поэтому размеры здесь заданы в пикселях.
 * Все данные на экранах условные и показаны для иллюстрации.
 */

function StatusBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between px-6 text-[12px] font-semibold">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 18 12" className="h-[10px] w-[15px]" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-[11px] w-[23px]" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="22"
            height="11"
            rx="3.5"
            stroke="currentColor"
            opacity="0.4"
          />
          <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
          <rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

function HomeIndicator() {
  return <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-ink/80" />;
}

function ScreenHeader({
  app,
  title,
  aside,
}: {
  app: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-2 whitespace-nowrap px-4 pt-1">
      <div>
        <p className="text-[11px] leading-4 opacity-60">{app}</p>
        <p className="text-[18px] font-semibold leading-6 tracking-tight">
          {title}
        </p>
      </div>
      {aside}
    </div>
  );
}

function CupIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z" />
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8.5 5.5v-1M12.5 5.5v-1" />
    </svg>
  );
}

function PastryIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M4 16c0-5 3-9 8-9s8 4 8 9c-2-2-5-3-8-3s-6 1-8 3Z" />
      <path d="m9 8 1 5M15 8l-1 5" />
    </svg>
  );
}

const COFFEE_MENU = [
  { name: "Капучино", note: "300 мл", price: "240 ₽", inOrder: true, icon: "cup" },
  { name: "Флэт уайт", note: "200 мл", price: "260 ₽", inOrder: false, icon: "cup" },
  { name: "Круассан", note: "с миндалём", price: "190 ₽", inOrder: true, icon: "pastry" },
] as const;

const PICKUP_TIMES = ["8:30", "8:45", "9:00"] as const;

/** Кофейня: предзаказ кофе к нужному времени. */
export function CoffeeScreen() {
  return (
    <div className="flex h-full flex-col bg-coffee-bg text-coffee">
      <StatusBar />
      <ScreenHeader
        app="Ваша кофейня"
        title="Заказ заранее"
        aside={
          <span className="mt-1.5 rounded-full bg-coffee-soft px-2 py-1 text-[10.5px] font-semibold leading-4">
            320 бонусов
          </span>
        }
      />

      <div className="mt-3 flex gap-1.5 px-4 text-[11px] font-medium">
        <span className="rounded-full bg-coffee px-3 py-1.5 leading-4 text-white">
          Кофе
        </span>
        <span className="rounded-full bg-coffee-soft px-3 py-1.5 leading-4">Чай</span>
        <span className="rounded-full bg-coffee-soft px-3 py-1.5 leading-4">
          Выпечка
        </span>
      </div>

      <ul className="mt-3 space-y-2 px-4">
        {COFFEE_MENU.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2.5 rounded-2xl border border-coffee/10 bg-white p-2"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-coffee-soft">
              {item.icon === "cup" ? <CupIcon /> : <PastryIcon />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold leading-4">
                {item.name}
              </span>
              <span className="mt-0.5 block text-[11px] leading-4 opacity-60">
                {item.note} · {item.price}
              </span>
            </span>
            {item.inOrder ? (
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-coffee text-[12px] font-semibold text-white">
                1
              </span>
            ) : (
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-coffee/25 text-[15px] leading-none">
                +
              </span>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-3 px-4">
        <p className="text-[11px] font-semibold leading-4">Забрать к</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-medium">
          {PICKUP_TIMES.map((time) => (
            <span
              key={time}
              className={
                time === "8:45"
                  ? "rounded-xl bg-coffee py-2 leading-4 text-white"
                  : "rounded-xl bg-coffee-soft py-2 leading-4"
              }
            >
              {time}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto px-4 pb-2">
        <div className="rounded-2xl bg-coffee py-3 text-center text-[13px] font-semibold leading-5 text-white">
          Заказать к 8:45 · 430 ₽
        </div>
        <HomeIndicator />
      </div>
    </div>
  );
}

const MASTERS = [
  { name: "Анна", selected: true },
  { name: "Мария", selected: false },
  { name: "Ольга", selected: false },
] as const;

const DATES = [
  { label: "Сегодня", selected: false },
  { label: "Завтра", selected: true },
  { label: "Суббота", selected: false },
] as const;

const TIME_SLOTS = [
  { time: "10:00", state: "free" },
  { time: "11:30", state: "busy" },
  { time: "13:00", state: "selected" },
  { time: "14:30", state: "free" },
  { time: "16:00", state: "busy" },
  { time: "17:30", state: "free" },
] as const;

const SLOT_CLASS = {
  free: "bg-salon-soft",
  busy: "bg-salon-soft/50 text-salon/35 line-through",
  selected: "bg-salon text-white",
} as const;

/** Салон красоты: выбор мастера и времени записи. */
export function SalonScreen() {
  return (
    <div className="flex h-full flex-col bg-salon-bg text-salon">
      <StatusBar />
      <ScreenHeader app="Ваш салон" title="Запись онлайн" />

      <div className="mx-4 mt-3 flex items-center justify-between gap-2 rounded-2xl bg-salon-soft px-3 py-2.5">
        <div>
          <p className="text-[13px] font-semibold leading-4">Стрижка и укладка</p>
          <p className="mt-0.5 text-[11px] leading-4 opacity-60">
            60 мин · 2 400 ₽
          </p>
        </div>
        <span className="text-[11px] font-medium leading-4 underline underline-offset-2">
          Изменить
        </span>
      </div>

      <div className="mt-3 px-4">
        <p className="text-[11px] font-semibold leading-4">Мастер</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {MASTERS.map((master) => (
            <div
              key={master.name}
              className={`rounded-2xl border px-1 py-2 text-center ${
                master.selected
                  ? "border-salon bg-salon-soft"
                  : "border-salon/15 bg-white"
              }`}
            >
              <span
                className={`mx-auto grid size-9 place-items-center rounded-full text-[13px] font-semibold ${
                  master.selected ? "bg-salon text-white" : "bg-salon-soft"
                }`}
              >
                {master.name[0]}
              </span>
              <span className="mt-1 block text-[11px] font-medium leading-4">
                {master.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 px-4">
        <p className="text-[11px] font-semibold leading-4">Дата и время</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-medium">
          {DATES.map((date) => (
            <span
              key={date.label}
              className={`rounded-xl border py-[7px] leading-4 ${
                date.selected
                  ? "border-salon bg-salon-soft"
                  : "border-salon/15 bg-white"
              }`}
            >
              {date.label}
            </span>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-medium">
          {TIME_SLOTS.map((slot) => (
            <span
              key={slot.time}
              className={`rounded-xl py-2 leading-4 ${SLOT_CLASS[slot.state]}`}
            >
              {slot.time}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto px-4 pb-2">
        <div className="rounded-2xl bg-salon py-3 text-center text-[13px] font-semibold leading-5 text-white">
          Записаться на завтра, 13:00
        </div>
        <HomeIndicator />
      </div>
    </div>
  );
}
