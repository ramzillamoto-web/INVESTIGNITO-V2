import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ENABLE_CROSSCRIME_BUTTON, CROSSCRIME_URL } from '../config/features';

const HIDE_STORAGE_KEY = 'investignito_crosscrime_hidden_until';
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

interface CrossCrimeButtonProps {
  isInstalledAppNoticeShowing?: boolean;
}

export const CrossCrimeButton: React.FC<CrossCrimeButtonProps> = ({
  isInstalledAppNoticeShowing = false,
}) => {
  const [isHidden, setIsHidden] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const stored = localStorage.getItem(HIDE_STORAGE_KEY);
      if (stored) {
        const timestamp = Number(stored);
        if (!isNaN(timestamp) && Date.now() < timestamp) {
          return true;
        }
      }
    } catch {
      // Storage unavailable, proceed with default visible state
    }
    return false;
  });

  // Listen for restore request (e.g. from Extra Games menu)
  React.useEffect(() => {
    const handleRestore = () => {
      setIsHidden(false);
      try {
        localStorage.removeItem(HIDE_STORAGE_KEY);
      } catch {
        // ignore
      }
    };
    window.addEventListener('restore-crosscrime-button', handleRestore);
    return () => window.removeEventListener('restore-crosscrime-button', handleRestore);
  }, []);

  if (!ENABLE_CROSSCRIME_BUTTON || isHidden || isInstalledAppNoticeShowing) {
    return null;
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsHidden(true);
    try {
      localStorage.setItem(HIDE_STORAGE_KEY, String(Date.now() + SEVEN_DAYS_MS));
    } catch {
      // If localStorage fails (quota, private mode), hidden state stays active for this visit
    }
  };

  return (
    <>
      <style>{`
        @keyframes crosscrime-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .animate-crosscrime-float {
            animation: crosscrime-float 3s ease-in-out infinite;
          }
        }
      `}</style>

      <div
        className="fixed z-35 group animate-crosscrime-float"
        style={{
          left: '16px',
          bottom: 'calc(88px + env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="relative">
          {/* Main Floating App Link */}
          <a
            href={CROSSCRIME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open CrossCrime in a new tab"
            className="block w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            style={{
              boxShadow: '0 12px 28px -4px rgba(0, 0, 0, 0.75), 0 0 16px rgba(220, 38, 38, 0.28)',
            }}
          >
            <img
              src="/images/crosscrime-icon.png"
              width={64}
              height={64}
              alt="CrossCrime"
              className="w-full h-full object-contain rounded-2xl select-none pointer-events-none"
              draggable={false}
            />
          </a>

          {/* Hover / Focus Label Chip */}
          <span
            role="tooltip"
            className="pointer-events-none absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#121217]/95 border border-neutral-700 text-white text-xs font-mono font-bold tracking-wide shadow-xl opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150 whitespace-nowrap z-20"
          >
            CrossCrime
          </span>

          {/* Dismiss control (hides for 7 days) */}
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Hide CrossCrime button for 7 days"
            title="Hide for 7 days"
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white hover:bg-red-600 hover:border-red-500 flex items-center justify-center transition-colors shadow-md z-30 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </>
  );
};
