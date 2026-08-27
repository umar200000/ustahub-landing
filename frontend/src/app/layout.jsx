import Script from 'next/script';
import AnalyticsRouteTracker from '@/components/AnalyticsRouteTracker';
import './globals.css';

const GA_MEASUREMENT_ID = 'G-WHSGCBZKTD';
const YM_COUNTER_ID = 111983682;

export const metadata = {
  metadataBase: new URL('https://ustahub.net'),
  title: 'UstaHub — Ishonchli ustalar platformasi',
  description: 'UstaHub — minglab professional ustalar bir joyda. Qurilishdan go\'zallikkacha, barcha xizmatlarni oson buyurtma qiling.',
  keywords: 'ustalar, xizmatlar, qurilish, ta\'mirlash, santexnik, elektrik, Uzbekistan, Toshkent, UstaHub',
  applicationName: 'UstaHub',
  authors: [{ name: 'UstaHub' }],
  alternates: {
    canonical: '/',
  },
  // Next сам отрендерит <meta name="yandex-verification" ...> —
  // отдельный тег в разметке не нужен.
  verification: {
    yandex: '1cb6ba3177c61ff7',
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'uz_UZ',
    url: 'https://ustahub.net',
    siteName: 'UstaHub',
    title: 'UstaHub — Ishonchli ustalar platformasi',
    description: 'UstaHub — minglab professional ustalar bir joyda. Qurilishdan go\'zallikkacha, barcha xizmatlarni oson buyurtma qiling.',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'UstaHub',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UstaHub — Ishonchli ustalar platformasi',
    description: 'UstaHub — minglab professional ustalar bir joyda. Barcha xizmatlarni oson buyurtma qiling.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className="bg-white text-gray-900 antialiased">
        {children}

        {/*
          Счётчики подключаются через next/script со стратегией afterInteractive:
          загрузка начинается после того, как страница стала интерактивной,
          поэтому аналитика не задерживает отрисовку контента.
          Обычный <script> в App Router работал бы непредсказуемо при клиентской навигации.
        */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        <Script id="yandex-metrika-init" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=${YM_COUNTER_ID}', 'ym');

            ym(${YM_COUNTER_ID}, 'init', {
                ssr: true,
                webvisor: true,
                clickmap: true,
                ecommerce: 'dataLayer',
                referrer: document.referrer,
                url: location.href,
                accurateTrackBounce: true,
                trackLinks: true
            });
          `}
        </Script>

        <noscript>
          <div>
            <img
              src={`https://mc.yandex.ru/watch/${YM_COUNTER_ID}`}
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </div>
        </noscript>

        {/* Учёт переходов без перезагрузки страницы — базовые счётчики их не видят. */}
        <AnalyticsRouteTracker gaId={GA_MEASUREMENT_ID} ymId={YM_COUNTER_ID} />
      </body>
    </html>
  );
}
