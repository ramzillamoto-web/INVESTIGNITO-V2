import React from 'react';
import { Cookie, SlidersHorizontal, X } from 'lucide-react';
import { LegalTab } from './LegalModal';

interface CookieConsentBannerProps {
  isOpen: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  isOpen,
  onAcceptAll,
  onEssentialOnly,
  onOpenLegal,
}) => {
  if (!isOpen) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie, Cache and Privacy Notice"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 z-[45] max-w-md bg-[#0c0c12]/98 backdrop-blur-md border border-neutral-700/90 rounded-2xl p-3.5 sm:p-4 shadow-[0_16px_45px_rgba(0,0,0,0.9)] text-neutral-200 animate-fade-in"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xs font-mono font-black uppercase tracking-wider text-white">
              Storage, Cookies &amp; Cache Notice
            </h3>
            <button
              type="button"
              onClick={onEssentialOnly}
              aria-label="Accept essential storage and close notice"
              className="p-0.5 rounded text-neutral-500 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-neutral-300">
            We use essential browser storage, IndexedDB, and offline cache to save your investigation progress, notes,
            and login—never ad-tracking cookies. Read our{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-white underline hover:text-red-400 cursor-pointer font-semibold"
            >
              Terms
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-white underline hover:text-red-400 cursor-pointer font-semibold"
            >
              Privacy
            </button>
            , &amp;{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="text-white underline hover:text-red-400 cursor-pointer font-semibold"
            >
              Cookie Policy
            </button>
            .
          </p>
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={onAcceptAll}
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-mono font-black text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={onEssentialOnly}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-200 font-mono font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="px-2.5 py-1.5 rounded-lg bg-transparent hover:bg-neutral-800/80 text-neutral-400 hover:text-white font-mono font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
