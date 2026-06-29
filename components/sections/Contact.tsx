'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react';

export default function Contact() {
  const t = useTranslations('contact');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const whatsappMsg = encodeURIComponent('Hello, I want to enquire about tyres at Huria Tyres, VPO Nigdhu, Karnal.');
  const mapsUrl = 'https://maps.google.com/?q=Opposite+Gurudwara+VPO+Nigdhu+District+Karnal+Haryana+India';

  return (
    <section id="contact" className="py-28 md:py-40 bg-[#0D0D0D] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#39B54A]/4 blur-[120px] rounded-full pointer-events-none" />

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
          className="font-display font-semibold text-white tracking-tight mb-4 max-w-2xl"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}
        >
          {t('heading')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-body text-[16px] text-[#9CA3AF] mb-14 md:mb-18"
        >
          {t('sub')}
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Left — info cards */}
          <div className="space-y-3">
            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="bg-[#131313] border border-white/6 rounded-2xl p-6 flex items-start gap-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#39B54A]/10 border border-[#39B54A]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone size={16} strokeWidth={1.5} className="text-[#39B54A]" />
              </div>
              <div>
                <div className="font-ui text-[10px] tracking-[0.25em] text-[#9CA3AF]/60 uppercase mb-2.5">{t('phone_label')}</div>
                <div className="space-y-1">
                  <div>
                    <div className="font-ui text-[11px] text-[#9CA3AF]/50 mb-0.5">Aman Huria</div>
                    <a href="tel:+919896890033" className="block font-display text-[20px] font-semibold text-white hover:text-[#39B54A] transition-colors tracking-tight">
                      +91 98968 90033
                    </a>
                  </div>
                  <div className="pt-2">
                    <div className="font-ui text-[11px] text-[#9CA3AF]/50 mb-0.5">Surinder Huria</div>
                    <a href="tel:+917027800050" className="block font-display text-[20px] font-semibold text-white/60 hover:text-[#39B54A] transition-colors tracking-tight">
                      +91 70278 00050
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="bg-[#131313] border border-white/6 rounded-2xl p-6 flex items-start gap-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#39B54A]/10 border border-[#39B54A]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={16} strokeWidth={1.5} className="text-[#39B54A]" />
              </div>
              <div>
                <div className="font-ui text-[10px] tracking-[0.25em] text-[#9CA3AF]/60 uppercase mb-2.5">{t('address_label')}</div>
                <p className="font-body text-[15px] text-white leading-relaxed">
                  Opposite Gurudwara<br />
                  VPO Nigdhu<br />
                  District Karnal<br />
                  Haryana, India
                </p>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-[#131313] border border-white/6 rounded-2xl p-6 flex items-start gap-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#39B54A]/10 border border-[#39B54A]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock size={16} strokeWidth={1.5} className="text-[#39B54A]" />
              </div>
              <div>
                <div className="font-ui text-[10px] tracking-[0.25em] text-[#9CA3AF]/60 uppercase mb-2.5">{t('hours_label')}</div>
                <p className="font-body text-[15px] text-white font-medium">{t('hours')}</p>
              </div>
            </motion.div>
          </div>

          {/* Right — CTA block */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#131313] border border-white/6 rounded-2xl p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="font-ui text-[10px] tracking-[0.25em] text-[#9CA3AF]/60 uppercase mb-5">Get in Touch</div>
              <h3 className="font-display text-[24px] md:text-[30px] font-semibold text-white leading-tight mb-4 tracking-tight">
                Reach us your way —<br />
                <span className="text-[#9CA3AF]">we&apos;re quick to respond.</span>
              </h3>
              <p className="font-body text-[14px] text-[#9CA3AF] leading-relaxed mb-8">
                WhatsApp for enquiries, prices, or availability.
                Call directly for urgent requirements. Walk-ins always welcome at our shop opposite the Gurudwara in VPO Nigdhu, Karnal.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/917027800050?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 bg-[#39B54A] hover:bg-[#2ea040] text-black font-semibold px-6 py-4 rounded-full text-[14px] transition-all duration-300 hover:shadow-[0_0_28px_rgba(57,181,74,0.22)] hover:-translate-y-px"
              >
                <MessageCircle size={16} />
                {t('cta_whatsapp')}
              </a>
              <a
                href="tel:+919896890033"
                className="flex items-center justify-center gap-3 border border-white/10 hover:border-white/22 text-white font-medium px-6 py-4 rounded-full text-[14px] transition-all duration-300 hover:-translate-y-px"
              >
                <Phone size={16} />
                {t('cta_call')}
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 text-[#9CA3AF] hover:text-white font-medium px-6 py-4 rounded-full text-[14px] border border-white/5 hover:border-white/12 transition-all duration-300"
              >
                <Navigation size={16} />
                {t('cta_maps')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
