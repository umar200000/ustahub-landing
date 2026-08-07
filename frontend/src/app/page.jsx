'use client';
import { useState, useEffect } from 'react';
import { fetchAll } from '@/lib/api';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Compare from '@/components/Compare';
import Categories from '@/components/Categories';
import Tezkor from '@/components/Tezkor';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import RequestTypes from '@/components/RequestTypes';
import Safety from '@/components/Safety';
import AppDownload from '@/components/AppDownload';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
// Sahifadan olib qo'yilgan bloklar (fayllari saqlanib turibdi, keyin qaytarish oson):
//   Stats           — soxta raqamlar o'rniga <Compare /> keldi
//   LaunchCountdown — 1-iyun 2026 sanasi o'tib ketgan

export default function Home() {
  const [data, setData] = useState(null);
  const [lang, setLang] = useState('uz');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="text-center">
          <img src="/logo.png" alt="UstaHub" className="w-16 h-16 rounded-2xl mx-auto mb-6 animate-pulse object-contain" />
          <div className="flex gap-1 justify-center">
            {[0, 1, 2].map(i => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Backend javob bermasa ham sayt to'liq ko'rinadi — komponentlar
  // src/lib/content.js dagi zaxira matnga tushadi.
  const d = data || {};

  return (
    <main>
      <Header settings={d.settings} lang={lang} onLangChange={setLang} />
      <Hero data={d.hero} lang={lang} />
      <Compare lang={lang} />
      <Categories data={d.categories} lang={lang} />
      <Tezkor lang={lang} />
      <HowItWorks data={d.howItWorks} lang={lang} />
      <Features data={d.features} lang={lang} />
      <RequestTypes lang={lang} />
      <Safety lang={lang} />
      <Testimonials data={d.testimonials} lang={lang} />
      <AppDownload appLinks={d.appLinks} lang={lang} />
      <FAQ data={d.faq} lang={lang} />
      <Footer settings={d.settings} appLinks={d.appLinks} lang={lang} />
    </main>
  );
}
