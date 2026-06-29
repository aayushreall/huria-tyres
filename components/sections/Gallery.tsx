'use client';

import { useTranslations } from 'next-intl';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const photos = [
  { src: '/shop-interior.jpg', captionKey: 'cap1', aspect: 'landscape' },
  { src: '/shop-front.jpg', captionKey: 'cap2', aspect: 'portrait' },
  { src: '/tractor-install.jpg', captionKey: 'cap3', aspect: 'portrait' },
  { src: '/tractor-tyres.jpg', captionKey: 'cap4', aspect: 'portrait' },
];

export default function Gallery() {
  const t = useTranslations('gallery');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox(l => l !== null ? (l - 1 + photos.length) % photos.length : null);
  const next = () => setLightbox(l => l !== null ? (l + 1) % photos.length : null);

  return (
    <section id="gallery" className="py-28 md:py-40 bg-[#0B0B0B]">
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
          className="font-display font-semibold text-white tracking-tight mb-12 md:mb-16 max-w-2xl"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}
        >
          {t('heading')}
        </motion.h2>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {/* Large first image */}
          <motion.button
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setLightbox(0)}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl bg-[#131313] cursor-zoom-in"
            style={{ aspectRatio: '16/10' }}
            aria-label={t(photos[0].captionKey as Parameters<typeof t>[0])}
          >
            <Image
              src={photos[0].src}
              alt={t(photos[0].captionKey as Parameters<typeof t>[0])}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-[#0B0B0B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ZoomIn size={15} className="text-white" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
              <p className="font-ui text-[12px] text-white/80 tracking-wide">
                {t(photos[0].captionKey as Parameters<typeof t>[0])}
              </p>
            </div>
          </motion.button>

          {/* Smaller images */}
          {photos.slice(1).map((photo, i) => (
            <motion.button
              key={photo.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.65, delay: 0.22 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setLightbox(i + 1)}
              className="relative group overflow-hidden rounded-2xl bg-[#131313] cursor-zoom-in"
              style={{ aspectRatio: '4/3' }}
              aria-label={t(photo.captionKey as Parameters<typeof t>[0])}
            >
              <Image
                src={photo.src}
                alt={t(photo.captionKey as Parameters<typeof t>[0])}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn size={13} className="text-white" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                <p className="font-ui text-[11px] text-white/75 tracking-wide">
                  {t(photo.captionKey as Parameters<typeof t>[0])}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/96 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white/70 hover:text-white transition-all"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <button
              className="absolute left-4 md:left-6 w-10 h-10 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white/70 hover:text-white transition-all z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              className="absolute right-4 md:right-6 w-10 h-10 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white/70 hover:text-white transition-all z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[lightbox].src}
                alt={t(photos[lightbox].captionKey as Parameters<typeof t>[0])}
                width={1400}
                height={900}
                className="object-contain w-full max-h-[82vh] rounded-xl"
              />
              <p className="text-center font-ui text-[12px] text-[#9CA3AF]/80 mt-4 tracking-wide">
                {t(photos[lightbox].captionKey as Parameters<typeof t>[0])}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
