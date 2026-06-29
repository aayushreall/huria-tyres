'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';

const navLinks = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'brands', href: '#brands' },
  { key: 'services', href: '#services' },
  { key: 'gallery', href: '#gallery' },
  { key: 'contact', href: '#contact' },
];

function LogoMark({ size = 40 }: { size?: number }) {
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="17" stroke="white" strokeWidth="2.5" fill="none"/>
      <circle cx="20" cy="20" r="10.5" stroke="#39B54A" strokeWidth="2" fill="none"/>
      <circle cx="20" cy="20" r="3.5" fill="#39B54A"/>
      <line x1="20" y1="3" x2="20" y2="9.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="20" y1="30.5" x2="20" y2="37" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="3" y1="20" x2="9.5" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <line x1="30.5" y1="20" x2="37" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export default function Navbar() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection
      const sections = navLinks.map(l => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'nav-blur border-b border-white/5 bg-[#0B0B0B]/85'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-18 md:h-22 flex items-center justify-between" style={{ height: scrolled ? '72px' : '84px', transition: 'height 0.4s ease' }}>
          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-3.5 group"
            aria-label="Huria Tyres — Home"
          >
            <div className="transition-transform duration-300 group-hover:scale-105">
              <LogoMark size={38} />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-display text-white text-[17px] font-semibold tracking-tight leading-none">
                HURIA
              </span>
              <span className="font-ui text-[9px] text-[#39B54A] tracking-[0.3em] uppercase leading-none mt-1">
                TYRES
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <button
                  key={link.key}
                  onClick={() => handleNav(link.href)}
                  className="relative font-ui text-[13px] tracking-wide transition-colors duration-200 group"
                  style={{ color: isActive ? '#ffffff' : '#9CA3AF' }}
                >
                  {t(link.key)}
                  <span
                    className="absolute -bottom-1 left-0 h-px bg-[#39B54A] transition-all duration-300 origin-left"
                    style={{ width: isActive ? '100%' : '0%', opacity: isActive ? 1 : 0 }}
                  />
                  <span
                    className="absolute -bottom-1 left-0 h-px bg-white/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ display: isActive ? 'none' : 'block' }}
                  />
                </button>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href="tel:+919896890033"
              className="flex items-center gap-2 font-ui text-[13px] text-white/80 hover:text-white border border-white/10 hover:border-[#39B54A]/40 hover:bg-[#39B54A]/5 px-4 py-2 rounded-full transition-all duration-300"
            >
              <Phone size={13} strokeWidth={2} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 -mr-2 rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#050505]/97 nav-blur flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center px-8 pt-24">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.key}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ delay: i * 0.05 + 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNav(link.href)}
                  className="font-display text-[28px] font-semibold text-white/70 hover:text-white py-4 text-left transition-colors border-b border-white/5 last:border-0 flex items-center justify-between group"
                >
                  {t(link.key)}
                  <span className="text-[#39B54A] opacity-0 group-hover:opacity-100 transition-opacity text-base">→</span>
                </motion.button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="px-8 pb-12 flex flex-col gap-3"
            >
              <div className="mb-1">
                <LanguageSwitcher />
              </div>
              <a
                href="tel:+919896890033"
                className="flex items-center justify-center gap-2.5 bg-[#39B54A] text-black font-semibold py-4 rounded-full text-[15px] tracking-tight"
              >
                <Phone size={16} />
                +91 98968 90033
              </a>
              <a
                href="https://wa.me/917027800050"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 border border-white/10 text-white/80 font-medium py-4 rounded-full text-[15px]"
              >
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
