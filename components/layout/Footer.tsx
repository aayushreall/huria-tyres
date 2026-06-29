'use client';

import { useTranslations } from 'next-intl';
import { Phone, MapPin } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Brands', href: '#brands' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

function LogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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

export default function Footer() {
  const t = useTranslations('footer');

  const handleNav = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand — wider */}
          <div className="md:col-span-5 space-y-5">
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center gap-3 group"
            >
              <LogoMark />
              <div>
                <div className="font-display text-[18px] font-semibold tracking-tight text-white">HURIA</div>
                <div className="font-ui text-[8px] text-[#39B54A] tracking-[0.3em] uppercase leading-none mt-0.5">TYRES</div>
              </div>
            </button>
            <p className="font-body text-[14px] text-[#9CA3AF] leading-relaxed max-w-xs">
              {t('tagline')}
            </p>
            <div className="flex items-start gap-2 text-[#9CA3AF]/60">
              <MapPin size={12} strokeWidth={1.5} className="mt-0.5 flex-shrink-0" />
              <span className="font-ui text-[12px] leading-relaxed">
                Opposite Gurudwara, VPO Nigdhu<br />
                District Karnal, Haryana, India
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <div className="font-ui text-[10px] tracking-[0.22em] text-[#9CA3AF]/50 uppercase mb-5">Navigation</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="font-body text-[13px] text-[#9CA3AF]/70 hover:text-white transition-colors text-left py-0.5"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <div className="font-ui text-[10px] tracking-[0.22em] text-[#9CA3AF]/50 uppercase mb-5">Contact</div>
            <div className="space-y-3.5">
              <div>
                <div className="font-ui text-[11px] text-[#9CA3AF]/40 mb-1">Aman Huria</div>
                <a
                  href="tel:+919896890033"
                  className="flex items-center gap-2.5 group w-fit"
                >
                  <Phone size={12} strokeWidth={1.5} className="text-[#39B54A]" />
                  <span className="font-ui text-[13px] text-[#9CA3AF]/80 group-hover:text-white transition-colors">
                    +91 98968 90033
                  </span>
                </a>
              </div>
              <div>
                <div className="font-ui text-[11px] text-[#9CA3AF]/40 mb-1">Surinder Huria</div>
                <a
                  href="tel:+917027800050"
                  className="flex items-center gap-2.5 group w-fit"
                >
                  <Phone size={12} strokeWidth={1.5} className="text-[#39B54A]" />
                  <span className="font-ui text-[13px] text-[#9CA3AF]/80 group-hover:text-white transition-colors">
                    +91 70278 00050
                  </span>
                </a>
              </div>
              <a
                href="https://wa.me/917027800050"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-1 font-ui text-[12px] text-[#39B54A] hover:text-white transition-colors border border-[#39B54A]/20 hover:border-white/20 px-4 py-2 rounded-full"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-ui text-[12px] text-[#9CA3AF]/35">{t('rights')}</p>
          <div className="flex items-center gap-4">
            <span className="font-ui text-[11px] text-[#9CA3AF]/28">BKT Authorised Dealer</span>
            <span className="w-px h-3 bg-white/10" />
            <span className="font-ui text-[11px] text-[#9CA3AF]/28">Yokohama Authorised Dealer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
