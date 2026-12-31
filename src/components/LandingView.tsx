import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Clock,
  Fingerprint,
  Users,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Info,
  Camera,
  Eye,
  Lock,
  Unlock,
  AlertTriangle,
  X,
  CreditCard,
  Smartphone,
  Check,
  FolderSync,
  Sparkles,
  User,
  Key,
  RotateCcw,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { CaseData, CaseProgress } from '../types';
import { formatTime } from '../utils/storage';
import { isCaseAgedToRed } from '../utils/caseAging';
import { InvestignitoLogo } from './InvestignitoLogo';
import { ENABLE_ADD_TO_DEVICE } from '../config/features';
import { LegalTab } from './LegalModal';

interface LandingViewProps {
  cases: CaseData[];
  allProgress: Record<string, CaseProgress>;
  onSelectCase: (caseItem: CaseData) => void;
  unlockedCaseBanner?: string | null;
  onDismissUnlockBanner?: () => void;
  onOpenSubscription?: () => void;
  onAddToDevice?: () => void;
  onOpenSync?: () => void;
  onOpenAuth?: () => void;
  currentDetectiveName?: string | null;
  isStandalone?: boolean;
  isMaster?: boolean;
  onRestoreProgress?: (restored: Record<string, CaseProgress>) => void;
  onOpenLegal?: (tab: LegalTab) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  cases,
  allProgress,
  onSelectCase,
  unlockedCaseBanner,
  onDismissUnlockBanner,
  onOpenSubscription,
  onAddToDevice,
  onOpenSync,
  onOpenAuth,
  currentDetectiveName,
  isStandalone,
  isMaster = false,
  onRestoreProgress,
  onOpenLegal,
}) => {
  // Map of caseId -> boolean to track expanded "See Details" independently for each case
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [lockedModalCase, setLockedModalCase] = useState<CaseData | null>(null);
  const [isCasesOpen, setIsCasesOpen] = useState<boolean>(false);
  const [highlightedCaseId, setHighlightedCaseId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const coverStripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setNowMs(Date.now());
    }, 60 * 1000);
    return () => {
      clearInterval(interval);
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  // Scroll the landscape cover strip to reveal the newest case on initial load
  useEffect(() => {
    const el = coverStripRef.current;
    if (!el) return;
    const rafId = requestAnimationFrame(() => {
      el.scrollLeft = el.scrollWidth;
    });
    return () => cancelAnimationFrame(rafId);
  }, [cases.length]);

  const scrollCoverStrip = (direction: 'left' | 'right') => {
    const el = coverStripRef.current;
    if (!el) return;
    const delta = Math.max(240, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'left' ? -delta : delta, behavior: 'smooth' });
  };

  const getCaseCoverUrl = (caseItem: CaseData): string => {
    if (caseItem.imageUrl) return caseItem.imageUrl;
    if (caseItem.id === 'case-2') return '/images/case-2-scene.jpg';
    if (caseItem.id === 'case-3') return '/images/case-3-scene.jpg';
    if (caseItem.id === 'case-4') return '/images/case-4-scene.jpg';
    if (caseItem.id === 'case-5') return '/images/case-5-scene.jpg';
    if (caseItem.id === 'case-006' || caseItem.id === 'case-6') return '/images/case-6-scene.jpg';
    if (caseItem.id === 'case-007' || caseItem.id === 'case-7') return '/images/case-7-scene.jpg';
    if (caseItem.id === 'case-008' || caseItem.id === 'case-8') return '/images/case-8-scene.webp';
    if (caseItem.id === 'case-009' || caseItem.id === 'case-9') return '/images/case-9-scene.jpg';
    if (caseItem.id === 'case-010' || caseItem.id === 'case-10') return '/assets/aistudio/case10cover_763dfb1a.webp';
    if (caseItem.id === 'case-011' || caseItem.id === 'case-11') return '/assets/aistudio/cover_case_11_6524f526.webp';
    if (caseItem.id === 'case-012' || caseItem.id === 'case-12') return '/assets/aistudio/case_12_cover_68e91d23.webp';
    return '/images/case-1-scene.jpg';
  };

  const scrollToCaseCard = (caseId: string, expandFirst = false) => {
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
    }
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    const performScroll = () => {
      const el = document.getElementById(`featured-case-card-${caseId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightedCaseId(caseId);
        highlightTimerRef.current = setTimeout(() => {
          setHighlightedCaseId(null);
        }, 2400);
      }
    };

    if (expandFirst) {
      setIsCasesOpen(true);
      // Wait for React commit + layout before scrolling to the newly mounted card
      scrollFrameRef.current = requestAnimationFrame(() => {
        scrollFrameRef.current = requestAnimationFrame(() => {
          performScroll();
          // Second pass after content-visibility/images settle on tall lists
          scrollTimerRef.current = setTimeout(() => {
            const el = document.getElementById(`featured-case-card-${caseId}`);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 120);
        });
      });
    } else {
      performScroll();
    }
  };

  const handleQuickJump = (caseId: string) => {
    scrollToCaseCard(caseId, !isCasesOpen);
  };

  const newestCase = cases.length > 0 ? cases[cases.length - 1] : null;
  const newestCaseProgress = newestCase ? allProgress[newestCase.id] || { status: 'unsolved' } : null;
  const isNewestAged = newestCase && newestCaseProgress ? isCaseAgedToRed(newestCase, newestCaseProgress, nowMs) : false;
  const newestAccentClass = (() => {
    if (!newestCase || isNewestAged) {
      return {
        border: 'border-red-500/70 hover:border-red-400',
        glow: 'shadow-[0_0_24px_rgba(220,38,38,0.25)]',
        badge: 'bg-red-600/20 text-red-300 border-red-500/50',
        icon: 'bg-red-600/20 border-red-500/60 text-red-400',
        chevron: 'text-red-400',
        text: 'text-red-400',
      };
    }
    if (newestCase.id === 'case-012' || newestCase.id === 'case-12') {
      return {
        border: 'border-yellow-200/90 hover:border-yellow-100',
        glow: 'shadow-[0_0_30px_rgba(253,224,71,0.32)]',
        badge: 'bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 text-neutral-950 border-yellow-100',
        icon: 'bg-yellow-300/20 border-yellow-200/80 text-yellow-200',
        chevron: 'text-yellow-200',
        text: 'text-yellow-200',
      };
    }
    if (newestCase.id === 'case-011' || newestCase.id === 'case-11') {
      return {
        border: 'border-cyan-500/80 hover:border-cyan-400',
        glow: 'shadow-[0_0_28px_rgba(6,182,212,0.3)]',
        badge: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60',
        icon: 'bg-cyan-500/20 border-cyan-400/70 text-cyan-300',
        chevron: 'text-cyan-400',
        text: 'text-cyan-300',
      };
    }
    if (newestCase.id === 'case-010' || newestCase.id === 'case-10') {
      return {
        border: 'border-pink-500/80 hover:border-pink-400',
        glow: 'shadow-[0_0_28px_rgba(236,72,153,0.3)]',
        badge: 'bg-pink-500/20 text-pink-200 border-pink-400/60',
        icon: 'bg-pink-500/20 border-pink-400/70 text-pink-300',
        chevron: 'text-pink-400',
        text: 'text-pink-300',
      };
    }
    if (newestCase.id === 'case-009' || newestCase.id === 'case-9') {
      return {
        border: 'border-orange-500/80 hover:border-orange-400',
        glow: 'shadow-[0_0_28px_rgba(249,115,22,0.3)]',
        badge: 'bg-orange-500/20 text-orange-200 border-orange-400/60',
        icon: 'bg-orange-500/20 border-orange-400/70 text-orange-300',
        chevron: 'text-orange-400',
        text: 'text-orange-300',
      };
    }
    if (newestCase.id === 'case-008' || newestCase.id === 'case-8') {
      return {
        border: 'border-emerald-500/80 hover:border-emerald-400',
        glow: 'shadow-[0_0_28px_rgba(34,197,94,0.3)]',
        badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60',
        icon: 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300',
        chevron: 'text-emerald-400',
        text: 'text-emerald-300',
      };
    }
    if (newestCase.id === 'case-007' || newestCase.id === 'case-7') {
      return {
        border: 'border-purple-500/80 hover:border-purple-400',
        glow: 'shadow-[0_0_28px_rgba(168,85,247,0.3)]',
        badge: 'bg-purple-500/20 text-purple-200 border-purple-400/60',
        icon: 'bg-purple-500/20 border-purple-400/70 text-purple-300',
        chevron: 'text-purple-400',
        text: 'text-purple-300',
      };
    }
    return {
      border: 'border-amber-500/80 hover:border-amber-400',
      glow: 'shadow-[0_0_28px_rgba(245,158,11,0.3)]',
      badge: 'bg-amber-500/20 text-amber-200 border-amber-400/60',
      icon: 'bg-amber-500/20 border-amber-400/70 text-amber-300',
      chevron: 'text-amber-400',
      text: 'text-amber-300',
    };
  })();

  const handleToggleCasesDropdown = () => {
    if (!isCasesOpen) {
      if (newestCase) {
        scrollToCaseCard(newestCase.id, true);
      } else {
        setIsCasesOpen(true);
      }
    } else {
      setIsCasesOpen(false);
    }
  };

  const toggleDetails = (caseId: string) => {
    setExpandedDetails((prev) => ({
      ...prev,
      [caseId]: !prev[caseId],
    }));
  };

  const isCase2Solved = allProgress['case-2']?.status === 'solved';
  const isCase3Solved = allProgress['case-3']?.status === 'solved';
  const inProgressCase = cases.find((c) => allProgress[c.id]?.status === 'in_progress');

  // Playable cases
  const COMING_SOON_CASE_IDS: string[] = [];
  const playableCases = cases.filter((c) => !COMING_SOON_CASE_IDS.includes(c.id));
  const playableCaseCount = playableCases.length;
  const playableTotal = playableCaseCount || 4;
  const solvedPlayableCount = playableCases.filter((c) => allProgress[c.id]?.status === 'solved').length;
  const playablePercent = playableTotal > 0 ? Math.round((solvedPlayableCount / playableTotal) * 100) : 0;
  const allPlayableSolved = solvedPlayableCount === playableTotal && playableTotal > 0;
  const suspectsCount = playableCases[0]?.suspects.length || 600;
  const cluesCount = playableCases[0]?.clues.length || 9;

  return (
    <div
      id="landing-page-container"
      className="w-full min-h-[calc(100dvh-61px)] flex flex-col justify-between bg-[#0e0e11] text-[#f5f5f5] overflow-x-hidden"
    >
      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 pt-3 sm:pt-8 pb-6 sm:pb-12 w-full flex-1 flex flex-col justify-center space-y-5 sm:space-y-8">
        
        {/* Case Just Unlocked Banner Notification */}
        {unlockedCaseBanner && (
          <div className="bg-gradient-to-r from-emerald-950/90 via-emerald-900/80 to-neutral-900 border-2 border-emerald-500/80 p-4 sm:p-5 rounded-2xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in relative">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                <Unlock className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest text-emerald-400 block">
                  NEW CLASSIFIED DOSSIER ACCESSIBLE
                </span>
                <h3 className="text-base sm:text-lg font-black text-white font-display uppercase tracking-tight">
                  {unlockedCaseBanner === 'case-012' || unlockedCaseBanner === 'case-12'
                    ? 'New Year Special Case 12: The Moth Room at Ashcombe Hall is now Unlocked!'
                    : unlockedCaseBanner === 'case-011' || unlockedCaseBanner === 'case-11'
                    ? 'Case 11: The Last Night on the Black Crow Express is now Unlocked!'
                    : unlockedCaseBanner === 'case-010' || unlockedCaseBanner === 'case-10'
                    ? 'Case 10: The Final Act of the Meridian Circus is now Unlocked!'
                    : unlockedCaseBanner === 'case-009' || unlockedCaseBanner === 'case-9'
                    ? 'Case 9: The Lighthouse at Gannet Point is now Unlocked!'
                    : unlockedCaseBanner === 'case-008' || unlockedCaseBanner === 'case-8'
                    ? 'Case 8: Curtain Call at the Hollowmere Opera is now Unlocked!'
                    : unlockedCaseBanner === 'case-007' || unlockedCaseBanner === 'case-7'
                    ? 'Case 7: The Avalanche at Kestrel Peak is now Unlocked!'
                    : unlockedCaseBanner === 'case-006' || unlockedCaseBanner === 'case-6'
                    ? 'Case 6: The Last Voyage of the Halcyon is now Unlocked!'
                    : unlockedCaseBanner === 'case-5'
                    ? 'Case 5: The Stopped Clocks of Ravenmoor is now Unlocked!'
                    : unlockedCaseBanner === 'case-4'
                    ? 'Case 4: The Pendulum Over Blackwood Spire is now Unlocked!'
                    : 'Case 3: Jan Never Left the Station is now Unlocked!'}
                </h3>
                <p className="text-xs text-neutral-300 font-medium">
                  {unlockedCaseBanner === 'case-012' || unlockedCaseBanner === 'case-12'
                    ? 'New Year Special Edition clearance granted. Enter the Moth Room at Ashcombe Hall and inspect all 2,280 names in the 38-page visitor book.'
                    : unlockedCaseBanner === 'case-011' || unlockedCaseBanner === 'case-11'
                    ? 'Legendary clearance granted. Board the snowed-in Black Crow Express and investigate the 2,100 names on the passenger list.'
                    : unlockedCaseBanner === 'case-010' || unlockedCaseBanner === 'case-10'
                    ? 'Legendary clearance granted. Investigate the Meridian Circus big top and the 2,100 names in the ticket ledger.'
                    : unlockedCaseBanner === 'case-009' || unlockedCaseBanner === 'case-9'
                    ? 'Legendary clearance granted. Investigate Gannet Point Lighthouse and the 1,980 names in the harbour register.'
                    : unlockedCaseBanner === 'case-008' || unlockedCaseBanner === 'case-8'
                    ? 'Legendary clearance granted. Investigate the Hollowmere Opera House and the 1,860 names in the box-office ledger.'
                    : unlockedCaseBanner === 'case-007' || unlockedCaseBanner === 'case-7'
                    ? 'Legendary clearance granted. Investigate the observatory and the 1,800 names in the guest book.'
                    : unlockedCaseBanner === 'case-006' || unlockedCaseBanner === 'case-6'
                    ? 'Grandmaster+ clearance granted. Investigate the bridge and the 1,200 names on the Halcyon passenger manifest.'
                    : unlockedCaseBanner === 'case-5'
                    ? 'Grandmaster clearance granted. You can now investigate Lady Imogen’s murder in the Ravenmoor clock room.'
                    : unlockedCaseBanner === 'case-4'
                    ? 'Your Level 4 clearance is granted. You can now investigate the Blackwood Spire clocktower sabotage.'
                    : 'Your clearance has been updated. You can now investigate the Hollow Wick 11:40 Night Express murder.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => {
                  const targetCase = cases.find((c) => c.id === unlockedCaseBanner) || cases.find((c) => c.id === 'case-3');
                  if (targetCase) onSelectCase(targetCase);
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-colors shadow-lg flex items-center gap-1.5 cursor-pointer min-h-[44px] touch-manipulation active:scale-[0.98]"
              >
                <span>Solve {unlockedCaseBanner === 'case-012' || unlockedCaseBanner === 'case-12' ? 'Case 12' : unlockedCaseBanner === 'case-011' || unlockedCaseBanner === 'case-11' ? 'Case 11' : unlockedCaseBanner === 'case-010' || unlockedCaseBanner === 'case-10' ? 'Case 10' : unlockedCaseBanner === 'case-009' || unlockedCaseBanner === 'case-9' ? 'Case 9' : unlockedCaseBanner === 'case-008' || unlockedCaseBanner === 'case-8' ? 'Case 8' : unlockedCaseBanner === 'case-007' || unlockedCaseBanner === 'case-7' ? 'Case 7' : unlockedCaseBanner === 'case-006' || unlockedCaseBanner === 'case-6' ? 'Case 6' : unlockedCaseBanner === 'case-5' ? 'Case 5' : unlockedCaseBanner === 'case-4' ? 'Case 4' : 'Case 3'} Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onDismissUnlockBanner && (
                <button
                  type="button"
                  onClick={onDismissUnlockBanner}
                  className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Dismiss banner"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Clean, Compact Styled Hero */}
        <div className="relative text-center mb-1 sm:mb-2 flex flex-col items-center">
          {/* Subtle red radial glow & faint crime scan-line texture behind hero */}
          <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden select-none flex items-center justify-center">
            <div className="w-[280px] xs:w-[340px] sm:w-[520px] h-[160px] sm:h-[240px] bg-red-600/10 sm:bg-red-600/15 rounded-full blur-3xl" />
            <div className="absolute inset-0 opacity-[0.035] bg-[repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(255,255,255,0.4)_4px)]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
          </div>

          {/* Desktop-only bureau icon; hidden on mobile */}
          <div className="hidden sm:flex w-20 h-20 rounded-2xl bg-neutral-900 border-2 border-neutral-800 items-center justify-center p-2.5 shadow-2xl mb-3 group-hover:border-neutral-700 transition-colors shrink-0">
            <InvestignitoLogo size={42} />
          </div>

          {/* Tag Badge with Blinking Recording Dot */}
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full sm:rounded bg-neutral-900/95 border border-neutral-700/80 text-red-500 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider sm:tracking-widest shadow-inner mb-2 sm:mb-3">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
            </span>
            <Fingerprint className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 shrink-0" />
            <span className="tracking-tight sm:tracking-widest truncate">INVESTIGNITO • WEEKLY CASE PUZZLES</span>
          </div>

          {/* Headline with Glowing Red Accent */}
          <h1 className="text-[22px] xs:text-2xl sm:text-5xl lg:text-7xl font-black tracking-tight sm:tracking-tighter text-[#f5f5f5] font-display uppercase max-w-4xl mx-auto leading-[1.08] sm:leading-none mb-1.5 sm:mb-3">
            INSPECT THE CLUES.<br />
            <span className="text-red-500 sm:text-red-600 font-black [text-shadow:0_0_16px_rgba(239,68,68,0.55)]">
              NAME THE KILLER.
            </span>
          </h1>

          {/* Paragraph: 2 short lines on mobile */}
          <p className="text-xs sm:text-base font-medium text-neutral-300 max-w-xl mx-auto tracking-tight leading-snug sm:leading-relaxed px-2 line-clamp-2 mb-3 sm:mb-5">
            Step into weekly unsolved master investigations. Inspect sequential clues, cross out innocent suspects across the registry pages, and isolate the perpetrator.
          </p>

          {/* Primary Action Button Container */}
          <div className="w-full max-w-xs sm:max-w-md mx-auto px-1 sm:px-2">
            {inProgressCase ? (
              <button
                type="button"
                id="hero-continue-case-btn"
                onClick={() => onSelectCase(inProgressCase)}
                className="w-full relative overflow-hidden inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-mono font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-xl shadow-lg shadow-red-950/70 border border-red-500/80 min-h-[46px] touch-manipulation active:scale-[0.98] transition-all cursor-pointer group animate-[pulse_4s_ease-in-out_infinite] motion-reduce:animate-none"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:translate-x-full transition-transform duration-1000 motion-reduce:hidden" />
                <ShieldAlert className="w-4 h-4 text-white shrink-0" />
                <span>CONTINUE CASE ({inProgressCase.code})</span>
                <ArrowRight className="w-4 h-4 text-white shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                id="hero-start-investigating-btn"
                onClick={() => {
                  if (newestCase) {
                    scrollToCaseCard(newestCase.id, !isCasesOpen);
                  } else {
                    setIsCasesOpen(true);
                  }
                }}
                className="w-full relative overflow-hidden inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-mono font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-xl shadow-lg shadow-red-950/70 border border-red-500/80 min-h-[46px] touch-manipulation active:scale-[0.98] transition-all cursor-pointer group animate-[pulse_4s_ease-in-out_infinite] motion-reduce:animate-none"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:translate-x-full transition-transform duration-1000 motion-reduce:hidden" />
                <ShieldAlert className="w-4 h-4 text-white shrink-0" />
                <span>START INVESTIGATING</span>
                <ArrowRight className="w-4 h-4 text-white shrink-0" />
              </button>
            )}

            {/* Small Secondary Text Link for Add to Device */}
            {ENABLE_ADD_TO_DEVICE && onAddToDevice && (
              <div className="mt-1.5 text-center">
                <button
                  type="button"
                  id="hero-add-to-device-link"
                  onClick={onAddToDevice}
                  className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-medium text-neutral-400 hover:text-red-400 transition-colors py-0.5 px-2 cursor-pointer touch-manipulation active:scale-95 min-h-[32px]"
                >
                  <Smartphone className="w-3 h-3 text-red-500 shrink-0" />
                  <span>{isStandalone ? 'Installed on Device ✓' : 'Add to Device for full-screen play'}</span>
                </button>
              </div>
            )}

            {/* Detective Account Cloud Status Callout */}
            {onOpenAuth && (
              <div className="mt-1 text-center">
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 hover:text-white transition-colors py-0.5 px-2 cursor-pointer touch-manipulation active:scale-95"
                >
                  {currentDetectiveName ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-emerald-300 font-bold">Detective: {currentDetectiveName}</span>
                      <span className="text-neutral-500">• Cloud Sync Active</span>
                    </>
                  ) : (
                    <>
                      <User className="w-3 h-3 text-red-500" />
                      <span className="underline hover:text-red-400 text-neutral-300">Log In / Create Badge</span>
                      <span className="text-neutral-500">to sync progress across devices</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Compact Single-Line Stats Row */}
            <div className="mt-2 flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono uppercase text-neutral-400 tracking-wider whitespace-nowrap overflow-hidden">
              <span className="px-1.5 sm:px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold shrink-0">
                {playableCaseCount} CASES
              </span>
              <span className="text-neutral-600 shrink-0">•</span>
              <span className="px-1.5 sm:px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold shrink-0">
                {suspectsCount} SUSPECTS EACH
              </span>
              <span className="text-neutral-600 hidden xs:inline shrink-0">•</span>
              <span className="hidden xs:inline-block px-1.5 sm:px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-semibold shrink-0">
                {cluesCount} CLUES
              </span>
            </div>

            {/* Segmented Progress Strip Under Hero */}
            <div className="mt-3 pt-2.5 text-left">
              <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                <span className="font-bold text-neutral-300 flex items-center gap-1">
                  {allPlayableSolved && <Check className="w-3 h-3 text-emerald-400 shrink-0" />}
                  <span>{solvedPlayableCount} OF {playableTotal} CASES SOLVED</span>
                </span>
                <span className={allPlayableSolved ? "text-emerald-400 font-bold" : "text-red-400 font-semibold"}>
                  {playablePercent}%
                </span>
              </div>
              <div
                className="grid gap-1.5 w-full"
                style={{ gridTemplateColumns: `repeat(${playableTotal}, minmax(0, 1fr))` }}
              >
                {playableCases.map((caseItem) => {
                  const isSolved = allProgress[caseItem.id]?.status === 'solved';
                  const isInProgress = allProgress[caseItem.id]?.status === 'in_progress';
                  return (
                    <div
                      key={caseItem.id}
                      className="relative h-1.5 sm:h-2 rounded-full overflow-hidden bg-neutral-900 border border-neutral-800"
                      title={`${caseItem.code}: ${isSolved ? 'Solved' : isInProgress ? 'In Progress' : 'Not Started'}`}
                    >
                      <div
                        className={`h-full w-full transition-all duration-500 motion-reduce:transition-none ${
                          isSolved
                            ? allPlayableSolved
                              ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                              : 'bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]'
                            : isInProgress
                            ? 'bg-red-950 border-r-2 border-red-500 animate-pulse motion-reduce:animate-none'
                            : 'bg-transparent'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
              {/* Single thin red divider line below strip */}
              <div className="mt-3 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />
            </div>
          </div>
        </div>

        {/* Master Detective Test Clearance Banner */}
        {(isMaster || currentDetectiveName?.toLowerCase() === 'ramazan') && (
          <div
            id="master-test-clearance-banner"
            className="mb-8 p-3.5 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/80 via-neutral-900 to-amber-950/80 border-2 border-amber-500/80 shadow-[0_0_30px_rgba(245,158,11,0.25)] flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 animate-fade-in"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-black font-black shadow-lg shadow-amber-950/80 shrink-0">
                <Key className="w-5 h-5 text-black" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display font-black text-sm sm:text-base uppercase tracking-tight text-amber-300">
                    Master Detective Clearance Active
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-amber-500 text-black font-mono font-black text-[10px] uppercase tracking-wider">
                    TEST MODE
                  </span>
                </div>
                <p className="text-neutral-400 text-xs font-mono mt-0.5">
                  Call Sign: <strong className="text-amber-200">ramazan</strong> • All Cases Unlocked for Interactive Testing
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap pt-2 md:pt-0 border-t border-amber-600/30 md:border-t-0">
              {onRestoreProgress && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const allSolved: Record<string, CaseProgress> = {};
                      cases.forEach((c) => {
                        allSolved[c.id] = {
                          caseId: c.id,
                          status: 'solved',
                          elapsedSeconds: 180,
                          solveTimeSeconds: 180,
                          startedAt: Date.now() - 180000,
                          lastActiveAt: Date.now(),
                          solvedAt: Date.now(),
                          solvedDateFormatted: 'Test Mode',
                          markings: allProgress[c.id]?.markings || {},
                          markingColors: allProgress[c.id]?.markingColors || {},
                          cooldownUntil: null,
                          incorrectAttempts: 0,
                          notes: 'Master Test Mode',
                          checkedClues: c.clues.map((clue) => clue.id),
                        };
                      });
                      onRestoreProgress(allSolved);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    title="Mark all 5 cases solved to test victory screens, outros, and end states"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Quick-Solve All (Test)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const freshState: Record<string, CaseProgress> = {};
                      cases.forEach((c) => {
                        freshState[c.id] = {
                          caseId: c.id,
                          status: 'unsolved',
                          elapsedSeconds: 0,
                          startedAt: null,
                          lastActiveAt: null,
                          solveTimeSeconds: null,
                          solvedAt: null,
                          markings: {},
                          markingColors: {},
                          cooldownUntil: null,
                          incorrectAttempts: 0,
                          notes: '',
                          checkedClues: [],
                        };
                      });
                      onRestoreProgress(freshState);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                    title="Reset all cases to clean test baseline"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Reset Tests</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Quick Case Navigation Bar (Sticky under Navbar) */}
        <div
          id="quick-case-navigation-bar"
          className="sticky top-[52px] sm:top-[60px] z-30 -mx-3 sm:mx-0 px-3 sm:px-4 py-2 sm:py-2.5 mb-6 sm:mb-8 rounded-none sm:rounded-2xl bg-[#0a0a0d]/95 backdrop-blur-md border-y sm:border border-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.85)] flex flex-col md:flex-row md:items-center justify-between gap-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-300 shrink-0">
              <Compass className="w-4 h-4 text-red-500 shrink-0 animate-pulse" />
              <span className="font-black text-white tracking-widest text-[11px] sm:text-xs">QUICK JUMP:</span>
              <span className="text-neutral-500 text-[10px] hidden sm:inline">• SELECT A CASE TO JUMP</span>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 sm:hidden">
              {cases.length} CASES
            </span>
          </div>

          {/* Pill/Tab Buttons dynamically mapped from cases */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 md:pb-0 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {cases.map((c, idx) => {
              const cProgress = allProgress[c.id] || { status: 'unsolved' };
              const isSolved = cProgress.status === 'solved';
              const isInProgress = cProgress.status === 'in_progress';
              const isC5 = c.id === 'case-5';
              const isC6 = c.id === 'case-006' || c.id === 'case-6';
              const isC7 = c.id === 'case-007' || c.id === 'case-7';
              const isC8 = c.id === 'case-008' || c.id === 'case-8';
              const isC9 = c.id === 'case-009' || c.id === 'case-9';
              const isC10 = c.id === 'case-010' || c.id === 'case-10';
              const isC11 = c.id === 'case-011' || c.id === 'case-11';
              const isC12 = c.id === 'case-012' || c.id === 'case-12';
              const isCase2Solved = allProgress['case-2']?.status === 'solved';
              const isCase3Solved = allProgress['case-3']?.status === 'solved';
              const isCase4Solved = allProgress['case-4']?.status === 'solved';
              const isCase5Solved = allProgress['case-5']?.status === 'solved';
              const isCase6Solved = allProgress['case-006']?.status === 'solved' || allProgress['case-6']?.status === 'solved';
              const isCase7Solved = allProgress['case-007']?.status === 'solved' || allProgress['case-7']?.status === 'solved';
              const isCase8Solved = allProgress['case-008']?.status === 'solved' || allProgress['case-8']?.status === 'solved';
              const isCase9Solved = allProgress['case-009']?.status === 'solved' || allProgress['case-9']?.status === 'solved';
              const isCase10Solved = allProgress['case-010']?.status === 'solved' || allProgress['case-10']?.status === 'solved';
              const isCase11Solved = allProgress['case-011']?.status === 'solved' || allProgress['case-11']?.status === 'solved';
              const isNormallyLocked =
                (c.id === 'case-3' && !isCase2Solved) ||
                (c.id === 'case-4' && !isCase3Solved) ||
                (c.id === 'case-5' && !isCase4Solved) ||
                (isC6 && !isCase5Solved) ||
                (isC7 && !isCase6Solved) ||
                (isC8 && !isCase7Solved) ||
                (isC9 && !isCase8Solved) ||
                (isC10 && !isCase9Solved) ||
                (isC11 && !isCase10Solved) ||
                (isC12 && !isCase11Solved);
              const isLocked =
                !isMaster &&
                currentDetectiveName?.toLowerCase() !== 'ramazan' &&
                isNormallyLocked;

              const rawNum = c.code.match(/\d+/) || c.id.match(/\d+/);
              const numStr = rawNum ? rawNum[0] : String(idx + 1);
              const pillLabel = `#${numStr.padStart(2, '0')}`;
              const isCurrentHighlight = highlightedCaseId === c.id;
              const isAged = isCaseAgedToRed(c, cProgress, nowMs);
              const useC12Color = isC12 && !isAged;
              const useC11Color = isC11 && !isAged;
              const useC10Color = isC10 && !isAged;
              const useC9Color = isC9 && !isAged;
              const useC8Color = isC8 && !isAged;
              const useC7Color = isC7 && !isAged;
              const useC5OrC6Color = (isC5 || isC6) && !isAged;

              return (
                <button
                  key={c.id}
                  id={`quick-jump-btn-${c.id}`}
                  type="button"
                  onClick={() => handleQuickJump(c.id)}
                  className={`group shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider transition-[transform,border-color,background-color,color] duration-150 cursor-pointer active:scale-95 touch-manipulation min-h-[36px] ${
                    isCurrentHighlight
                      ? 'ring-2 ring-white scale-105 shadow-lg bg-neutral-100 text-black border-white'
                      : isSolved
                      ? 'bg-neutral-800/90 hover:bg-neutral-700/90 border border-neutral-600/80 text-neutral-400 hover:text-neutral-200 shadow-sm'
                      : isInProgress
                      ? 'bg-red-950/90 hover:bg-red-900 border-2 border-red-500 text-white shadow-[0_0_12px_rgba(220,38,38,0.5)]'
                      : useC12Color
                      ? isLocked
                        ? 'bg-gradient-to-r from-amber-950/85 to-yellow-950/70 hover:from-amber-900/80 hover:to-yellow-900/70 border border-yellow-200/80 text-yellow-200 hover:text-white shadow-[0_0_10px_rgba(253,224,71,0.3)]'
                        : 'bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 hover:from-white hover:to-yellow-200 border border-white text-neutral-950 shadow-[0_0_14px_rgba(253,224,71,0.45)]'
                      : useC11Color
                      ? isLocked
                        ? 'bg-cyan-950/60 hover:bg-cyan-900/70 border border-cyan-500/70 text-cyan-300 hover:text-white shadow-[0_0_8px_rgba(6,182,212,0.35)]'
                        : 'bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400 text-cyan-300 hover:text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                      : useC10Color
                      ? isLocked
                        ? 'bg-pink-950/60 hover:bg-pink-900/70 border border-pink-500/70 text-pink-300 hover:text-white shadow-[0_0_8px_rgba(236,72,153,0.35)]'
                        : 'bg-pink-950/80 hover:bg-pink-900 border border-pink-400 text-pink-300 hover:text-white shadow-[0_0_10px_rgba(236,72,153,0.4)]'
                      : useC9Color
                      ? isLocked
                        ? 'bg-orange-950/60 hover:bg-orange-900/70 border border-orange-500/70 text-orange-300 hover:text-white shadow-[0_0_8px_rgba(249,115,22,0.35)]'
                        : 'bg-orange-950/80 hover:bg-orange-900 border border-orange-400 text-orange-300 hover:text-white shadow-[0_0_10px_rgba(249,115,22,0.4)]'
                      : useC8Color
                      ? isLocked
                        ? 'bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-500/70 text-emerald-300 hover:text-white shadow-[0_0_8px_rgba(34,197,94,0.35)]'
                        : 'bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-400 text-emerald-300 hover:text-white shadow-[0_0_10px_rgba(34,197,94,0.4)]'
                      : useC7Color
                      ? isLocked
                        ? 'bg-purple-950/60 hover:bg-purple-900/70 border border-purple-500/70 text-purple-300 hover:text-white shadow-[0_0_8px_rgba(168,85,247,0.35)]'
                        : 'bg-purple-950/80 hover:bg-purple-900 border border-purple-400 text-purple-300 hover:text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                      : useC5OrC6Color && !isLocked
                      ? 'bg-amber-950/80 hover:bg-amber-900 border border-amber-400 text-amber-300 hover:text-white shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                      : isLocked
                      ? 'bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-700/60 text-neutral-400 hover:text-amber-300'
                      : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-neutral-200 hover:text-white shadow-sm'
                  }`}
                  title={`${c.code}${isC12 ? ' (New Year Special Edition)' : ''}: ${c.title} (${isSolved ? 'Solved' : isInProgress ? 'In Progress' : isLocked ? 'Locked' : 'Available'})`}
                >
                  {isSolved ? (
                    <Check className="w-3.5 h-3.5 text-neutral-400 stroke-[3] shrink-0" />
                  ) : isInProgress ? (
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                  ) : useC12Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-yellow-200 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-neutral-950 fill-neutral-950 shrink-0" />
                    )
                  ) : useC11Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-cyan-400 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-cyan-400 fill-cyan-400 shrink-0" />
                    )
                  ) : useC10Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-pink-400 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-pink-400 fill-pink-400 shrink-0" />
                    )
                  ) : useC9Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-orange-400 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-orange-400 fill-orange-400 shrink-0" />
                    )
                  ) : useC8Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0" />
                    )
                  ) : useC7Color ? (
                    isLocked ? (
                      <Lock className="w-3 h-3 text-purple-400 shrink-0" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-purple-400 fill-purple-400 shrink-0" />
                    )
                  ) : useC5OrC6Color && !isLocked ? (
                    <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3 text-amber-500/80 group-hover:text-amber-400 shrink-0" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 group-hover:bg-red-500 transition-colors shrink-0" />
                  )}

                  <span>{pillLabel}</span>

                  {isC12 && !isSolved && (
                    <span className={`text-[9px] font-black uppercase px-1 py-0.5 rounded leading-none ${
                      isCurrentHighlight || (!isLocked && useC12Color)
                        ? 'bg-neutral-950 text-yellow-200'
                        : 'bg-yellow-200/20 text-yellow-200 border border-yellow-200/50'
                    }`}>
                      ★
                    </span>
                  )}

                  <span className="hidden xl:inline text-[10px] font-normal opacity-75 truncate max-w-[85px]">
                    {c.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Landscape Case Covers Gallery Strip (Just Above Browse All Cases) */}
        <section
          id="case-covers-strip-section"
          aria-label="Case Covers"
          className="space-y-2.5 sm:space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
              <span className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest text-neutral-200 truncate">
                Case Covers
              </span>
              <span className="text-[10px] font-mono text-neutral-500 hidden xs:inline">
                • {cases.length} Files
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider sm:hidden">
                Swipe
              </span>
              <button
                type="button"
                onClick={() => scrollCoverStrip('left')}
                aria-label="Scroll case covers left"
                className="hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-600 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => scrollCoverStrip('right')}
                aria-label="Scroll case covers right"
                className="hidden sm:inline-flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-600 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </button>
            </div>
          </div>

          <div
            ref={coverStripRef}
            className="flex items-stretch gap-2.5 sm:gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {cases.map((c, idx) => {
              const cProgress = allProgress[c.id] || { status: 'unsolved' };
              const isSolved = cProgress.status === 'solved';
              const isInProgress = cProgress.status === 'in_progress';
              const isC5 = c.id === 'case-5';
              const isC6 = c.id === 'case-006' || c.id === 'case-6';
              const isC7 = c.id === 'case-007' || c.id === 'case-7';
              const isC8 = c.id === 'case-008' || c.id === 'case-8';
              const isC9 = c.id === 'case-009' || c.id === 'case-9';
              const isC10 = c.id === 'case-010' || c.id === 'case-10';
              const isC11 = c.id === 'case-011' || c.id === 'case-11';
              const isC12 = c.id === 'case-012' || c.id === 'case-12';
              const isC2Solved = allProgress['case-2']?.status === 'solved';
              const isC3Solved = allProgress['case-3']?.status === 'solved';
              const isC4Solved = allProgress['case-4']?.status === 'solved';
              const isC5Solved = allProgress['case-5']?.status === 'solved';
              const isC6Solved = allProgress['case-006']?.status === 'solved' || allProgress['case-6']?.status === 'solved';
              const isC7Solved = allProgress['case-007']?.status === 'solved' || allProgress['case-7']?.status === 'solved';
              const isC8Solved = allProgress['case-008']?.status === 'solved' || allProgress['case-8']?.status === 'solved';
              const isC9Solved = allProgress['case-009']?.status === 'solved' || allProgress['case-9']?.status === 'solved';
              const isC10Solved = allProgress['case-010']?.status === 'solved' || allProgress['case-10']?.status === 'solved';
              const isC11Solved = allProgress['case-011']?.status === 'solved' || allProgress['case-11']?.status === 'solved';
              const isNormallyLocked =
                (c.id === 'case-3' && !isC2Solved) ||
                (c.id === 'case-4' && !isC3Solved) ||
                (c.id === 'case-5' && !isC4Solved) ||
                (isC6 && !isC5Solved) ||
                (isC7 && !isC6Solved) ||
                (isC8 && !isC7Solved) ||
                (isC9 && !isC8Solved) ||
                (isC10 && !isC9Solved) ||
                (isC11 && !isC10Solved) ||
                (isC12 && !isC11Solved);
              const isLocked =
                !isMaster &&
                currentDetectiveName?.toLowerCase() !== 'ramazan' &&
                isNormallyLocked;
              const isAged = isCaseAgedToRed(c, cProgress, nowMs);
              const useC12 = isC12 && !isAged;
              const useC11 = isC11 && !isAged;
              const useC10 = isC10 && !isAged;
              const useC9 = isC9 && !isAged;
              const useC8 = isC8 && !isAged;
              const useC7 = isC7 && !isAged;
              const useC5Or6 = (isC5 || isC6) && !isAged;

              const rawNum = c.code.match(/\d+/) || c.id.match(/\d+/);
              const numLabel = `#${(rawNum ? rawNum[0] : String(idx + 1)).padStart(2, '0')}`;
              const isEager = idx >= cases.length - 3;

              const borderClass = isSolved
                ? 'border-neutral-600/80 hover:border-neutral-400'
                : useC12
                ? 'border-yellow-200 hover:border-white shadow-[0_0_22px_rgba(253,224,71,0.38)] ring-1 ring-yellow-100/50'
                : useC11
                ? 'border-cyan-400/90 hover:border-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.3)]'
                : useC10
                ? 'border-pink-400/90 hover:border-pink-300 shadow-[0_0_16px_rgba(236,72,153,0.3)]'
                : useC9
                ? 'border-orange-400/90 hover:border-orange-300 shadow-[0_0_16px_rgba(249,115,22,0.28)]'
                : useC8
                ? 'border-emerald-400/90 hover:border-emerald-300 shadow-[0_0_16px_rgba(34,197,94,0.28)]'
                : useC7
                ? 'border-purple-400/90 hover:border-purple-300 shadow-[0_0_16px_rgba(168,85,247,0.28)]'
                : useC5Or6
                ? 'border-amber-400/80 hover:border-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.24)]'
                : isInProgress
                ? 'border-red-500 hover:border-red-400 shadow-[0_0_16px_rgba(220,38,38,0.35)]'
                : 'border-red-700/70 hover:border-red-500';

              const badgeColorClass = isSolved
                ? 'bg-neutral-900/90 text-neutral-300 border-neutral-600/80'
                : useC12
                ? 'bg-gradient-to-r from-yellow-200 to-amber-200 text-neutral-950 border-white'
                : useC11
                ? 'bg-cyan-950/90 text-cyan-300 border-cyan-400/70'
                : useC10
                ? 'bg-pink-950/90 text-pink-300 border-pink-400/70'
                : useC9
                ? 'bg-orange-950/90 text-orange-300 border-orange-400/70'
                : useC8
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/70'
                : useC7
                ? 'bg-purple-950/90 text-purple-300 border-purple-400/70'
                : useC5Or6
                ? 'bg-amber-950/90 text-amber-300 border-amber-400/70'
                : 'bg-black/85 text-red-400 border-red-600/60';

              return (
                <button
                  key={`cover-tile-${c.id}`}
                  id={`cover-strip-tile-${c.id}`}
                  type="button"
                  onClick={() => handleQuickJump(c.id)}
                  className={`group relative snap-start shrink-0 w-[164px] sm:w-[200px] lg:w-[220px] aspect-[16/10] rounded-xl overflow-hidden border-2 bg-neutral-950 text-left cursor-pointer transition-[transform,border-color,opacity] duration-150 active:scale-[0.97] touch-manipulation ${borderClass}`}
                  title={`${c.code}${isC12 ? ' • New Year Special Edition' : ''}: ${c.title}`}
                >
                  <img
                    src={getCaseCoverUrl(c)}
                    alt={`${c.code} cover`}
                    referrerPolicy="no-referrer"
                    loading={isEager ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      isLocked
                        ? 'grayscale brightness-[0.6] contrast-110'
                        : isSolved
                        ? 'grayscale-[65%] brightness-75'
                        : 'brightness-90 group-hover:brightness-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35 pointer-events-none" />
                  {useC12 && !isSolved && (
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-300 via-white to-yellow-300 pointer-events-none" />
                  )}

                  {/* Top Row: Case Number + Status Chip */}
                  <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between gap-1 pointer-events-none">
                    <span
                      className={`px-1.5 py-0.5 rounded border text-[9px] sm:text-[10px] font-mono font-black leading-none ${badgeColorClass}`}
                    >
                      {numLabel}
                    </span>

                    {isSolved ? (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-neutral-900/90 border border-neutral-600/80 text-neutral-300 text-[8px] sm:text-[9px] font-mono font-black uppercase leading-none">
                        <Check className="w-2.5 h-2.5 text-emerald-400 stroke-[3]" />
                        <span>Done</span>
                      </span>
                    ) : isInProgress ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-600/95 border border-red-300/70 text-white text-[8px] sm:text-[9px] font-mono font-black uppercase leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>Live</span>
                      </span>
                    ) : isLocked ? (
                      <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/80 border text-[8px] sm:text-[9px] font-mono font-black uppercase leading-none ${isC12 ? 'border-yellow-200/70 text-yellow-200' : 'border-amber-500/50 text-amber-300'}`}>
                        <Lock className="w-2.5 h-2.5" />
                        {isC12 && <span>NYE</span>}
                      </span>
                    ) : isC12 ? (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-mono font-black uppercase leading-none border bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 text-neutral-950 border-white">
                        <Sparkles className="w-2.5 h-2.5 text-neutral-950 fill-neutral-950" />
                        <span>SPECIAL</span>
                      </span>
                    ) : !isAged && (useC11 || useC10 || useC9 || useC8 || useC7) ? (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-mono font-black uppercase leading-none border ${
                          useC11
                            ? 'bg-cyan-400 text-black border-cyan-100'
                            : useC10
                            ? 'bg-pink-500 text-white border-pink-200'
                            : useC9
                            ? 'bg-orange-500 text-white border-orange-200'
                            : useC8
                            ? 'bg-emerald-500 text-black border-emerald-200'
                            : 'bg-purple-500 text-white border-purple-200'
                        }`}
                      >
                        NEW
                      </span>
                    ) : null}
                  </div>

                  {/* Bottom Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-2.5 pointer-events-none">
                    <p className="text-[11px] sm:text-xs font-display font-black uppercase tracking-tight text-white leading-tight line-clamp-2 drop-shadow">
                      {c.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Collapsible Case Files Dropdown Bar */}
        <div className="space-y-4 sm:space-y-6">
          <button
            id="btn-toggle-cases-dropdown"
            type="button"
            aria-expanded={isCasesOpen}
            aria-controls="case-cards-list"
            onClick={handleToggleCasesDropdown}
            className={`group w-full rounded-2xl border-2 bg-[#121216] hover:bg-[#17171c] px-4 py-3.5 sm:px-6 sm:py-5 transition-[transform,border-color,background-color,box-shadow] duration-200 cursor-pointer text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 active:scale-[0.99] touch-manipulation ${newestAccentClass.border} ${newestAccentClass.glow}`}
          >
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${newestAccentClass.icon}`}
              >
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-2 mb-0.5">
                  <span className="font-display font-black text-base sm:text-xl uppercase tracking-tight text-white">
                    {isCasesOpen ? 'Hide Case Files' : 'Browse All Cases'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-[10px] font-mono font-black uppercase text-neutral-300 tracking-wider">
                    {cases.length} CASES
                  </span>
                  {!isNewestAged && newestCaseProgress?.status !== 'solved' && (
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[9px] sm:text-[10px] font-mono font-black uppercase tracking-wider ${newestAccentClass.badge}`}
                    >
                      {newestCase && (newestCase.id === 'case-012' || newestCase.id === 'case-12') ? 'NEW YEAR SPECIAL' : 'NEW'}
                    </span>
                  )}
                </div>
                <p className="text-[11px] sm:text-xs font-mono text-neutral-400 truncate">
                  {isCasesOpen
                    ? 'Tap to collapse the case archive'
                    : newestCase
                    ? `Tap to open & jump to latest: ${newestCase.code} — ${newestCase.title}`
                    : 'Tap to expand all case files'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-800/80">
              <span
                className={`font-mono font-black text-xs uppercase tracking-wider ${newestAccentClass.text}`}
              >
                {isCasesOpen ? 'Collapse' : `Jump to ${newestCase ? newestCase.code : 'Latest'}`}
              </span>
              <span
                className={`w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center transition-transform duration-200 ${newestAccentClass.chevron}`}
              >
                {isCasesOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </span>
            </div>
          </button>

          {/* Case Cards List (Expanded Dropdown) */}
          {isCasesOpen && (
            <div id="case-cards-list" className="space-y-8 sm:space-y-12 animate-fade-in">
              {cases.map((caseItem, caseIndex) => {
            const progress = allProgress[caseItem.id] || { status: 'unsolved' };
            const showDetails = !!expandedDetails[caseItem.id];
            const isCase2 = caseItem.id === 'case-2';
            const isCase3 = caseItem.id === 'case-3';
            const isCase4 = caseItem.id === 'case-4';
            const isCase5 = caseItem.id === 'case-5';
            const isCase6 = caseItem.id === 'case-006' || caseItem.id === 'case-6';
            const isCase7 = caseItem.id === 'case-007' || caseItem.id === 'case-7';
            const isCase8 = caseItem.id === 'case-008' || caseItem.id === 'case-8';
            const isCase9 = caseItem.id === 'case-009' || caseItem.id === 'case-9';
            const isCase10 = caseItem.id === 'case-010' || caseItem.id === 'case-10';
            const isCase11 = caseItem.id === 'case-011' || caseItem.id === 'case-11';
            const isCase12 = caseItem.id === 'case-012' || caseItem.id === 'case-12';
            const isCase2Solved = allProgress['case-2']?.status === 'solved';
            const isCase3Solved = allProgress['case-3']?.status === 'solved';
            const isCase4Solved = allProgress['case-4']?.status === 'solved';
            const isCase5Solved = allProgress['case-5']?.status === 'solved';
            const isCase6Solved = allProgress['case-006']?.status === 'solved' || allProgress['case-6']?.status === 'solved';
            const isCase7Solved = allProgress['case-007']?.status === 'solved' || allProgress['case-7']?.status === 'solved';
            const isCase8Solved = allProgress['case-008']?.status === 'solved' || allProgress['case-8']?.status === 'solved';
            const isCase9Solved = allProgress['case-009']?.status === 'solved' || allProgress['case-9']?.status === 'solved';
            const isCase10Solved = allProgress['case-010']?.status === 'solved' || allProgress['case-10']?.status === 'solved';
            const isCase11Solved = allProgress['case-011']?.status === 'solved' || allProgress['case-11']?.status === 'solved';
            const isNormallyLocked =
              (isCase3 && !isCase2Solved) ||
              (isCase4 && !isCase3Solved) ||
              (isCase5 && !isCase4Solved) ||
              (isCase6 && !isCase5Solved) ||
              (isCase7 && !isCase6Solved) ||
              (isCase8 && !isCase7Solved) ||
              (isCase9 && !isCase8Solved) ||
              (isCase10 && !isCase9Solved) ||
              (isCase11 && !isCase10Solved) ||
              (isCase12 && !isCase11Solved);
            const isLocked =
              !isMaster &&
              currentDetectiveName?.toLowerCase() !== 'ramazan' &&
              isNormallyLocked;
            const isHighlighted = highlightedCaseId === caseItem.id;
            const rawNumberMatch = caseItem.code.match(/\d+/) || caseItem.id.match(/\d+/);
            const caseNumStr = rawNumberMatch ? rawNumberMatch[0] : String(caseIndex + 1);
            const formattedCaseBadge = `CASE #${caseNumStr.padStart(2, '0')}`;
            const sceneImage = getCaseCoverUrl(caseItem);

            const isAgedToRed = isCaseAgedToRed(caseItem, progress, nowMs);
            const useCase12Theme = isCase12 && !isAgedToRed;
            const useCase11Theme = isCase11 && !isAgedToRed;
            const useCase10Theme = isCase10 && !isAgedToRed;
            const useCase9Theme = isCase9 && !isAgedToRed;
            const useCase8Theme = isCase8 && !isAgedToRed;
            const useCase7Theme = isCase7 && !isAgedToRed;
            const useCase5Or6Theme = (isCase5 || isCase6) && !isAgedToRed;
            const useCase5Theme = isCase5 && !isAgedToRed;
            const useCase4Theme = isCase4 && !isAgedToRed;

            return (
              <div
                key={caseItem.id}
                id={`featured-case-card-${caseItem.id}`}
                className={`perf-card-offscreen scroll-mt-24 sm:scroll-mt-28 relative border-y-4 sm:border-2 sm:border-y-4 rounded-none sm:rounded-2xl overflow-hidden shadow-2xl transition-[transform,border-color,opacity] duration-200 ${
                  useCase12Theme
                    ? 'bg-gradient-to-b from-[#1d180d] via-[#151416] to-[#17130c]'
                    : 'bg-[#17171a]'
                } ${
                  isHighlighted
                    ? useCase12Theme
                      ? 'ring-4 ring-yellow-200 border-white shadow-[0_0_65px_rgba(253,224,71,0.9)] scale-[1.01]'
                      : useCase11Theme
                      ? 'ring-4 ring-cyan-400 border-cyan-300 shadow-[0_0_60px_rgba(6,182,212,0.95)] scale-[1.01]'
                      : useCase10Theme
                      ? 'ring-4 ring-pink-400 border-pink-300 shadow-[0_0_60px_rgba(236,72,153,0.95)] scale-[1.01]'
                      : useCase9Theme
                      ? 'ring-4 ring-orange-400 border-orange-300 shadow-[0_0_60px_rgba(249,115,22,0.95)] scale-[1.01]'
                      : useCase8Theme
                      ? 'ring-4 ring-emerald-400 border-emerald-300 shadow-[0_0_60px_rgba(34,197,94,0.95)] scale-[1.01]'
                      : useCase7Theme
                      ? 'ring-4 ring-purple-400 border-purple-300 shadow-[0_0_60px_rgba(168,85,247,0.95)] scale-[1.01]'
                      : useCase5Or6Theme
                      ? 'ring-4 ring-amber-400 border-amber-300 shadow-[0_0_60px_rgba(245,158,11,0.95)] scale-[1.01]'
                      : 'ring-4 ring-red-500 border-red-400 shadow-[0_0_60px_rgba(239,68,68,0.9)] scale-[1.01]'
                    : useCase12Theme
                    ? 'border-yellow-200 sm:border-yellow-200/90 sm:border-y-yellow-200 hover:border-white shadow-[0_0_45px_rgba(253,224,71,0.45),0_0_85px_rgba(245,158,11,0.22)] ring-1 ring-yellow-100/70 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase11Theme
                    ? 'border-cyan-500 sm:border-cyan-500/90 sm:border-y-cyan-500 hover:border-cyan-400 shadow-[0_0_40px_rgba(6,182,212,0.55),0_0_80px_rgba(14,165,233,0.3)] ring-1 ring-cyan-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase10Theme
                    ? 'border-pink-500 sm:border-pink-500/90 sm:border-y-pink-500 hover:border-pink-400 shadow-[0_0_40px_rgba(236,72,153,0.55),0_0_80px_rgba(219,39,119,0.3)] ring-1 ring-pink-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase9Theme
                    ? 'border-orange-500 sm:border-orange-500/90 sm:border-y-orange-500 hover:border-orange-400 shadow-[0_0_40px_rgba(249,115,22,0.55),0_0_80px_rgba(234,88,12,0.3)] ring-1 ring-orange-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase8Theme
                    ? 'border-emerald-500 sm:border-emerald-500/90 sm:border-y-emerald-500 hover:border-emerald-400 shadow-[0_0_40px_rgba(34,197,94,0.55),0_0_80px_rgba(16,185,129,0.3)] ring-1 ring-emerald-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase7Theme
                    ? 'border-purple-500 sm:border-purple-500/90 sm:border-y-purple-500 hover:border-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.55),0_0_80px_rgba(147,51,234,0.3)] ring-1 ring-purple-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : isAgedToRed
                    ? `border-red-600 sm:border-neutral-800 sm:border-y-red-600 hover:border-neutral-700${isLocked ? ' opacity-90' : ''}`
                    : isLocked
                    ? 'border-neutral-800 opacity-90 hover:border-neutral-700'
                    : useCase5Or6Theme
                    ? 'border-amber-400 sm:border-neutral-800 sm:border-y-amber-400 hover:border-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.55),0_0_80px_rgba(217,119,6,0.3)] ring-1 ring-amber-400/60 animate-border-aura-pulse motion-reduce:animate-none'
                    : useCase4Theme
                    ? 'border-red-600 sm:border-neutral-800 sm:border-y-red-600 hover:border-neutral-700 shadow-[0_0_35px_rgba(220,38,38,0.35)] animate-border-aura-pulse motion-reduce:animate-none'
                    : 'border-red-600 sm:border-neutral-800 sm:border-y-red-600 hover:border-neutral-700'
                }`}
              >
                {/* Case 12 New Year Special Edition Champagne-Gold Laser Beams & Ribbon Banner */}
                {useCase12Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-amber-400 via-yellow-100 to-amber-400 overflow-hidden z-20 pointer-events-none shadow-[0_0_14px_rgba(253,224,71,0.95)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(253,224,71,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-amber-400 via-yellow-100 to-amber-400 overflow-hidden z-20 pointer-events-none shadow-[0_0_14px_rgba(253,224,71,0.95)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(253,224,71,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {isCase12 && (
                  <div className={`w-full px-3 sm:px-6 py-2 flex items-center justify-center gap-2 border-b text-center font-mono text-[10px] sm:text-xs font-black uppercase tracking-[0.18em] ${
                    useCase12Theme
                      ? 'bg-gradient-to-r from-amber-950/90 via-yellow-200/20 to-amber-950/90 border-yellow-200/40 text-yellow-100'
                      : 'bg-neutral-900/90 border-red-700/50 text-red-200'
                  }`}>
                    <Sparkles className={`w-3.5 h-3.5 shrink-0 ${useCase12Theme ? 'text-yellow-200 fill-yellow-200' : 'text-red-400'}`} />
                    <span className="truncate">New Year Special Edition • Special Case #12 • 38 Pages</span>
                    <Sparkles className={`w-3.5 h-3.5 shrink-0 ${useCase12Theme ? 'text-yellow-200 fill-yellow-200' : 'text-red-400'}`} />
                  </div>
                )}

                {/* Case 11 Glowing Cyan Laser Scanning Beams on Top & Bottom Borders */}
                {useCase11Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-cyan-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(6,182,212,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(6,182,212,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-cyan-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(6,182,212,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(6,182,212,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 10 Glowing Pink Laser Scanning Beams on Top & Bottom Borders */}
                {useCase10Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-pink-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(236,72,153,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-pink-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(236,72,153,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-pink-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(236,72,153,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-pink-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(236,72,153,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 9 Glowing Orange Laser Scanning Beams on Top & Bottom Borders */}
                {useCase9Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-orange-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(249,115,22,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-orange-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(249,115,22,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-orange-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(249,115,22,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-orange-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(249,115,22,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 8 Glowing Bright Green Laser Scanning Beams on Top & Bottom Borders */}
                {useCase8Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-emerald-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(34,197,94,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-green-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(34,197,94,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-emerald-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(34,197,94,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-green-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(34,197,94,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 7 Glowing Purple Laser Scanning Beams on Top & Bottom Borders */}
                {useCase7Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-purple-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(168,85,247,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-purple-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(168,85,247,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-purple-500 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(168,85,247,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-purple-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(168,85,247,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 5 & 6 Glowing Gold Laser Scanning Beams on Top & Bottom Borders */}
                {useCase5Or6Theme && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-amber-400 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(245,158,11,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-yellow-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(245,158,11,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-amber-400 overflow-hidden z-20 pointer-events-none shadow-[0_0_12px_rgba(245,158,11,0.9)]">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-yellow-100 to-transparent shadow-[0_0_16px_rgba(255,255,255,1),0_0_24px_rgba(245,158,11,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}

                {/* Case 4 Animated Top & Bottom Laser Scanning Beams on Red Borders */}
                {useCase4Theme && (
                  <>
                    {/* Top Animated Laser Beam on the top red border */}
                    <div className="absolute top-0 left-0 right-0 h-[4px] bg-red-600 overflow-hidden z-20 pointer-events-none">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_14px_rgba(255,255,255,0.95),0_0_24px_rgba(239,68,68,1)] animate-laser-scan-h motion-reduce:hidden" />
                    </div>
                    {/* Bottom Animated Laser Beam on the bottom red border */}
                    <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-red-600 overflow-hidden z-20 pointer-events-none">
                      <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_14px_rgba(255,255,255,0.95),0_0_24px_rgba(239,68,68,1)] animate-laser-scan-h-reverse motion-reduce:hidden" />
                    </div>
                  </>
                )}
                <div className="p-3.5 sm:p-6 lg:p-7">
                  {/* Strict Horizontal Flex Row Container on Desktop */}
                  <div className="flex flex-col md:flex-row md:items-stretch gap-4 sm:gap-5 lg:gap-7">
                    
                    {/* Left Column: 16:9 on Mobile, Fixed 300px square on Desktop */}
                    <div className="w-full md:w-[300px] shrink-0 flex flex-col justify-start">
                      <div className="relative w-full aspect-video md:aspect-square rounded-xl bg-neutral-950 p-1.5 sm:p-2 border-2 border-neutral-800 shadow-2xl overflow-hidden flex flex-col justify-between group">
                        
                        {/* Atmospheric Glow */}
                        <div
                          className={`absolute -inset-1 rounded-xl blur-md opacity-40 group-hover:opacity-70 transition-opacity pointer-events-none ${
                            isCase2
                              ? 'bg-gradient-to-tr from-amber-600/30 to-red-600/30'
                              : isCase3
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-emerald-600/30 to-red-600/30'
                              : useCase4Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-amber-600/30 to-red-600/30'
                              : useCase12Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-yellow-200/45 via-amber-200/35 to-yellow-400/45'
                              : useCase11Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-cyan-500/50 via-sky-400/40 to-cyan-600/50'
                              : useCase10Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-pink-500/50 via-fuchsia-400/40 to-pink-600/50'
                              : useCase9Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-orange-500/50 via-amber-400/40 to-orange-600/50'
                              : useCase8Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-emerald-500/50 via-green-400/40 to-emerald-600/50'
                              : useCase7Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-purple-500/50 via-fuchsia-400/40 to-purple-600/50'
                              : useCase5Or6Theme
                              ? isLocked
                                ? 'bg-gradient-to-tr from-neutral-700/20 to-neutral-900/40'
                                : 'bg-gradient-to-tr from-amber-500/50 via-yellow-400/40 to-amber-600/50'
                              : 'bg-gradient-to-tr from-red-600/40 to-red-900/40'
                          }`}
                        />

                        {/* Top Crime Scene Header Overlay Chips */}
                        <div className="absolute top-2 left-2 right-2 sm:top-2.5 sm:left-2.5 sm:right-2.5 z-20 flex items-center justify-between pointer-events-none">
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/90 border border-neutral-700 text-[10px] sm:text-[11px] font-mono font-black uppercase text-neutral-200 shadow-md">
                            <span className={useCase12Theme ? 'text-yellow-200 font-black' : useCase11Theme ? 'text-cyan-400 font-black' : useCase10Theme ? 'text-pink-400 font-black' : useCase9Theme ? 'text-orange-400 font-black' : useCase8Theme ? 'text-emerald-400 font-black' : useCase7Theme ? 'text-purple-400 font-black' : useCase5Or6Theme ? 'text-amber-400 font-black' : 'text-red-400 font-black'}>{formattedCaseBadge}</span>
                            <span className="text-neutral-600">•</span>
                            {isLocked ? (
                              <span className="text-amber-400 flex items-center gap-1">
                                <Lock className="w-3 h-3 text-amber-500" />
                                <span>LOCKED</span>
                              </span>
                            ) : progress.status === 'solved' ? (
                              <span className="text-emerald-400 flex items-center gap-1">
                                <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />
                                <span>SOLVED</span>
                              </span>
                            ) : progress.status === 'in_progress' ? (
                              <span className="text-red-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse inline-block" />
                                <span>ACTIVE</span>
                              </span>
                            ) : (
                              <span className="text-neutral-300 flex items-center gap-1">
                                <Camera className="w-3 h-3 text-red-500" />
                                <span>SCENE</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 pointer-events-none">
                            {(isMaster || currentDetectiveName?.toLowerCase() === 'ramazan') && isNormallyLocked && (
                              <span className="px-2 py-0.5 rounded bg-amber-500 text-black font-mono font-black text-[9px] uppercase tracking-wider shadow-md flex items-center gap-1 border border-amber-300">
                                <Key className="w-2.5 h-2.5 text-black" />
                                <span>MASTER ACCESS</span>
                              </span>
                            )}
                            {useCase12Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 text-neutral-950 font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-yellow-300/50 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-white">
                                <Sparkles className="w-2.5 h-2.5 text-neutral-950 fill-neutral-950" />
                                <span>SPECIAL</span>
                              </span>
                            )}
                            {useCase11Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-600 text-black font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-cyan-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-cyan-200">
                                <Sparkles className="w-2.5 h-2.5 text-black fill-black" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase10Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-400 to-pink-600 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-pink-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-pink-300">
                                <Sparkles className="w-2.5 h-2.5 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase9Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-orange-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-orange-300">
                                <Sparkles className="w-2.5 h-2.5 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase8Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-600 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-emerald-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-emerald-300">
                                <Sparkles className="w-2.5 h-2.5 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase7Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-600 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-purple-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-purple-300">
                                <Sparkles className="w-2.5 h-2.5 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase5Or6Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-black font-mono font-black text-[9px] uppercase tracking-wider shadow-lg shadow-amber-500/60 animate-pulse motion-reduce:animate-none flex items-center gap-1 border border-yellow-200">
                                <Sparkles className="w-2.5 h-2.5 text-black fill-black" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase4Theme && !isLocked && progress.status !== 'solved' && (
                              <span className="px-2 py-0.5 rounded bg-gradient-to-r from-red-600 via-rose-500 to-red-600 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-md animate-pulse motion-reduce:animate-none flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5 text-amber-200" />
                                <span>NEW</span>
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded bg-black/90 border border-neutral-800 text-[9px] font-mono text-neutral-400">
                              {isLocked ? 'CLASSIFIED' : 'FORENSIC PHOTO'}
                            </span>
                          </div>
                        </div>

                        {/* Forensic Corner Target Brackets */}
                        <div className={`absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 ${isLocked ? (useCase12Theme ? 'border-yellow-200/80' : useCase11Theme ? 'border-cyan-600' : useCase10Theme ? 'border-pink-600' : useCase9Theme ? 'border-orange-600' : useCase8Theme ? 'border-emerald-600' : useCase7Theme ? 'border-purple-600' : 'border-amber-600') : useCase12Theme ? 'border-yellow-200' : useCase11Theme ? 'border-cyan-400' : useCase10Theme ? 'border-pink-400' : useCase9Theme ? 'border-orange-400' : useCase8Theme ? 'border-emerald-400' : useCase7Theme ? 'border-purple-400' : useCase5Or6Theme ? 'border-amber-400' : 'border-red-500'} z-20 pointer-events-none`} />
                        <div className={`absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 ${isLocked ? (useCase12Theme ? 'border-yellow-200/80' : useCase11Theme ? 'border-cyan-600' : useCase10Theme ? 'border-pink-600' : useCase9Theme ? 'border-orange-600' : useCase8Theme ? 'border-emerald-600' : useCase7Theme ? 'border-purple-600' : 'border-amber-600') : useCase12Theme ? 'border-yellow-200' : useCase11Theme ? 'border-cyan-400' : useCase10Theme ? 'border-pink-400' : useCase9Theme ? 'border-orange-400' : useCase8Theme ? 'border-emerald-400' : useCase7Theme ? 'border-purple-400' : useCase5Or6Theme ? 'border-amber-400' : 'border-red-500'} z-20 pointer-events-none`} />
                        <div className={`absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 ${isLocked ? (useCase12Theme ? 'border-yellow-200/80' : useCase11Theme ? 'border-cyan-600' : useCase10Theme ? 'border-pink-600' : useCase9Theme ? 'border-orange-600' : useCase8Theme ? 'border-emerald-600' : useCase7Theme ? 'border-purple-600' : 'border-amber-600') : useCase12Theme ? 'border-yellow-200' : useCase11Theme ? 'border-cyan-400' : useCase10Theme ? 'border-pink-400' : useCase9Theme ? 'border-orange-400' : useCase8Theme ? 'border-emerald-400' : useCase7Theme ? 'border-purple-400' : useCase5Or6Theme ? 'border-amber-400' : 'border-red-500'} z-20 pointer-events-none`} />
                        <div className={`absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 ${isLocked ? (useCase12Theme ? 'border-yellow-200/80' : useCase11Theme ? 'border-cyan-600' : useCase10Theme ? 'border-pink-600' : useCase9Theme ? 'border-orange-600' : useCase8Theme ? 'border-emerald-600' : useCase7Theme ? 'border-purple-600' : 'border-amber-600') : useCase12Theme ? 'border-yellow-200' : useCase11Theme ? 'border-cyan-400' : useCase10Theme ? 'border-pink-400' : useCase9Theme ? 'border-orange-400' : useCase8Theme ? 'border-emerald-400' : useCase7Theme ? 'border-purple-400' : useCase5Or6Theme ? 'border-amber-400' : 'border-red-500'} z-20 pointer-events-none`} />

                        {/* Image Container with full object-cover filling frame */}
                        <div className="relative w-full h-full rounded-lg overflow-hidden bg-black flex items-center justify-center aspect-video md:aspect-square">
                          <img
                            src={sceneImage}
                            alt={`${caseItem.title} Crime Scene`}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                              isLocked ? 'filter grayscale contrast-125 brightness-75' : ''
                            }`}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                          {/* Lock Overlay on Image */}
                          {isLocked && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-[2px] text-center pointer-events-none">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-neutral-900/90 border border-amber-500/60 flex items-center justify-center text-amber-400 mb-1.5 sm:mb-2 shadow-lg">
                                <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
                              </div>
                              <span className="text-[9px] sm:text-[10px] font-mono font-black uppercase tracking-widest text-amber-300 bg-black/80 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded border border-neutral-800">
                                {isCase12 ? 'COMPLETE CASE 11' : isCase11 ? 'COMPLETE CASE 10' : isCase10 ? 'COMPLETE CASE 9' : isCase9 ? 'COMPLETE CASE 8' : isCase8 ? 'COMPLETE CASE 7' : isCase7 ? 'COMPLETE CASE 6' : isCase6 ? 'COMPLETE CASE 5' : isCase5 ? 'COMPLETE CASE 4' : isCase4 ? 'COMPLETE CASE 3' : 'COMPLETE CASE 2'}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Bottom Scene Bar Overlay */}
                        <div className="absolute bottom-2 left-2 right-2 sm:bottom-2.5 sm:left-2.5 sm:right-2.5 z-20 flex items-center justify-between pointer-events-auto">
                          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/90 border border-neutral-800 text-[10px] font-mono text-neutral-300">
                            <Eye className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="font-bold truncate max-w-[130px] sm:max-w-[180px]">
                              {caseItem.scene}
                            </span>
                          </div>

                          <span className="px-2 py-0.5 rounded bg-black/85 text-neutral-400 border border-neutral-800 text-[9px] font-mono shrink-0">
                            {caseItem.timeOfCrime?.split('(')[0]?.trim() || 'Night'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: flex-grow: 1 content area */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        {/* Top Header Metadata Tags Bar with Prominent Case Numbering */}
                        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-2.5 sm:mb-3 pb-2.5 sm:pb-3 border-b border-neutral-800/80">
                          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                            {/* Large High-Contrast Case Badge */}
                            <div
                              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-mono font-black tracking-wider uppercase shadow-xl transition-[transform,border-color] duration-150 ${
                                useCase12Theme
                                  ? 'bg-gradient-to-r from-yellow-200 via-amber-100 to-yellow-300 text-neutral-950 border-2 border-white shadow-[0_0_24px_rgba(253,224,71,0.55)]'
                                  : useCase11Theme
                                  ? 'bg-gradient-to-r from-cyan-600 via-sky-500 to-cyan-700 text-black border-2 border-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.6)]'
                                  : useCase10Theme
                                  ? 'bg-gradient-to-r from-pink-600 via-fuchsia-500 to-pink-700 text-white border-2 border-pink-300 shadow-[0_0_20px_rgba(236,72,153,0.6)]'
                                  : useCase9Theme
                                  ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700 text-white border-2 border-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.6)]'
                                  : useCase8Theme
                                  ? 'bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700 text-white border-2 border-emerald-300 shadow-[0_0_20px_rgba(34,197,94,0.6)]'
                                  : useCase7Theme
                                  ? 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-700 text-white border-2 border-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.6)]'
                                  : useCase5Or6Theme
                                  ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-black border-2 border-yellow-200 shadow-[0_0_20px_rgba(245,158,11,0.6)]'
                                  : isLocked
                                  ? 'bg-neutral-900 text-amber-400 border-2 border-amber-600/70 shadow-[0_0_12px_rgba(217,119,6,0.3)]'
                                  : progress.status === 'solved'
                                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                                  : 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-2 border-red-400 shadow-[0_0_18px_rgba(220,38,38,0.5)]'
                              }`}
                            >
                              <span className="tracking-widest text-sm sm:text-base font-black">
                                {formattedCaseBadge}
                              </span>
                              <span className="text-[10px] sm:text-xs opacity-80 font-bold hidden xs:inline">
                                {isCase12 ? 'SPECIAL' : 'DOSSIER'}
                              </span>
                            </div>

                            {/* Clear Status Indicator alongside the Case Number */}
                            {isLocked ? (
                              <span className={`text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider ${useCase12Theme ? 'text-yellow-200 bg-amber-950/85 border-yellow-200/70 shadow-yellow-950/50' : useCase11Theme ? 'text-cyan-300 bg-cyan-950/80 border-cyan-500/60 shadow-cyan-950/50' : useCase10Theme ? 'text-pink-300 bg-pink-950/80 border-pink-500/60 shadow-pink-950/50' : useCase9Theme ? 'text-orange-300 bg-orange-950/80 border-orange-500/60 shadow-orange-950/50' : useCase8Theme ? 'text-emerald-300 bg-emerald-950/80 border-emerald-500/60 shadow-emerald-950/50' : useCase7Theme ? 'text-purple-300 bg-purple-950/80 border-purple-500/60 shadow-purple-950/50' : 'text-amber-400 bg-amber-950/80 border-amber-600/60'} px-2.5 py-1 sm:py-1.5 rounded-lg border flex items-center gap-1.5 shadow-sm`}>
                                <Lock className={`w-3.5 h-3.5 ${useCase12Theme ? 'text-yellow-200' : useCase11Theme ? 'text-cyan-400' : useCase10Theme ? 'text-pink-400' : useCase9Theme ? 'text-orange-400' : useCase8Theme ? 'text-emerald-400' : useCase7Theme ? 'text-purple-400' : 'text-amber-400'} shrink-0`} />
                                <span>{isCase12 ? 'LOCKED (SOLVE CASE 11)' : isCase11 ? 'LOCKED (SOLVE CASE 10)' : isCase10 ? 'LOCKED (SOLVE CASE 9)' : isCase9 ? 'LOCKED (SOLVE CASE 8)' : isCase8 ? 'LOCKED (SOLVE CASE 7)' : isCase7 ? 'LOCKED (SOLVE CASE 6)' : isCase6 ? 'LOCKED (SOLVE CASE 5)' : isCase5 ? 'LOCKED (SOLVE CASE 4)' : isCase4 ? 'LOCKED (SOLVE CASE 3)' : 'LOCKED (SOLVE CASE 2)'}</span>
                              </span>
                            ) : progress.status === 'in_progress' ? (
                              <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-white px-2.5 py-1 sm:py-1.5 rounded-lg bg-red-600 border border-red-400 flex items-center gap-1.5 shadow-md shadow-red-950/60 animate-pulse">
                                <Clock className="w-3.5 h-3.5 text-white shrink-0" />
                                <span>IN PROGRESS ({formatTime(progress.elapsedSeconds)})</span>
                              </span>
                            ) : progress.status === 'solved' ? (
                              <span className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-emerald-300 px-2.5 py-1 sm:py-1.5 rounded-lg bg-emerald-950/90 border border-emerald-500/80 flex items-center gap-1.5 shadow-sm">
                                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3] shrink-0" />
                                <span>SOLVED {progress.solveTimeSeconds ? `(${formatTime(progress.solveTimeSeconds)})` : ''}</span>
                              </span>
                            ) : (
                              <span className="text-[10px] sm:text-xs font-mono font-bold uppercase text-neutral-300 px-2.5 py-1 sm:py-1.5 rounded-lg bg-neutral-900 border border-neutral-700">
                                READY TO INVESTIGATE
                              </span>
                            )}

                            {/* Permanent Special Case Tag for Case 12 */}
                            {isCase12 && (
                              <span className={`relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider border ${
                                useCase12Theme
                                  ? 'bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 text-neutral-950 shadow-lg shadow-yellow-300/45 border-white'
                                  : 'bg-neutral-900 text-yellow-200 border-yellow-200/50'
                              }`}>
                                <Sparkles className={`w-3 h-3 ${useCase12Theme ? 'text-neutral-950 fill-neutral-950' : 'text-yellow-200'}`} />
                                <span>SPECIAL CASE</span>
                              </span>
                            )}

                            {/* Special NEW badges */}
                            {useCase11Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-600 text-black shadow-lg shadow-cyan-500/60 border border-cyan-200 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-black fill-black" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase10Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-pink-500 via-fuchsia-400 to-pink-600 text-white shadow-lg shadow-pink-500/60 border border-pink-300 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase9Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 text-white shadow-lg shadow-orange-500/60 border border-orange-300 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase8Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/60 border border-emerald-300 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase7Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-600 text-white shadow-lg shadow-purple-500/60 border border-purple-300 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-white fill-white" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase5Or6Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-black shadow-lg shadow-amber-500/60 border border-yellow-200 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-black fill-black" />
                                <span>NEW</span>
                              </span>
                            )}
                            {useCase4Theme && !isLocked && (
                              <span className="relative inline-flex items-center gap-1 px-2 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-red-600 via-rose-500 to-red-600 text-white shadow-md border border-red-400/80 animate-pulse motion-reduce:animate-none">
                                <Sparkles className="w-3 h-3 text-amber-300" />
                                <span>NEW CASE</span>
                              </span>
                            )}
                          </div>

                          <div className="hidden sm:flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono font-bold text-neutral-300">
                            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded text-neutral-300 bg-neutral-900 border border-neutral-800">
                              {caseItem.totalPages} PAGES
                            </span>
                            <span className="flex items-center gap-1 sm:gap-1.5 bg-neutral-950 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded border border-neutral-800">
                              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500" />
                              {caseItem.estimatedTime}
                            </span>
                            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-neutral-950 text-neutral-200 border border-neutral-800">
                              {caseItem.difficulty.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white font-display uppercase tracking-tight mb-1 sm:mb-1.5 leading-tight">
                          {caseItem.title}
                        </h2>

                        {/* Tagline + See Details button on same horizontal row */}
                        <div className="flex items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                          <p className="text-[11px] sm:text-sm font-bold text-red-500 uppercase tracking-wider sm:tracking-widest truncate flex-1">
                            {caseItem.tagline}
                          </p>
                          <button
                            id={`btn-landing-see-details-${caseItem.id}`}
                            type="button"
                            onClick={() => toggleDetails(caseItem.id)}
                            className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1 rounded-md text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider border transition-[transform,border-color,background-color,color] duration-150 cursor-pointer select-none touch-manipulation min-h-[36px] sm:min-h-0 active:scale-[0.98] shrink-0 ${
                              showDetails
                                ? 'bg-neutral-800 border-red-500 text-red-400 shadow-md ring-1 ring-red-500/50'
                                : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white hover:border-neutral-600'
                            }`}
                          >
                            <Info className="w-3.5 h-3.5 text-red-400 shrink-0" />
                            <span>{showDetails ? 'Hide' : 'See Details'}</span>
                            {showDetails ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        {/* Expandable Case Description & Briefing */}
                        {showDetails && (
                          <div
                            id={`featured-case-description-panel-${caseItem.id}`}
                            className="text-xs sm:text-sm text-neutral-200 leading-relaxed mb-3 sm:mb-4 bg-[#0a0a0a] p-3 sm:p-5 rounded-xl border border-neutral-800 animate-fade-in"
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest text-neutral-400 block">
                                OFFICIAL BRIEFING & ATMOSPHERE:
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleDetails(caseItem.id)}
                                className="text-[10px] font-mono font-bold uppercase text-neutral-500 hover:text-red-400 flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <span>Close</span>
                                <ChevronUp className="w-3 h-3" />
                              </button>
                            </div>
                            <p className="font-medium text-neutral-300 leading-relaxed text-xs sm:text-sm">
                              "{caseItem.briefing}"
                            </p>
                          </div>
                        )}

                        {/* Compact Row of 3 Stat Chips (Suspects, Clues, Time) */}
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 text-xs font-mono text-neutral-300 mb-3 sm:mb-4">
                          <div className="p-2 sm:p-3 rounded-lg bg-[#0e0e11] border border-neutral-800 text-center sm:text-left">
                            <span className="text-neutral-500 block uppercase font-bold text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest">
                              SUSPECTS
                            </span>
                            <span className="text-white font-black text-[11px] sm:text-sm truncate block mt-0.5">
                              {caseItem.suspects.length} Names
                            </span>
                          </div>
                          <div className="p-2 sm:p-3 rounded-lg bg-[#0e0e11] border border-neutral-800 text-center sm:text-left">
                            <span className="text-neutral-500 block uppercase font-bold text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest">
                              CLUES
                            </span>
                            <span className="text-white font-black text-[11px] sm:text-sm truncate block mt-0.5">
                              {caseItem.clues.length} Clues
                            </span>
                          </div>
                          <div className="p-2 sm:p-3 rounded-lg bg-[#0e0e11] border border-neutral-800 text-center sm:text-left">
                            <span className="text-neutral-500 block uppercase font-bold text-[8px] sm:text-[10px] tracking-wider sm:tracking-widest">
                              EST. TIME
                            </span>
                            <span className="text-white font-black text-[11px] sm:text-sm truncate block mt-0.5">
                              {caseItem.estimatedTime}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Row: Stat Summary Left + Full-Width Action Button */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-2.5 sm:pt-3 border-t border-neutral-800/80">
                        <div className="hidden sm:flex items-center gap-1.5 text-[10px] sm:text-xs font-mono uppercase font-bold text-neutral-400">
                          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
                          <span>
                            {caseItem.suspects.length} {isCase3 || isCase6 || isCase11 ? 'PASSENGERS' : isCase4 ? 'GUILD MEMBERS' : isCase8 ? 'TICKET HOLDERS' : isCase9 || isCase12 ? 'VISITORS' : isCase10 ? 'SPECTATORS' : 'GUESTS'} • {caseItem.clues.length} CLUES • {caseItem.totalPages} PAGES
                          </span>
                        </div>

                        {isLocked ? (
                          <button
                            id={`landing-solve-the-case-btn-${caseItem.id}`}
                            type="button"
                            onClick={() => setLockedModalCase(caseItem)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 bg-neutral-900 hover:bg-neutral-800 text-amber-400 font-black px-6 sm:px-8 py-3 rounded-xl text-xs sm:text-sm font-mono uppercase tracking-wider transition-[transform,border-color,background-color] duration-150 cursor-pointer border border-amber-600/50 hover:border-amber-500 shadow-md touch-manipulation min-h-[44px] active:scale-[0.98] shrink-0"
                          >
                            <Lock className="w-4 h-4 text-amber-400" />
                            <span>{isCase12 ? 'Locked • Solve Case 11 First' : isCase11 ? 'Locked • Solve Case 10 First' : isCase10 ? 'Locked • Solve Case 9 First' : isCase9 ? 'Locked • Solve Case 8 First' : isCase8 ? 'Locked • Solve Case 7 First' : isCase7 ? 'Locked • Solve Case 6 First' : isCase6 ? 'Locked • Solve Case 5 First' : isCase5 ? 'Locked • Solve Case 4 First' : isCase4 ? 'Locked • Solve Case 3 First' : 'Locked • Solve Case 2 First'}</span>
                          </button>
                        ) : progress.status === 'in_progress' ? (
                          <button
                            id={`landing-solve-the-case-btn-${caseItem.id}`}
                            type="button"
                            onClick={() => onSelectCase(caseItem)}
                            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 font-black px-6 sm:px-10 py-3 rounded-xl text-xs sm:text-base font-mono uppercase tracking-wider sm:tracking-widest transition-[transform,opacity,border-color] duration-150 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-[0.98] touch-manipulation min-h-[44px] shrink-0 ${
                              useCase12Theme
                                ? 'bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-300 hover:from-white hover:to-yellow-200 text-neutral-950 border border-white shadow-yellow-950/50'
                                : useCase11Theme
                                ? 'bg-gradient-to-r from-cyan-600 via-sky-600 to-cyan-700 hover:from-cyan-500 hover:to-sky-500 text-white border border-cyan-300 shadow-cyan-950/60'
                                : useCase10Theme
                                ? 'bg-gradient-to-r from-pink-600 via-fuchsia-600 to-pink-700 hover:from-pink-500 hover:to-fuchsia-500 text-white border border-pink-300 shadow-pink-950/60'
                                : useCase9Theme
                                ? 'bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 hover:from-orange-500 hover:to-amber-500 text-white border border-orange-300 shadow-orange-950/60'
                                : useCase8Theme
                                ? 'bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 hover:from-emerald-500 hover:to-green-500 text-white border border-emerald-300 shadow-emerald-950/60'
                                : useCase7Theme
                                ? 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-purple-700 hover:from-purple-500 hover:to-fuchsia-500 text-white border border-purple-300 shadow-purple-950/60'
                                : useCase5Or6Theme
                                ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-white border border-yellow-300 shadow-amber-950/60'
                                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/50 border border-red-400'
                            }`}
                          >
                            <ShieldAlert className={`w-4 h-4 sm:w-5 sm:h-5 ${useCase12Theme ? 'text-neutral-950' : 'text-white'} shrink-0`} />
                            <span>Resume {caseItem.code}</span>
                            <ArrowRight className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${useCase12Theme ? 'text-neutral-950' : 'text-white'} shrink-0`} />
                          </button>
                        ) : progress.status === 'solved' ? (
                          <button
                            id={`landing-solve-the-case-btn-${caseItem.id}`}
                            type="button"
                            onClick={() => onSelectCase(caseItem)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 bg-neutral-900 hover:bg-neutral-800 text-emerald-300 hover:text-white font-black px-6 sm:px-10 py-3 rounded-xl text-xs sm:text-base font-mono uppercase tracking-wider sm:tracking-widest transition-[transform,border-color,background-color,color] duration-150 cursor-pointer border border-emerald-600/60 hover:border-emerald-500 shadow-lg touch-manipulation min-h-[44px] active:scale-[0.98] shrink-0"
                          >
                            <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                            <span>Re-Examine {caseItem.code}</span>
                            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                          </button>
                        ) : (
                          <button
                            id={`landing-solve-the-case-btn-${caseItem.id}`}
                            type="button"
                            onClick={() => onSelectCase(caseItem)}
                            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 font-black px-6 sm:px-10 py-3 rounded-xl text-xs sm:text-base font-mono uppercase tracking-wider sm:tracking-widest transition-[transform,opacity,border-color] duration-150 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-[0.98] touch-manipulation min-h-[44px] shrink-0 ${
                              useCase12Theme
                                ? 'bg-gradient-to-r from-yellow-200 via-amber-100 to-yellow-300 hover:from-white hover:to-yellow-200 text-neutral-950 border border-white ring-2 ring-yellow-200/80 shadow-[0_0_28px_rgba(253,224,71,0.5)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase11Theme
                                ? 'bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-600 hover:from-cyan-400 hover:to-sky-300 text-black border border-cyan-200 ring-2 ring-cyan-400/70 shadow-[0_0_25px_rgba(6,182,212,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase10Theme
                                ? 'bg-gradient-to-r from-pink-600 via-fuchsia-500 to-pink-700 hover:from-pink-500 hover:to-fuchsia-400 text-white border border-pink-300 ring-2 ring-pink-400/70 shadow-[0_0_25px_rgba(236,72,153,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase9Theme
                                ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700 hover:from-orange-500 hover:to-amber-400 text-white border border-orange-300 ring-2 ring-orange-400/70 shadow-[0_0_25px_rgba(249,115,22,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase8Theme
                                ? 'bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-700 hover:from-emerald-500 hover:to-green-400 text-white border border-emerald-300 ring-2 ring-emerald-400/70 shadow-[0_0_25px_rgba(34,197,94,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase7Theme
                                ? 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-700 hover:from-purple-500 hover:to-fuchsia-400 text-white border border-purple-300 ring-2 ring-purple-400/70 shadow-[0_0_25px_rgba(168,85,247,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase5Theme
                                ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:from-amber-300 hover:to-yellow-200 text-black border border-yellow-200 ring-2 ring-amber-400/70 shadow-[0_0_25px_rgba(245,158,11,0.6)] animate-[pulse_3s_ease-in-out_infinite]'
                                : useCase4Theme
                                ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/50 border border-red-400 ring-2 ring-red-400/80 shadow-red-600/40 animate-[pulse_3s_ease-in-out_infinite] motion-reduce:animate-none'
                                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/50 border border-red-400'
                            }`}
                          >
                            <ShieldAlert className={`w-4 h-4 sm:w-5 sm:h-5 ${useCase5Theme || useCase11Theme || useCase12Theme ? 'text-black' : 'text-white'} shrink-0 ${useCase4Theme || useCase5Theme || useCase7Theme || useCase8Theme || useCase9Theme || useCase10Theme || useCase11Theme || useCase12Theme ? 'animate-bounce motion-reduce:animate-none' : ''}`} />
                            <span>{isCase12 ? 'Solve Special Case 12' : `Solve ${caseItem.code}`}</span>
                            <ArrowRight className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${useCase5Theme || useCase11Theme || useCase12Theme ? 'text-black' : 'text-white'} shrink-0`} />
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}

              {/* Quick Collapse Footer Button */}
              <div className="flex justify-center pt-2">
                <button
                  id="btn-collapse-cases-bottom"
                  type="button"
                  onClick={() => {
                    setIsCasesOpen(false);
                    const toggleBtn = document.getElementById('btn-toggle-cases-dropdown');
                    toggleBtn?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white font-mono font-black text-xs uppercase tracking-wider transition-[transform,border-color,background-color,color] duration-150 cursor-pointer active:scale-95 min-h-[44px]"
                >
                  <ChevronUp className="w-4 h-4" />
                  <span>Collapse Cases</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Locked Case Modal Alert */}
      {lockedModalCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="bg-neutral-900 border-2 border-amber-500/80 rounded-2xl max-w-md w-full p-6 shadow-2xl relative text-neutral-100">
            <div className="w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-600 flex items-center justify-center text-amber-400 mx-auto mb-4 shadow-xl">
              <Lock className="w-7 h-7" />
            </div>
            <div className="text-center space-y-2 mb-6">
              <span className="text-[10px] font-mono font-black uppercase tracking-widest text-amber-400 block">
                CLASSIFIED DOSSIER RESTRICTED
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display uppercase tracking-tight text-white">
                {lockedModalCase.title} is Locked
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-medium">
                {lockedModalCase.id === 'case-012' || lockedModalCase.id === 'case-12' ? (
                  <>
                    To unlock the New Year Special Edition and investigate the 2,280 visitors in Case 12: The Moth Room at Ashcombe Hall, you must first apprehend the culprit in <strong>Case 11: The Last Night on the Black Crow Express</strong>.
                  </>
                ) : lockedModalCase.id === 'case-011' || lockedModalCase.id === 'case-11' ? (
                  <>
                    To board the snowed-in Black Crow Express and investigate the 2,100 passengers in Case 11, you must first apprehend the culprit in <strong>Case 10: The Final Act of the Meridian Circus</strong>.
                  </>
                ) : lockedModalCase.id === 'case-010' || lockedModalCase.id === 'case-10' ? (
                  <>
                    To access the Meridian Circus big top and investigate the 2,100 ticket ledger spectators in Case 10, you must first apprehend the culprit in <strong>Case 9: The Lighthouse at Gannet Point</strong>.
                  </>
                ) : lockedModalCase.id === 'case-009' || lockedModalCase.id === 'case-9' ? (
                  <>
                    To access Gannet Point Lighthouse and investigate the 1,980 harbour register visitors in Case 9, you must first apprehend the culprit in <strong>Case 8: Curtain Call at the Hollowmere Opera</strong>.
                  </>
                ) : lockedModalCase.id === 'case-008' || lockedModalCase.id === 'case-8' ? (
                  <>
                    To access the Hollowmere Opera House and investigate the 1,860 ticket holders in Case 8, you must first apprehend the culprit in <strong>Case 7: The Avalanche at Kestrel Peak</strong>.
                  </>
                ) : lockedModalCase.id === 'case-007' || lockedModalCase.id === 'case-7' ? (
                  <>
                    To access the Kestrel Peak Observatory and the 1,800 names in the guest book in Case 7, you must first apprehend the culprit in <strong>Case 6: The Last Voyage of the Halcyon</strong>.
                  </>
                ) : lockedModalCase.id === 'case-006' || lockedModalCase.id === 'case-6' ? (
                  <>
                    To access the bridge and passenger manifest of the S.S. Halcyon in Case 6, you must first apprehend the culprit in <strong>Case 5: The Stopped Clocks of Ravenmoor</strong>.
                  </>
                ) : lockedModalCase.id === 'case-5' ? (
                  <>
                    To access the Ravenmoor Hotel clock room and investigate Lady Imogen’s murder in Case 5, you must first apprehend the culprit in <strong>Case 4: The Pendulum Over Blackwood Spire</strong>.
                  </>
                ) : lockedModalCase.id === 'case-4' ? (
                  <>
                    To access the Blackwood Spire clocktower vault and investigate Archibald’s sabotage in Case 4, you must first apprehend the culprit in <strong>Case 3: Jan Never Left the Station</strong>.
                  </>
                ) : (
                  <>
                    To access the 11:40 Hollow Wick train seating ledger and investigate Vaughan’s murder in Case 3, you must first apprehend the culprit in <strong>Case 2: The Solstice Masquerade</strong>.
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLockedModalCase(null)}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono font-bold text-xs uppercase tracking-wider transition-colors border border-neutral-700 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetCaseId =
                    lockedModalCase.id === 'case-012' || lockedModalCase.id === 'case-12'
                      ? 'case-011'
                      : lockedModalCase.id === 'case-011' || lockedModalCase.id === 'case-11'
                      ? 'case-010'
                      : lockedModalCase.id === 'case-010' || lockedModalCase.id === 'case-10'
                      ? 'case-009'
                      : lockedModalCase.id === 'case-009' || lockedModalCase.id === 'case-9'
                      ? 'case-008'
                      : lockedModalCase.id === 'case-008' || lockedModalCase.id === 'case-8'
                      ? 'case-007'
                      : lockedModalCase.id === 'case-007' || lockedModalCase.id === 'case-7'
                      ? 'case-006'
                      : lockedModalCase.id === 'case-006' || lockedModalCase.id === 'case-6'
                      ? 'case-5'
                      : lockedModalCase.id === 'case-5'
                      ? 'case-4'
                      : lockedModalCase.id === 'case-4'
                      ? 'case-3'
                      : 'case-2';
                  setLockedModalCase(null);
                  const targetCase = cases.find((c) => c.id === targetCaseId) || cases[0];
                  if (targetCase) onSelectCase(targetCase);
                }}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-colors shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Play {(lockedModalCase.id === 'case-012' || lockedModalCase.id === 'case-12') ? 'Case 11' : (lockedModalCase.id === 'case-011' || lockedModalCase.id === 'case-11') ? 'Case 10' : (lockedModalCase.id === 'case-010' || lockedModalCase.id === 'case-10') ? 'Case 9' : (lockedModalCase.id === 'case-009' || lockedModalCase.id === 'case-9') ? 'Case 8' : (lockedModalCase.id === 'case-008' || lockedModalCase.id === 'case-8') ? 'Case 7' : (lockedModalCase.id === 'case-007' || lockedModalCase.id === 'case-7') ? 'Case 6' : (lockedModalCase.id === 'case-006' || lockedModalCase.id === 'case-6') ? 'Case 5' : lockedModalCase.id === 'case-5' ? 'Case 4' : lockedModalCase.id === 'case-4' ? 'Case 3' : 'Case 2'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Red Bottom Accent Stripe */}
      <div className="w-full h-1.5 bg-red-600 shadow-sm shadow-red-600/50" />

      {/* Footer */}
      <footer className="border-t border-neutral-800 bg-[#060608] py-6 px-4 text-center font-mono text-xs text-neutral-500 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <InvestignitoLogo size={18} />
              <span className="font-bold text-neutral-400">INVESTIGNITO - Weekly Case Puzzles</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-xs">
              {ENABLE_ADD_TO_DEVICE && onAddToDevice && (
                <button
                  type="button"
                  onClick={onAddToDevice}
                  className="hidden sm:flex text-neutral-400 hover:text-white transition-colors cursor-pointer items-center gap-1.5"
                >
                  <Smartphone className="w-3.5 h-3.5 text-red-500" />
                  <span>Add to Device</span>
                </button>
              )}
              {onOpenSync && (
                <button
                  type="button"
                  onClick={onOpenSync}
                  className="text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  title="Backup or transfer case progress to another device"
                >
                  <FolderSync className="w-3.5 h-3.5 text-red-500" />
                  <span>Sync / Backup</span>
                </button>
              )}
              <a
                id="footer-subscription-link"
                href="https://account.trycorex.store/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
                title="Manage Detective Subscription"
              >
                <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
                <span>Manage Subscription</span>
              </a>
              <span className="text-[10px] sm:text-xs">&copy; 2025&ndash;2026 Investignito &bull; Corex Books. All Rights Reserved.</span>
            </div>
          </div>

          {onOpenLegal && (
            <div className="pt-3 border-t border-neutral-800/70 flex flex-col md:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] text-neutral-500">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('cookies')}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Cookie &amp; Cache Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('copyright')}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Copyrights &amp; DMCA
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('disclaimer')}
                  className="text-neutral-400 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Fiction Disclaimer
                </button>
              </div>
              <span className="text-[10px] text-neutral-500">
                All characters, names &amp; cases are purely fictional. Legal &amp; DMCA:{' '}
                <a
                  href="mailto:support@corexbooks.com"
                  className="text-neutral-400 hover:text-red-400 underline"
                >
                  support@corexbooks.com
                </a>
              </span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};

