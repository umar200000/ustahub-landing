'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Zap, Fingerprint, Wallet, LifeBuoy, Smartphone } from 'lucide-react';
import { hero, t } from '@/lib/content';

const trustIcons = { id: Fingerprint, free: Wallet, support: LifeBuoy };

function title(obj, lang) {
  return obj?.[`title_${lang}`] || obj?.[`title_uz`] || '';
}
function s(obj, lang) {
  return obj?.[`subtitle_${lang}`] || obj?.[`subtitle_uz`] || '';
}
function b(obj, lang) {
  return obj?.[`button_text_${lang}`] || obj?.[`button_text_uz`] || '';
}

export default function Hero({ data = {}, lang = 'uz' }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-[#013d40] to-gray-950" />

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary-500/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 80, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary-400/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary-500/10 blur-3xl"
        />
      </div>

      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'radial-gradient(circle, rgba(2,189,198,0.5) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              {t(hero.badge, lang)}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              {title(data, lang) || (
                <>
                  {t(hero.titleLead, lang)}
                  <span className="text-primary-400">{t(hero.titleAccent, lang)}</span>
                  {t(hero.titleTail, lang)}
                </>
              )}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 max-w-xl"
            >
              {s(data, lang) || t(hero.subtitle, lang)}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <motion.a
                href="#download"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl shadow-2xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
              >
                <Smartphone size={18} />
                {b(data, lang) || t(hero.ctaPrimary, lang)}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                <Play size={18} className="fill-current" />
                {t(hero.ctaSecondary, lang)}
              </motion.a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6 text-sm text-gray-400"
            >
              {hero.trust.map((item, i) => {
                const Icon = trustIcons[item.icon] || Fingerprint;
                return (
                  <div key={i} className="flex items-center gap-2">
                    <Icon size={16} className="text-primary-400" />
                    {t(item, lang)}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right - Two Phone mockups with real screenshots */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center items-end"
          >
            <div className="relative flex items-end gap-0">
              {/* Phone 1 — bosh ekran (oldinda, kattaroq).
                  Skrinshotda Dynamic Island bor, shuning uchun CSS notch qo'shilmaydi. */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-20"
              >
                <div className="w-[262px] rounded-[2.6rem] bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 p-[10px] shadow-2xl shadow-black/50 ring-1 ring-white/10">
                  <div className="rounded-[2rem] overflow-hidden bg-white">
                    <img
                      src="/images/app-home.png"
                      alt="UstaHub ilovasi — bosh ekran"
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Phone 2 — usta sahifasi (orqada, siljitilgan) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="relative z-10 -ml-16 mb-8"
              >
                <div className="w-[232px] rounded-[2.4rem] bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 p-[9px] shadow-xl shadow-black/40 ring-1 ring-white/10 opacity-95">
                  <div className="rounded-[1.8rem] overflow-hidden bg-white">
                    <img
                      src="/images/app-detail.png"
                      alt="UstaHub ilovasi — usta sahifasi"
                      className="block w-full h-auto"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-20 top-20 bg-white rounded-2xl p-4 shadow-2xl z-30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                    <Fingerprint size={20} className="text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      {t(hero.cardVerified.title, lang)}
                    </p>
                    <p className="text-[10px] text-gray-400">{t(hero.cardVerified.note, lang)}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute right-0 bottom-24 bg-white rounded-2xl p-4 shadow-2xl z-30"
              >
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                    <Zap size={16} className="text-primary-500 fill-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">{t(hero.cardOnTheWay.title, lang)}</p>
                    <p className="text-[10px] text-gray-400">{t(hero.cardOnTheWay.note, lang)}</p>
                  </div>
                </div>
              </motion.div>

              {/* Glow behind phones */}
              <div className="absolute inset-0 -z-10 bg-primary-500/15 blur-[120px] rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom — keyingi bo'lim (Compare) oq, shuning uchun to'lqin ham oq */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 50L48 45.7C96 41.3 192 32.7 288 30.8C384 29 480 34 576 41.2C672 48.3 768 57.7 864 55.8C960 54 1056 41 1152 36.2C1248 31.3 1344 34.7 1392 36.3L1440 38V100H1392C1344 100 1248 100 1152 100C1056 100 960 100 864 100C768 100 672 100 576 100C480 100 384 100 288 100C192 100 96 100 48 100H0V50Z" fill="#ffffff"/>
        </svg>
      </div>
    </section>
  );
}
