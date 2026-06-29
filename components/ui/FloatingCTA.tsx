'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.a
      href="https://wa.me/917027800050?text=Hello%2C%20I%20want%20to%20enquire%20about%20tyres%20at%20Huria%20Tyres%2C%20VPO%20Nigdhu%2C%20Karnal."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-[#39B54A] hover:bg-[#2ea040] text-black rounded-full shadow-[0_4px_32px_rgba(57,181,74,0.38)] hover:shadow-[0_4px_44px_rgba(57,181,74,0.55)] transition-all duration-300 pr-5 pl-4 py-3.5 hover:-translate-y-0.5"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={19} fill="currentColor" />
      <span className="font-semibold text-[13px] hidden sm:block tracking-tight">WhatsApp</span>
      {/* Subtle pulse */}
      <span className="absolute inset-0 rounded-full animate-ping bg-[#39B54A]/20 pointer-events-none" style={{ animationDuration: '2.5s' }} />
    </motion.a>
  );
}
