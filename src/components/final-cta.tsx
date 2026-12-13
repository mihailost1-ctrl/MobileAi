import { LeadButton, TelegramLink } from "@/components/buttons";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="mx-auto w-full max-w-6xl px-5 pb-14 pt-4 sm:px-8 sm:pb-20"
    >
      <div className="stage rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
        <h2
          id="final-cta-title"
          className="mx-auto max-w-2xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.75rem]"
        >
          Обсудим приложение для вашего бизнеса?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-muted">
          Оставьте контакт. Обсудим, какой сценарий запустить первым и что
          потребуется для старта
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <LeadButton location="final_cta" size="lg" />
          <TelegramLink location="final_cta" size="lg" />
        </div>
      </div>
    </section>
  );
}
