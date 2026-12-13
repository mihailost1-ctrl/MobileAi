import { SectionHeading } from "@/components/section-heading";

const STEPS = [
  {
    title: "Обсуждаем задачу",
    result: "Вы понимаете, какой сценарий запустить первым.",
  },
  {
    title: "Показываем прототип",
    result: "Вы видите, как приложение будет выглядеть и работать, ещё до разработки.",
  },
  {
    title: "Разрабатываем и тестируем",
    result: "Вы получаете приложение, проверенное на сценариях ваших клиентов.",
  },
  {
    title: "Помогаем с запуском",
    result: "Приложение становится доступно вашим клиентам.",
  },
] as const;

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <SectionHeading
        id="process-title"
        eyebrow="Как работаем"
        title="Четыре шага от разговора до запуска"
      />

      <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="rounded-3xl border border-line p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-[15px] font-semibold text-brand-strong">
                {index + 1}
              </span>
              {/* Линия подсказывает, что шаги идут друг за другом. */}
              {index < STEPS.length - 1 && (
                <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
              )}
            </div>
            <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-muted">{step.result}</p>
          </li>
        ))}
      </ol>

      <p className="mt-6 rounded-2xl bg-surface px-5 py-4 text-[17px] leading-relaxed">
        Состав первой версии, сроки и стоимость обсуждаем после знакомства
        с задачей.
      </p>
    </section>
  );
}
