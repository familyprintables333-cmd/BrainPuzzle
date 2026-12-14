import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { getShadowRoundsForPack } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX } from '../utils/sound';

interface ShadowMatchGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

export const ShadowMatchGame: React.FC<ShadowMatchGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const rounds = getShadowRoundsForPack(level, variantSeed);
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [hintedLabel, setHintedLabel] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    setRoundIdx(0);
    setPicked(null);
    setSolved(false);
    setHintedLabel(null);
    setMistakes(0);
  }, [puzzleId, variantSeed, level]);

  const current = rounds[roundIdx];

  const handlePick = (label: string) => {
    if (solved) return;
    setPicked(label);
    if (label === current.target.label) {
      soundFX.success(soundEnabled);
      setSolved(true);
    } else {
      soundFX.oops(soundEnabled);
      setMistakes((m) => m + 1);
    }
  };

  const handleHint = () => {
    if (solved || hintedLabel) return;
    if (!onUseHint()) return;
    soundFX.tap(soundEnabled);
    setHintedLabel(current.target.label);
  };

  const handleNext = () => {
    soundFX.tap(soundEnabled);
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((r) => r + 1);
      setPicked(null);
      setSolved(false);
      setHintedLabel(null);
    } else {
      soundFX.win(soundEnabled);
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete(stars);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Match {roundIdx + 1} of {rounds.length}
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

      <div className="rounded-3xl bg-sky-50 border-2 border-sky-200 p-5 text-center">
        <p className="text-base font-bold text-slate-700 mb-3">
          Which shadow belongs to this <span className="text-sky-700">{current.target.label}</span>?
        </p>
        <div className="mx-auto w-32 h-32 rounded-3xl overflow-hidden bg-white border-2 border-sky-300 shadow-sm p-2 flex items-center justify-center">
          <KidIllustration name={current.target.illustration} className="w-full h-full rounded-2xl" />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {current.options.map((opt) => {
          const isMatch = solved && opt.label === current.target.label;
          const isWrong = picked === opt.label && opt.label !== current.target.label;
          const isHint = !solved && hintedLabel === opt.label;

          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handlePick(opt.label)}
              aria-label={`Shadow option ${opt.label}`}
              className={`tap-bounce w-[calc(33.333%-8px)] max-w-32 aspect-square rounded-3xl border-3 p-2 overflow-hidden flex flex-col items-center justify-center transition-all ${
                isMatch
                  ? 'bg-emerald-50 border-emerald-400 shadow-md'
                  : isWrong
                  ? 'bg-rose-50 border-rose-400'
                  : isHint
                  ? 'bg-yellow-50 border-yellow-400 ring-4 ring-yellow-200'
                  : 'bg-white border-sky-200 hover:border-sky-400 shadow-sm'
              }`}
            >
              <KidIllustration
                name={opt.illustration}
                shadowMode={!isMatch}
                className="w-full h-full min-w-0 min-h-0 rounded-2xl"
              />
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <p className="font-bold text-emerald-950">Exact shadow match!</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-bold flex items-center gap-1.5 hover:bg-emerald-300 shrink-0"
          >
            <span>{roundIdx + 1 < rounds.length ? 'Next' : 'Finish'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
