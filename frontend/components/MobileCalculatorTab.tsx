'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Calculator, X } from 'lucide-react';
import TaxCalculator from './TaxCalculator';

/**
 * Mobile-only (< 640px) edge tab fixed to the right side of the screen.
 * It never moves while scrolling. Tapping it slides the Tax / VAT calculator in.
 */
export default function MobileCalculatorTab() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Lock page scroll while the panel is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close when navigating to another page
  useEffect(() => setOpen(false), [pathname]);

  if (pathname?.startsWith('/admin')) return null;

  return (
    <div className="sm:hidden">
      {/* Fixed edge tab */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open tax calculator"
        aria-expanded={open}
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-[55] flex flex-col items-center gap-1.5 pl-1.5 pr-1 py-3 rounded-l-lg bg-crimson-600 active:bg-crimson-700 text-white shadow-xl shadow-black/30 border border-r-0 border-crimson-400/40 transition-opacity ${
          open ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <Calculator className="w-3.5 h-3.5 text-gold-300" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-[9px] font-bold uppercase tracking-[0.16em]">
          Tax Calculator
        </span>
      </button>

      {/* Slide-in calculator panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="calc-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="calc-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Tax calculator"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 right-0 z-[61] w-full bg-slate-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#090A0C] text-white border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-gold-400" />
                  <span className="text-sm font-bold tracking-wide">UAE Tax &amp; VAT Calculator</span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close calculator"
                  className="w-9 h-9 rounded-lg bg-white/10 active:bg-white/20 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-4 pb-10">
                <TaxCalculator />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
