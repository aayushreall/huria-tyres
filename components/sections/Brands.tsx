'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShieldCheck } from 'lucide-react';

const authorizedBrands = [
  {
    name: 'BKT',
    full: 'Balkrishna Industries',
    desc: 'World leader in off-highway tyres. Trusted by farmers worldwide for agricultural, industrial & construction applications.',
  },
  {
    name: 'Yokohama',
    full: 'Yokohama Rubber Co.',
    desc: 'Japanese engineering precision. Premium tyres for passenger vehicles, SUVs and commercial transport.',
  },
];

const alsoAvailable = ['MRF', 'Apollo', 'CEAT', 'JK', 'Michelin', 'Bridgestone', 'Goodyear'];

export default function Brands() {
  const t = useTranslations('brands');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="brands" className="py-28 md:py-40 bg-[#0B0B0B] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#39B54A]/2 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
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

        {/* Featured authorised brands */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {authorizedBrands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#131313] border border-white/6 rounded-2xl p-8 md:p-10 hover:border-[#39B54A]/20 transition-all duration-500 overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#39B54A]/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
              {/* Top border accent on hover */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#39B54A]/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="font-ui text-[10px] tracking-[0.3em] text-[#39B54A] uppercase mb-3 flex items-center gap-1.5">
                      <ShieldCheck size={11} strokeWidth={2} />
                      {t('authorized')}
                    </div>
                    <div className="font-display font-bold text-white tracking-tight leading-none" style={{ fontSize: 'clamp(44px, 6vw, 64px)' }}>
                      {brand.name}
                    </div>
                  </div>
                </div>
                <div className="font-ui text-[11px] text-[#9CA3AF]/60 tracking-wide uppercase mb-3">{brand.full}</div>
                <p className="font-body text-[14px] text-[#9CA3AF] leading-relaxed">{brand.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Also available — secondary compact row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="bg-[#131313] border border-white/6 rounded-2xl p-6 md:p-8"
        >
          <div className="font-ui text-[10px] tracking-[0.28em] text-[#9CA3AF]/60 uppercase mb-5">{t('also')}</div>
          <div className="flex flex-wrap gap-2.5">
            {alsoAvailable.map((brand, i) => (
              <motion.span
                key={brand}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.35, delay: 0.48 + i * 0.04 }}
                className="font-display text-[15px] md:text-[17px] font-medium text-white/50 hover:text-white transition-colors duration-200 cursor-default px-4 py-2 border border-white/6 hover:border-white/16 rounded-full"
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
