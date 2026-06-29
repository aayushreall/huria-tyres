'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Tractor, Truck, Car, Bike, MessageCircle, Wrench } from 'lucide-react';

const icons = [Tractor, Truck, Car, Bike, MessageCircle, Wrench];

export default function Services() {
  const t = useTranslations('services');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const services = [
    { icon: icons[0], titleKey: 's1_title', descKey: 's1_desc' },
    { icon: icons[1], titleKey: 's2_title', descKey: 's2_desc' },
    { icon: icons[2], titleKey: 's3_title', descKey: 's3_desc' },
    { icon: icons[3], titleKey: 's4_title', descKey: 's4_desc' },
    { icon: icons[4], titleKey: 's5_title', descKey: 's5_desc' },
    { icon: icons[5], titleKey: 's6_title', descKey: 's6_desc' },
  ];

  return (
    <section id="services" className="py-28 md:py-40 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Label */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -16 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-5"
        >
          <span className="w-6 h-px bg-[#39B54A]" />
          <span className="font-ui text-[11px] tracking-[0.28em] text-[#39B54A] uppercase">{t('label')}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold text-white tracking-tight mb-14 md:mb-18 max-w-xl"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}
        >
          {t('heading')}
        </motion.h2>

        {/* Service grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/4 rounded-2xl overflow-hidden">
          {services.map(({ icon: Icon, titleKey, descKey }, i) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.12 + i * 0.07 }}
              className="group bg-[#0D0D0D] hover:bg-[#131313] p-8 md:p-10 transition-all duration-350 relative overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-[#39B54A] to-[#39B54A]/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

              <div className="mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#39B54A]/8 border border-[#39B54A]/12 flex items-center justify-center group-hover:bg-[#39B54A]/14 group-hover:border-[#39B54A]/22 transition-all duration-300">
                  <Icon size={18} strokeWidth={1.5} className="text-[#39B54A]" />
                </div>
              </div>
              <h3 className="font-display text-[18px] font-semibold text-white mb-3 tracking-tight">
                {t(titleKey as Parameters<typeof t>[0])}
              </h3>
              <p className="font-body text-[14px] text-[#9CA3AF] leading-relaxed">
                {t(descKey as Parameters<typeof t>[0])}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
