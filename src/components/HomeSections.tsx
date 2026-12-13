import React from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Layers,
  LayoutGrid,
  Play,
  ShieldCheck,
  Star,
  Trophy,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { CATEGORY_CARDS, MASCOT_IMAGE } from '../data/puzzlesCatalog';
import {
  AvatarOption,
  ChildProfile,
  NavTab,
  PuzzleItem,
} from '../types/puzzle';
import { PWAInstallButton } from './PWAInstallButton';

const PuzzlePieceSvg: React.FC<{ color: string; className?: string }> = ({ color, className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 16C14 13.79 15.79 12 18 12H26C26 8.69 28.69 6 32 6C35.31 6 38 8.69 38 12H46C48.21 12 50 13.79 50 16V25C53.31 25 56 27.69 56 31C56 34.31 53.31 37 50 37V46C50 48.21 48.21 50 46 50H37C37 46.69 34.31 44 31 44C27.69 44 25 46.69 25 50H18C15.79 50 14 48.21 14 46V37C10.69 37 8 34.31 8 31C8 27.69 10.69 25 14 25V16Z"
      fill={color}
      stroke="#0F172A"
      strokeOpacity="0.16"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

interface HomeHeroProps {
  profile: ChildProfile | null;
  childAvatar: AvatarOption;
  totalStars: number;
  onStartPlaying: () => void;
  onOpenProfile: () => void;
  onOpenRewards: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  profile,
  childAvatar,
  totalStars,
  onStartPlaying,
  onOpenProfile,
  onOpenRewards,
}) => (
  <section
    aria-label="Welcome to Brain Puzzle"
    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] p-5 sm:p-8 lg:p-10 text-white shadow-[0_18px_40px_-10px_rgba(14,165,233,0.4)] border border-sky-300/60"
  >
    {/* Soft decorative sky clouds */}
    <svg
      viewBox="0 0 220 90"
      className="pointer-events-none absolute -top-4 -left-6 w-48 sm:w-64 opacity-25 text-white"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="55" cy="52" r="28" />
      <circle cx="95" cy="40" r="34" />
      <circle cx="140" cy="48" r="28" />
      <circle cx="176" cy="56" r="22" />
      <rect x="42" y="52" width="140" height="28" rx="14" />
    </svg>

    <svg
      viewBox="0 0 240 100"
      className="pointer-events-none absolute -bottom-5 right-6 w-56 sm:w-72 opacity-20 text-white"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="30" />
      <circle cx="105" cy="46" r="36" />
      <circle cx="152" cy="52" r="30" />
      <circle cx="190" cy="64" r="22" />
      <rect x="48" y="60" width="150" height="30" rx="15" />
    </svg>

    {/* Top Row Inside Hero: Brand Logo + Quick Stars & Avatar Controls */}
    <div className="relative z-10 flex items-center justify-between gap-3 pb-5 mb-5 border-b border-white/20">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src="/icon.svg"
          alt="Brain Puzzle logo"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl shadow-md ring-2 ring-white/85 bg-[#38BDF8] shrink-0"
        />
        <span className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight whitespace-nowrap truncate">
          Brain Puzzle
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <PWAInstallButton compact />

        {profile && (
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Edit profile for ${profile.name}`}
            className="btn-tactile min-h-[44px] min-w-[44px] p-1 rounded-2xl bg-white/95 border border-white shadow-xs flex items-center justify-center hover:bg-white"
          >
            <img
              src={childAvatar.image}
              alt={childAvatar.label}
              className="w-8 h-8 rounded-xl object-cover"
            />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenRewards}
          aria-label="Stars, badges, and stickers"
          className="btn-tactile min-h-[44px] px-3.5 rounded-2xl bg-white/95 border border-amber-200 text-amber-950 font-display font-bold text-sm flex items-center gap-1.5 shadow-sm tabular-nums hover:bg-white"
        >
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
          <span>{totalStars}</span>
        </button>
      </div>
    </div>

    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-7 lg:gap-10">
      {/* Left Hero Copy + Single Friendly Greeting + CTA */}
      <div className="flex-1 text-center md:text-left space-y-3.5">
        {profile && (
          <p className="text-sm sm:text-base font-bold text-yellow-200 tracking-wide">
            Hi, {profile.name}! Ready for a new puzzle?
          </p>
        )}

        <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] text-white leading-[1.08] tracking-tight text-balance drop-shadow-xs">
          Play. Think. Grow.
        </h1>

        <p className="text-sky-50 text-base sm:text-lg font-medium max-w-xl mx-auto md:mx-0 leading-relaxed">
          Fun puzzles that build bright minds — Maths, English, Colouring, Jigsaw, Memory, Mazes and more, all in one happy app.
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <button
            type="button"
            onClick={onStartPlaying}
            className="btn-tactile min-h-[54px] px-7 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-slate-950 font-display font-bold text-base sm:text-lg inline-flex items-center gap-2.5 shadow-[0_10px_24px_-4px_rgba(250,204,21,0.55)]"
          >
            <Play className="w-5 h-5 fill-slate-950 shrink-0" />
            <span>Start Playing</span>
          </button>
        </div>
      </div>

      {/* Right Mascot Visual with Colourful Puzzle Pieces */}
      <div className="relative shrink-0 py-2 px-3">
        <PuzzlePieceSvg
          color="#FACC15"
          className="w-12 h-12 sm:w-14 sm:h-14 absolute -top-2 -left-2 -rotate-12 drop-shadow-md z-20"
        />
        <PuzzlePieceSvg
          color="#4ADE80"
          className="w-11 h-11 sm:w-12 sm:h-12 absolute -top-1 -right-2 rotate-12 drop-shadow-md z-20"
        />
        <PuzzlePieceSvg
          color="#FF6B6B"
          className="w-11 h-11 sm:w-13 sm:h-13 absolute -bottom-2 -left-1 rotate-12 drop-shadow-md z-20"
        />
        <PuzzlePieceSvg
          color="#FFFFFF"
          className="w-10 h-10 sm:w-12 sm:h-12 absolute -bottom-1 -right-1 -rotate-12 drop-shadow-md z-20"
        />

        <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-56 lg:h-56 rounded-[28px] overflow-hidden ring-4 ring-white/95 shadow-[0_18px_36px_-8px_rgba(15,23,42,0.28)] bg-white">
          <img
            src={MASCOT_IMAGE}
            alt="Brain Puzzle mascot with puzzle pieces"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover select-none"
          />
        </div>
      </div>
    </div>
  </section>
);

interface PuzzlesDailyCardProps {
  dailyPuzzle: PuzzleItem;
  isDailySolvedToday: boolean;
  onPlayDaily: () => void;
}

export const PuzzlesDailyCard: React.FC<PuzzlesDailyCardProps> = ({
  dailyPuzzle,
  isDailySolvedToday,
  onPlayDaily,
}) => {
  const dailyCategoryTitle =
    CATEGORY_CARDS.find((c) => c.category === dailyPuzzle.category)?.title ?? dailyPuzzle.category;

  return (
    <section
      aria-label="Daily Puzzle"
      className="card-depth rounded-3xl bg-gradient-to-r from-amber-50/90 via-white to-sky-50/70 border border-amber-200/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-amber-200/80 shadow-xs shrink-0 ${
            dailyPuzzle.category === 'Colouring Fun' ? 'bg-white p-1.5' : 'bg-slate-100'
          }`}
        >
          <img
            src={dailyPuzzle.coverImage}
            alt={dailyPuzzle.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full ${
              dailyPuzzle.category === 'Colouring Fun' ? 'object-contain' : 'object-cover'
            }`}
          />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
            <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Today&apos;s Daily Puzzle</span>
          </div>
          <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug truncate">
            {dailyPuzzle.title}
          </h2>
          <p className="text-xs font-semibold text-slate-600 truncate">
            {dailyCategoryTitle} · {isDailySolvedToday ? 'Completed Today' : 'Ready to Play'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onPlayDaily}
        className={`btn-tactile min-h-[46px] px-5 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0 ${
          isDailySolvedToday
            ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
            : 'bg-[#FACC15] hover:bg-yellow-300 text-slate-950'
        }`}
      >
        {isDailySolvedToday ? (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        ) : (
          <Play className="w-4 h-4 fill-slate-950 shrink-0" />
        )}
        <span>{isDailySolvedToday ? 'Solved · Play Again' : 'Play Daily Puzzle'}</span>
      </button>
    </section>
  );
};

export const HomeHowItWorks: React.FC = () => {
  const steps = [
    {
      step: '1',
      title: 'Pick a category',
      desc: 'Choose from 13 fun learning topics.',
      Icon: LayoutGrid,
      iconBg: 'bg-sky-100 text-sky-600 border-sky-200',
      stepBg: 'bg-[#38BDF8] text-slate-950',
    },
    {
      step: '2',
      title: 'Choose your level',
      desc: 'Start Basic, unlock Intermediate & Difficult.',
      Icon: Layers,
      iconBg: 'bg-yellow-100 text-amber-700 border-amber-200',
      stepBg: 'bg-[#FACC15] text-slate-950',
    },
    {
      step: '3',
      title: 'Play & earn stars',
      desc: 'Solve activities and unlock the next level.',
      Icon: Trophy,
      iconBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      stepBg: 'bg-[#4ADE80] text-slate-950',
    },
  ];

  return (
    <section aria-label="How It Works" className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display font-bold text-2xl text-slate-900">How It Works</h2>
        <p className="text-sm text-slate-600">Three simple steps to learn and play.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map(({ step, title, desc, Icon, iconBg, stepBg }) => (
          <div
            key={step}
            className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 flex items-center gap-3.5 shadow-xs"
          >
            <div className="relative shrink-0">
              <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full font-display font-bold text-[11px] flex items-center justify-center ring-2 ring-white shadow-xs ${stepBg}`}
              >
                {step}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base text-slate-900 leading-snug">{title}</h3>
              <p className="text-xs text-slate-600 leading-snug mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const HomeWhyParentsLoveIt: React.FC = () => {
  const pillars = [
    {
      title: 'Safe & Ad-Light',
      desc: 'A quiet footer banner and optional hint rewards only, with zero pop-up ads.',
      Icon: ShieldCheck,
      iconClass: 'bg-sky-100 text-sky-600 border-sky-200',
    },
    {
      title: 'Works Offline',
      desc: 'Basic puzzles, Maths Fun, English Fun, and Colouring Fun stay playable without Wi-Fi.',
      Icon: WifiOff,
      iconClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    },
    {
      title: 'No Sign-Up Needed',
      desc: 'Start right away with no accounts, emails, or passwords. Progress stays on device.',
      Icon: UserCheck,
      iconClass: 'bg-rose-100 text-rose-600 border-rose-200',
    },
    {
      title: 'Builds Real Skills',
      desc: 'Encourages counting, reading, colour creativity, logic, and steady memory practice.',
      Icon: BookOpen,
      iconClass: 'bg-yellow-100 text-amber-700 border-amber-200',
    },
  ];

  return (
    <section aria-label="Why Parents Love It" className="space-y-4">
      <div>
        <h2 className="font-display font-bold text-2xl text-slate-900">Why Parents Love It</h2>
        <p className="text-sm text-slate-600">Thoughtfully built for calm, independent play at home or in class.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map(({ title, desc, Icon, iconClass }) => (
          <div
            key={title}
            className="card-depth rounded-3xl bg-white border border-slate-200/80 p-5 flex flex-col gap-3"
          >
            <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${iconClass}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">{title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

interface HomeFooterProps {
  onNavigateTab: (tab: NavTab) => void;
}

export const HomeFooter: React.FC<HomeFooterProps> = ({ onNavigateTab }) => {
  const links: { tab: NavTab; label: string }[] = [
    { tab: 'home', label: 'Home' },
    { tab: 'puzzles', label: 'Puzzles' },
    { tab: 'favourites', label: 'Favourites' },
    { tab: 'settings', label: 'Settings' },
  ];

  return (
    <footer className="space-y-6 pt-2">
      {/* Brain Puzzle Intro Footer + Quick Links */}
      <div
        id="footer-about-brain-puzzle"
        className="scroll-mt-6 rounded-3xl bg-white/95 border border-sky-200/80 p-5 sm:p-7 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <img
            src="/icon.svg"
            alt="Brain Puzzle logo"
            className="w-12 h-12 rounded-2xl shadow-sm bg-[#38BDF8] shrink-0"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h2 className="font-display font-bold text-xl text-slate-900">Brain Puzzle</h2>
              <span className="text-sm font-bold text-sky-600">Play. Think. Grow.</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Brain Puzzle is a joyful learning app for young minds, with Maths, English, Colouring,
              Jigsaw, Memory, Mazes, Riddles and more. Children play at their own pace through Basic,
              Intermediate and Difficult levels, earn stars and badges, and build confidence step by
              step — free, safe and works offline.
            </p>
          </div>
        </div>

        {/* Quick Links Row */}
        <nav
          aria-label="Footer quick links"
          className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4"
        >
          {links.map(({ tab, label }) => (
            <button
              key={tab}
              type="button"
              onClick={() => onNavigateTab(tab)}
              className="min-h-[38px] px-3 rounded-xl text-sm font-bold text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors"
            >
              {label}
            </button>
          ))}
          <a
            href="/privacy.html"
            className="min-h-[38px] px-3 rounded-xl text-sm font-bold text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors inline-flex items-center"
          >
            Privacy Policy
          </a>
          <a
            href="/terms.html"
            className="min-h-[38px] px-3 rounded-xl text-sm font-bold text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors inline-flex items-center"
          >
            Terms &amp; Conditions
          </a>
          <button
            type="button"
            onClick={() => {
              document.getElementById('footer-about-brain-puzzle')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            }}
            className="min-h-[38px] px-3 rounded-xl text-sm font-bold text-slate-700 hover:text-sky-700 hover:bg-sky-50 transition-colors"
          >
            About Brain Puzzle
          </button>
        </nav>
      </div>

      {/* Zeenix Technologies End Block */}
      <div className="pb-2 text-center space-y-0.5">
        <img
          src="/assets/aistudio/zeenix-logo-circular-profile_8105af0f.png"
          alt="Zeenix Technologies"
          className="w-11 h-11 rounded-full object-cover mx-auto mb-2 shadow-xs ring-1 ring-slate-200/70 select-none"
        />
        <p className="text-xs text-slate-500 font-medium">
          © 2026 Zeenix Technologies — Innovating Beyond Limits.
        </p>
        <p className="text-[11px] text-slate-400 font-normal">
          Worldwide: United States of America, United Kingdom, Canada, Australia, Brazil, Turkey.
        </p>
      </div>
    </footer>
  );
};
