import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  Check,
  Lock,
  RotateCcw,
  Star,
  Unlock,
  UserCog,
} from 'lucide-react';
import { AppProgressState, ChildProfile } from '../types/puzzle';
import { CATEGORY_CARDS, RANK_BADGES, STICKER_REWARDS } from '../data/puzzlesCatalog';
import { AVATAR_OPTIONS } from '../data/avatars';
import {
  getCategoryLevelCompletedCount,
  getCompletedCountForLevel,
  getPuzzlesPerCategoryForLevel,
  getTotalStars,
  TOTAL_PUZZLES_ALL,
} from '../utils/storage';

interface ParentsAreaProps {
  progress: AppProgressState;
  onBack: () => void;
  onUpdateProfile: (profile: ChildProfile) => void;
  onResetProgress: (keepProfile: boolean) => void;
}

const AGES = [4, 5, 6, 7, 8, 9, 10];

export const ParentsArea: React.FC<ParentsAreaProps> = ({
  progress,
  onBack,
  onUpdateProfile,
  onResetProgress,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [gateError, setGateError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [editName, setEditName] = useState(progress.profile?.name ?? '');
  const [editAge, setEditAge] = useState<number>(progress.profile?.age ?? 6);
  const [editAvatarId, setEditAvatarId] = useState<string>(
    progress.profile?.avatarId ?? AVATAR_OPTIONS[0].id
  );
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  const totalStars = getTotalStars(progress);
  const basicDone = getCompletedCountForLevel(progress, 'basic');
  const interDone = getCompletedCountForLevel(progress, 'intermediate');
  const diffDone = getCompletedCountForLevel(progress, 'difficult');
  const completedCount = basicDone + interDone + diffDone;

  const totalSessions = Object.values(progress.entries).reduce(
    (sum, e) => sum + (e.timesPlayed ?? 0),
    0
  );
  const unlockedStickers = STICKER_REWARDS.filter((s) => totalStars >= s.requiredStars).length;

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answerInput.trim() === '14') {
      setUnlocked(true);
      setGateError(false);
      setEditName(progress.profile?.name ?? '');
      setEditAge(progress.profile?.age ?? 6);
      setEditAvatarId(progress.profile?.avatarId ?? AVATAR_OPTIONS[0].id);
    } else {
      setGateError(true);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = editName.trim();
    if (!cleaned) return;
    onUpdateProfile({
      name: cleaned.slice(0, 20),
      age: editAge,
      avatarId: editAvatarId,
    });
    setProfileSavedToast(true);
    window.setTimeout(() => setProfileSavedToast(false), 2500);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-50 hover:border-sky-300 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4 text-sky-600" />
          <span>Back</span>
        </button>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">Parents &amp; Teachers</h1>
      </div>

      {!unlocked ? (
        <form
          onSubmit={handleGateSubmit}
          className="card-depth rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 max-w-md mx-auto text-center space-y-4 shadow-sm"
        >
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-500 text-slate-950 flex items-center justify-center shadow-xs">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">Grown-Up Check</h2>
            <p className="mt-1 text-sm text-slate-600">
              Please solve this quick math question to open the Parents &amp; Teachers area.
            </p>
          </div>
          <p className="font-display font-bold text-2xl text-slate-900">What is 8 + 6?</p>
          <input
            type="number"
            inputMode="numeric"
            value={answerInput}
            onChange={(e) => {
              setAnswerInput(e.target.value);
              setGateError(false);
            }}
            placeholder="Type answer..."
            aria-label="Math gate answer"
            className="w-full min-h-[50px] rounded-2xl border border-slate-200 bg-slate-50 px-4 text-center text-xl font-bold text-slate-900 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 focus:bg-white shadow-xs"
          />
          {gateError && (
            <p className="text-sm font-bold text-rose-600">Try again! Hint: 8 + 6 = 14.</p>
          )}
          <button
            type="submit"
            className="btn-tactile w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(56,189,248,0.35)]"
          >
            <Unlock className="w-5 h-5" />
            <span>Open Parents Area</span>
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Edit Child Profile Control */}
          <form
            onSubmit={handleSaveProfile}
            className="card-depth rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-4 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <UserCog className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900">Manage Child Profile (Device Only)</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="parent-edit-name" className="block text-xs font-bold text-slate-700 mb-1">
                  Child&apos;s First Name
                </label>
                <input
                  id="parent-edit-name"
                  type="text"
                  maxLength={20}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full min-h-[46px] rounded-2xl border border-slate-200 bg-slate-50 px-3.5 font-bold text-slate-900 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 focus:bg-white shadow-xs"
                />
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-1">Age (4 to 10 years)</p>
                <div className="grid grid-cols-7 gap-1">
                  {AGES.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setEditAge(a)}
                      className={`btn-tactile min-h-[46px] rounded-xl font-bold text-sm border shadow-xs ${
                        editAge === a
                          ? 'bg-gradient-to-r from-amber-400 to-yellow-400 border-amber-500 text-slate-950 font-bold'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-700 mb-1.5">3D Avatar</p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {AVATAR_OPTIONS.map((av) => {
                  const selected = editAvatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setEditAvatarId(av.id)}
                      className={`btn-tactile rounded-2xl p-2 border flex flex-col items-center transition-all ${
                        selected
                          ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-200 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-sky-200'
                      }`}
                    >
                      <img
                        src={av.image}
                        alt={av.label}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <span className="font-display font-bold mt-1 text-[11px] text-slate-800">{av.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="btn-tactile min-h-[44px] px-5 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-sm shadow-xs"
              >
                Save Child Profile
              </button>
              {profileSavedToast && (
                <span className="text-sm font-bold text-emerald-700 inline-flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  Saved!
                </span>
              )}
            </div>
          </form>

          {/* Summary KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="card-depth rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/80 p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-500" />
                <span>Total Stars</span>
              </div>
              <p className="font-display font-bold mt-1 text-2xl text-slate-900 tabular-nums">{totalStars}</p>
            </div>
            <div className="card-depth rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200/80 p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Stickers</span>
              </div>
              <p className="font-display font-bold mt-1 text-2xl text-slate-900 tabular-nums">
                {unlockedStickers} / {STICKER_REWARDS.length}
              </p>
            </div>
            <div className="card-depth rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200/80 p-4 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800">
                <BarChart3 className="w-4 h-4 text-sky-600" />
                <span>Puzzles Solved</span>
              </div>
              <p className="font-display font-bold mt-1 text-2xl text-slate-900 tabular-nums">
                {completedCount} / {TOTAL_PUZZLES_ALL}
              </p>
            </div>
            <div className="card-depth rounded-2xl bg-gradient-to-br from-rose-50 to-white border border-rose-200/80 p-4 shadow-xs">
              <p className="text-xs font-bold text-rose-800">Rank Badges</p>
              <p className="font-display font-bold mt-1 text-2xl text-slate-900 tabular-nums">
                {progress.earnedRanks.length} / {RANK_BADGES.length}
              </p>
              <p className="text-[11px] font-semibold text-slate-600">
                {totalSessions} plays total
              </p>
            </div>
          </div>

          {/* Learning Progress Breakdown */}
          <div className="card-depth rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-3 shadow-sm">
            <h2 className="font-display font-bold text-lg text-slate-900">
              Progress by Category (Basic 10 · Interm 15 · Diff 20)
            </h2>
            <p className="text-sm text-slate-600">
              All progress is stored privately on this device only. No account or internet login is used.
            </p>
            <div className="divide-y divide-slate-100">
              {CATEGORY_CARDS.map((cat) => {
                const b = getCategoryLevelCompletedCount(progress, cat.category, 'basic');
                const i = getCategoryLevelCompletedCount(progress, cat.category, 'intermediate');
                const d = getCategoryLevelCompletedCount(progress, cat.category, 'difficult');
                return (
                  <div key={cat.category} className="py-2.5 flex items-center justify-between gap-3">
                    <p className="font-bold text-slate-900 text-sm">{cat.title}</p>
                    <div className="flex items-center gap-2.5 text-xs font-bold tabular-nums shrink-0">
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                        Basic: {b}/{getPuzzlesPerCategoryForLevel('basic')}
                      </span>
                      <span className="text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200/60">
                        Interm: {i}/{getPuzzlesPerCategoryForLevel('intermediate')}
                      </span>
                      <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60">
                        Diff: {d}/{getPuzzlesPerCategoryForLevel('difficult')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reset Progress Control */}
          <div className="card-depth rounded-3xl bg-gradient-to-br from-rose-50/70 to-white border border-rose-200/80 p-5 sm:p-6 space-y-3 shadow-xs">
            <h3 className="font-display font-bold text-lg text-slate-900">Reset Device Progress</h3>
            <p className="text-sm text-slate-700">
              Clear saved stars, rank badges, and stickers on this device to start fresh.
            </p>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-rose-200 text-rose-700 font-bold text-sm inline-flex items-center gap-2 hover:bg-rose-50 shadow-xs"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress(true);
                    setConfirmReset(false);
                  }}
                  className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-xs"
                >
                  Reset Progress (Keep Profile)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress(false);
                    setConfirmReset(false);
                  }}
                  className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-rose-700 hover:bg-rose-800 text-white font-bold text-sm shadow-xs"
                >
                  Reset Everything &amp; Profile
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-sm shadow-xs"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
