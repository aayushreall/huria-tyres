'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { MessageCircle, Phone, MapPin, ChevronDown } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/shop-interior.jpg"
          alt="Huria Tyres — extensive tyre inventory, VPO Nigdhu, Karnal"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Refined overlay — lighter to show more inventory */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/90 via-[#0B0B0B]/70 to-[#0B0B0B]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/40" />
      </div>

      {/* Grid texture */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Green accent glow */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-[#39B54A]/8 blur-[120px] rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-20">
        <div className="max-w-2xl">
          {/* Meta pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="inline-block w-6 h-px bg-[#39B54A]" />
            <span className="font-ui text-[11px] tracking-[0.28em] text-[#39B54A] uppercase">
              {t('since')} &nbsp;·&nbsp; {t('location')}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold text-white leading-[0.93] tracking-tight mb-1"
            style={{ fontSize: 'clamp(40px, 7vw, 76px)' }}
          >
            {t('tagline')}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold leading-[0.93] tracking-tight mb-8"
            style={{ fontSize: 'clamp(40px, 7vw, 76px)', color: 'rgba(255,255,255,0.25)' }}
          >
            {t('tagline2')}
          </motion.div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-base md:text-[17px] text-[#9CA3AF] max-w-md mb-10 leading-relaxed"
          >
            {t('sub')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="https://wa.me/917027800050?text=Hello%2C%20I%20want%20to%20enquire%20about%20tyres."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-[#39B54A] hover:bg-[#2ea040] text-black font-semibold px-6 py-3.5 rounded-full text-[14px] transition-all duration-300 hover:shadow-[0_0_28px_rgba(57,181,74,0.28)] hover:-translate-y-px"
            >
              <MessageCircle size={15} />
              {t('cta_whatsapp')}
            </a>
            <a
              href="tel:+919896890033"
              className="flex items-center gap-2.5 border border-white/12 hover:border-white/28 bg-white/5 hover:bg-white/8 text-white font-medium px-6 py-3.5 rounded-full text-[14px] transition-all duration-300 hover:-translate-y-px"
            >
              <Phone size={15} />
              {t('cta_call')}
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="flex items-center gap-2.5 text-[#9CA3AF] hover:text-white font-medium px-6 py-3.5 rounded-full text-[14px] transition-colors duration-200"
            >
              <MapPin size={15} />
              {t('cta_visit')}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="relative z-10 pb-10 flex justify-center"
      >
        <button
          onClick={() => scrollTo('about')}
          className="flex flex-col items-center gap-1.5 text-white/25 hover:text-white/50 transition-colors group"
          aria-label="Scroll to about"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
