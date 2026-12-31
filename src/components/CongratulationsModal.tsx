import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle, Clock, Lock, RotateCcw, MapPin, Calendar, Unlock, ArrowRight, Play, Sparkles } from 'lucide-react';
import { CaseData, CaseProgress } from '../types';
import { formatTime } from '../utils/storage';
import { CASE_OUTROS } from '../data/outros';

interface CongratulationsModalProps {
  isOpen: boolean;
  caseItem: CaseData;
  progress: CaseProgress;
  onClose: () => void;
  onGoToNextCase?: (caseId: string) => void;
  onReturnToArchive: () => void;
  onRestartCase?: () => void;
  onWatchEnding?: () => void;
}

export const CongratulationsModal: React.FC<CongratulationsModalProps> = ({
  isOpen,
  caseItem,
  progress,
  onClose,
  onGoToNextCase,
  onReturnToArchive,
  onRestartCase,
  onWatchEnding,
}) => {
  useEffect(() => {
    if (isOpen) {
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#ef4444', '#10b981', '#ffffff', '#f59e0b'],
        });
      } catch (e) {
        // ignore
      }

      const handleKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const solveTime = progress.solveTimeSeconds ?? progress.elapsedSeconds;
  const crossedCount = Object.values(progress.markings || {}).filter((m) => m === 'cross').length;
  const killerName = caseItem.solution?.killerName || 'Marcus';
  const killerPage = caseItem.solution?.killerPage || 4;
  const gridLocation = caseItem.solution?.gridLocation || 'Page 4, Column 2, Row 12';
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
  const hasOutro = Boolean(CASE_OUTROS[caseItem.id]);

  return (
    <div
      id="congratulations-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in"
    >
      <div className="bg-neutral-900 border-2 border-emerald-500 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden text-neutral-100 max-h-[90vh] overflow-y-auto">
        {/* Top Accent Line */}
        <div className={`absolute top-0 left-0 right-0 h-2 ${isCase12 ? 'bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400' : 'bg-emerald-500'}`} />

        {/* Icon & Title */}
        <div className="text-center mb-6">
          <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 shadow-xl ${isCase12 ? 'bg-gradient-to-br from-yellow-200 via-amber-300 to-yellow-500 text-neutral-950' : 'bg-emerald-600 text-white'}`}>
            {isCase12 ? <Sparkles className="w-8 h-8 animate-bounce" /> : <Trophy className="w-8 h-8 animate-bounce" />}
          </div>
          <span className={`text-xs font-mono font-black uppercase tracking-widest block mb-1 ${isCase12 ? 'text-yellow-200' : 'text-emerald-400'}`}>
            {isCase12
              ? 'NEW YEAR SPECIAL EDITION SOLVED • ALL CASES COMPLETE'
              : isCase11
              ? 'LEGENDARY INVESTIGATION SOLVED'
              : isCase10
              ? 'LEGENDARY INVESTIGATION SOLVED'
              : isCase9
              ? 'LEGENDARY INVESTIGATION SOLVED'
              : isCase8
              ? 'LEGENDARY INVESTIGATION SOLVED'
              : isCase7
              ? 'LEGENDARY INVESTIGATION SOLVED'
              : isCase6
              ? 'GRANDMASTER+ INVESTIGATION SOLVED'
              : isCase5
              ? 'GRANDMASTER INVESTIGATION SOLVED'
              : 'CASE CLOSED • CULPRIT APPREHENDED'}
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-display uppercase tracking-tight text-white break-words">
            Congratulations, Detective!
          </h2>
          <p className="text-sm font-bold text-neutral-300 mt-2">
            You successfully unmasked <span className="text-emerald-400 font-black uppercase">{killerName}</span> on Page {killerPage}!
          </p>
        </div>

        {/* Case 3 Unlock Banner for Case 2 completion */}
        {isCase2 && (
          <div className="bg-gradient-to-r from-emerald-950/90 to-neutral-950 border-2 border-emerald-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shrink-0">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-emerald-400 block">
                  NEW CASE FILE UNLOCKED
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 3: Jan Never Left the Station
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-3-btn"
                type="button"
                onClick={() => onGoToNextCase('case-3')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 3</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 4 Unlock Banner for Case 3 completion */}
        {isCase3 && (
          <div className="bg-gradient-to-r from-emerald-950/90 to-neutral-950 border-2 border-emerald-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shrink-0">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-emerald-400 block">
                  NEW CASE FILE UNLOCKED: Case 4
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 4: The Pendulum Over Blackwood Spire
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-4-btn"
                type="button"
                onClick={() => onGoToNextCase('case-4')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 4</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 5 Unlock Banner for Case 4 completion */}
        {isCase4 && (
          <div className="bg-gradient-to-r from-amber-950/90 via-neutral-950 to-neutral-950 border-2 border-amber-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500 flex items-center justify-center text-amber-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-amber-400 block">
                  GRANDMASTER CASE UNLOCKED: CASE 5
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 5: The Stopped Clocks of Ravenmoor
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-5-btn"
                type="button"
                onClick={() => onGoToNextCase('case-5')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 5</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 6 Unlock Banner for Case 5 completion */}
        {isCase5 && (
          <div className="bg-gradient-to-r from-amber-950/90 via-neutral-950 to-neutral-950 border-2 border-amber-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500 flex items-center justify-center text-amber-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-amber-400 block">
                  GRANDMASTER+ CASE UNLOCKED: CASE 6
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 6: The Last Voyage of the Halcyon
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-6-btn"
                type="button"
                onClick={() => onGoToNextCase('case-006')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 6</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 7 Unlock Banner for Case 6 completion */}
        {isCase6 && (
          <div className="bg-gradient-to-r from-purple-950/90 via-neutral-950 to-neutral-950 border-2 border-purple-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500 flex items-center justify-center text-purple-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-purple-400 block">
                  LEGENDARY CASE UNLOCKED: CASE 7
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 7: The Avalanche at Kestrel Peak
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-7-btn"
                type="button"
                onClick={() => onGoToNextCase('case-007')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 7</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 8 Unlock Banner for Case 7 completion */}
        {isCase7 && (
          <div className="bg-gradient-to-r from-emerald-950/90 via-neutral-950 to-neutral-950 border-2 border-emerald-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(34,197,94,0.35)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-emerald-400 block">
                  LEGENDARY CASE UNLOCKED: CASE 8
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 8: Curtain Call at the Hollowmere Opera
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-8-btn"
                type="button"
                onClick={() => onGoToNextCase('case-008')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 8</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 9 Unlock Banner for Case 8 completion */}
        {isCase8 && (
          <div className="bg-gradient-to-r from-orange-950/90 via-neutral-950 to-neutral-950 border-2 border-orange-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(249,115,22,0.35)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 border border-orange-500 flex items-center justify-center text-orange-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-orange-400 block">
                  LEGENDARY CASE UNLOCKED: CASE 9
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 9: The Lighthouse at Gannet Point
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-9-btn"
                type="button"
                onClick={() => onGoToNextCase('case-009')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 9</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 10 Unlock Banner for Case 9 completion */}
        {isCase9 && (
          <div className="bg-gradient-to-r from-pink-950/90 via-neutral-950 to-neutral-950 border-2 border-pink-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(236,72,153,0.35)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-pink-500/20 border border-pink-500 flex items-center justify-center text-pink-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-pink-400 block">
                  LEGENDARY CASE UNLOCKED: CASE 10
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 10: The Final Act of the Meridian Circus
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-10-btn"
                type="button"
                onClick={() => onGoToNextCase('case-010')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 10</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 11 Unlock Banner for Case 10 completion */}
        {isCase10 && (
          <div className="bg-gradient-to-r from-cyan-950/90 via-neutral-950 to-neutral-950 border-2 border-cyan-500/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_25px_rgba(6,182,212,0.35)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 border border-cyan-500 flex items-center justify-center text-cyan-400 shrink-0 shadow-lg">
                <Unlock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-cyan-400 block">
                  LEGENDARY CASE UNLOCKED: CASE 11
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 11: The Last Night on the Black Crow Express
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-11-btn"
                type="button"
                onClick={() => onGoToNextCase('case-011')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 11</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Case 12 New Year Special Edition Unlock Banner for Case 11 completion */}
        {isCase11 && (
          <div className="bg-gradient-to-r from-amber-950/95 via-neutral-950 to-yellow-950/80 border-2 border-yellow-200/80 p-4 rounded-xl mb-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_0_28px_rgba(253,224,71,0.3)]">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-lg bg-yellow-300/20 border border-yellow-200 flex items-center justify-center text-yellow-200 shrink-0 shadow-lg">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-yellow-200 block">
                  NEW YEAR SPECIAL EDITION UNLOCKED: CASE 12
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight">
                  Case 12: The Moth Room at Ashcombe Hall
                </h4>
              </div>
            </div>
            {onGoToNextCase && (
              <button
                id="modal-launch-case-12-btn"
                type="button"
                onClick={() => onGoToNextCase('case-012')}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-200 via-amber-200 to-yellow-400 hover:from-white hover:to-yellow-300 text-neutral-950 font-mono font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Launch Case 12</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Completion Metadata Badge */}
        {progress.solvedDateFormatted && (
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-mono text-neutral-400 bg-[#0a0a0a] py-1.5 px-3 rounded-lg border border-neutral-800">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Completed on {progress.solvedDateFormatted}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 bg-[#0a0a0a] p-4 rounded-xl border border-neutral-800 mb-6 text-center font-mono">
          <div>
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest block">TIME SPENT</span>
            <span className="text-base font-black text-white">{formatTime(solveTime)}</span>
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest block">RULED OUT</span>
            <span className="text-base font-black text-red-500">{crossedCount} SUSPECTS</span>
          </div>
          <div>
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest block">GRID SLOT</span>
            <span className="text-[11px] sm:text-xs font-black text-emerald-400 block break-words mt-0.5">
              R{caseItem.solution?.row}:C{caseItem.solution?.col} (P{caseItem.solution?.killerPage})
            </span>
          </div>
        </div>

        {/* Case Solution Brief */}
        <div className="bg-[#0a0a0a] p-4 sm:p-5 rounded-xl border border-neutral-800 mb-6 text-xs text-neutral-300 leading-relaxed font-medium space-y-2">
          <span className="font-mono text-[10px] uppercase font-black tracking-widest text-neutral-400 block mb-1">
            OFFICIAL CASE DEBRIEF & SCOTLAND YARD REPORT:
          </span>
          <p>"{caseItem.solutionBrief}"</p>
          <div className="pt-2 border-t border-neutral-800 flex items-center gap-1.5 text-neutral-400 text-[11px] font-mono">
            <MapPin className="w-3 h-3 text-red-500" />
            <span>Apprehended at: {gridLocation}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          {hasOutro && onWatchEnding && (
            <button
              id="modal-watch-ending-btn"
              type="button"
              onClick={onWatchEnding}
              className="w-full py-2.5 sm:py-3 px-4 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono uppercase tracking-widest font-black transition-colors border border-neutral-700 flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Play className="w-3.5 h-3.5 text-red-500 fill-current" />
              <span>Watch Ending</span>
            </button>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              id="modal-return-archive-btn"
              onClick={onReturnToArchive}
              className="w-full sm:w-1/2 py-3 px-4 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono uppercase tracking-widest font-black transition-colors border border-neutral-700"
            >
              Case Overview
            </button>
            <button
              id="modal-close-review-btn"
              onClick={onClose}
              className="w-full sm:w-1/2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono uppercase tracking-widest font-black transition-colors shadow-lg"
            >
              Review Evidence
            </button>
          </div>

          {onRestartCase && (
            <button
              id="modal-replay-case-btn"
              onClick={onRestartCase}
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-neutral-950 text-xs font-mono uppercase tracking-wider font-black transition-all flex items-center justify-center gap-2 border border-amber-200 cursor-pointer shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5 text-neutral-950 stroke-[2.5]" />
              <span>Restart & Play Again</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

