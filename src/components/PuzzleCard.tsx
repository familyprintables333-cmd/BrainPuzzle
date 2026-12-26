import React from 'react';
import { CheckCircle2, Globe, Lock, WifiOff } from 'lucide-react';
import { PuzzleItem } from '../types/puzzle';
import { CATEGORY_CARDS, isPuzzleOfflineReady } from '../data/puzzlesCatalog';
import { getColouringArtwork } from '../utils/storage';import { ShapesBanner3D } from './PremiumShapes3D';

interface PuzzleCardProps {
  puzzle: PuzzleItem;
  earnedStars: number;
  isOnline: boolean;
  isLocked?: boolean;
  lockReason?: string;
  onSelect: (puzzle: PuzzleItem) => void;
}

const CATEGORY_TITLES: Record<string, string> = Object.fromEntries(
  CATEGORY_CARDS.map((c) => [c.category, c.title])
);

export const PuzzleCard: React.FC<PuzzleCardProps> = ({
  puzzle,
  earnedStars,
  isOnline,
  isLocked = false,
  lockReason = 'Complete Basic to unlock',
  onSelect,
}) => {
  const offlineReady = isPuzzleOfflineReady(puzzle);
  const needsInternetNow = !isOnline && !offlineReady;
  const categoryLabel = CATEGORY_TITLES[puzzle.category] ?? puzzle.category;
  const isCompleted = earnedStars > 0;
  // Completed colouring shows the child's own coloured picture.
  const coverSrc =
    puzzle.category === 'Colouring Fun' && isCompleted
      ? getColouringArtwork(puzzle.id) ?? puzzle.coverImage
      : puzzle.coverImage; const shapesVariant = Number(puzzle.coverImage.match(/cover_shapes_(\d+)/)?.[1] ?? 1) - 1;

  return (
    <div
      className={`group relative rounded-3xl p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-200 ${
        isLocked
          ? 'bg-slate-50/90 border border-slate-200/90 opacity-90'
          : 'card-depth card-depth-hover'
      }`}
    >
      <button
        type="button"
        disabled={isLocked}
        onClick={() => {
          if (!isLocked) onSelect(puzzle);
        }}
        className={`text-left flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-sky-500 rounded-2xl ${
          isLocked ? 'cursor-not-allowed' : ''
        }`}
      >
        {/* 3D Image Artwork Frame */}
        <div
          className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden flex items-center justify-center border border-slate-100 shadow-inner ${
            puzzle.category === 'Colouring Fun' ? 'bg-white p-2.5' : 'bg-slate-50'
          }`}
        >
          {puzzle.category === 'Shapes Match' ? (<ShapesBanner3D variant={shapesVariant} className={`w-full h-full transition-transform duration-300 ${isLocked ? 'grayscale-[50%] brightness-75' : 'group-hover:scale-[1.04]'}`} />) : (<img
            src={coverSrc}
            alt={puzzle.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full transition-transform duration-300 ${
              puzzle.category === 'Colouring Fun' ? 'object-contain' : 'object-cover'
            } ${
              isLocked
                ? 'grayscale-[50%] brightness-75'
                : 'group-hover:scale-[1.04]'
            }`}
          />)}

          {/* Online tag only when internet is needed */}
          {!offlineReady && (
            <span className="absolute top-2.5 left-2.5 glass-pill px-2.5 py-1 text-[11px] font-bold rounded-xl shadow-xs inline-flex items-center gap-1 text-sky-700">
              <Globe className="w-3 h-3 text-sky-500" />
              <span>Online</span>
            </span>
          )}

          {/* Completed badge */}
          {isCompleted && !isLocked && (
            <span className="completed-badge absolute top-2.5 right-2.5 inline-flex items-center gap-1 overflow-hidden rounded-xl bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-md">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed</span>
            </span>
          )}

          {/* Locked Frost Overlay */}
          {isLocked && (
            <div className="absolute inset-0 backdrop-blur-[2px] bg-slate-950/40 flex items-center justify-center p-3">
              <div className="glass-pill rounded-2xl px-3.5 py-2.5 flex flex-col items-center gap-1 shadow-lg text-center max-w-[90%]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Level Locked</span>
                </div>
                <span className="text-[11px] font-semibold text-amber-900 leading-tight">
                  {lockReason}
                </span>
              </div>
            </div>
          )}

          {!isLocked && needsInternetNow && (
            <div className="absolute inset-0 backdrop-blur-xs bg-slate-950/40 flex items-center justify-center p-2">
              <div className="glass-pill px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-md text-xs font-bold text-slate-900">
                <WifiOff className="w-3.5 h-3.5 text-sky-600" />
                <span>Needs Internet</span>
              </div>
            </div>
          )}
        </div>

        {/* Title, Subtitle, and Clean Metadata */}
        <div className="mt-3.5 px-0.5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-display font-bold text-slate-900 leading-snug group-hover:text-sky-600 transition-colors line-clamp-1">
              {puzzle.title}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-snug line-clamp-1">
              {puzzle.subtitle}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-1.5 truncate">
              <span className="text-slate-700 font-bold">{categoryLabel}</span>
            </div>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <span className="text-amber-500 text-sm leading-none tracking-tight" aria-label="3 stars earned">★★★</span>
                <span className="text-emerald-500 text-sm font-black leading-none tracking-[-0.18em]" aria-label="Completed">✓✓</span>
              </span>
            ) : (
              <span className="text-[11px] text-slate-400 font-medium">Ready</span>
            )}
          </div>
        </div>
      </button>
    </div>
  );
};
