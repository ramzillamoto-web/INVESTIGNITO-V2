import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, ChevronDown, ExternalLink, Sparkles } from 'lucide-react';
import { CROSSCRIME_URL } from '../config/features';

interface ExtraGamesMenuProps {
  className?: string;
}

export const ExtraGamesMenu: React.FC<ExtraGamesMenuProps> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleRestoreFloating = () => {
    try {
      localStorage.removeItem('investignito_crosscrime_hidden_until');
    } catch {
      // non-fatal
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('restore-crosscrime-button'));
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={menuRef}>
      {/* Menu Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Extra Games Menu"
        className={`flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded border transition-all cursor-pointer shadow-sm select-none ${
          isOpen
            ? 'bg-red-950/80 border-red-500 text-white shadow-[0_0_12px_rgba(220,38,38,0.35)]'
            : 'bg-neutral-900/90 border-neutral-700 hover:border-red-600/70 text-neutral-200 hover:text-white hover:bg-neutral-800'
        }`}
        title="Extra Detective Games"
      >
        <Gamepad2 className="w-3.5 h-3.5 text-red-500 shrink-0" />
        <span className="whitespace-nowrap">
          <span className="hidden min-[360px]:inline">Extra </span>Games
        </span>
        <ChevronDown
          className={`w-3 h-3 text-neutral-400 transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-red-400' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Mobile backdrop to easily dismiss on tap outside */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-40 sm:hidden animate-fade-in"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            role="menu"
            aria-label="Extra Games"
            className="fixed left-3 right-3 top-[54px] max-w-sm mx-auto sm:static sm:absolute sm:top-full sm:right-0 sm:left-auto sm:w-80 sm:max-w-none mt-0 sm:mt-2 rounded-2xl bg-[#0e0e14]/98 border border-neutral-700/80 p-3 sm:p-3.5 shadow-2xl backdrop-blur-xl z-50 animate-fade-in"
            style={{
              boxShadow: '0 16px 36px -4px rgba(0, 0, 0, 0.95), 0 0 24px rgba(220, 38, 38, 0.25)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-neutral-800/80">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-red-500" />
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-neutral-300">
                  More Detective Games
                </span>
              </div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-red-950/80 border border-red-800/80 text-red-400">
                Free To Play
              </span>
            </div>

            {/* CrossCrime Game Button / Card */}
            <a
              href={CROSSCRIME_URL}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-3 p-2.5 rounded-xl bg-neutral-900/90 hover:bg-neutral-800/90 border border-neutral-800 hover:border-red-600/80 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-md hover:shadow-[0_0_16px_rgba(220,38,38,0.25)]"
            >
              <img
                src="/images/crosscrime-icon.png"
                alt="CrossCrime"
                width={48}
                height={48}
                className="w-12 h-12 rounded-xl border border-neutral-700 object-contain shadow-md shrink-0 group-hover:border-red-500/80 transition-colors"
              />
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display font-black text-sm text-white uppercase tracking-tight group-hover:text-red-400 transition-colors truncate">
                    CrossCrime
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug line-clamp-2 mt-0.5">
                  Solve the crossword. Uncover the clues. Catch the killer.
                </p>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] font-mono text-red-400 font-bold">
                  <span>Play CrossCrime &rarr;</span>
                </div>
              </div>
            </a>

            {/* Restore floating button if hidden */}
            <div className="mt-2.5 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span>Floating icon hidden?</span>
              <button
                type="button"
                onClick={handleRestoreFloating}
                className="text-red-400 hover:text-red-300 font-bold underline cursor-pointer"
              >
                Restore to screen
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
