import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { getOddRoundsForPack } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX } from '../utils/sound';

interface OddOneOutGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

export const OddOneOutGame: React.FC<OddOneOutGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const rounds = getOddRoundsForPack(variantSeed);
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [eliminatedIdx, setEliminatedIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    setRoundIdx(0);
    setPickedIdx(null);
    setSolved(false);
    setEliminatedIdx(null);
    setMistakes(0);
  }, [puzzleId, variantSeed, level]);

  const current = rounds[roundIdx];

  const handlePick = (idx: number) => {
    if (solved || idx === eliminatedIdx) return;
    setPickedIdx(idx);
    if (idx === current.oddIndex) {
      soundFX.success(soundEnabled);
      setSolved(true);
    } else {
      soundFX.oops(soundEnabled);
      setMistakes((m) => m + 1);
    }
  };

  const handleHint = () => {
    if (solved || eliminatedIdx !== null) return;
    const sameIdx = current.items.findIndex((_, idx) => idx !== current.oddIndex);
    if (sameIdx === -1) return;
    if (!onUseHint()) return;
    soundFX.tap(soundEnabled);
    setEliminatedIdx(sameIdx);
  };

  const handleNext = () => {
    soundFX.tap(soundEnabled);
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((r) => r + 1);
      setPickedIdx(null);
      setSolved(false);
      setEliminatedIdx(null);
    } else {
      soundFX.win(soundEnabled);
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete(stars);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Round {roundIdx + 1} of {rounds.length}
        </p>
        <button
          type="button"
          onClick={handleHint}
          className="tap-bounce min-h-[44px] px-3 rounded-xl bg-yellow-300 text-slate-950 font-bold text-sm flex items-center gap-1.5 hover:bg-yellow-200"
        >
          <Lightbulb className="w-4 h-4" />
          <span>Hint</span>
        </button>
      </div>

      <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 text-center">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900">{current.prompt}</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {current.items.map((item, idx) => {
          const isOdd = solved && idx === current.oddIndex;
          const isWrong = pickedIdx === idx && idx !== current.oddIndex;
          const isEliminated = eliminatedIdx === idx;

          return (
            <button
              key={`${current.id}-${item.label}-${idx}`}
              type="button"
              onClick={() => handlePick(idx)}
              disabled={isEliminated}
              className={`tap-bounce w-full h-full min-w-0 min-h-[136px] rounded-3xl border-[3px] p-3 flex flex-col items-center justify-center gap-2 transition-all ${
                isOdd
                  ? 'bg-emerald-50 border-emerald-400 shadow-md'
                  : isWrong
                  ? 'bg-rose-50 border-rose-400'
                  : isEliminated
                  ? 'bg-slate-100 border-slate-200 opacity-45'
                  : 'bg-sky-50 border-sky-200 hover:border-sky-400 shadow-sm'
              }`}
            >
              <KidIllustration name={item.illustration} className="w-20 h-20 rounded-2xl p-1 bg-white" />
              <span className="text-base font-bold text-slate-900">{item.label}</span>
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-950">You spotted it!</p>
              <p className="text-sm text-emerald-900">{current.explanation}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-300 shrink-0"
          >
            <span>{roundIdx + 1 < rounds.length ? 'Next' : 'Finish'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
