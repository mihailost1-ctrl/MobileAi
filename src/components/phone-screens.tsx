import type { ReactNode } from "react";

/**
 * Экраны-примеры для макета смартфона. Свёрстаны под размер 246×500 px;
 * макет масштабирует их целиком, поэтому размеры здесь заданы в пикселях.
 * Все данные на экранах условные и показаны для иллюстрации.
 */

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex h-11 shrink-0 items-center justify-between px-5 text-[12px] font-semibold ${
        light ? "text-white" : ""
      }`}
    >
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

function HomeIndicator({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`mx-auto mt-2 h-1 w-24 rounded-full ${
        light ? "bg-white/80" : "bg-ink/70"
      }`}
    />
  );
}

function IconButton({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-7 place-items-center rounded-full bg-white/80 text-coffee-ink shadow-sm">
      {children}
    </span>
  );
}

/** Иллюстрация напитка вместо чужого фото: высокий стакан с холодным кофе. */
function CoffeeDrinkArt() {
  return (
    <div className="relative mx-auto mt-1 h-[118px] w-[92px]">
      <div className="absolute inset-x-4 bottom-1 h-3 rounded-full bg-coffee/15 blur-[2px]" />
      <div className="absolute inset-x-[18px] top-3 bottom-2 overflow-hidden rounded-[18px] border border-white/70 bg-gradient-to-b from-[#f3e2c8] via-[#c8894a] to-[#6b3a22] shadow-[inset_0_8px_16px_rgba(255,255,255,0.35)]">
        <div className="absolute inset-x-1 top-1 h-7 rounded-full bg-white/35" />
        <div className="absolute left-3 top-8 h-10 w-2 rounded-full bg-white/25" />
        <div className="absolute right-4 top-12 size-2 rounded-full bg-white/30" />
      </div>
      <div className="absolute left-1/2 top-0 h-8 w-[3px] -translate-x-1/2 rounded-full bg-[#d7c4aa]" />
      <div className="absolute -right-1 top-8 rotate-12 rounded-full bg-[#efe0c8] px-1.5 py-0.5 text-[8px] font-semibold text-coffee-ink">
        лёд
      </div>
    </div>
  );
}

const COFFEE_SIZES = [
  { label: "200 мл", price: "220 ₽" },
  { label: "300 мл", price: "240 ₽", selected: true },
  { label: "400 мл", price: "270 ₽" },
] as const;

const PICKUP_TIMES = ["8:30", "8:45", "9:00"] as const;

/** Кофейня: карточка напитка и предзаказ к нужному времени. */
export function CoffeeScreen() {
  return (
    <div className="flex h-full flex-col bg-coffee-bg text-coffee-ink">
      <StatusBar />
      <div className="flex items-center justify-between px-4">
        <IconButton>
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M10 3.5 5.5 8 10 12.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconButton>
        <p className="text-[11px] font-medium tracking-wide opacity-55">Ваша кофейня</p>
        <IconButton>
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path
              d="M8 13.2 3.4 8.7A2.7 2.7 0 0 1 7.2 5L8 5.8 8.8 5a2.7 2.7 0 0 1 3.8 3.7L8 13.2Z"
              strokeLinejoin="round"
            />
          </svg>
        </IconButton>
      </div>

      <div className="px-4 pt-3">
        <p className="font-display text-[22px] leading-7 tracking-tight">Капучино</p>
        <p className="mt-1 text-[11px] leading-4 opacity-60">
          Эспрессо и молочная пенка. Можно забрать по пути на работу.
        </p>
      </div>

      <CoffeeDrinkArt />

      <div className="mt-1 px-4">
        <p className="text-[11px] font-semibold">Объём</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {COFFEE_SIZES.map((size) => (
            <span
              key={size.label}
              className={`rounded-2xl px-1 py-1.5 text-center ${
                "selected" in size && size.selected
                  ? "bg-coffee text-white"
                  : "bg-white text-coffee-ink"
              }`}
            >
              <span className="block text-[11px] font-semibold leading-4">{size.label}</span>
              <span className="block text-[10px] leading-3 opacity-70">{size.price}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2.5 px-4">
        <div className="flex items-center justify-between text-[11px]">
          <p className="font-semibold">Забрать к</p>
          <p className="opacity-55">320 бонусов</p>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[12px] font-medium">
          {PICKUP_TIMES.map((time) => (
            <span
              key={time}
              className={
                time === "8:45"
                  ? "rounded-xl bg-coffee py-1.5 leading-4 text-white"
                  : "rounded-xl bg-white py-1.5 leading-4"
              }
            >
              {time}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto px-4 pb-2">
        <div className="flex items-center justify-between rounded-full bg-coffee py-2.5 pl-4 pr-2 text-white">
          <span className="text-[12px] font-semibold">Заказать к 8:45</span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[12px] font-semibold">
            240 ₽
          </span>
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
  { day: "Пн", date: "12", selected: false },
  { day: "Вт", date: "13", selected: true },
  { day: "Ср", date: "14", selected: false },
  { day: "Чт", date: "15", selected: false },
  { day: "Пт", date: "16", selected: false },
] as const;

const TIME_SLOTS = [
  { time: "10:00", state: "free" },
  { time: "11:30", state: "busy" },
  { time: "13:00", state: "selected" },
  { time: "14:30", state: "free" },
] as const;

const SLOT_CLASS = {
  free: "bg-white text-salon",
  busy: "bg-white/70 text-salon/30 line-through",
  selected: "bg-salon-accent text-white",
} as const;

/** Салон красоты: выбор мастера, даты и времени записи. */
export function SalonScreen() {
  return (
    <div className="flex h-full flex-col bg-salon-bg text-salon">
      <div className="relative h-[124px] shrink-0 overflow-hidden bg-[linear-gradient(145deg,#5a3144_0%,#2a1a22_58%,#1a1216_100%)]">
        <div className="absolute -right-6 -top-4 size-28 rounded-full bg-[#f0c2d0]/25 blur-md" />
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#1a1216]/70 to-transparent" />
        <StatusBar light />
        <div className="relative px-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/65">
            Ваш салон
          </p>
          <p className="mt-0.5 font-display text-[20px] leading-6 text-white">
            Запись к мастеру
          </p>
        </div>
      </div>

      <div className="-mt-4 flex min-h-0 flex-1 flex-col rounded-t-[22px] bg-salon-bg px-4 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-display text-[16px] leading-5">Стрижка и укладка</p>
            <p className="mt-0.5 text-[11px] leading-4 text-salon/55">
              60 мин · мастер на выбор
            </p>
          </div>
          <p className="shrink-0 pt-0.5 text-[15px] font-semibold">2 400 ₽</p>
        </div>

        <p className="mt-3 text-[11px] font-semibold">Мастер</p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {MASTERS.map((master) => (
            <div
              key={master.name}
              className={`rounded-2xl px-1 py-1.5 text-center ${
                master.selected ? "bg-salon-soft" : "bg-white"
              }`}
            >
              <span
                className={`mx-auto grid size-8 place-items-center rounded-full text-[12px] font-semibold ${
                  master.selected
                    ? "bg-salon text-white"
                    : "bg-salon-soft text-salon"
                }`}
              >
                {master.name[0]}
              </span>
              <span className="mt-1 block text-[10.5px] font-medium leading-4">
                {master.name}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-2.5 text-[11px] font-semibold">Дата</p>
        <div className="mt-1.5 grid grid-cols-5 gap-1">
          {DATES.map((date) => (
            <span
              key={date.date}
              className={`rounded-2xl py-1.5 text-center ${
                date.selected ? "bg-salon-accent text-white" : "bg-white"
              }`}
            >
              <span className="block text-[9px] leading-3 opacity-70">{date.day}</span>
              <span className="block text-[12px] font-semibold leading-4">{date.date}</span>
            </span>
          ))}
        </div>

        <p className="mt-2.5 text-[11px] font-semibold">Время</p>
        <div className="mt-1.5 grid grid-cols-4 gap-1 text-center text-[11px] font-medium">
          {TIME_SLOTS.map((slot) => (
            <span
              key={slot.time}
              className={`rounded-xl py-1.5 leading-4 ${SLOT_CLASS[slot.state]}`}
            >
              {slot.time}
            </span>
          ))}
        </div>

        <div className="mt-auto pb-2 pt-3">
          <div className="flex items-center justify-between rounded-full bg-salon py-2.5 pl-4 pr-2 text-white">
            <span className="text-[12px] font-semibold">Записаться</span>
            <span className="grid size-7 place-items-center rounded-full bg-white/10 text-[14px]">
              →
            </span>
          </div>
          <p className="mt-1.5 text-center text-[10px] text-salon/50">
            Завтра, 13:00 · мастер Анна
          </p>
          <HomeIndicator />
        </div>
      </div>
    </div>
  );
}
