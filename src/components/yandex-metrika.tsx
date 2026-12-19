"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { Suspense, useEffect, useRef } from "react";

import { siteConfig } from "@/config/site";

function MetrikaHits({ counterId }: { counterId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstHit = useRef(true);

  useEffect(() => {
    // Первый просмотр уже отправляет init. Дальше фиксируем переходы без перезагрузки.
    if (isFirstHit.current) {
      isFirstHit.current = false;
      return;
    }
    if (typeof window.ym !== "function") return;

    const query = searchParams.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    window.ym(Number(counterId), "hit", url);
  }, [counterId, pathname, searchParams]);

  return null;
}

/** Счётчик Яндекс Метрики. Без номера в конфигурации ничего не подключает. */
export function YandexMetrika() {
  const counterId = siteConfig.yandexMetrikaId;
  if (!counterId) return null;

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`
          (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
          m[i].l=1*new Date();
          for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
          k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
          (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
          ym(${counterId}, "init", {
            clickmap:true,
            trackLinks:true,
            accurateTrackBounce:true,
            webvisor:true
          });
        `}
      </Script>
      <noscript>
        <div>
          {/* Пиксель Метрики для браузеров без JavaScript; next/image здесь не подходит. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://mc.yandex.ru/watch/${counterId}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
      <Suspense fallback={null}>
        <MetrikaHits counterId={counterId} />
      </Suspense>
    </>
  );
}
