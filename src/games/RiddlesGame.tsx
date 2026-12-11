import React, { useEffect, useState } from 'react';
import { Lightbulb, Volume2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { getRiddlesForPack } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX, speakText } from '../utils/sound';

interface RiddlesGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

export const RiddlesGame: React.FC<RiddlesGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  voiceEnabled,
  onComplete,
  onUseHint,
}) => {
  const riddles = getRiddlesForPack(variantSeed);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [showPictureHint, setShowPictureHint] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);

  useEffect(() => {
    setIndex(0);
    setSelected(null);
    setSolved(false);
    setShowPictureHint(false);
    setWrongAttempts(0);
  }, [puzzleId, variantSeed, level]);

  const current = riddles[index];

  const handleChoice = (label: string) => {
    if (solved) return;
    setSelected(label);
    if (label === current.answer) {
      soundFX.success(soundEnabled);
      setSolved(true);
      if (voiceEnabled) {
        speakText(`Yes! ${current.answer}. ${current.funFact}`, voiceEnabled);
      }
    } else {
      soundFX.oops(soundEnabled);
      setWrongAttempts((w) => w + 1);
    }
  };

  const handleNext = () => {
    soundFX.tap(soundEnabled);
    if (index + 1 < riddles.length) {
      setIndex((i) => i + 1);
      setSelected(null);
      setSolved(false);
      setShowPictureHint(false);
    } else {
      soundFX.win(soundEnabled);
      const stars = wrongAttempts === 0 ? 3 : wrongAttempts <= 2 ? 2 : 1;
      onComplete(stars);
    }
  };

  const handleHint = () => {
    if (showPictureHint) return;
    if (!onUseHint()) return;
    soundFX.tap(soundEnabled);
    setShowPictureHint(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Riddle {index + 1} of {riddles.length}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speakText(current.question, true)}
            className="tap-bounce min-h-[44px] px-3 rounded-xl bg-sky-100 text-sky-950 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-200"
          >
            <Volume2 className="w-4 h-4" />
            <span>Read</span>
          </button>
          <button
            type="button"
            onClick={handleHint}
            className="tap-bounce min-h-[44px] px-3 rounded-xl bg-yellow-300 text-slate-950 font-bold text-sm flex items-center gap-1.5 hover:bg-yellow-200"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Picture Clue</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-yellow-50 border-2 border-yellow-200 p-5 text-center">
        <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
          {current.question}
        </p>

        {showPictureHint || solved ? (
          <div className="mt-4 inline-flex flex-col items-center rounded-2xl bg-white px-5 py-3 border border-yellow-300 shadow-sm">
            <KidIllustration name={current.hintIllustration} className="w-24 h-24 rounded-2xl" />
            <p className="mt-1.5 text-xs font-bold text-slate-600">{current.hintText}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm font-semibold text-amber-800">
            Clue: {current.hintText}
          </p>
        )}
      </div>

      <div className={`grid gap-3 ${current.choices.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {current.choices.map((choice) => {
          const isPicked = selected === choice.label;
          const isRight = solved && choice.label === current.answer;
          const isWrong = isPicked && choice.label !== current.answer;

          return (
            <button
              key={choice.label}
              type="button"
              onClick={() => handleChoice(choice.label)}
              className={`tap-bounce min-h-[124px] rounded-2xl border-3 p-3 flex flex-col items-center justify-center gap-2 transition-all ${
                isRight
                  ? 'bg-emerald-50 border-emerald-400 shadow-md'
                  : isWrong
                  ? 'bg-rose-50 border-rose-400'
                  : 'bg-sky-50 border-sky-200 hover:border-sky-400 shadow-sm'
              }`}
            >
              <KidIllustration name={choice.illustration} className="w-16 h-16 rounded-2xl p-1" />
              <span className="text-sm sm:text-base font-bold text-slate-900">{choice.label}</span>
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-950">Great Thinking!</p>
              <p className="text-sm text-emerald-900">{current.funFact}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-300 shrink-0"
          >
            <span>{index + 1 < riddles.length ? 'Next Riddle' : 'Finish'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
