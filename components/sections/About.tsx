'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

function Stat({ num, label, delay }: { num: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-white/8 pt-5"
    >
      <div className="font-display text-[36px] md:text-[44px] font-semibold text-white tracking-tight leading-none">{num}</div>
      <div className="font-ui text-[11px] text-[#9CA3AF] tracking-wider mt-2 uppercase">{label}</div>
    </motion.div>
  );
}

const highlights = [
  'Authorised BKT Dealer',
  'Authorised Yokohama Dealer',
  'Bike · Car · Tractor · Truck',
  'Open All 7 Days',
];

export default function About() {
  const t = useTranslations('about');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="relative py-28 md:py-40 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Label */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-14 md:mb-18"
        >
          <span className="w-6 h-px bg-[#39B54A]" />
          <span className="font-ui text-[11px] tracking-[0.28em] text-[#39B54A] uppercase">{t('label')}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Text side */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[36px] md:text-[48px] lg:text-[52px] font-semibold text-white leading-tight tracking-tight mb-7"
            >
              {t('heading')}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-[16px] md:text-[17px] text-[#9CA3AF] leading-relaxed mb-10"
            >
              {t('body')}
            </motion.p>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-12"
            >
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-[#39B54A] flex-shrink-0" />
                  <span className="font-ui text-[13px] text-white/70">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <Stat num={t('stat1_num')} label={t('stat1_label')} delay={0.35} />
              <Stat num={t('stat2_num')} label={t('stat2_label')} delay={0.45} />
              <Stat num={t('stat3_num')} label={t('stat3_label')} delay={0.55} />
            </div>
          </div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/shop-front.jpg"
                alt="Huria Tyres shop front — BKT authorised dealer, VPO Nigdhu, Karnal"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 to-transparent" />

              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-[#0B0B0B]/85 nav-blur border border-white/8 rounded-xl p-4 flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#39B54A]/15 border border-[#39B54A]/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#39B54A]" />
                  </div>
                  <div>
                    <div className="font-ui text-[13px] text-white font-medium">BKT & Yokohama</div>
                    <div className="font-ui text-[11px] text-[#9CA3AF] tracking-wide mt-0.5">Authorised Dealer · 20+ Years</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
