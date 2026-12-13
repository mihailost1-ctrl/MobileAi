import { SectionHeading } from "@/components/section-heading";

const QUESTIONS = [
  {
    question: "От чего зависит стоимость?",
    answer:
      "От того, что войдёт в первую версию: какие сценарии нужны вашим клиентам, нужны ли оплата, бонусы и подключение к вашим системам. Поэтому сначала знакомимся с задачей и только потом обсуждаем стоимость и сроки.",
  },
  {
    question: "Можно ли подключить нашу систему записи или кассу?",
    answer:
      "Зависит от системы. Совместимость мы проверяем для конкретной системы: смотрим, какими данными она позволяет обмениваться. Расскажите, чем пользуетесь, — проверим и скажем, какие есть варианты.",
  },
  {
    question: "С чего начать, если у меня пока только идея?",
    answer:
      "С разговора. Расскажите, как клиенты заказывают или записываются сейчас и что хочется упростить. Вместе определим, какой сценарий запустить первым.",
  },
] as const;

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14"
    >
      <SectionHeading id="faq-title" eyebrow="Вопросы" title="Частые вопросы" />

      <div className="border-t border-line">
        {QUESTIONS.map((item) => (
          // Общий name: при открытии одного вопроса остальные сворачиваются.
          <details key={item.question} name="faq" className="group border-b border-line">
            <summary className="flex list-none items-center justify-between gap-4 rounded-lg py-5 text-lg font-medium leading-snug [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="relative grid size-9 shrink-0 place-items-center rounded-full bg-surface transition-colors group-open:bg-brand-soft group-open:text-brand-strong"
              >
                <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
                <span className="absolute h-3.5 w-0.5 rounded-full bg-current transition-transform group-open:rotate-90" />
              </span>
            </summary>
            <p className="pb-6 pr-12 leading-relaxed text-ink-muted">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
