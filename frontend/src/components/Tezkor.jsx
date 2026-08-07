'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, ArrowRight, Check, MapPin, Droplets, Flame, KeyRound, Wrench } from 'lucide-react';
import { tezkor, t } from '@/lib/content';

const tagIcons = {
  water: Droplets,
  power: Zap,
  heating: Flame,
  lock: KeyRound,
  repair: Wrench,
};

// Ustalar markazdan bir xil radiusda, beshburchak shaklida joylashadi —
// shunda hech biri konteyner chegarasidan chiqib ketmaydi.
const RADIUS = 34; // konteyner kengligining foizi
const ANGLES = [-90, -18, 54, 126, 198];

const seats = ANGLES.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    left: `${50 + RADIUS * Math.cos(rad)}%`,
    top: `${50 + RADIUS * Math.sin(rad)}%`,
  };
});

const TOTAL = 60;
const ACCEPT_AT = 48; // shu soniyada birinchi usta qabul qiladi

export default function Tezkor({ lang = 'uz' }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.25 });
  const [seconds, setSeconds] = useState(TOTAL);
  const [shown, setShown] = useState(0);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timers = [];
    let interval;
    let cancelled = false;

    const cycle = () => {
      if (cancelled) return;
      setShown(0);
      setAccepted(false);
      setSeconds(TOTAL);

      tezkor.masters.forEach((_, i) => {
        timers.push(setTimeout(() => !cancelled && setShown(i + 1), 350 + i * 260));
      });

      let s = TOTAL;
      interval = setInterval(() => {
        s -= 1;
        if (cancelled) return;
        setSeconds(Math.max(s, 0));
        if (s <= ACCEPT_AT) {
          clearInterval(interval);
          setAccepted(true);
          timers.push(setTimeout(cycle, 4200));
        }
      }, 90);
    };

    cycle();

    return () => {
      cancelled = true;
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [inView]);

  return (
    <section id="tezkor" ref={ref} className="relative py-24 overflow-hidden scroll-mt-20">
      {/* Background — Features bo'limi bilan bir xil teal-navy uslub */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#012d30] to-gray-900" />
        <div className="absolute top-0 right-0 w-[700px] h-[500px] bg-primary-500/15 rounded-full blur-[130px]" />
        <div className="absolute -bottom-32 -left-32 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(2,189,198,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(2,189,198,0.4) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left — matn */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary-500/15 text-primary-300 text-sm font-semibold mb-5 border border-primary-500/20">
              <Zap size={15} className="fill-current" />
              {t(tezkor.eyebrow, lang)}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              {t(tezkor.titleLead, lang)}
              <span className="text-primary-400">{t(tezkor.titleAccent, lang)}</span>
            </h2>

            <p className="text-lg text-gray-400 leading-relaxed max-w-xl mb-8">
              {t(tezkor.text, lang)}
            </p>

            {/* Teglar */}
            <div className="flex flex-wrap gap-2 mb-10">
              {tezkor.tags.map((tag, i) => {
                const TagIcon = tagIcons[tag.icon] || Wrench;
                return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + i * 0.06 }}
                    className="group inline-flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-sm font-medium text-white/85 hover:border-primary-400/30 hover:bg-white/[0.09] transition-all"
                  >
                    <span className="w-7 h-7 rounded-full bg-primary-500/15 grid place-items-center flex-shrink-0">
                      <TagIcon size={14} className="text-primary-400" />
                    </span>
                    {t(tag, lang)}
                  </motion.span>
                );
              })}
            </div>

            {/* Raqamlar */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-10 pt-8 border-t border-white/10">
              {tezkor.steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-primary-400 tabular-nums leading-none mb-1.5">
                    {step.value}
                  </div>
                  <div className="text-sm text-gray-400 leading-snug">{t(step, lang)}</div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#download"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl shadow-2xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all"
            >
              {t(tezkor.cta, lang)}
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>

          {/* Right — radar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative w-full max-w-[420px] aspect-square mx-auto grid place-items-center">
              {/* Halqalar */}
              <div className="absolute inset-0 rounded-full border border-primary-400/15 bg-primary-500/[0.03]" />
              <div className="absolute inset-[16%] rounded-full border border-primary-400/20 bg-primary-500/[0.04]" />
              <div className="absolute inset-[32%] rounded-full border border-primary-400/25 bg-primary-500/[0.05]" />

              {/* Aylanuvchi skaner nuri */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, rgba(2,189,198,0) 0deg, rgba(2,189,198,0) 300deg, rgba(2,189,198,0.22) 355deg, rgba(2,189,198,0) 360deg)',
                }}
              />

              {/* Puls to'lqinlari */}
              {[0, 0.85, 1.7].map((delay, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [0.5, 1.7], opacity: [0.65, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay }}
                  className="absolute inset-[32%] rounded-full border-2 border-primary-400"
                />
              ))}

              {/* Markaz — taymer */}
              <div className="relative z-10 w-28 h-28 rounded-full grid place-items-center text-center bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-[0_0_60px_rgba(2,189,198,0.45)] ring-8 ring-primary-500/10">
                {accepted ? (
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="grid place-items-center"
                  >
                    <Check size={38} strokeWidth={3} />
                  </motion.div>
                ) : (
                  <div>
                    <div className="text-[1.6rem] font-extrabold leading-none tabular-nums">
                      00:{String(seconds).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] font-bold uppercase tracking-wider text-white/75 mt-1">
                      {t(tezkor.timerLabel, lang)}
                    </div>
                  </div>
                )}
              </div>

              {/* Mijoz nuqtasi — markazda, taymer ostida */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-primary-500/10 blur-2xl" />

              {/* Ustalar */}
              {tezkor.masters.map((m, i) => {
                const isOn = i < shown;
                const isAccepted = accepted && i === 0;
                return (
                  <motion.div
                    key={i}
                    style={seats[i]}
                    animate={{ opacity: isOn ? 1 : 0, scale: isOn ? 1 : 0.8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shadow-xl border transition-colors duration-300 ${
                      isAccepted
                        ? 'bg-primary-500 text-white border-primary-400'
                        : 'bg-white text-gray-900 border-white'
                    }`}
                  >
                    <span className={`w-[22px] h-[22px] rounded-full grid place-items-center flex-shrink-0 ${
                      isAccepted ? 'bg-white text-primary-600' : 'bg-primary-50 text-primary-600'
                    }`}>
                      {isAccepted ? <Check size={12} strokeWidth={3} /> : <MapPin size={12} />}
                    </span>
                    {m.name}
                    <span className={isAccepted ? 'text-white/70 font-medium' : 'text-gray-400 font-medium'}>
                      {m.dist}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
