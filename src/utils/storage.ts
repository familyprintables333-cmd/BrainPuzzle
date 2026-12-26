import { AppProgressState, DifficultyLevel, PuzzleCategory } from '../types/puzzle';

const STORAGE_KEY = 'brain_puzzle_progress_v3';
const LEGACY_STORAGE_KEY = 'brain_puzzle_progress_v2';
const COLOURING_ARTWORK_KEY = 'brain_puzzle_colouring_artwork_v1';

export const PUZZLES_PER_CATEGORY_BY_LEVEL: Record<DifficultyLevel, number> = {
  basic: 10,
  intermediate: 15,
  difficult: 20,
};
export const CATEGORY_TOTAL_PUZZLES = 45; // 10 Basic + 15 Intermediate + 20 Difficult
export const LEVEL_TOTAL_PUZZLES: Record<DifficultyLevel, number> = {
  basic: 140,        // 14 categories × 10
  intermediate: 210, // 14 categories × 15
  difficult: 280,    // 14 categories × 20
};
export const TOTAL_PUZZLES_ALL = 630; // 140 + 210 + 280

export function getPuzzlesPerCategoryForLevel(level: DifficultyLevel): number {
  return PUZZLES_PER_CATEGORY_BY_LEVEL[level];
}

const CATEGORY_SLUGS: Record<PuzzleCategory, string> = {
  Jigsaw: 'jigsaw',
  Memory: 'memory',
  'Spot the Difference': 'spot',
  Mazes: 'maze',
  Riddles: 'riddles',
  'Odd One Out': 'odd',
  'Shadow Match': 'shadow',
  Stories: 'story',
  Recognize: 'recognize',
  'English Fun': 'english',
  'Maths Fun': 'maths',
  'Colouring Fun': 'colouring',
  'Crossword Fun': 'crossword',
  'Shapes Match': 'shapes',
};

const DEFAULT_STATE: AppProgressState = {
  profile: null,
  entries: {},
  favourites: [],
  earnedRanks: [],
  earnedStickers: [],
  dailyCompletedDates: [],
  hintTokens: 5,
  settings: {
    soundEnabled: true,
    voiceEnabled: true,
  },
};

export function loadProgress(): AppProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as Partial<AppProgressState>;
        return {
          ...DEFAULT_STATE,
          profile: legacy.profile ?? null,
          settings: {
            soundEnabled: legacy.settings?.soundEnabled ?? true,
            voiceEnabled: legacy.settings?.voiceEnabled ?? true,
          },
        };
      }
      return DEFAULT_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      profile: parsed.profile ?? null,
      entries: parsed.entries ?? {},
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
      earnedRanks: Array.isArray(parsed.earnedRanks) ? parsed.earnedRanks : [],
      earnedStickers: Array.isArray(parsed.earnedStickers) ? parsed.earnedStickers.filter((x) => typeof x === 'string') : [],
      dailyCompletedDates: Array.isArray(parsed.dailyCompletedDates)
        ? parsed.dailyCompletedDates
        : [],
      hintTokens: typeof parsed.hintTokens === 'number' ? parsed.hintTokens : 5,
      settings: {
        soundEnabled: parsed.settings?.soundEnabled ?? true,
        voiceEnabled: parsed.settings?.voiceEnabled ?? true,
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: AppProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota full or disabled
  }
}

export function resetProgress(keepProfile = false): AppProgressState {
  const current = loadProgress();
  const fresh: AppProgressState = {
    profile: keepProfile ? current.profile : null,
    entries: {},
    favourites: [],
    earnedRanks: [],
    dailyCompletedDates: [],
    hintTokens: 5,
    settings: {
      soundEnabled: true,
      voiceEnabled: true,
    },
  };
  saveProgress(fresh);
  try { window.localStorage.removeItem(COLOURING_ARTWORK_KEY); } catch { /* ignore */ }
  return fresh;
}

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getSuggestedLevelForAge(age: number): DifficultyLevel {
  if (age <= 5) return 'basic';
  if (age <= 7) return 'intermediate';
  return 'difficult';
}

export function getTotalStars(state: AppProgressState): number {
  return Object.values(state.entries).reduce(
    (sum, entry) => sum + (entry.bestStars ?? 0),
    0
  );
}

export function getPuzzleStars(state: AppProgressState, puzzleId: string): number {
  return state.entries[puzzleId]?.bestStars ?? 0;
}

export function getCompletedCountForLevel(
  state: AppProgressState,
  level: DifficultyLevel
): number {
  return Object.values(state.entries).filter(
    (entry) => entry.level === level
  ).length;
}

export function getCategoryLevelCompletedCount(
  state: AppProgressState,
  category: PuzzleCategory,
  level: DifficultyLevel
): number {
  const slug = CATEGORY_SLUGS[category];
  return Object.values(state.entries).filter(
    (entry) =>
      entry.level === level &&
      entry.puzzleId.startsWith(`${slug}-${level}-`)
  ).length;
}

export function isCategoryLevelComplete(
  state: AppProgressState,
  category: PuzzleCategory,
  level: DifficultyLevel
): boolean {
  return getCategoryLevelCompletedCount(state, category, level) >= getPuzzlesPerCategoryForLevel(level);
}

export function isCategoryLevelUnlocked(
  state: AppProgressState,
  category: PuzzleCategory,
  level: DifficultyLevel
): boolean {
  if (level === 'basic') return true;
  if (level === 'intermediate') return isCategoryLevelComplete(state, category, 'basic');
  return isCategoryLevelComplete(state, category, 'intermediate');
}

export function getCategoryUnlockHint(level: DifficultyLevel): string {
  if (level === 'intermediate') return 'Complete Basic to unlock';
  if (level === 'difficult') return 'Complete Intermediate to unlock';
  return 'Open and ready to play';
}

export function getLevelAgeLabel(level: DifficultyLevel): string {
  if (level === 'basic') return 'Basic';
  if (level === 'intermediate') return 'Intermediate';
  return 'Difficult';
}

// Child's own coloured picture per colouring activity, kept on this device
// so a completed card shows their coloured version, not the blank outline.
export function getColouringArtwork(puzzleId: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COLOURING_ARTWORK_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, string>;
    return typeof map[puzzleId] === 'string' ? map[puzzleId] : null;
  } catch { return null; }
}

export function saveColouringArtwork(puzzleId: string, dataUrl: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(COLOURING_ARTWORK_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[puzzleId] = dataUrl;
    window.localStorage.setItem(COLOURING_ARTWORK_KEY, JSON.stringify(map));
  } catch { /* quota full: card simply keeps the outline */ }
}
