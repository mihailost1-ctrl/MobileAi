import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/footer";
import { LandingProvider } from "@/components/landing-provider";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Политика обработки персональных данных — ${siteConfig.companyName}`,
  description:
    "Как Mobile AI обрабатывает имя и контакт из заявки на разработку мобильного приложения.",
};

const UPDATED_AT = "19 декабря 2026 г.";

export default function PrivacyPage() {
  const contacts = [
    siteConfig.contactEmail
      ? { label: "Email", value: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}` }
      : null,
    siteConfig.telegramUrl
      ? {
          label: "Telegram",
          value: siteConfig.telegramLabel ?? siteConfig.telegramUrl,
          href: siteConfig.telegramUrl,
        }
      : null,
  ].filter((item) => item !== null);

  return (
    <LandingProvider>
      <header className="border-b border-line">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center px-5 sm:h-16 sm:px-8">
          <Link href="/" className="min-w-0 rounded-lg" aria-label="На главную">
            <Logo />
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-sm text-ink-muted">Обновлено {UPDATED_AT}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Политика обработки персональных данных
        </h1>
        <p className="mt-5 leading-relaxed text-ink-muted">
          Документ описывает, какие данные сайт собирает через форму заявки и
          счётчик аналитики, зачем они нужны и как с ними связаться по вопросам
          обработки.
        </p>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">1. Оператор</h2>
          <p className="leading-relaxed text-ink-muted">
            Оператор персональных данных: {siteConfig.operatorName}
            {siteConfig.operatorInn ? `, ИНН ${siteConfig.operatorInn}.` : "."}
          </p>
          {contacts.length > 0 && (
            <ul className="space-y-1 text-ink-muted">
              {contacts.map((item) => (
                <li key={item.label}>
                  {item.label}:{" "}
                  <a
                    href={item.href}
                    className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">
            2. Какие данные обрабатываются
          </h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink-muted">
            <li>имя, которое посетитель указывает в форме;</li>
            <li>
              контакт для связи: Telegram, телефон или email — по выбору
              посетителя;
            </li>
            <li>
              сведения о заявке: выбранный пример приложения, место кнопки, с
              которой открыли форму, и UTM-метки рекламного перехода;
            </li>
            <li>
              технические данные визита, если подключён счётчик Яндекс Метрики:
              cookie, IP-адрес, сведения о браузере и действиях на странице.
            </li>
          </ul>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">3. Цели обработки</h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink-muted">
            <li>связаться с посетителем и обсудить разработку приложения;</li>
            <li>понять, с какой рекламы или страницы пришла заявка;</li>
            <li>оценить работу сайта и рекламы без передачи имени и контакта в аналитику.</li>
          </ul>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">
            4. Правовые основания
          </h2>
          <p className="leading-relaxed text-ink-muted">
            Заявку оператор принимает только после согласия посетителя на
            обработку персональных данных. Аналитика нужна, чтобы понимать, как
            пользуются сайтом. Отправка формы без согласия невозможна.
          </p>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">
            5. Передача и хранение
          </h2>
          <p className="leading-relaxed text-ink-muted">
            Данные заявки оператор получает на рабочую почту и использует только
            для связи по этой заявке. Хостинг сайта, почтовый сервис и Яндекс
            Метрика могут обрабатывать технические данные в объёме, нужном для
            работы этих сервисов. Оператор не продаёт персональные данные.
          </p>
          <p className="leading-relaxed text-ink-muted">
            Данные заявки хранятся, пока они нужны для обработки обращения, либо
            до отзыва согласия, если закон не требует хранить их дольше.
          </p>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-xl font-semibold tracking-tight">6. Права посетителя</h2>
          <p className="leading-relaxed text-ink-muted">
            Можно запросить сведения об обработке, уточнение, блокирование или
            удаление данных, а также отозвать согласие. Для этого напишите на
            контакты оператора, указанные выше.
          </p>
        </section>

        <p className="mt-12">
          <Link
            href="/"
            className="font-medium text-brand-strong underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
          >
            Вернуться на главную
          </Link>
        </p>
      </main>

      <Footer />
    </LandingProvider>
  );
}
