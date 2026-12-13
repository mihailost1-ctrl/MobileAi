import { LeadButton } from "@/components/buttons";
import { Logo } from "@/components/logo";

const NAV_LINKS = [
  { href: "#audience", label: "Для кого" },
  { href: "#process", label: "Как работаем" },
  { href: "#faq", label: "Вопросы" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-5 sm:h-16 sm:px-8">
        <a href="#top" className="min-w-0 rounded-lg" aria-label="К началу страницы">
          <Logo />
        </a>

        <nav
          aria-label="Разделы страницы"
          className="ml-auto hidden items-center gap-7 text-[15px] text-ink-muted md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Кнопка остаётся в закреплённой шапке и на мобильном — заявка всегда под рукой. */}
        <LeadButton location="header" size="sm" className="ml-auto md:ml-2" />
      </div>
    </header>
  );
}
