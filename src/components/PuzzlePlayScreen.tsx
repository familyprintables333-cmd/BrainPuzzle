import React, { useMemo, useState } from 'react';
import { ArrowLeft, Gift, Heart, Lightbulb, Lock, Star, WifiOff } from 'lucide-react';
import {
  AppProgressState,
  DifficultyLevel,
  PuzzleItem,
  RankBadgeItem,
  StickerItem,
} from '../types/puzzle';
import { CATEGORY_CARDS, isPuzzleOfflineReady } from '../data/puzzlesCatalog';
import {
  getCategoryLevelCompletedCount,
  getCategoryUnlockHint,
  isCategoryLevelUnlocked,
  PUZZLES_PER_CATEGORY_LEVEL,
} from '../utils/storage';
import { OfflineNoticeCard } from './OfflineNoticeCard';
import { PuzzleVictoryModal } from './PuzzleVictoryModal';
import { LevelCompletionModal } from './LevelCompletionModal';
import { RewardedAdModal } from './FamilyBannerAd';
import { JigsawGame } from '../games/JigsawGame';
import { MemoryGame } from '../games/MemoryGame';
import { SpotDifferenceGame } from '../games/SpotDifferenceGame';
import { MazeGame } from '../games/MazeGame';
import { RiddlesGame } from '../games/RiddlesGame';
import { OddOneOutGame } from '../games/OddOneOutGame';
import { ShadowMatchGame } from '../games/ShadowMatchGame';
import { StoryBuilderGame } from '../games/StoryBuilderGame';
import { RecognizeGame } from '../games/RecognizeGame';
import { EnglishGame } from '../games/EnglishGame';
import { MathsGame } from '../games/MathsGame';
import { ColouringGame } from '../games/ColouringGame';
import { CrosswordGame } from '../games/CrosswordGame';
import { soundFX } from '../utils/sound';

interface PuzzlePlayScreenProps {
  puzzle: PuzzleItem;
  allPuzzles: PuzzleItem[];
  progress: AppProgressState;
  isFavourite: boolean;
  isOnline: boolean;
  hintTokens: number;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onBack: () => void;
  onSelectPuzzle: (puzzle: PuzzleItem) => void;
  onToggleFavourite: (id: string) => void;
  onConsumeHint: () => boolean;
  onAddHints: (count: number) => void;
  onRecordWin: (
    puzzleId: string,
    level: DifficultyLevel,
    stars: number
  ) => { sticker: StickerItem | null; rank: RankBadgeItem | null };
}

const LEVELS: { id: DifficultyLevel; label: string }[] = [
  { id: 'basic', label: 'Basic' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'difficult', label: 'Difficult' },
];

const CATEGORY_TITLES: Record<string, string> = Object.fromEntries(
  CATEGORY_CARDS.map((c) => [c.category, c.title])
);

export const PuzzlePlayScreen: React.FC<PuzzlePlayScreenProps> = ({
  puzzle,
  allPuzzles,
  progress,
  isFavourite,
  isOnline,
  hintTokens,
  soundEnabled,
  voiceEnabled,
  onBack,
  onSelectPuzzle,
  onToggleFavourite,
  onConsumeHint,
  onAddHints,
  onRecordWin,
}) => {
  const [gameKey, setGameKey] = useState(0);
  const [victoryData, setVictoryData] = useState<{
    stars: number;
    sticker: StickerItem | null;
    rank: RankBadgeItem | null;
    isLevelFinished?: boolean;
  } | null>(null);
  const [showHintsAdModal, setShowHintsAdModal] = useState(false);
  const [noHintsNotice, setNoHintsNotice] = useState(false);

  const level = puzzle.level;
  const canPlayOffline = isPuzzleOfflineReady(puzzle);
  const blockedOffline = !isOnline && !canPlayOffline;
  const levelUnlocked = isCategoryLevelUnlocked(progress, puzzle.category, level);
  const categoryTitle = CATEGORY_TITLES[puzzle.category] ?? puzzle.category;

  const nextPuzzleTarget = useMemo<{ puzzle: PuzzleItem; label: string } | null>(() => {
    const nextIdx = puzzle.packIndex + 1;
    if (nextIdx <= PUZZLES_PER_CATEGORY_LEVEL) {
      const sameLevelNext = allPuzzles.find(
        (p) =>
          p.category === puzzle.category &&
          p.level === puzzle.level &&
          p.packIndex === nextIdx
      );
      if (sameLevelNext) {
        return { puzzle: sameLevelNext, label: 'Next Puzzle' };
      }
    }

    const nextLevel: DifficultyLevel | null =
      puzzle.level === 'basic'
        ? 'intermediate'
        : puzzle.level === 'intermediate'
        ? 'difficult'
        : null;

    if (nextLevel && isCategoryLevelUnlocked(progress, puzzle.category, nextLevel)) {
      const nextLevelFirst = allPuzzles.find(
        (p) =>
          p.category === puzzle.category &&
          p.level === nextLevel &&
          p.packIndex === 1
      );
      if (nextLevelFirst) {
        const nextLevelLabel = nextLevel === 'intermediate' ? 'Intermediate' : 'Difficult';
        return { puzzle: nextLevelFirst, label: `Play ${nextLevelLabel}` };
      }
    }

    return null;
  }, [allPuzzles, progress, puzzle.category, puzzle.level, puzzle.packIndex]);

  const handleSwitchLevel = (targetLevel: DifficultyLevel) => {
    if (targetLevel === puzzle.level) return;
    if (!isCategoryLevelUnlocked(progress, puzzle.category, targetLevel)) {
      return;
    }
    soundFX.tap(soundEnabled);
    const match = allPuzzles.find(
      (p) =>
        p.category === puzzle.category &&
        p.level === targetLevel &&
        p.packIndex === puzzle.packIndex
    );
    if (match) {
      setVictoryData(null);
      onSelectPuzzle(match);
    }
  };

  const handleUseHint = () => {
    if (hintTokens > 0) {
      setNoHintsNotice(false);
      return onConsumeHint();
    }
    setNoHintsNotice(true);
    if (isOnline) {
      setShowHintsAdModal(true);
    }
    return false;
  };

  const handleGameComplete = (stars: number) => {
    const prevCount = getCategoryLevelCompletedCount(progress, puzzle.category, level);
    const { sticker, rank } = onRecordWin(puzzle.id, level, stars);

    const tempProgress = {
      ...progress,
      entries: {
        ...progress.entries,
        [puzzle.id]: {
          puzzleId: puzzle.id,
          bestStars: Math.max(progress.entries[puzzle.id]?.bestStars ?? 0, stars),
          level,
          lastPlayedAt: Date.now(),
          timesPlayed: 1,
        },
      },
    };
    const newCount = getCategoryLevelCompletedCount(tempProgress, puzzle.category, level);
    const isLevelFinished = prevCount < PUZZLES_PER_CATEGORY_LEVEL && newCount >= PUZZLES_PER_CATEGORY_LEVEL;

    setVictoryData({ stars, sticker, rank, isLevelFinished });
  };

  const renderGame = () => {
    const key = `${puzzle.id}-${level}-${gameKey}`;
    switch (puzzle.category) {
      case 'Jigsaw':
        return (
          <JigsawGame
            key={key}
            imageSrc={puzzle.coverImage}
            title={puzzle.title}
            level={level}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Memory':
        return (
          <MemoryGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Spot the Difference':
        return (
          <SpotDifferenceGame
            key={key}
            puzzleId={puzzle.id}
            imageSrc={puzzle.coverImage}
            variantSeed={puzzle.variantSeed}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Mazes':
        return (
          <MazeGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Riddles':
        return (
          <RiddlesGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Odd One Out':
        return (
          <OddOneOutGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Shadow Match':
        return (
          <ShadowMatchGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Stories':
        return (
          <StoryBuilderGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
          />
        );
      case 'English Fun':
        return (
          <EnglishGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Maths Fun':
        return (
          <MathsGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Colouring Fun':
        return (
          <ColouringGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Crossword Fun':
        return (
          <CrosswordGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
            onUseHint={handleUseHint}
          />
        );
      case 'Recognize':
      default:
        return (
          <RecognizeGame
            key={key}
            puzzleId={puzzle.id}
            variantSeed={puzzle.variantSeed}
            level={level}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onComplete={handleGameComplete}
          />
        );
    }
  };

  const levelDisplayTitle =
    level === 'basic' ? 'Basic' : level === 'intermediate' ? 'Intermediate' : 'Difficult';

  return (
    <div className="space-y-4 pb-6">
      {/* Top Bar with elevated controls */}
      <div className="card-depth bg-white/90 backdrop-blur-md rounded-3xl border border-sky-100 p-3 sm:p-3.5 flex items-center justify-between gap-2 shadow-xs">
        <button
          type="button"
          onClick={() => {
            soundFX.tap(soundEnabled);
            onBack();
          }}
          className="btn-tactile min-h-[44px] px-3.5 sm:px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-50 hover:border-sky-300 shadow-xs whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 text-sky-600" />
          <span>Back</span>
        </button>

        <div className="min-w-0 text-center flex-1 px-2">
          <h1 className="font-display font-bold text-base sm:text-xl text-slate-900 truncate">
            {puzzle.title}
          </h1>
          <p className="text-xs font-semibold text-sky-700 truncate">
            Puzzle {puzzle.packIndex} of {PUZZLES_PER_CATEGORY_LEVEL} · {categoryTitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="min-h-[44px] px-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-100 border border-amber-300/80 text-amber-950 font-display font-bold text-sm flex items-center gap-1.5 shadow-xs tabular-nums">
            <Lightbulb className="w-4 h-4 text-amber-600 fill-amber-300" />
            <span>{hintTokens}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.tap(soundEnabled);
              onToggleFavourite(puzzle.id);
            }}
            aria-label="Toggle favourite"
            className="btn-tactile min-h-[44px] min-w-[44px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center hover:bg-rose-50 hover:border-rose-300 shadow-xs transition-colors"
          >
            <Heart
              className={`w-5 h-5 transition-transform ${
                isFavourite
                  ? 'fill-rose-500 text-rose-500 scale-110'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Sleek Segmented Three-Level Selector */}
      <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
        {LEVELS.map((lvl) => {
          const active = level === lvl.id;
          const unlocked = isCategoryLevelUnlocked(progress, puzzle.category, lvl.id);
          const offlineReady = puzzle.offlineAlways || lvl.id === 'basic';

          return (
            <button
              key={lvl.id}
              type="button"
              disabled={!unlocked}
              onClick={() => handleSwitchLevel(lvl.id)}
              title={!unlocked ? getCategoryUnlockHint(lvl.id) : undefined}
              className={`btn-tactile min-h-[50px] rounded-xl px-2 py-1.5 flex flex-col items-center justify-center transition-all ${
                active
                  ? 'bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-bold shadow-sm'
                  : unlocked
                  ? 'text-slate-700 hover:bg-sky-50/80 hover:text-sky-950 font-semibold'
                  : 'bg-slate-100/70 text-slate-400 opacity-60 cursor-not-allowed'
              }`}
            >
              <span className="text-xs sm:text-sm leading-tight text-center inline-flex items-center gap-1">
                {!unlocked && <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                <span>{lvl.label}</span>
              </span>
              <span className="text-[10px] sm:text-[11px] opacity-85 text-center leading-tight mt-0.5">
                {unlocked
                  ? (offlineReady ? 'Offline Ready' : 'Online')
                  : getCategoryUnlockHint(lvl.id)}
              </span>
            </button>
          );
        })}
      </div>

      {noHintsNotice && !isOnline && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm font-semibold text-amber-900 flex items-center gap-2 shadow-xs">
          <WifiOff className="w-4 h-4 shrink-0 text-amber-600" />
          <span>No hints left right now. Connect to the internet to watch a short ad for 1 hint!</span>
        </div>
      )}

      {/* Main Play Mat / Lock Guard / Offline Guard */}
      <div className="card-depth bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.08)]">
        {!levelUnlocked ? (
          <div className="text-center py-8 space-y-4">
            <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-br from-amber-100 to-yellow-100 text-amber-700 flex items-center justify-center shadow-sm border border-amber-200">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-slate-900">{levelDisplayTitle} Level Locked</h2>
              <p className="mt-1.5 text-sm font-semibold text-slate-600 max-w-sm mx-auto">
                {getCategoryUnlockHint(level)} in {categoryTitle}!
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSwitchLevel('basic')}
              className="btn-tactile min-h-[48px] px-6 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base inline-flex items-center gap-2 shadow-sm"
            >
              <span>Play Basic Level</span>
            </button>
          </div>
        ) : blockedOffline ? (
          <OfflineNoticeCard
            title={`${levelDisplayTitle} Level Needs Internet`}
            description="Intermediate and Difficult puzzles need an internet connection. Basic puzzles, Crossword Fun, Picture Story Builder, and Recognize & Name work offline anytime!"
            onSwitchToBasic={() => handleSwitchLevel('basic')}
            basicButtonLabel="Play Basic Offline"
          />
        ) : (
          renderGame()
        )}
      </div>

      {/* Optional Online Rewarded Ad for Free Hints */}
      {isOnline &&
        levelUnlocked &&
        !blockedOffline &&
        puzzle.category !== 'Stories' &&
        puzzle.category !== 'Recognize' && (
          <div className="card-depth flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-amber-50/90 via-yellow-50/80 to-amber-50/90 border border-amber-200/90 px-4 py-3 shadow-xs">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
              <div className="w-8 h-8 rounded-xl bg-amber-200/80 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 fill-amber-500 text-amber-600" />
              </div>
              <span>Need help? Watch a short ad to unlock 1 free hint!</span>
            </div>
            <button
              type="button"
              onClick={() => setShowHintsAdModal(true)}
              className="btn-tactile min-h-[40px] px-4 rounded-xl bg-yellow-300 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-yellow-200 shadow-xs"
            >
              <Gift className="w-4 h-4" />
              <span>Watch Ad (1 Hint)</span>
            </button>
          </div>
        )}

      <PuzzleVictoryModal
        open={victoryData !== null && !victoryData.isLevelFinished}
        stars={victoryData?.stars ?? 3}
        title="Awesome Job!"
        message={`You finished ${puzzle.title} (${levelDisplayTitle})!`}
        unlockedSticker={victoryData?.sticker}
        unlockedRank={victoryData?.rank}
        onPlayAgain={() => {
          setVictoryData(null);
          setGameKey((k) => k + 1);
        }}
        onNextPuzzle={
          nextPuzzleTarget
            ? () => {
                setVictoryData(null);
                onSelectPuzzle(nextPuzzleTarget.puzzle);
              }
            : undefined
        }
        nextPuzzleLabel={nextPuzzleTarget?.label}
        onBack={() => {
          setVictoryData(null);
          onBack();
        }}
      />

      <LevelCompletionModal
        open={victoryData !== null && Boolean(victoryData.isLevelFinished)}
        level={level}
        category={puzzle.category}
        stars={victoryData?.stars ?? 3}
        unlockedSticker={victoryData?.sticker}
        unlockedRank={victoryData?.rank}
        onMoveToNextLevel={() => {
          const nextLevel = level === 'basic' ? 'intermediate' : 'difficult';
          const nextFirst = allPuzzles.find(
            (p) => p.category === puzzle.category && p.level === nextLevel && p.packIndex === 1
          );
          if (nextFirst) {
            setVictoryData(null);
            onSelectPuzzle(nextFirst);
          } else {
            setVictoryData(null);
            onBack();
          }
        }}
        onBackToCategories={() => {
          setVictoryData(null);
          onBack();
        }}
        onPlayAgain={() => {
          setVictoryData(null);
          setGameKey((k) => k + 1);
        }}
      />

      <RewardedAdModal
        open={showHintsAdModal}
        rewardTitle="1 Free Hint"
        onComplete={() => {
          onAddHints(1);
          setNoHintsNotice(false);
          setShowHintsAdModal(false);
        }}
        onCancel={() => setShowHintsAdModal(false)}
      />
    </div>
  );
};
