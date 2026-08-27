'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Отправляет просмотр страницы при клиентских переходах.
 *
 * Зачем это нужно: сайт на Next.js переключает страницы без перезагрузки,
 * а базовые счётчики Google Analytics и Яндекс.Метрики срабатывают только
 * при первой загрузке документа. Без этого компонента переходы на
 * /privacy-policy, /master и в раздел /admin вообще не попадали бы в статистику.
 *
 * Первый заход не дублируем: его уже учли счётчики при инициализации.
 */
export default function AnalyticsRouteTracker({ gaId, ymId }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const url = window.location.pathname + window.location.search;

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
      });
    }

    if (typeof window.ym === 'function') {
      window.ym(ymId, 'hit', url, { title: document.title });
    }
  }, [pathname, gaId, ymId]);

  return null;
}
