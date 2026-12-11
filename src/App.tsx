import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronRight,
  Globe,
  Heart,
  Home,
  Lock,
  Play,
  Puzzle,
  Search,
  Settings,
  Sparkles,
  Star,
  WifiOff,
  X,
} from 'lucide-react';
import {
  AppProgressState,
  CategoryMeta,
  ChildProfile,
  DifficultyLevel,
  NavTab,
  PuzzleCategory,
  PuzzleItem,
  RankBadgeItem,
  SecondaryPage,
  StickerItem,
} from './types/puzzle';
import {
  BASIC_CATALOG,
  CATEGORY_CARDS,
  DIFFICULT_CATALOG_FALLBACK,
  INTERMEDIATE_CATALOG_FALLBACK,
  MASCOT_IMAGE,
  RANK_BADGES,
  STICKER_REWARDS,
} from './data/puzzlesCatalog';
import { getAvatarById } from './data/avatars';
import {
  getCategoryLevelCompletedCount,
  getCategoryUnlockHint,
  getCompletedCountForLevel,
  getLevelAgeLabel,
  getPuzzleStars,
  getSuggestedLevelForAge,
  getTodayKey,
  getTotalStars,
  isCategoryLevelUnlocked,
  loadProgress,
  PUZZLES_PER_CATEGORY_LEVEL,
  resetProgress,
  saveProgress,
  TOTAL_PER_LEVEL,
} from './utils/storage';
import { soundFX } from './utils/sound';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { PuzzleCard } from './components/PuzzleCard';
import { PuzzlePlayScreen } from './components/PuzzlePlayScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { ParentsArea } from './components/ParentsArea';
import { AboutPage, PrivacyPolicyPage } from './components/AboutPrivacyPages';
import { FamilyBannerAd, AppOpenAd } from './components/FamilyBannerAd';
import { OfflineNoticeCard } from './components/OfflineNoticeCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ProfileSetupModal } from './components/ProfileSetupModal';

const CATEGORY_THEME_STYLES: Record<
  CategoryMeta['themeColor'],
  { card: string; badge: string; accent: string }
> = {
  sky: {
    card: 'border-sky-200/80 hover:border-sky-400 hover:shadow-[0_12px_32px_-6px_rgba(56,189,248,0.22)]',
    badge: 'bg-sky-100/90 text-sky-950 border-sky-200/80',
    accent: 'from-sky-400 to-sky-500',
  },
  yellow: {
    card: 'border-amber-200/80 hover:border-amber-400 hover:shadow-[0_12px_32px_-6px_rgba(245,158,11,0.2)]',
    badge: 'bg-amber-100/90 text-amber-950 border-amber-200/80',
    accent: 'from-amber-400 to-yellow-400',
  },
  green: {
    card: 'border-emerald-200/80 hover:border-emerald-400 hover:shadow-[0_12px_32px_-6px_rgba(16,185,129,0.2)]',
    badge: 'bg-emerald-100/90 text-emerald-950 border-emerald-200/80',
    accent: 'from-emerald-400 to-teal-400',
  },
  coral: {
    card: 'border-rose-200/80 hover:border-rose-400 hover:shadow-[0_12px_32px_-6px_rgba(244,63,94,0.2)]',
    badge: 'bg-rose-100/90 text-rose-950 border-rose-200/80',
    accent: 'from-rose-400 to-rose-500',
  },
};

const LEVEL_DEFINITIONS: { id: DifficultyLevel; title: string; ageLabel: string }[] = [
  { id: 'basic', title: 'Basic', ageLabel: 'Ages 4 to 5' },
  { id: 'intermediate', title: 'Intermediate', ageLabel: 'Ages 6 to 7' },
  { id: 'difficult', title: 'Difficult', ageLabel: 'Ages 8 to 10' },
];

export default function App() {
  const isOnline = useOnlineStatus();
  const [progress, setProgress] = useState<AppProgressState>(() => loadProgress());
  const [showProfileModal, setShowProfileModal] = useState<boolean>(() => !loadProgress().profile);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [secondaryPage, setSecondaryPage] = useState<SecondaryPage>('none');
  const [selectedCategory, setSelectedCategory] = useState<PuzzleCategory | null>(null);
  const [activePuzzle, setActivePuzzle] = useState<PuzzleItem | null>(null);

  const [intermediateOnline, setIntermediateOnline] = useState<PuzzleItem[] | null>(null);
  const [difficultOnline, setDifficultOnline] = useState<PuzzleItem[] | null>(null);
  const [loadingOnlinePacks, setLoadingOnlinePacks] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Fetch Intermediate and Difficult puzzle metadata when online
  useEffect(() => {
    if (!isOnline) {
      setIntermediateOnline(null);
      setDifficultOnline(null);
      return;
    }

    let cancelled = false;
    setLoadingOnlinePacks(true);

    Promise.all([
      fetch('/data/puzzles-intermediate.json').then((res) => (res.ok ? res.json() : null)),
      fetch('/data/puzzles-difficult.json').then((res) => (res.ok ? res.json() : null)),
    ])
      .then(([interData, diffData]) => {
        if (cancelled) return;
        if (Array.isArray(interData) && interData.length > 0) {
          setIntermediateOnline(interData as PuzzleItem[]);
        }
        if (Array.isArray(diffData) && diffData.length > 0) {
          setDifficultOnline(diffData as PuzzleItem[]);
        }
      })
      .catch(() => {
        // Fallbacks remain active seamlessly
      })
      .finally(() => {
        if (!cancelled) setLoadingOnlinePacks(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOnline]);

  const intermediateCatalog = intermediateOnline ?? INTERMEDIATE_CATALOG_FALLBACK;
  const difficultCatalog = difficultOnline ?? DIFFICULT_CATALOG_FALLBACK;

  const allPuzzles = useMemo(
    () => [...BASIC_CATALOG, ...intermediateCatalog, ...difficultCatalog],
    [intermediateCatalog, difficultCatalog]
  );

  const totalStars = useMemo(() => getTotalStars(progress), [progress]);
  const soundEnabled = progress.settings.soundEnabled;
  const voiceEnabled = progress.settings.voiceEnabled;
  const childAvatar = getAvatarById(progress.profile?.avatarId);
  const suggestedLevel = getSuggestedLevelForAge(progress.profile?.age ?? 6);

  const highestRank = useMemo(() => {
    if (progress.earnedRanks.includes('difficult')) return RANK_BADGES[2];
    if (progress.earnedRanks.includes('intermediate')) return RANK_BADGES[1];
    if (progress.earnedRanks.includes('basic')) return RANK_BADGES[0];
    return null;
  }, [progress.earnedRanks]);

  const todayKey = getTodayKey();
  const dailyPuzzle = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < todayKey.length; i++) {
      hash = (hash * 31 + todayKey.charCodeAt(i)) >>> 0;
    }
    return BASIC_CATALOG[hash % BASIC_CATALOG.length];
  }, [todayKey]);
  const isDailySolvedToday = progress.dailyCompletedDates.includes(todayKey);

  const handleSaveProfile = (profile: ChildProfile) => {
    setProgress((prev) => ({
      ...prev,
      profile,
    }));
    setShowProfileModal(false);
  };

  const handleToggleFavourite = (id: string) => {
    soundFX.tap(soundEnabled);
    setProgress((prev) => {
      const exists = prev.favourites.includes(id);
      return {
        ...prev,
        favourites: exists
          ? prev.favourites.filter((f) => f !== id)
          : [...prev.favourites, id],
      };
    });
  };

  const handleOpenPuzzle = (puzzle: PuzzleItem) => {
    if (!isCategoryLevelUnlocked(progress, puzzle.category, puzzle.level)) {
      return;
    }
    soundFX.tap(soundEnabled);
    setActivePuzzle(puzzle);
  };

  const handleConsumeHint = (): boolean => {
    if (progress.hintTokens <= 0) return false;
    setProgress((prev) => ({
      ...prev,
      hintTokens: Math.max(0, prev.hintTokens - 1),
    }));
    return true;
  };

  const handleAddHints = (count: number) => {
    soundFX.success(soundEnabled);
    setProgress((prev) => ({
      ...prev,
      hintTokens: prev.hintTokens + count,
    }));
  };

  const handleRecordWin = (
    puzzleId: string,
    level: DifficultyLevel,
    stars: number
  ): { sticker: StickerItem | null; rank: RankBadgeItem | null } => {
    const prevStarsTotal = getTotalStars(progress);
    const existing = progress.entries[puzzleId] ?? {
      puzzleId,
      bestStars: 0,
      level,
      lastPlayedAt: Date.now(),
      timesPlayed: 0,
    };

    const updatedEntries = {
      ...progress.entries,
      [puzzleId]: {
        ...existing,
        bestStars: Math.max(existing.bestStars ?? 0, stars),
        level,
        lastPlayedAt: Date.now(),
        timesPlayed: (existing.timesPlayed ?? 0) + 1,
      },
    };

    const draftState: AppProgressState = {
      ...progress,
      entries: updatedEntries,
    };

    const completedForLevel = getCompletedCountForLevel(draftState, level);
    let newlyEarnedRank: RankBadgeItem | null = null;
    let nextEarnedRanks = draftState.earnedRanks;

    if (completedForLevel >= TOTAL_PER_LEVEL && !draftState.earnedRanks.includes(level)) {
      newlyEarnedRank = RANK_BADGES.find((r) => r.level === level) ?? null;
      nextEarnedRanks = [...draftState.earnedRanks, level];
      soundFX.win(soundEnabled);
    }

    const nextDailyDates =
      puzzleId === dailyPuzzle.id && !draftState.dailyCompletedDates.includes(todayKey)
        ? [...draftState.dailyCompletedDates, todayKey]
        : draftState.dailyCompletedDates;

    const finalState: AppProgressState = {
      ...draftState,
      earnedRanks: nextEarnedRanks,
      dailyCompletedDates: nextDailyDates,
    };

    setProgress(finalState);

    const newStarsTotal = getTotalStars(finalState);
    const newlyUnlockedSticker =
      STICKER_REWARDS.find(
        (st) => st.requiredStars > prevStarsTotal && st.requiredStars <= newStarsTotal
      ) ?? null;

    return { sticker: newlyUnlockedSticker, rank: newlyEarnedRank };
  };

  // Search puzzles by name across all 270 puzzles (respecting level locks)
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const categoryTitleByKey = Object.fromEntries(
      CATEGORY_CARDS.map((c) => [c.category, c.title.toLowerCase()])
    );
    return allPuzzles.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (categoryTitleByKey[p.category] ?? '').includes(q)
    );
  }, [allPuzzles, searchQuery]);

  const favouritePuzzles = useMemo(
    () => allPuzzles.filter((p) => progress.favourites.includes(p.id)),
    [allPuzzles, progress.favourites]
  );

  const renderPuzzleGrid = (items: PuzzleItem[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((puzzle) => {
        const unlocked = isCategoryLevelUnlocked(progress, puzzle.category, puzzle.level);
        return (
          <PuzzleCard
            key={puzzle.id}
            puzzle={puzzle}
            isFavourite={progress.favourites.includes(puzzle.id)}
            earnedStars={getPuzzleStars(progress, puzzle.id)}
            isOnline={isOnline}
            isLocked={!unlocked}
            lockReason={getCategoryUnlockHint(puzzle.level)}
            onToggleFavourite={handleToggleFavourite}
            onSelect={handleOpenPuzzle}
          />
        );
      })}
    </div>
  );

  const renderCategoryCardsGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {CATEGORY_CARDS.map((cat) => {
        const theme = CATEGORY_THEME_STYLES[cat.themeColor];
        const bDone = getCategoryLevelCompletedCount(progress, cat.category, 'basic');
        const iDone = getCategoryLevelCompletedCount(progress, cat.category, 'intermediate');
        const dDone = getCategoryLevelCompletedCount(progress, cat.category, 'difficult');
        const totalDone = bDone + iDone + dDone;
        const totalInCategory = PUZZLES_PER_CATEGORY_LEVEL * 3;
        const interUnlocked = isCategoryLevelUnlocked(progress, cat.category, 'intermediate');
        const diffUnlocked = isCategoryLevelUnlocked(progress, cat.category, 'difficult');
        const percentDone = Math.round((totalDone / totalInCategory) * 100);

        return (
          <button
            key={cat.category}
            type="button"
            onClick={() => {
              soundFX.tap(soundEnabled);
              setSelectedCategory(cat.category);
            }}
            className={`btn-tactile text-left rounded-3xl bg-white border ${theme.card} p-4 card-depth card-depth-hover transition-all duration-300 flex flex-col group relative overflow-hidden`}
          >
            {/* Top Image Frame with inner shadow and 3D artwork */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-black/5 shadow-inner">
              <img
                src={cat.image}
                alt={cat.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />

              {/* Status Badges Overlay */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
                <span
                  className={`glass-pill rounded-xl px-2.5 py-1 text-xs font-bold inline-flex items-center gap-1 ${
                    cat.offlineAlways
                      ? 'bg-emerald-500/90 text-white shadow-xs'
                      : 'bg-white/95 text-slate-900 shadow-xs'
                  }`}
                >
                  {cat.offlineAlways ? (
                    <span>Offline Ready</span>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-sky-500 fill-sky-200" />
                      <span>Basic Offline</span>
                    </>
                  )}
                </span>

                <span className="glass-pill rounded-xl px-2.5 py-1 text-xs font-bold bg-white/95 text-slate-900 shadow-xs tabular-nums">
                  {totalDone}/{totalInCategory}
                </span>
              </div>

              {/* Subtle Progress Bar along bottom of image */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/15">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-500"
                  style={{ width: `${percentDone}%` }}
                />
              </div>
            </div>

            {/* Category Meta & Sequential Level Indicators */}
            <div className="mt-3.5 px-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display font-bold text-xl text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                    {cat.title}
                  </h2>
                  <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:bg-sky-50 group-hover:border-sky-300 transition-colors">
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
                <p className="mt-1 text-sm text-slate-600 leading-snug">{cat.subtitle}</p>
              </div>

              {/* Sequential Level Status Chips */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 px-2.5 py-0.5 shadow-xs">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  Basic Open
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-0.5 border shadow-xs transition-colors ${
                    interUnlocked
                      ? 'bg-sky-50 border-sky-200/80 text-sky-800'
                      : 'bg-slate-100/90 border-slate-200/80 text-slate-500'
                  }`}
                >
                  {interUnlocked ? (
                    <Sparkles className="w-3 h-3 text-sky-600" />
                  ) : (
                    <Lock className="w-3 h-3 text-slate-400" />
                  )}
                  Intermediate
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-0.5 border shadow-xs transition-colors ${
                    diffUnlocked
                      ? 'bg-amber-50 border-amber-200/80 text-amber-800'
                      : 'bg-slate-100/90 border-slate-200/80 text-slate-500'
                  }`}
                >
                  {diffUnlocked ? (
                    <Sparkles className="w-3 h-3 text-amber-600" />
                  ) : (
                    <Lock className="w-3 h-3 text-slate-400" />
                  )}
                  Difficult
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderCategoryDetail = (category: PuzzleCategory) => {
    const meta = CATEGORY_CARDS.find((c) => c.category === category);
    if (!meta) return null;

    const bDone = getCategoryLevelCompletedCount(progress, category, 'basic');
    const iDone = getCategoryLevelCompletedCount(progress, category, 'intermediate');
    const dDone = getCategoryLevelCompletedCount(progress, category, 'difficult');
    const totalDone = bDone + iDone + dDone;
    const totalPuzzles = PUZZLES_PER_CATEGORY_LEVEL * 3;
    const completionPct = Math.round((totalDone / totalPuzzles) * 100);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.tap(soundEnabled);
              setSelectedCategory(null);
            }}
            className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm inline-flex items-center gap-2 hover:bg-sky-50 hover:border-sky-300 shadow-xs whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-sky-600" />
            <span>Back to Categories</span>
          </button>

          {loadingOnlinePacks && isOnline && (
            <span className="text-xs font-bold text-sky-800 bg-sky-50/90 px-3 py-1.5 rounded-xl border border-sky-200/80 shadow-xs">
              Syncing online levels...
            </span>
          )}
        </div>

        {/* Elevated Category Hero Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50/60 to-white border border-sky-200/80 p-5 sm:p-6 card-depth flex flex-col sm:flex-row items-center gap-5 relative overflow-hidden">
          <div className="relative w-full sm:w-44 h-40 sm:h-36 rounded-2xl overflow-hidden ring-4 ring-white shadow-md shrink-0 bg-slate-100">
            <img
              src={meta.image}
              alt={meta.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span
                className={`rounded-xl px-3 py-1 text-xs font-bold inline-flex items-center gap-1 shadow-xs ${
                  meta.offlineAlways
                    ? 'bg-emerald-500 text-white'
                    : 'bg-sky-100 text-sky-900 border border-sky-200/80'
                }`}
              >
                {meta.offlineAlways ? 'All Levels Offline' : 'Basic Offline · Higher Levels Online'}
              </span>
              <span className="rounded-xl bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-800 tabular-nums shadow-xs">
                {totalDone} / {totalPuzzles} Solved ({completionPct}%)
              </span>
            </div>

            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              {meta.title}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-xl">{meta.subtitle}</p>

            {/* Overall Category Progress Bar */}
            <div className="mt-4 max-w-md mx-auto sm:mx-0">
              <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden border border-slate-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-400 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sequential Levels: Basic -> Intermediate -> Difficult */}
        <div className="space-y-6">
          {LEVEL_DEFINITIONS.map((lvlDef) => {
            const levelPuzzles = allPuzzles.filter(
              (p) => p.category === category && p.level === lvlDef.id
            );
            const doneCount = getCategoryLevelCompletedCount(progress, category, lvlDef.id);
            const unlocked = isCategoryLevelUnlocked(progress, category, lvlDef.id);
            const complete = doneCount >= PUZZLES_PER_CATEGORY_LEVEL;
            const isSuggested = suggestedLevel === lvlDef.id;
            const unlockHint = getCategoryUnlockHint(lvlDef.id);
            const needsInternet = !isOnline && lvlDef.id !== 'basic' && !meta.offlineAlways;

            return (
              <section
                key={lvlDef.id}
                className={`rounded-3xl border p-5 sm:p-6 space-y-5 transition-all ${
                  unlocked
                    ? complete
                      ? 'card-depth bg-gradient-to-br from-white via-emerald-50/30 to-white border-emerald-300/80'
                      : 'card-depth bg-white border-slate-200/80'
                    : 'bg-slate-50/80 border-slate-200/70 opacity-90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform ${
                        complete
                          ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-emerald-200'
                          : unlocked
                          ? 'bg-gradient-to-br from-sky-400 to-sky-500 text-slate-950 shadow-sky-200'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {complete ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : unlocked ? (
                        <Sparkles className="w-6 h-6 fill-sky-100" />
                      ) : (
                        <Lock className="w-6 h-6" />
                      )}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                          {lvlDef.title}
                        </h2>
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200/80 rounded-xl px-2.5 py-0.5 shadow-xs">
                          {lvlDef.ageLabel}
                        </span>
                        {isSuggested && (
                          <span className="text-xs font-bold text-amber-950 bg-gradient-to-r from-yellow-300 to-amber-300 rounded-xl px-2.5 py-0.5 shadow-xs">
                            Suggested for your age
                          </span>
                        )}
                      </div>

                      <p
                        className={`text-sm font-semibold mt-0.5 ${
                          complete
                            ? 'text-emerald-700'
                            : unlocked
                            ? 'text-sky-700'
                            : 'text-amber-800'
                        }`}
                      >
                        {complete
                          ? `Completed! All ${doneCount}/${PUZZLES_PER_CATEGORY_LEVEL} solved ★`
                          : unlocked
                          ? `Open & Playable · ${doneCount}/${PUZZLES_PER_CATEGORY_LEVEL} solved`
                          : unlockHint}
                      </p>
                    </div>
                  </div>

                  {!unlocked && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-300/80 text-amber-900 px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 shadow-xs">
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      <span>{unlockHint}</span>
                    </span>
                  )}
                </div>

                {unlocked && needsInternet && (
                  <OfflineNoticeCard
                    title={`${lvlDef.title} Level Needs Internet`}
                    description="Connect to the internet to play this level, or enjoy Basic puzzles offline anytime."
                  />
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {levelPuzzles.map((puzzle) => (
                    <PuzzleCard
                      key={puzzle.id}
                      puzzle={puzzle}
                      isFavourite={progress.favourites.includes(puzzle.id)}
                      earnedStars={getPuzzleStars(progress, puzzle.id)}
                      isOnline={isOnline}
                      isLocked={!unlocked}
                      lockReason={unlockHint}
                      onToggleFavourite={handleToggleFavourite}
                      onSelect={handleOpenPuzzle}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  };

  // Active Puzzle Play Screen
  if (activePuzzle) {
    return (
      <div className="min-h-screen app-bg-sky text-slate-900">
        <main className="max-w-3xl mx-auto px-4 pt-4 pb-8">
          <PuzzlePlayScreen
            puzzle={activePuzzle}
            allPuzzles={allPuzzles}
            progress={progress}
            isFavourite={progress.favourites.includes(activePuzzle.id)}
            isOnline={isOnline}
            hintTokens={progress.hintTokens}
            soundEnabled={soundEnabled}
            voiceEnabled={voiceEnabled}
            onBack={() => setActivePuzzle(null)}
            onSelectPuzzle={(next) => setActivePuzzle(next)}
            onToggleFavourite={handleToggleFavourite}
            onConsumeHint={handleConsumeHint}
            onAddHints={handleAddHints}
            onRecordWin={handleRecordWin}
          />
          <FamilyBannerAd isOnline={isOnline} />
        </main>
      </div>
    );
  }

  // Secondary Pages (Parents, About, Privacy)
  if (secondaryPage !== 'none') {
    return (
      <div className="min-h-screen app-bg-sky text-slate-900">
        <main className="max-w-3xl mx-auto px-4 pt-4 pb-10">
          {secondaryPage === 'parents' && (
            <ParentsArea
              progress={progress}
              onBack={() => setSecondaryPage('none')}
              onUpdateProfile={(profile) => {
                setProgress((prev) => ({ ...prev, profile }));
              }}
              onResetProgress={(keepProfile) => {
                const fresh = resetProgress(keepProfile);
                setProgress(fresh);
                if (!keepProfile) {
                  setShowProfileModal(true);
                }
              }}
            />
          )}
          {secondaryPage === 'about' && (
            <AboutPage onBack={() => setSecondaryPage('none')} />
          )}
          {secondaryPage === 'privacy' && (
            <PrivacyPolicyPage onBack={() => setSecondaryPage('none')} />
          )}
        </main>
      </div>
    );
  }

  const isSearchingHome = activeTab === 'home' && searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen app-bg-sky text-slate-900 pb-28 selection:bg-sky-200">
      <main className="max-w-6xl mx-auto px-4 pt-4">
        {/* Offline gentle notice bar */}
        {!isOnline && (
          <div className="mb-4 rounded-2xl bg-sky-50/90 border border-sky-200 px-4 py-2.5 flex items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-sky-900">
              <WifiOff className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Offline Mode · Basic puzzles, Picture Story Builder &amp; Recognize &amp; Name are ready!</span>
            </div>
          </div>
        )}

        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Playful Header + Child Greeting */}
            <header className="card-depth bg-white/90 backdrop-blur-md rounded-3xl border border-sky-100 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={MASCOT_IMAGE}
                  alt="Brain Puzzle mascot"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-sky-200/80 shadow-xs shrink-0 bg-white"
                />
                <div className="min-w-0">
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-tight truncate">
                    Brain Puzzle
                  </h1>
                  <p className="text-xs sm:text-sm font-bold text-sky-600">Play. Think. Grow.</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {progress.profile && (
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.tap(soundEnabled);
                      setShowProfileModal(true);
                    }}
                    className="btn-tactile min-h-[44px] pl-2 pr-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-2 hover:bg-sky-50"
                  >
                    <img
                      src={childAvatar.image}
                      alt={childAvatar.label}
                      className="w-8 h-8 rounded-xl object-cover ring-1 ring-sky-200 shadow-xs"
                    />
                    <span className="font-display font-bold text-sm text-slate-900 max-w-[120px] truncate">
                      Hi, {progress.profile.name}!
                    </span>
                  </button>
                )}

                <PWAInstallButton compact />

                <button
                  type="button"
                  onClick={() => {
                    soundFX.tap(soundEnabled);
                    setActiveTab('settings');
                  }}
                  aria-label="Stars, badges, and stickers"
                  className="btn-tactile min-h-[44px] px-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-100 border border-amber-300/80 text-amber-950 font-display font-bold text-sm flex items-center gap-1.5 shadow-[0_2px_8px_rgba(245,158,11,0.15)] tabular-nums"
                >
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
                  <span>{totalStars}</span>
                </button>
              </div>
            </header>

            {/* Category Detail View OR Main Categories Home */}
            {selectedCategory ? (
              renderCategoryDetail(selectedCategory)
            ) : (
              <>
                {/* Welcome Greeting & Current Rank Strip */}
                {progress.profile && (
                  <div className="card-depth bg-gradient-to-r from-white via-sky-50/50 to-white border border-sky-100 px-4 py-3.5 rounded-3xl flex flex-wrap items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={childAvatar.image}
                        alt={childAvatar.label}
                        className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white shadow-sm shrink-0"
                      />
                      <div>
                        <p className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
                          Hi, {progress.profile.name}! Pick a puzzle game to play!
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
                          Age {progress.profile.age} · Suggested:{' '}
                          <span className="font-bold text-sky-700">
                            {suggestedLevel === 'basic'
                              ? 'Basic'
                              : suggestedLevel === 'intermediate'
                              ? 'Intermediate'
                              : 'Difficult'}{' '}
                            ({getLevelAgeLabel(suggestedLevel)})
                          </span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundFX.tap(soundEnabled);
                        setActiveTab('settings');
                      }}
                      className="btn-tactile min-h-[40px] px-3.5 rounded-2xl bg-white border border-amber-200/80 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5 shadow-xs hover:bg-amber-50"
                    >
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>
                        {highestRank ? `Rank: ${highestRank.title}` : 'Next: Bronze Explorer'}
                      </span>
                    </button>
                  </div>
                )}

                {/* Search Bar for finding a puzzle by name */}
                <div className="relative group">
                  <Search className="w-5 h-5 text-sky-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors group-focus-within:text-sky-600" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find a puzzle by name..."
                    aria-label="Search puzzles by name"
                    className="w-full min-h-[52px] rounded-2xl bg-white border border-slate-200/90 pl-11 pr-11 text-base font-semibold text-slate-900 placeholder:text-slate-400 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.04)] focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {isSearchingHome ? (
                  <section className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">Search Results</h2>
                      <span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-xl shadow-xs tabular-nums">
                        {searchResults.length} {searchResults.length === 1 ? 'puzzle' : 'puzzles'}
                      </span>
                    </div>
                    {searchResults.length > 0 ? (
                      renderPuzzleGrid(searchResults)
                    ) : (
                      <div className="card-depth rounded-3xl bg-white border border-slate-200/80 p-8 text-center space-y-3">
                        <p className="font-display font-bold text-lg text-slate-900">No puzzles matched that name.</p>
                        <p className="text-sm text-slate-600">Try searching for animals, maze, fruits, or rhymes.</p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="btn-tactile min-h-[44px] px-5 rounded-2xl bg-sky-400 text-slate-950 font-bold text-sm shadow-xs"
                        >
                          Back to Categories
                        </button>
                      </div>
                    )}
                  </section>
                ) : (
                  <div className="space-y-6">
                    {/* Daily Puzzle Spotlight — Always Playable, Never Locked */}
                    <section
                      aria-label="Daily Puzzle"
                      className="card-depth rounded-3xl bg-gradient-to-br from-amber-50/90 via-white to-sky-50/90 border border-amber-200/90 p-5 sm:p-6 shadow-[0_12px_32px_-6px_rgba(245,158,11,0.15)] relative overflow-hidden"
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-5">
                        <div className="relative w-full sm:w-48 aspect-[4/3] rounded-2xl overflow-hidden ring-4 ring-white shadow-md shrink-0 bg-slate-100">
                          <img
                            src={dailyPuzzle.coverImage}
                            alt={dailyPuzzle.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 text-center sm:text-left min-w-0">
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-amber-950 px-3 py-1 text-xs font-bold shadow-xs">
                              <Sparkles className="w-3.5 h-3.5 fill-amber-950" />
                              <span>Daily Puzzle</span>
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold shadow-xs ${
                                isDailySolvedToday
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-white text-sky-900 border border-sky-200'
                              }`}
                            >
                              {isDailySolvedToday && <CheckCircle2 className="w-3.5 h-3.5" />}
                              <span>{isDailySolvedToday ? 'Completed Today' : 'Always Playable · Offline Ready'}</span>
                            </span>
                          </div>

                          <h2 className="font-display font-bold mt-2.5 text-2xl sm:text-3xl text-slate-900">
                            {dailyPuzzle.title}
                          </h2>
                          <p className="mt-1 text-sm text-slate-700">
                            {dailyPuzzle.subtitle} ·{' '}
                            <span className="font-semibold text-sky-700">
                              {CATEGORY_CARDS.find((c) => c.category === dailyPuzzle.category)?.title ??
                                dailyPuzzle.category}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenPuzzle(dailyPuzzle)}
                          className="btn-tactile min-h-[48px] px-6 rounded-2xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-slate-950 font-bold text-base shadow-[0_4px_14px_rgba(56,189,248,0.35)] inline-flex items-center gap-2 shrink-0"
                        >
                          <Play className="w-4 h-4 fill-slate-950" />
                          <span>{isDailySolvedToday ? 'Play Again' : 'Play Daily Puzzle'}</span>
                        </button>
                      </div>
                    </section>

                    <section aria-label="Puzzle Categories" className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="font-display font-bold text-2xl text-slate-900">
                            Puzzle Categories
                          </h2>
                          <p className="text-sm text-slate-600">
                            Choose any category to start Basic and unlock Intermediate &amp; Difficult.
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 bg-white border border-sky-200/80 rounded-xl px-3 py-1.5 shadow-xs">
                          <Globe className="w-3.5 h-3.5 text-sky-500" />
                          <span>9 Categories · 30 Puzzles Each</span>
                        </span>
                      </div>

                      {renderCategoryCardsGrid()}
                    </section>
                  </div>
                )}
              </>
            )}

            {/* Family-safe footer banner ad only (online only) */}
            <FamilyBannerAd isOnline={isOnline} />
          </div>
        )}

        {/* PUZZLES TAB */}
        {activeTab === 'puzzles' && (
          <div className="space-y-5">
            {selectedCategory ? (
              renderCategoryDetail(selectedCategory)
            ) : (
              <>
                <div>
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">All Puzzle Categories</h1>
                  <p className="text-sm text-slate-600">
                    Finish Basic in a category to unlock Intermediate, then finish Intermediate to unlock Difficult.
                  </p>
                </div>
                {renderCategoryCardsGrid()}
              </>
            )}

            <FamilyBannerAd isOnline={isOnline} />
          </div>
        )}

        {/* FAVOURITES TAB */}
        {activeTab === 'favourites' && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">My Favourites</h1>
              <p className="text-sm text-slate-600">
                Your saved puzzles ready to play anytime.
              </p>
            </div>

            {favouritePuzzles.length > 0 ? (
              renderPuzzleGrid(favouritePuzzles)
            ) : (
              <div className="card-depth rounded-3xl bg-white border border-rose-100 p-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto shadow-xs">
                  <Heart className="w-8 h-8 text-rose-500 fill-rose-100" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900">No Favourites Yet</h2>
                  <p className="mt-1 text-sm text-slate-600 max-w-sm mx-auto">
                    Tap the heart icon on any puzzle card to add it to your favourites list.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(null);
                    setActiveTab('home');
                  }}
                  className="btn-tactile min-h-[48px] px-6 rounded-2xl bg-sky-400 text-slate-950 font-bold shadow-xs hover:bg-sky-300"
                >
                  Explore Categories
                </button>
              </div>
            )}

            <FamilyBannerAd isOnline={isOnline} />
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <>
            <SettingsScreen
              progress={progress}
              isOnline={isOnline}
              onEditProfile={() => {
                soundFX.tap(soundEnabled);
                setShowProfileModal(true);
              }}
              onToggleSound={() =>
                setProgress((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled },
                }))
              }
              onToggleVoice={() =>
                setProgress((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, voiceEnabled: !prev.settings.voiceEnabled },
                }))
              }
              onNavigateSecondary={(page) => {
                soundFX.tap(soundEnabled);
                setSecondaryPage(page);
              }}
            />
            <FamilyBannerAd isOnline={isOnline} />
          </>
        )}
      </main>

      {/* Child First-Open / Edit Profile Modal */}
      <ProfileSetupModal
        open={showProfileModal}
        initialProfile={progress.profile}
        canClose={Boolean(progress.profile)}
        soundEnabled={soundEnabled}
        onSave={handleSaveProfile}
        onClose={() => setShowProfileModal(false)}
      />

      {/* Fixed Bottom Navigation Dock */}
      <nav
        aria-label="Main navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/92 backdrop-blur-xl border-t border-slate-200/80 shadow-[0_-8px_24px_-4px_rgba(56,189,248,0.08)] pb-safe"
      >
        <div className="max-w-xl mx-auto grid grid-cols-4 items-center h-16 px-3 gap-1">
          {(
            [
              { id: 'home', label: 'Home', Icon: Home },
              { id: 'puzzles', label: 'Puzzles', Icon: Puzzle },
              { id: 'favourites', label: 'Favourites', Icon: Heart },
              { id: 'settings', label: 'Settings', Icon: Settings },
            ] as { id: NavTab; label: string; Icon: typeof Home }[]
          ).map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  soundFX.tap(soundEnabled);
                  if (id === 'home') {
                    setSelectedCategory(null);
                    setSearchQuery('');
                  }
                  setActiveTab(id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`btn-tactile min-h-[48px] py-1 px-2 flex flex-col items-center justify-center rounded-2xl transition-all ${
                  active
                    ? 'text-sky-700 bg-sky-50/90 border border-sky-200/80 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50/80'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform ${active ? 'fill-sky-100 stroke-sky-600 scale-110' : ''}`}
                />
                <span className="mt-0.5 text-[11px] font-bold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      <AppOpenAd isOnline={isOnline} />
    </div>
  );
}
