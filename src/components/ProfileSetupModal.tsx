import React, { useEffect, useState } from 'react';
import { Check, Sparkles, UserCheck, X } from 'lucide-react';
import { ChildProfile } from '../types/puzzle';
import { AVATAR_OPTIONS } from '../data/avatars';
import { getSuggestedLevelForAge } from '../utils/storage';
import { soundFX } from '../utils/sound';

interface ProfileSetupModalProps {
  open: boolean;
  initialProfile: ChildProfile | null;
  canClose: boolean;
  soundEnabled: boolean;
  onSave: (profile: ChildProfile) => void;
  onClose?: () => void;
}

const AGES = [4, 5, 6, 7, 8, 9, 10];

const LEVEL_NAMES = {
  basic: 'Basic (4 to 5)',
  intermediate: 'Intermediate (6 to 7)',
  difficult: 'Difficult (8 to 10)',
};

export const ProfileSetupModal: React.FC<ProfileSetupModalProps> = ({
  open,
  initialProfile,
  canClose,
  soundEnabled,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [age, setAge] = useState<number>(initialProfile?.age ?? 6);
  const [avatarId, setAvatarId] = useState<string>(initialProfile?.avatarId ?? AVATAR_OPTIONS[0].id);
  const [nameError, setNameError] = useState(false);

  useEffect(() => {
    if (open) {
      setName(initialProfile?.name ?? '');
      setAge(initialProfile?.age ?? 6);
      setAvatarId(initialProfile?.avatarId ?? AVATAR_OPTIONS[0].id);
      setNameError(false);
    }
  }, [open, initialProfile]);

  if (!open) return null;

  const suggested = getSuggestedLevelForAge(age);
  const girlAvatars = AVATAR_OPTIONS.filter((a) => a.gender === 'girl');
  const boyAvatars = AVATAR_OPTIONS.filter((a) => a.gender === 'boy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setNameError(true);
      return;
    }
    soundFX.win(soundEnabled);
    onSave({
      name: cleaned.slice(0, 20),
      age,
      avatarId,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-setup-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-sky-200/90 ring-8 ring-sky-100/60 my-auto space-y-5 max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-yellow-400 text-slate-950 flex items-center justify-center shrink-0 shadow-xs ring-1 ring-black/5">
              <Sparkles className="w-6 h-6 fill-amber-100" />
            </div>
            <div>
              <h2 id="profile-setup-title" className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                {initialProfile ? 'Edit Your Kid Profile' : 'Welcome to Brain Puzzle!'}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-sky-700">
                Saved only on your device · No sign-up, no email, no password
              </p>
            </div>
          </div>
          {canClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile setup"
              className="btn-tactile min-h-[40px] min-w-[40px] rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center hover:bg-slate-200 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* First Name */}
        <div>
          <label htmlFor="child-first-name" className="block text-sm font-bold text-slate-800 mb-1.5">
            1. What is your first name?
          </label>
          <input
            id="child-first-name"
            type="text"
            value={name}
            maxLength={20}
            onChange={(e) => {
              setName(e.target.value);
              setNameError(false);
            }}
            placeholder="Type first name (e.g., Maya or Leo)"
            className="w-full min-h-[50px] rounded-2xl bg-slate-50 border border-slate-200 px-4 text-base font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-4 focus:ring-sky-100 focus:bg-white shadow-xs transition-all"
          />
          {nameError && (
            <p className="mt-1.5 text-xs font-bold text-rose-600">
              Please type your first name so we can say hi!
            </p>
          )}
        </div>

        {/* Age Picker */}
        <div>
          <p className="text-sm font-bold text-slate-800 mb-1.5">2. How old are you?</p>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {AGES.map((value) => {
              const active = age === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    soundFX.tap(soundEnabled);
                    setAge(value);
                  }}
                  aria-pressed={active}
                  className={`btn-tactile min-h-[48px] rounded-2xl font-display font-bold text-base transition-all border shadow-xs ${
                    active
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-400 border-amber-500 text-slate-950 shadow-sm scale-105'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-200'
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 rounded-xl inline-block">
            Suggested for your age: <span className="font-bold">{LEVEL_NAMES[suggested]}</span> · Finish Basic first to unlock higher levels!
          </p>
        </div>

        {/* 3D Cartoon Avatar Picker */}
        <div className="space-y-3">
          <p className="text-sm font-bold text-slate-800">3. Pick your 3D character avatar!</p>

          <div>
            <p className="text-xs font-bold text-slate-500 mb-1.5">Girls</p>
            <div className="grid grid-cols-3 gap-2.5">
              {girlAvatars.map((avatar) => {
                const selected = avatarId === avatar.id;
                return (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => {
                      soundFX.tap(soundEnabled);
                      setAvatarId(avatar.id);
                    }}
                    aria-pressed={selected}
                    className={`btn-tactile relative rounded-2xl p-2 border flex flex-col items-center transition-all ${
                      selected
                        ? 'bg-sky-50/90 border-sky-400 ring-4 ring-sky-100 shadow-sm'
                        : 'bg-white border-slate-200/90 hover:border-sky-300 shadow-xs'
                    }`}
                  >
                    <img
                      src={avatar.image}
                      alt={avatar.label}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover"
                    />
                    <span className="font-display font-bold mt-1 text-xs text-slate-800">{avatar.label}</span>
                    {selected && (
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-500 mb-1.5">Boys</p>
            <div className="grid grid-cols-3 gap-2.5">
              {boyAvatars.map((avatar) => {
                const selected = avatarId === avatar.id;
                return (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => {
                      soundFX.tap(soundEnabled);
                      setAvatarId(avatar.id);
                    }}
                    aria-pressed={selected}
                    className={`btn-tactile relative rounded-2xl p-2 border flex flex-col items-center transition-all ${
                      selected
                        ? 'bg-sky-50/90 border-sky-400 ring-4 ring-sky-100 shadow-sm'
                        : 'bg-white border-slate-200/90 hover:border-sky-300 shadow-xs'
                    }`}
                  >
                    <img
                      src={avatar.image}
                      alt={avatar.label}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover"
                    />
                    <span className="font-display font-bold mt-1 text-xs text-slate-800">{avatar.label}</span>
                    {selected && (
                      <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn-tactile w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.35)]"
        >
          <UserCheck className="w-5 h-5" />
          <span>{initialProfile ? 'Save Profile' : "Let's Play!"}</span>
        </button>
      </form>
    </div>
  );
};
