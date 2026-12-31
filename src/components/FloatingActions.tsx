import React, { useState, useEffect } from 'react';
import { ArrowUp, Calendar, Phone } from 'lucide-react';
import { CLINIC_PROFILE } from '../data/clinicProfile';

interface FloatingActionsProps {
  onNavigateContact?: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onNavigateContact }) => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setShowTopBtn(y > 500);
      setShowMobileBar(y > 360);
    };
    const handleFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setIsInputFocused(true);
      }
    };
    const handleFocusOut = () => setIsInputFocused(false);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('focusin', handleFocusIn);
    window.addEventListener('focusout', handleFocusOut);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  const handleBookClick = () => {
    if (onNavigateContact) {
      onNavigateContact();
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Subtle Desktop Back-to-Top */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالای صفحه"
          className="hidden sm:flex fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-surface border border-line-strong hover:border-forest text-forest items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Compact Mobile Bottom Action Bar (appears after scrolling past fold, hides when typing) */}
      {showMobileBar && !isInputFocused && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-[var(--z-floating)] bg-surface/95 backdrop-blur-md border-t border-line px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center gap-2.5 shadow-[var(--shadow-calm-md)] animate-[zd-fade-up_var(--dur-base)_var(--ease-calm)]">
          <a
            href={CLINIC_PROFILE.bookingUrl}
            target="_blank"
            rel="noopener"
            className="flex-1 min-h-11 rounded-lg bg-forest text-surface text-sm font-semibold flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>رزرو نوبت</span>
          </a>
          <a
            href={`tel:${CLINIC_PROFILE.receptionPhoneTel}`}
            aria-label={`تماس با پذیرش ${CLINIC_PROFILE.receptionPhoneDisplay}`}
            className="min-h-11 px-4 rounded-lg border border-line-strong bg-canvas text-forest text-sm font-semibold flex items-center justify-center gap-1.5"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>تماس</span>
          </a>
        </div>
      )}
    </>
  );
};
