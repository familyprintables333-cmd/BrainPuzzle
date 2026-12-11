import React, { useEffect, useState } from 'react';
import { BookOpen, Gift, PlayCircle, Sparkles, X } from 'lucide-react';

interface FamilyBannerAdProps {
  isOnline: boolean;
}

const FAMILY_MESSAGES = [
  {
    title: 'Storybook Reading Time',
    subtitle: 'Free family library tips · Reading 15 minutes a day builds big imaginations and happy readers.',
    bg: 'bg-sky-50 border-sky-200',
    accent: 'bg-sky-400 text-slate-950',
  },
];

export const FamilyBannerAd: React.FC<FamilyBannerAdProps> = ({ isOnline }) => {
  // Footer banner only, never shown offline!
  if (!isOnline) return null;

  const item = FAMILY_MESSAGES[0];

  return (
    <aside
      aria-label="Family Friendly Ad"
      className="card-depth mt-6 rounded-3xl bg-white border border-sky-100 p-4 sm:p-5 flex items-start gap-4 shadow-xs"
    >
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
        <BookOpen className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-sky-700">Family Friendly Notice</p>
        <p className="font-display font-bold text-base text-slate-900 leading-snug">{item.title}</p>
        <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.subtitle}</p>
      </div>
    </aside>
  );
};

interface RewardedAdModalProps {
  open: boolean;
  rewardTitle: string;
  onComplete: () => void;
  onCancel: () => void;
}

export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  open,
  rewardTitle,
  onComplete,
  onCancel,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!open) {
      setSecondsLeft(4);
      return;
    }
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [open, secondsLeft]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-amber-200/90 ring-8 ring-amber-100/60 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <PlayCircle className="w-4 h-4 text-sky-600" />
            <span>Family-Safe Reward Preview</span>
          </span>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close rewarded ad"
            className="btn-tactile min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/80 p-5 text-center shadow-xs">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-300 to-yellow-400 flex items-center justify-center text-slate-950 shadow-xs">
            <Gift className="w-7 h-7" />
          </div>
          <h3 className="font-display font-bold mt-3 text-lg sm:text-xl text-slate-900">Healthy Brain Tip</h3>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed font-medium">
            Drink a glass of cool water and stretch your arms high like a giraffe! Taking little breaks helps your brain think super fast.
          </p>
          <p className="mt-2 text-xs font-bold text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-lg inline-block">
            Unlocking +2 free puzzle hints
          </p>
        </div>

        <div className="mt-5">
          {secondsLeft > 0 ? (
            <div className="w-full min-h-[48px] rounded-2xl bg-slate-100 text-slate-700 font-bold flex items-center justify-center gap-2 px-3 text-center text-sm border border-slate-200">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0 fill-amber-300" />
              <span>Unlocking {rewardTitle} in {secondsLeft}s...</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="btn-tactile w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base shadow-[0_4px_14px_rgba(16,185,129,0.3)]"
            >
              Claim {rewardTitle}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
