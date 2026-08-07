'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShieldCheck, Fingerprint, Star, Wallet, LifeBuoy } from 'lucide-react';
import { safety, t } from '@/lib/content';

const iconMap = {
  id: Fingerprint,
  star: Star,
  price: Wallet,
  support: LifeBuoy,
};

export default function Safety({ lang = 'uz' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="safety" ref={ref} className="relative py-24 overflow-hidden scroll-mt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-[#0d2b3a] to-gray-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(2,189,198,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(2,189,198,0.4) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary-500/15 text-primary-300 text-sm font-semibold mb-5 border border-primary-500/20">
            <ShieldCheck size={16} />
            {t(safety.badge, lang)}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-snug max-w-3xl mx-auto">
            {t(safety.title, lang)}
          </h2>
        </motion.div>

        {/* Kartalar */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {safety.items.map((item, i) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative bg-white/[0.06] backdrop-blur-xl rounded-2xl p-7 border border-white/10 hover:border-primary-400/25 transition-all duration-500 h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/25 to-primary-400/10 border border-primary-400/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={22} className="text-primary-300" />
                </div>
                <h3 className="text-base font-bold text-white mb-2.5 group-hover:text-primary-300 transition-colors">
                  {t(item.title, lang)}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {t(item.text, lang)}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#faq"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm"
          >
            <ShieldCheck size={18} />
            {t(safety.cta, lang)}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
