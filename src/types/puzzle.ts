export type DifficultyLevel = 'basic' | 'intermediate' | 'difficult';

export type PuzzleCategory =
  | 'Jigsaw'
  | 'Memory'
  | 'Spot the Difference'
  | 'Mazes'
  | 'Riddles'
  | 'Odd One Out'
  | 'Shadow Match'
  | 'Stories'
  | 'Recognize'
  | 'English Fun'
  | 'Maths Fun'
  | 'Colouring Fun'
  | 'Crossword Fun'
  | 'Shapes Match';

export type NavTab = 'home' | 'puzzles' | 'settings';

export type SecondaryPage = 'none' | 'parents' | 'about' | 'privacy';

export interface ChildProfile {
  name: string;
  age: number;
  avatarId: string;
}

export interface AvatarOption {
  id: string;
  label: string;
  gender: 'girl' | 'boy';
  image: string;
  bgTint: string;
}

export interface CategoryMeta {
  category: PuzzleCategory;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  themeColor: 'sky' | 'yellow' | 'green' | 'coral';
  offlineAlways: boolean;
}

export interface PuzzleItem {
  id: string;
  packIndex: number; // 1 to 10 (Basic), 15 (Intermediate), or 20 (Difficult)
  level: DifficultyLevel;
  title: string;
  subtitle: string;
  category: PuzzleCategory;
  themeColor: 'sky' | 'yellow' | 'green' | 'coral';
  coverIllustration: string;
  coverImage: string; // Unique high-class 3D scene image
  offlineAlways?: boolean;
  ageHint: string; // "Ages 4 to 5" | "Ages 6 to 7" | "Ages 8 to 10"
  variantSeed: number;
}

export interface StickerItem {
  id: string;
  name: string;
  sceneImage: string;
  requiredStars: number;
  color: string;
}

export interface RankBadgeItem {
  level: DifficultyLevel;
  id: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
}

export interface ProgressEntry {
  puzzleId: string;
  bestStars: number;
  level: DifficultyLevel;
  lastPlayedAt: number;
  timesPlayed: number;
}

export interface AppSettings {
  soundEnabled: boolean;
  voiceEnabled: boolean;
}

export interface AppProgressState {
  profile: ChildProfile | null;
  entries: Record<string, ProgressEntry>;
  favourites: string[];
  earnedRanks: DifficultyLevel[];
  dailyCompletedDates: string[];
  hintTokens: number;
  settings: AppSettings;
}
