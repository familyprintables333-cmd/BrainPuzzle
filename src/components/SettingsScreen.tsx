import React from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Info,
  Lock,
  Mic,
  Pencil,
  ShieldCheck,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppProgressState, SecondaryPage } from '../types/puzzle';
import { RANK_BADGES, STICKER_REWARDS } from '../data/puzzlesCatalog';
import { getAvatarById } from '../data/avatars';
import {
  getCompletedCountForLevel,
  getSuggestedLevelForAge,
  getTotalStars,
  LEVEL_TOTAL_PUZZLES,
} from '../utils/storage';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsScreenProps {
  progress: AppProgressState;
  isOnline: boolean;
  onEditProfile: () => void;
  onToggleSound: () => void;
  onToggleVoice: () => void;
  onNavigateSecondary: (page: SecondaryPage) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  progress,
  isOnline,
  onEditProfile,
  onToggleSound,
  onToggleVoice,
  onNavigateSecondary,
}) => {
  const totalStars = getTotalStars(progress);
  const avatar = getAvatarById(progress.profile?.avatarId);
  const childName = progress.profile?.name ?? 'Explorer';
  const childAge = progress.profile?.age ?? 6;
  const suggestedLevel = getSuggestedLevelForAge(childAge);
  const suggestedText =
    suggestedLevel === 'basic'
      ? 'Basic (4 to 5)'
      : suggestedLevel === 'intermediate'
      ? 'Intermediate (6 to 7)'
      : 'Difficult (8 to 10)';

  return (
    <div className="space-y-6 pb-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
          Profile, Badges &amp; Settings
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          {isOnline
            ? 'Connected to internet · All puzzle packs ready'
            : 'Offline mode · Basic, Crossword Fun, Picture Story Builder & Recognize & Name ready'}
        </p>
      </div>

      {/* Child Profile Card (Saved only on device) */}
      <section className="card-depth rounded-3xl bg-gradient-to-br from-white via-sky-50/50 to-white border border-sky-200/80 p-5 sm:p-6 flex items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={avatar.image}
            alt={avatar.label}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white shadow-md shrink-0 bg-slate-100"
          />
          <div className="min-w-0">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 truncate">
              {childName}
            </h2>
            <p className="text-sm font-semibold text-slate-700 mt-0.5">
              Age {childAge} · Suggested:{' '}
              <span className="text-sky-700 font-bold">{suggestedText}</span>
            </p>
            <p className="text-xs font-semibold text-emerald-700 mt-0.5 inline-flex items-center gap-1">
              <span>●</span> Saved on this device only
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onEditProfile}
          className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm inline-flex items-center gap-2 hover:bg-sky-50 hover:border-sky-300 shadow-xs shrink-0"
        >
          <Pencil className="w-4 h-4 text-sky-600" />
          <span>Edit</span>
        </button>
      </section>

      {/* Level Rank Badges */}
      <section className="card-depth rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5 fill-amber-400 text-amber-600" />
            </div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900">Level Rank Badges</h2>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200/80 px-3 py-1 rounded-xl shadow-xs">
            {progress.earnedRanks.length} / {RANK_BADGES.length} Earned
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {RANK_BADGES.map((badge) => {
            const levelTarget = LEVEL_TOTAL_PUZZLES[badge.level];
            const completed = getCompletedCountForLevel(progress, badge.level);
            const earned =
              progress.earnedRanks.includes(badge.level) || completed >= levelTarget;
            const pct = Math.min(100, Math.round((completed / levelTarget) * 100));

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-4 border transition-all ${
                  earned
                    ? `${badge.accentBg} ${badge.accentBorder} shadow-sm`
                    : 'bg-slate-50/80 border-slate-200/80 opacity-70 grayscale'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ring-1 ring-black/5 ${
                      earned ? 'bg-white text-amber-600' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {earned ? (
                      <Award className="w-6 h-6 fill-amber-100" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </div>
                  {earned ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-200/90 px-2.5 py-1 rounded-xl shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Earned
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-xl shadow-xs">
                      <Lock className="w-3 h-3" />
                      Locked
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold mt-3 text-base text-slate-900">{badge.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{badge.subtitle}</p>

                <div className="mt-3">
                  <div className="flex justify-between text-[11px] font-bold text-slate-700 tabular-nums mb-1">
                    <span>Progress</span>
                    <span>
                      {completed} / {levelTarget}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        earned ? 'bg-emerald-400' : 'bg-sky-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sticker Book Shelf */}
      <section className="card-depth rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-yellow-50/60 border border-amber-200/80 p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-200/80 text-amber-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 fill-amber-400" />
            </div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900">My 3D Sticker Book</h2>
          </div>
          <span className="text-sm font-display font-bold text-amber-950 bg-amber-100 border border-amber-300/80 px-3.5 py-1 rounded-xl shadow-xs tabular-nums">
            {totalStars} ★ Stars
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {STICKER_REWARDS.map((sticker) => {
            const unlocked = totalStars >= sticker.requiredStars;
            return (
              <div
                key={sticker.id}
                className={`rounded-2xl p-3 flex flex-col items-center text-center border transition-all ${
                  unlocked
                    ? 'bg-white border-amber-200 shadow-xs hover:shadow-md'
                    : 'bg-white/50 border-dashed border-amber-200/80 opacity-70'
                }`}
              >
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center ring-1 ring-black/5 shadow-inner">
                  <img
                    src={sticker.sceneImage}
                    alt={sticker.name}
                    className={`w-full h-full object-cover transition-all ${
                      unlocked ? '' : 'grayscale brightness-50 opacity-50'
                    }`}
                  />
                  {!unlocked && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <span className="w-7 h-7 rounded-full bg-white/95 flex items-center justify-center shadow-xs">
                        <Lock className="w-3.5 h-3.5 text-slate-600" />
                      </span>
                    </span>
                  )}
                </div>
                <span className="font-display font-bold mt-2.5 text-xs text-slate-900 leading-snug">
                  {sticker.name}
                </span>
                {!unlocked && (
                  <span className="mt-1 text-[11px] font-bold text-amber-800 tabular-nums bg-amber-100/80 px-2 py-0.5 rounded-md">
                    {sticker.requiredStars} ★ unlock
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Sound & Voice Controls */}
      <section className="card-depth rounded-3xl bg-white border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={onToggleSound}
          className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              {progress.settings.soundEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className="font-display font-bold text-base text-slate-900">Sound Effects</p>
              <p className="text-xs text-slate-600">Playful chimes when tapping &amp; winning</p>
            </div>
          </div>
          <span
            className={`btn-tactile px-4 py-1.5 rounded-xl text-xs font-bold shadow-xs ${
              progress.settings.soundEnabled
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {progress.settings.soundEnabled ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleVoice}
          className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-base text-slate-900">Voice Read-Aloud</p>
              <p className="text-xs text-slate-600">Speak answers in Riddles &amp; Recognize &amp; Name</p>
            </div>
          </div>
          <span
            className={`btn-tactile px-4 py-1.5 rounded-xl text-xs font-bold shadow-xs ${
              progress.settings.voiceEnabled
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {progress.settings.voiceEnabled ? 'ON' : 'OFF'}
          </span>
        </button>
      </section>

      <PWAInstallButton />

      {/* Parents Area, About & Privacy Policy */}
      <section className="card-depth rounded-3xl bg-white border border-slate-200/80 divide-y divide-slate-100 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => onNavigateSecondary('parents')}
          className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors text-left"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-base text-slate-900">Parents &amp; Teachers Area</p>
              <p className="text-xs text-slate-600">Edit kid profile, view progress &amp; reset</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigateSecondary('about')}
          className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors text-left"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-base text-slate-900">About Brain Puzzle</p>
              <p className="text-xs text-slate-600">Play. Think. Grow.</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onNavigateSecondary('privacy')}
          className="w-full min-h-[64px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors text-left"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-base text-slate-900">Privacy Policy (Kids Safe)</p>
              <p className="text-xs text-slate-600">No data collected · Saved only on device</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
        </button>
      </section>

      <div className="pt-2 pb-2 text-center space-y-0.5">
        <img
          src="/assets/aistudio/zeenix-logo-circular-profile_8105af0f.png"
          alt="Zeenix Technologies"
          className="w-11 h-11 rounded-full object-cover mx-auto mb-2 shadow-xs ring-1 ring-slate-200/70 select-none"
        />
        <p className="text-xs text-slate-400 font-medium">
          © 2026 Zeenix Technologies — Innovating Beyond Limits.
        </p>
        <p className="text-[11px] text-slate-400/90 font-normal">
          Worldwide: United States of America, United Kingdom, Canada, Australia, Brazil, Turkey.
        </p>
      </div>
    </div>
  );
};
