import { TelegramLink } from "@/components/buttons";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/config/site";

const LINK_CLASS =
  "rounded-md underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink";

export function Footer() {
  const { companyName, contactEmail, contactPhone, privacyPolicyUrl, telegramLabel } =
    siteConfig;
  const hasContacts = Boolean(telegramLabel || contactEmail || contactPhone);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-muted">
            Мобильные приложения для кофеен и салонов красоты
          </p>
        </div>

        {/* Выводим только те контакты, что заданы в конфигурации. */}
        {hasContacts && (
          <address className="not-italic">
            <p className="text-sm font-semibold">Контакты</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {telegramLabel && (
                <li>
                  <span className="text-ink-muted">Telegram: </span>
                  <TelegramLink
                    location="footer"
                    variant="plain"
                    className={LINK_CLASS}
                  >
                    {telegramLabel}
                  </TelegramLink>
                </li>
              )}
              {contactPhone && (
                <li>
                  <span className="text-ink-muted">Телефон: </span>
                  <a
                    href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                    className={LINK_CLASS}
                  >
                    {contactPhone}
                  </a>
                </li>
              )}
              {contactEmail && (
                <li>
                  <span className="text-ink-muted">Email: </span>
                  <a href={`mailto:${contactEmail}`} className={LINK_CLASS}>
                    {contactEmail}
                  </a>
                </li>
              )}
            </ul>
          </address>
        )}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {companyName}
          </p>
          {privacyPolicyUrl && (
            <a
              href={privacyPolicyUrl}
              {...(privacyPolicyUrl.startsWith("/")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className={LINK_CLASS}
            >
              Политика обработки персональных данных
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
