import React from 'react';
import { ArrowRight, Award, CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { DifficultyLevel, PuzzleCategory, RankBadgeItem, StickerItem } from '../types/puzzle';
import { RANK_BADGES } from '../data/puzzlesCatalog';
import { getPuzzlesPerCategoryForLevel } from '../utils/storage';

interface LevelCompletionModalProps {
  open: boolean;
  level: DifficultyLevel;
  category: PuzzleCategory;
  stars: number;
  unlockedSticker?: StickerItem | null;
  unlockedRank?: RankBadgeItem | null;
  onMoveToNextLevel?: () => void;
  onBackToCategories: () => void;
  onPlayAgain: () => void;
}

const LEVEL_DISPLAY_NAMES: Record<DifficultyLevel, string> = {
  basic: 'Basic',
  intermediate: 'Intermediate',
  difficult: 'Difficult',
};

export const LevelCompletionModal: React.FC<LevelCompletionModalProps> = ({
  open,
  level,
  category,
  stars,
  unlockedRank,
  onMoveToNextLevel,
  onBackToCategories,
  onPlayAgain,
}) => {
  if (!open) return null;

  const levelName = LEVEL_DISPLAY_NAMES[level];
  const nextLevelName = level === 'basic' ? 'Intermediate' : 'Difficult';
  const badge = RANK_BADGES.find((r) => r.level === level) ?? unlockedRank;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 text-center shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-amber-200/90 ring-8 ring-amber-100/60 my-auto animate-in fade-in zoom-in-95 duration-200 space-y-5">
        {/* Celebration Stars & Trophy Icon */}
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="scale-110 animate-bounce" style={{ animationDelay: `${(idx - 1) * 150}ms` }}>
              <Star className="w-10 h-10 fill-yellow-400 text-yellow-500 drop-shadow-md" />
            </div>
          ))}
        </div>

        <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-amber-300 to-yellow-400 text-slate-950 flex items-center justify-center shadow-md ring-4 ring-amber-100">
          <Award className="w-9 h-9" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/80">
            {category} · Level Finished!
          </span>
          <h2 className="font-display font-bold mt-2 text-2xl sm:text-3xl text-slate-900">
            You completed {levelName}!
          </h2>
          <p className="mt-1 text-sm sm:text-base font-semibold text-slate-600">
            {level === 'difficult'
              ? `Amazing job! You finished the entire ${category} category and earned top honors.`
              : `Wonderful thinking! You solved all ${getPuzzlesPerCategoryForLevel(level)} puzzles in ${levelName} and unlocked ${nextLevelName}.`}
          </p>
        </div>

        {badge && (
          <div className={`rounded-2xl ${badge.accentBg} border ${badge.accentBorder} p-4 flex items-center gap-3.5 text-left shadow-xs`}>
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-xs shrink-0 ring-1 ring-black/5">
              <Award className="w-7 h-7 text-amber-500 fill-amber-100" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-800">Badge Earned!</p>
              <p className="font-display font-bold text-base text-slate-950">{badge.title}</p>
              <p className="text-xs text-slate-600">{badge.subtitle}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          {level !== 'difficult' && onMoveToNextLevel ? (
            <button
              type="button"
              onClick={onMoveToNextLevel}
              className="btn-tactile w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(245,158,11,0.35)]"
            >
              <span>Move to {nextLevelName}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToCategories}
              className="btn-tactile w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.3)]"
            >
              <span>Back to Categories</span>
              <CheckCircle2 className="w-5 h-5" />
            </button>
          )}

          {level !== 'difficult' && (
            <button
              type="button"
              onClick={onBackToCategories}
              className="btn-tactile w-full min-h-[46px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center gap-2 border border-slate-200"
            >
              <span>Back to Categories</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPlayAgain}
            className="btn-tactile w-full min-h-[44px] rounded-2xl bg-transparent hover:bg-slate-50 text-slate-600 font-semibold text-xs flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay this level&apos;s puzzles</span>
          </button>
        </div>
      </div>
    </div>
  );
};
