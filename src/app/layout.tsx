import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/onest";
import "./globals.css";

import { YandexMetrika } from "@/components/yandex-metrika";
import { siteConfig } from "@/config/site";

const title = `Мобильные приложения для кофеен и салонов красоты — ${siteConfig.companyName}`;
const description =
  "Гости кофейни смогут заказать кофе заранее, а клиенты салона — записаться к мастеру. Спроектируем и разработаем приложение под ваш бизнес.";

export const metadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    siteName: siteConfig.companyName,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="flex min-h-dvh flex-col">
        {children}
        <YandexMetrika />
      </body>
    </html>
  );
}
