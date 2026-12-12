import React from 'react';
import { ArrowLeft, ArrowRight, Award, RotateCcw, Star } from 'lucide-react';
import { RankBadgeItem, StickerItem } from '../types/puzzle';

interface PuzzleVictoryModalProps {
  open: boolean;
  stars: number;
  title: string;
  message: string;
  unlockedSticker?: StickerItem | null;
  unlockedRank?: RankBadgeItem | null;
  onPlayAgain: () => void;
  onNextPuzzle?: () => void;
  nextPuzzleLabel?: string;
  onBack: () => void;
}

export const PuzzleVictoryModal: React.FC<PuzzleVictoryModalProps> = ({
  open,
  stars,
  title,
  message,
  unlockedSticker,
  unlockedRank,
  onPlayAgain,
  onNextPuzzle,
  nextPuzzleLabel = 'Next Puzzle',
  onBack,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 sm:p-7 text-center shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-amber-200/90 ring-8 ring-amber-100/60 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Animated Celebration Stars */}
        <div className="flex items-center justify-center gap-2.5 pt-1">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`transition-all duration-300 ${
                idx <= stars ? 'scale-110 drop-shadow-[0_4px_12px_rgba(245,158,11,0.4)]' : 'scale-90 opacity-25'
              }`}
            >
              <Star
                className={`w-12 h-12 ${
                  idx <= stars
                    ? 'fill-yellow-400 text-yellow-500 animate-bounce'
                    : 'fill-slate-200 text-slate-300'
                }`}
                style={{ animationDelay: `${(idx - 1) * 150}ms`, animationIterationCount: 2 }}
              />
            </div>
          ))}
        </div>

        <h2 className="font-display font-bold mt-4 text-2xl sm:text-3xl text-slate-900 leading-tight">
          {title}
        </h2>
        <p className="mt-1.5 text-sm sm:text-base font-semibold text-slate-600 leading-snug">
          {message}
        </p>

        {unlockedRank && (
          <div
            className={`mt-4 rounded-2xl ${unlockedRank.accentBg} border ${unlockedRank.accentBorder} p-3.5 flex items-center gap-3 text-left shadow-sm`}
          >
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xs shrink-0 ring-1 ring-black/5">
              <Award className="w-7 h-7 text-amber-500 fill-amber-100" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-800 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>Level Complete! Rank Earned!</span>
              </p>
              <p className="font-display font-bold text-base text-slate-950">{unlockedRank.title}</p>
              <p className="text-xs font-semibold text-slate-600">Great thinking explorer!</p>
            </div>
          </div>
        )}

        {unlockedSticker && (
          <div className="mt-3.5 rounded-2xl bg-gradient-to-r from-sky-50 to-white border border-sky-200/80 p-3 flex items-center gap-3 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-white overflow-hidden flex items-center justify-center shadow-xs shrink-0 ring-1 ring-black/5">
              <img
                src={unlockedSticker.sceneImage}
                alt={unlockedSticker.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-sky-700 flex items-center gap-1">
                <Star className="w-3 h-3 fill-sky-400 text-sky-500" />
                <span>New 3D Sticker Unlocked!</span>
              </p>
              <p className="font-display font-bold text-base text-slate-900">{unlockedSticker.name}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5">
          {onNextPuzzle && (
            <button
              type="button"
              onClick={onNextPuzzle}
              className="btn-tactile w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(245,158,11,0.35)]"
            >
              <span>{nextPuzzleLabel}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={onPlayAgain}
            className="btn-tactile w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.3)]"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Play Again</span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="btn-tactile w-full min-h-[48px] rounded-2xl bg-slate-100 text-slate-800 font-bold text-base flex items-center justify-center gap-2 hover:bg-slate-200 border border-slate-200"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
            <span>Back to Category</span>
          </button>
        </div>
      </div>
    </div>
  );
};
