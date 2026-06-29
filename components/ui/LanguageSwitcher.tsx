'use client';

import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const [locale, setLocale] = useState<'en' | 'hi'>('en');

  useEffect(() => {
    const saved = document.cookie
      .split('; ')
      .find(row => row.startsWith('locale='))
      ?.split('=')[1];
    if (saved === 'hi') setLocale('hi');
  }, []);

  const toggle = () => {
    const next = locale === 'en' ? 'hi' : 'en';
    document.cookie = `locale=${next};path=/;max-age=31536000`;
    setLocale(next);
    window.location.reload();
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 font-ui text-sm text-[#9CA3AF] hover:text-white transition-colors"
      aria-label="Switch language"
    >
      <Globe size={14} strokeWidth={1.5} />
      <span className="uppercase tracking-widest text-xs">
        {locale === 'en' ? 'हिंदी' : 'EN'}
      </span>
    </button>
  );
}
