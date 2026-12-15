import React, { useState, useEffect } from 'react';
import { Clock, ChevronLeft, HelpCircle, Maximize2, Minimize2, CreditCard, Smartphone, Check, FolderSync, User, Shield, Key } from 'lucide-react';
import { ViewMode, CaseData, CaseProgress } from '../types';
import { formatTime } from '../utils/storage';
import { InvestignitoLogo } from './InvestignitoLogo';
import { toggleFullScreen, isCurrentlyFullScreen } from '../utils/pwa';
import { ENABLE_ADD_TO_DEVICE } from '../config/features';
import { ExtraGamesMenu } from './ExtraGamesMenu';

interface NavbarProps {
  currentView: ViewMode;
  selectedCase: CaseData | null;
  caseProgress: CaseProgress | null;
  onNavigate: (view: ViewMode) => void;
  onOpenHelp: () => void;
  onOpenSubscription?: () => void;
  onAddToDevice?: () => void;
  onOpenSync?: () => void;
  onOpenAuth?: () => void;
  currentDetectiveName?: string | null;
  isStandalone?: boolean;
  isMaster?: boolean;
}

export const Navbar: React.FC<NavbarProps> = React.memo(({
  currentView,
  selectedCase,
  caseProgress,
  onNavigate,
  onOpenHelp,
  onOpenSubscription,
  onAddToDevice,
  onOpenSync,
  onOpenAuth,
  currentDetectiveName,
  isStandalone,
  isMaster = false,
}) => {
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullScreen(isCurrentlyFullScreen());
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  const handleToggleFs = async () => {
    await toggleFullScreen();
    setIsFullScreen(isCurrentlyFullScreen());
  };
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-[#0a0a0a]/95 backdrop-blur px-2.5 sm:px-6 py-2 sm:py-2.5 pt-[max(0.5rem,env(safe-area-inset-top))]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div
            onClick={() => onNavigate('how_to_play')}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group min-w-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center p-1 group-hover:border-neutral-600 transition-colors shadow-inner shrink-0">
              <InvestignitoLogo size={24} />
            </div>
            <div className="min-w-0">
              <span className="font-display font-black text-sm sm:text-lg tracking-tight uppercase text-[#f5f5f5] block leading-none group-hover:text-white transition-colors truncate">
                INVESTIGNITO
              </span>
              <span className="text-[8px] sm:text-[10px] uppercase font-mono tracking-widest text-red-500 font-bold block mt-0.5 truncate">
                WEEKLY CASE PUZZLES
              </span>
            </div>
          </div>

          {currentView === 'case_detail' && (
            <button
              onClick={() => onNavigate('how_to_play')}
              className="ml-1 sm:ml-2 flex items-center justify-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg sm:rounded bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white text-[10px] sm:text-xs font-mono font-bold uppercase transition-colors shrink-0 min-h-[44px] sm:min-h-0 cursor-pointer"
              title="Return to Case Files overview"
              aria-label="All Cases"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">All Cases</span>
            </button>
          )}
        </div>

        {/* Center: Case Title Breadcrumb (Case Detail view only) */}
        {selectedCase && currentView === 'case_detail' && (
          <div className="hidden md:flex items-center gap-2 min-w-0">
            <span className="text-xs font-mono font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-red-500 shrink-0">
              {selectedCase.code}
            </span>
            <span className="text-xs font-bold uppercase tracking-tight text-neutral-200 truncate max-w-[280px]">
              {selectedCase.title}
            </span>
          </div>
        )}

        {/* Right: Controls */}
        {currentView === 'case_detail' ? (
          /* Case Detail View Right Header - mobile decluttered */
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {caseProgress && (
              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Status Badge - hidden on mobile, shown on desktop */}
                {caseProgress.status === 'in_progress' && (
                  <span
                    id="nav-status-in-progress"
                    className="hidden sm:inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider sm:tracking-widest bg-red-600 text-white animate-pulse"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white"></span>
                    <span className="hidden xs:inline">IN PROGRESS</span>
                    <span className="xs:hidden">ACTIVE</span>
                  </span>
                )}
                {caseProgress.status === 'solved' && (
                  <span
                    id="nav-status-solved"
                    className="hidden sm:inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider sm:tracking-widest bg-emerald-600 text-white"
                  >
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white"></span>
                    SOLVED
                  </span>
                )}
                {caseProgress.status === 'unsolved' && (
                  <span className="hidden sm:inline-flex text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 text-neutral-400 bg-neutral-900 border border-neutral-800 rounded">
                    UNSOLVED
                  </span>
                )}

                {/* Live Top-Right Timer - single timer on mobile */}
                <div
                  id="top-right-case-timer"
                  className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1 rounded-lg sm:rounded bg-neutral-900 border border-neutral-700 text-[#f5f5f5] font-mono text-[11px] sm:text-xs font-black shadow-inner min-h-[44px] sm:min-h-0"
                  title="Investigation Stopwatch"
                >
                  <Clock className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span className="tracking-wider sm:tracking-widest">
                    {formatTime(
                      caseProgress.status === 'solved' && caseProgress.solveTimeSeconds !== null
                        ? caseProgress.solveTimeSeconds
                        : caseProgress.elapsedSeconds
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Add to Device - hidden on mobile (only shown on desktop if present and enabled) */}
            {ENABLE_ADD_TO_DEVICE && onAddToDevice && (
              <button
                id="nav-add-to-device-btn"
                onClick={onAddToDevice}
                className={`hidden sm:flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2 sm:px-2.5 py-1 sm:py-1.5 rounded transition-all cursor-pointer ${
                  isStandalone
                    ? 'bg-neutral-900 border border-neutral-700 text-emerald-400 hover:border-emerald-500'
                    : 'bg-red-950/40 border border-red-600/70 hover:border-red-400 text-red-200 hover:text-white shadow-sm hover:bg-red-900/50'
                }`}
                title={isStandalone ? 'INVESTIGNITO is added to your device' : 'Add INVESTIGNITO to device home screen'}
                aria-label="Add to Device"
              >
                {isStandalone ? (
                  <>
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                    <span>On Device</span>
                  </>
                ) : (
                  <>
                    <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400 shrink-0" />
                    <span>Add to Device</span>
                  </>
                )}
              </button>
            )}

            {/* Extra Games Dropdown Menu (Case Detail View desktop) */}
            <ExtraGamesMenu className="hidden sm:block" />

            {/* Manage Subscription - hidden on mobile, shown on desktop */}
            <a
              id="nav-subscription-link"
              href="https://account.trycorex.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 hover:text-emerald-100 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded bg-emerald-950/60 border border-emerald-500/70 hover:border-emerald-400 hover:bg-emerald-900/70 transition-all cursor-pointer shadow-sm shadow-emerald-950/50 shrink-0"
              title="Manage Detective Subscription"
              aria-label="Manage Subscription"
            >
              <CreditCard className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 shrink-0" />
              <span>Manage Subscription</span>
            </a>

            {/* Sync / Backup Button with Glowing Green Icon */}
            {onOpenSync && (
              <button
                type="button"
                onClick={onOpenSync}
                className="flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-200 hover:text-white min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-2.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded bg-neutral-900/90 border border-emerald-500/50 hover:border-emerald-400 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm shadow-emerald-950/40 shrink-0 group"
                title="Backup or transfer case progress to another device"
                aria-label="Backup and Sync Progress"
              >
                <FolderSync className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.9)] group-hover:scale-110 transition-transform" />
                <span className="hidden lg:inline group-hover:text-emerald-300 transition-colors">Sync / Backup</span>
              </button>
            )}

            {/* Detective Account / Login (Case Detail View) */}
            {onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className={`flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded border transition-all cursor-pointer shadow-sm shrink-0 ${
                  isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? 'bg-amber-950/80 border-amber-500/80 text-amber-300 hover:border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                    : currentDetectiveName
                    ? 'bg-neutral-900/90 border-emerald-500/60 text-emerald-300 hover:border-emerald-400'
                    : 'bg-neutral-900/90 border-neutral-700 text-neutral-300 hover:text-white hover:border-red-500'
                }`}
                title={
                  isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? 'Master Detective: ramazan (Test Mode Active)'
                    : currentDetectiveName
                    ? `Detective: ${currentDetectiveName}`
                    : 'Detective Login / Cloud Save'
                }
                aria-label="Detective Account"
              >
                {isMaster || currentDetectiveName?.toLowerCase() === 'ramazan' ? (
                  <Key className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                ) : currentDetectiveName ? (
                  <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <User className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                )}
                <span className="hidden xl:inline truncate max-w-[120px]">
                  {isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? 'MASTER'
                    : currentDetectiveName
                    ? currentDetectiveName
                    : 'Log In'}
                </span>
                {currentDetectiveName && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full animate-pulse hidden sm:inline-block ${
                      isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                )}
              </button>
            )}

            {/* Field Rules / Help - 44px tap target icon on mobile, labeled on desktop */}
            <button
              onClick={() => onOpenHelp()}
              className="flex items-center justify-center gap-1 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 hover:text-white min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:px-3 sm:py-1.5 rounded-lg sm:rounded bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
              title="Field Rules / How to Play"
              aria-label="Field Rules"
            >
              <HelpCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-neutral-400 shrink-0" />
              <span className="hidden sm:inline">Field Rules</span>
            </button>

            {/* Fullscreen Button */}
            <button
              onClick={handleToggleFs}
              className="hidden sm:flex items-center gap-1 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 hover:text-white px-2 sm:px-2.5 py-1 sm:py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-500 hover:bg-neutral-800 transition-colors cursor-pointer"
              title={isFullScreen ? 'Exit Full Screen' : 'Full Screen Mode (No Address Bar)'}
              aria-label="Full Screen Mode"
            >
              {isFullScreen ? (
                <>
                  <Minimize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                  <span className="hidden lg:inline text-amber-400">Exit Full</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500" />
                  <span className="hidden lg:inline">Full Screen</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Landing View (how_to_play) Right Header: clean, compact, no overflow */
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Extra Games Dropdown Menu on the very top */}
            <ExtraGamesMenu />

            {/* Desktop Subscription Link */}
            <a
              id="nav-subscription-link"
              href="https://account.trycorex.store/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 hover:text-emerald-100 px-2.5 py-1.5 rounded bg-emerald-950/60 border border-emerald-500/70 hover:border-emerald-400 hover:bg-emerald-900/70 transition-all cursor-pointer shadow-sm shadow-emerald-950/50 shrink-0"
              title="Manage Detective Subscription"
              aria-label="Manage Subscription"
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Manage Subscription</span>
            </a>

            {/* Sync / Backup Button with Glowing Green Icon */}
            {onOpenSync && (
              <button
                type="button"
                onClick={onOpenSync}
                className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-neutral-200 hover:text-white w-8 h-8 sm:w-auto sm:h-auto px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded bg-neutral-900/90 border border-emerald-500/50 hover:border-emerald-400 hover:bg-neutral-800 transition-all cursor-pointer shadow-sm shadow-emerald-950/40 shrink-0 group"
                title="Backup or transfer case progress to another device"
                aria-label="Backup and Sync Progress"
              >
                <FolderSync className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.9)] group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline group-hover:text-emerald-300 transition-colors">Sync / Backup</span>
              </button>
            )}

            {/* Detective Account / Login (Landing View) */}
            {onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className={`flex items-center justify-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider w-8 h-8 sm:w-auto sm:h-auto px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded border transition-all cursor-pointer shadow-sm shrink-0 group ${
                  isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? 'bg-amber-950/80 border-amber-500/80 text-amber-300 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.35)]'
                    : currentDetectiveName
                    ? 'bg-neutral-900/90 border-emerald-500/60 text-emerald-300 hover:border-emerald-400 shadow-emerald-950/40'
                    : 'bg-neutral-900/90 border-neutral-700 text-neutral-200 hover:text-white hover:border-red-500'
                }`}
                title={
                  isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? 'Master Detective: ramazan (Test Mode Active)'
                    : currentDetectiveName
                    ? `Detective Call Sign: ${currentDetectiveName}`
                    : 'Detective Login / Cloud Save'
                }
                aria-label="Detective Account"
              >
                {isMaster || currentDetectiveName?.toLowerCase() === 'ramazan' ? (
                  <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
                ) : currentDetectiveName ? (
                  <Shield className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <User className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-neutral-400 group-hover:text-red-400 shrink-0 transition-colors" />
                )}
                <span className="hidden sm:inline truncate max-w-[130px]">
                  {isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                    ? '★ MASTER TEST'
                    : currentDetectiveName
                    ? currentDetectiveName
                    : 'Log In'}
                </span>
                {currentDetectiveName && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                      isMaster || currentDetectiveName?.toLowerCase() === 'ramazan'
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                )}
              </button>
            )}

            {/* Compact Help Icon Button on Mobile (at least 44x44px target) */}
            <button
              type="button"
              onClick={() => onOpenHelp()}
              className="flex sm:hidden items-center justify-center w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer touch-manipulation active:scale-95"
              title="Field Rules & Instructions"
              aria-label="Field Rules & Instructions"
            >
              <HelpCircle className="w-5 h-5 text-neutral-300" />
            </button>

            {/* Desktop Field Rules Button */}
            <button
              onClick={() => onOpenHelp()}
              className="hidden sm:flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 hover:text-white px-3 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-neutral-400" />
              <span>Field Rules</span>
            </button>

            {/* Desktop Fullscreen Button */}
            <button
              onClick={handleToggleFs}
              className="hidden sm:flex items-center gap-1 text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 hover:text-white px-2.5 py-1.5 rounded bg-neutral-900 border border-neutral-700 hover:border-red-500 hover:bg-neutral-800 transition-colors cursor-pointer"
              title={isFullScreen ? 'Exit Full Screen' : 'Full Screen Mode (No Address Bar)'}
              aria-label="Full Screen Mode"
            >
              {isFullScreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden lg:inline text-amber-400">Exit Full</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-red-500" />
                  <span className="hidden lg:inline">Full Screen</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
});
Navbar.displayName = 'Navbar';
