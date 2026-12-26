import React from 'react';
import CategoryArt3D from './CategoryArt3D';
// 3D benefit artwork: Microsoft Fluent Emoji (MIT licence), stored locally.
import trophy3d from '../assets/images/benefits3d/trophy.png';
import star3d from '../assets/images/benefits3d/star.png';
import rocket3d from '../assets/images/benefits3d/rocket.png';
import graduationCap3d from '../assets/images/benefits3d/graduation-cap.png';
import abacus3d from '../assets/images/benefits3d/abacus.png';
import inputNumbers3d from '../assets/images/benefits3d/input-numbers.png';
import books3d from '../assets/images/benefits3d/books.png';
import openBook3d from '../assets/images/benefits3d/open-book.png';
import pencil3d from '../assets/images/benefits3d/pencil.png';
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
import { CATEGORY_CARDS } from '../data/puzzlesCatalog';
import {
  AvatarOption,
  ChildProfile,
  NavTab,
  PuzzleItem,
} from '../types/puzzle';
import { PWAInstallButton } from './PWAInstallButton'; import { ShapesBanner3D } from './PremiumShapes3D';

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
    className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#FFE873] via-[#FFD166] to-[#FFB25E] p-5 sm:p-8 lg:p-10 text-[#17365D] shadow-[0_18px_40px_-10px_rgba(245,158,11,0.45)] border border-amber-300/70"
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
    <div className="relative z-10 flex items-center justify-between gap-3 pb-5 mb-5 border-b border-[#17365D]/15">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src="/icon.svg"
          alt="Brain Puzzle logo"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl shadow-md ring-2 ring-white/85 bg-[#38BDF8] shrink-0"
        />
        <span className="font-display font-bold text-xl sm:text-2xl text-[#17365D] tracking-tight whitespace-nowrap truncate">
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

    <div className="relative z-10 flex flex-col items-center gap-6">
      {/* Left Hero Copy + Single Friendly Greeting + CTA */}
      <div className="text-center space-y-3.5 max-w-2xl">
        {profile && (
          <p className="text-sm sm:text-base font-bold text-[#9A3412] tracking-wide">
            Hi, {profile.name}! Ready for a new puzzle?
          </p>
        )}

        <h1 className="font-display font-semibold text-[34px] sm:text-5xl lg:text-[52px] text-[#17365D] leading-[1.12] tracking-wide text-balance drop-shadow-xs">
          Play. Think. Grow.
        </h1>

        <p className="text-[#243B53]/90 text-base sm:text-lg font-semibold max-w-xl mx-auto leading-relaxed">
          Fun puzzles that build bright minds — Maths, English, Colouring, Jigsaw, Memory, Mazes and more, all in one happy app.
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartPlaying}
            className="btn-tactile min-h-[54px] px-7 rounded-2xl bg-[#17365D] hover:bg-[#1E4A7A] text-white font-display font-bold text-base sm:text-lg inline-flex items-center gap-2.5 shadow-[0_10px_24px_-4px_rgba(23,54,93,0.5)]"
          >
            <Play className="w-5 h-5 fill-[#FFD166] text-[#FFD166] shrink-0" />
            <span>Start Playing</span>
          </button>
        </div>
      </div>

      <div className="w-full max-w-3xl overflow-hidden rounded-[28px] ring-4 ring-white/70 shadow-[0_18px_36px_-8px_rgba(154,52,18,0.35)]">
        <img
          src="/src/assets/images/hero-collage.jpg"
          alt="Crossword, colouring, ABC blocks and numbers collage"
          className="w-full aspect-[13/5] object-cover select-none"
        />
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
          {dailyPuzzle.category === 'Shapes Match' ? (<ShapesBanner3D hero className="w-full h-full" />) : (<CategoryArt3D category={dailyPuzzle.category} title={dailyPuzzle.title} variant={3} className="h-full w-full" />)}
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


export const HomeBenefits: React.FC = () => {
  const benefits = [
    {
      title: 'Stronger Memory',
      desc: 'Memory games in these kids brain games ask children to hold pictures, positions and patterns in mind, then recall them after a short delay. This gentle recall practice strengthens working memory and helps children remember instructions, words and sequences more easily in everyday learning.',
      image: '/src/assets/images/cat_banner_memory_1797151418060.jpg',
      alt: 'Bright 3D memory game artwork for children',
    },
    {
      title: 'Better Focus',
      desc: 'Spot-the-difference and matching challenges encourage children to look carefully, compare details and stay with one task until it is finished. The calm design supports attention control and careful observation without rushing young learners.',
      image: '/src/assets/images/cat_banner_spot_1797151417035.jpg',
      alt: 'Bright 3D spot the difference artwork for children',
    },
    {
      title: 'Maths & English Skills',
      desc: 'Counting, number patterns, letters and word play build early maths and English foundations, while tapping, dragging and choosing answers also practise fine motor skills, hand-eye coordination and careful finger control.',
      image: '/src/assets/images/cat_banner_maths.jpg',
      alt: 'Bright 3D maths artwork for children',
    },
    {
      title: 'Creativity & Colour',
      desc: 'Colouring activities let children choose palettes, blend shades and decide how a picture should look, building colour awareness, imagination and pride in their own ideas through relaxed creative play.',
      image: '/src/assets/images/cat_banner_colouring_1797151415711.jpg',
      alt: 'Bright 3D colouring artwork for children',
    },
    {
      title: 'Problem Solving',
      desc: 'Mazes, riddles and logic puzzles teach children to plan a route, test an idea and try another approach when the first one does not work, building the step-by-step thinking used in innovative technology and everyday problem solving.',
      image: '/src/assets/images/cat_banner_mazes_1797151418772.jpg',
      alt: 'Bright 3D maze artwork for children',
    },
    {
      title: 'Confidence to Learn',
      desc: 'Small wins, stars and gradually harder levels show children that practice works. Each completed puzzle builds a can-do mindset, so new maths, reading and thinking challenges feel exciting rather than scary.',
      image: '/src/assets/images/cat_banner_stories.jpg',
      alt: 'Bright 3D picture story artwork for children',
    },
  ];

  return (
    <section aria-label="Educational Benefits for Kids" className="space-y-4">
      <div>
        <h2 className="font-display font-semibold text-[28px] sm:text-3xl text-[#17365D]">
          Educational Benefits for Kids
        </h2>
        <p className="mt-1 text-[15px] leading-relaxed text-slate-600">
          Every activity is made to help young minds learn while they play — happily, safely and at their own pace.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {benefits.map(({ title, desc, image, alt }) => (
          <article
            key={title}
            className="card-depth overflow-hidden rounded-3xl bg-white border border-amber-100 shadow-xs"
          >
            {title === 'Maths & English Skills' ? (
          <div role="img" aria-label="Sharp 3D maths and English learning artwork" className="grid aspect-[16/9] w-full grid-cols-2 overflow-hidden">
            <div className="relative flex items-center justify-center bg-gradient-to-br from-sky-300 via-blue-400 to-indigo-500">
              <img src={abacus3d} alt="" className="benefit-float w-3/5 max-w-[170px] drop-shadow-[0_18px_16px_rgba(30,41,59,0.35)]" />
              <img src={inputNumbers3d} alt="" className="benefit-float-delayed absolute bottom-3 right-3 w-1/4 max-w-[72px] drop-shadow-[0_10px_10px_rgba(30,41,59,0.3)]" />
            </div>
            <div className="relative flex items-center justify-center bg-gradient-to-br from-rose-200 via-pink-300 to-fuchsia-400">
              <img src={openBook3d} alt="" className="benefit-float-delayed w-3/5 max-w-[170px] drop-shadow-[0_18px_16px_rgba(80,7,36,0.3)]" />
              <img src={pencil3d} alt="" className="benefit-float absolute bottom-3 left-3 w-1/5 max-w-[58px] drop-shadow-[0_10px_10px_rgba(80,7,36,0.3)]" />
              <img src={books3d} alt="" className="absolute right-3 top-3 w-1/4 max-w-[72px] drop-shadow-[0_10px_10px_rgba(80,7,36,0.28)]" />
            </div>
          </div>
        ) : title === 'Confidence to Learn' ? (
          <div role="img" aria-label="Sharp 3D trophy, star and rocket confidence artwork" className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-amber-200 via-orange-300 to-rose-400">
            <img src={trophy3d} alt="" className="benefit-float w-2/5 max-w-[190px] drop-shadow-[0_20px_18px_rgba(124,45,18,0.35)]" />
            <img src={star3d} alt="" className="benefit-float-delayed absolute left-5 top-4 w-1/5 max-w-[82px] drop-shadow-[0_12px_12px_rgba(124,45,18,0.3)]" />
            <img src={rocket3d} alt="" className="benefit-float absolute bottom-3 right-5 w-1/4 max-w-[96px] drop-shadow-[0_14px_14px_rgba(124,45,18,0.32)]" />
            <img src={graduationCap3d} alt="" className="absolute bottom-3 left-5 w-1/4 max-w-[92px] drop-shadow-[0_12px_12px_rgba(124,45,18,0.3)]" />
          </div>
        ) : (
          <img src={image} alt={alt} referrerPolicy="no-referrer" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        )}
            <div className="p-5">
              <h3 className="font-display font-bold text-lg text-[#17365D] leading-snug">{title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export const HomeKidsBanner: React.FC = () => (
  <section aria-label="Happy learning for children" className="overflow-hidden rounded-[28px] border border-amber-200 shadow-sm bg-[#FFF3C4]">
    <img
      src="/src/assets/images/kids-banner.jpg"
      alt="Happy 3D cartoon children learning with puzzles, colours and numbers"
      loading="lazy"
      className="w-full aspect-[16/7] sm:aspect-[16/6] object-cover select-none"
    />
    <div className="px-5 py-4 text-center">
      <p className="font-display font-semibold text-xl text-[#17365D]">Learn, play and shine — every single day!</p>
      <p className="mt-1 text-sm text-slate-600">Bright, interactive kids brain games that make children smile while their thinking skills grow stronger.</p>
    </div>
  </section>
);

export const HomeWhyParentsLoveIt: React.FC = () => {
  const pillars = [
    {
      title: 'Safe, Calm Play',
      desc: 'A calm, child-friendly space for kids brain games, with only a small banner ad interrupting your little learner.',
      Icon: ShieldCheck,
      iconClass: 'bg-sky-100 text-sky-600 border-sky-200',
    },
    {
      title: 'Works Offline',
      desc: 'Favourite puzzles stay ready to play at home, in class, or on the go, even when Wi-Fi is out of reach.',
      Icon: WifiOff,
      iconClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    },
    {
      title: 'Ready in Seconds',
      desc: 'There are no accounts or passwords to set up, so children can tap a game and start learning straight away.',
      Icon: UserCheck,
      iconClass: 'bg-rose-100 text-rose-600 border-rose-200',
    },
    {
      title: 'Skills That Grow',
      desc: 'Counting, reading, colours, logic, and memory grow step by step as children move through each level.',
      Icon: BookOpen,
      iconClass: 'bg-yellow-100 text-amber-700 border-amber-200',
    },
  ];

  return (
    <section aria-label="Why Parents Love It" className="space-y-4">
      <div>
        <h2 className="font-display font-semibold text-[28px] text-[#17365D]">Why Parents Love It</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-slate-600">Made with love for curious young minds — safe, joyful learning that parents can trust and children will ask for again.</p>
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
        <div aria-label="Zeenix Technologies on social media" className="mb-3 flex flex-wrap items-center justify-center gap-3 text-slate-500"><a onClick={(e)=>{if(window.prompt('For grown-ups only: what is 7 + 5?')!=='12')e.preventDefault();}} href="https://www.instagram.com/zeenix_technologies/" target="_blank" rel="noreferrer" aria-label="Zeenix Technologies on Instagram" title="Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/50 text-inherit no-underline"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a><a onClick={(e)=>{if(window.prompt('For grown-ups only: what is 7 + 5?')!=='12')e.preventDefault();}} href="https://www.facebook.com/profile.php?id=61597232351770" target="_blank" rel="noopener noreferrer" aria-label="Zeenix Technologies on Facebook" title="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/50"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a><span aria-label="YouTube" title="YouTube" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/50"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg></span><span aria-label="Twitter / X" title="Twitter / X" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-500/50"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></span></div><p className="text-xs text-slate-500 font-medium">
          © 2026 Zeenix Technologies — Innovating Beyond Limits.
        </p>
        <p className="text-[11px] text-slate-400 font-normal">
          Worldwide: United States of America, United Kingdom, Canada, Australia, Brazil, Turkey.
        </p>
      </div>
    </footer>
  );
};
