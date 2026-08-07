'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Layers, ArrowRight, ChevronRight, Wrench, Zap, Ruler, Video, Repeat } from 'lucide-react';
import { requestTypes, t } from '@/lib/content';

const iconMap = {
  small: Wrench,
  tezkor: Zap,
  big: Ruler,
  remote: Video,
  repeat: Repeat,
};

export default function RequestTypes({ lang = 'uz' }) {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const item = requestTypes.items[active];
  const ActiveIcon = iconMap[item.key] || Wrench;
  const examples = t(item.examples, lang).split('·').map(s => s.trim()).filter(Boolean);

  return (
    <section id="request-types" ref={ref} className="relative py-24 overflow-hidden scroll-mt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />
        <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-primary-100/40 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 left-0 w-[400px] h-[400px] bg-teal-100/30 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(2,189,198,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(2,189,198,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-5 border border-primary-100 shadow-sm">
            <Layers size={15} />
            {t(requestTypes.badge, lang)}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
            {t(requestTypes.title, lang)}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">{t(requestTypes.subtitle, lang)}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] gap-5 lg:gap-6 items-start">
          {/* Chap — turlar ro'yxati */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
            role="tablist"
          >
            {requestTypes.items.map((it, i) => {
              const Icon = iconMap[it.key] || Wrench;
              const isActive = active === i;
              return (
                <motion.button
                  key={it.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  whileHover={{ x: isActive ? 0 : 3 }}
                  className={`flex-shrink-0 lg:w-full flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-300 ${
                    isActive
                      ? 'bg-white border-primary-200 shadow-xl shadow-primary-500/10 ring-1 ring-primary-500/15'
                      : 'bg-white/70 border-gray-100 hover:border-primary-200 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-xl grid place-items-center flex-shrink-0 transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/25'
                      : 'bg-primary-50'
                  }`}>
                    <Icon size={20} className={isActive ? 'text-white' : 'text-primary-500'} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`font-bold text-[15px] leading-tight whitespace-nowrap lg:whitespace-normal ${
                      isActive ? 'text-primary-700' : 'text-gray-900'
                    }`}>
                      {t(it.tab, lang)}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 whitespace-nowrap lg:whitespace-normal">
                      {t(it.visTitle, lang)}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className={`hidden lg:block flex-shrink-0 transition-all duration-300 ${
                      isActive ? 'text-primary-500 translate-x-0.5' : 'text-gray-300'
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>

          {/* O'ng — tanlangan turning kartasi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative bg-white rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/60 overflow-hidden"
          >
            {/* Yuqori aksent chiziq */}
            <div className="h-1 bg-gradient-to-r from-primary-500 via-teal-400 to-primary-500" />
            {/* Dekorativ fon */}
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary-100/50 blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="relative p-7 sm:p-10"
              >
                {/* Sarlavha + ikonka */}
                <div className="flex items-start justify-between gap-5 mb-5">
                  <div className="min-w-0">
                    <h3 className="text-2xl sm:text-[1.7rem] font-extrabold text-gray-900 tracking-tight leading-tight">
                      {t(item.title, lang)}
                    </h3>
                    <p className="mt-3 text-gray-500 text-base sm:text-lg leading-relaxed">
                      {t(item.when, lang)}
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 grid place-items-center shadow-lg shadow-primary-500/25 flex-shrink-0">
                    <ActiveIcon size={30} className="text-white" />
                  </div>
                </div>

                {/* Rozetka */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-100 mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                  <span className="text-sm font-bold text-primary-700">{t(item.visTitle, lang)}</span>
                  <span className="text-sm text-primary-600/60">· {t(item.visNote, lang)}</span>
                </div>

                {/* Misollar */}
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  {t(requestTypes.examplesLabel, lang)}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {examples.map((ex, i) => (
                    <motion.span
                      key={ex}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.05 }}
                      className="px-3.5 py-2 rounded-xl bg-gray-50 border border-gray-100 text-sm text-gray-600"
                    >
                      {ex}
                    </motion.span>
                  ))}
                </div>

                <motion.a
                  href="#download"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 transition-all"
                >
                  {t(item.cta, lang)}
                  <ArrowRight size={17} />
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
