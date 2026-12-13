import { LeadButton, TelegramLink } from "@/components/buttons";
import { DemoPhone } from "@/components/demo-phone";
import { LogoMark } from "@/components/logo";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-9 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26rem)] lg:gap-12 lg:pb-24 lg:pt-12"
    >
      {/* На мобильном порядок: бренд, заголовок, подзаголовок, кнопки, затем смартфон. */}
      <div className="min-w-0">
        <p className="mb-5 flex items-center gap-2.5 text-xl font-semibold tracking-tight sm:text-2xl">
          <LogoMark className="size-9 shrink-0 sm:size-10" />
          <span>{siteConfig.companyName}</span>
        </p>
        <h1
          id="hero-title"
          className="text-balance text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl sm:leading-[1.06] lg:text-[3.5rem]"
        >
          Мобильные приложения для кофеен и салонов красоты
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl sm:leading-relaxed">
          Гости кофейни смогут заказать кофе заранее, а клиенты салона —
          записаться к мастеру. Спроектируем и разработаем приложение под ваш
          бизнес
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LeadButton location="hero" size="lg" />
          <TelegramLink location="hero" size="lg" />
        </div>
      </div>

      <DemoPhone />
    </section>
  );
}
