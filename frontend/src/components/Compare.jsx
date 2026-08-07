'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, Check, Minus } from 'lucide-react';
import { compare, t } from '@/lib/content';

export default function Compare({ lang = 'uz' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="compare" ref={ref} className="relative py-24 bg-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary-100/40 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(circle, rgba(2,189,198,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold mb-5 border border-primary-100 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
            {t(compare.eyebrow, lang)}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-gray-900 leading-snug max-w-3xl mx-auto">
            {t(compare.title, lang)}
          </h2>
        </motion.div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {/* BAD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-gray-50 border border-gray-200 p-7 sm:p-9"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                <X size={20} className="text-red-500" strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 leading-snug">
                {t(compare.bad.title, lang)}
              </h3>
            </div>
            <ul>
              {compare.bad.items.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="flex gap-3 py-3.5 border-b border-gray-200 last:border-0 text-gray-600"
                >
                  <Minus size={18} className="text-gray-400 flex-shrink-0 mt-0.5" />
                  <span>{t(item, lang)}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* GOOD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="relative rounded-3xl bg-gradient-to-br from-[#013d40] via-[#015558] to-[#013d40] p-7 sm:p-9 overflow-hidden shadow-2xl shadow-primary-900/20"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.04]" style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }} />

            <div className="relative">
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-400/20 flex items-center justify-center flex-shrink-0">
                  <Check size={20} className="text-primary-300" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {t(compare.good.title, lang)}
                </h3>
              </div>
              <ul>
                {compare.good.items.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                    className="flex gap-3 py-3.5 border-b border-white/10 last:border-0 text-white/85"
                  >
                    <Check size={18} className="text-primary-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{t(item, lang)}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
