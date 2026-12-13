import React from 'react';
import { WifiOff, Play } from 'lucide-react';

interface OfflineNoticeCardProps {
  title?: string;
  description?: string;
  onSwitchToBasic?: () => void;
  basicButtonLabel?: string;
}

export const OfflineNoticeCard: React.FC<OfflineNoticeCardProps> = ({
  title = 'Needs Internet',
  description = 'Intermediate and Difficult puzzles need an internet connection. Basic puzzles, Crossword Fun, Picture Story Builder, and Recognize & Name work offline anytime!',
  onSwitchToBasic,
  basicButtonLabel = 'Play Basic Offline',
}) => {
  return (
    <div className="card-depth rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 text-center shadow-xs">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-300 to-yellow-400 text-slate-950 flex items-center justify-center shadow-xs">
        <WifiOff className="w-7 h-7" />
      </div>
      <h3 className="font-display font-bold mt-3.5 text-xl sm:text-2xl text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      {onSwitchToBasic && (
        <button
          type="button"
          onClick={onSwitchToBasic}
          className="btn-tactile mt-5 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base shadow-[0_4px_14px_rgba(16,185,129,0.3)]"
        >
          <Play className="w-5 h-5 fill-emerald-100" />
          <span>{basicButtonLabel}</span>
        </button>
      )}
    </div>
  );
};
