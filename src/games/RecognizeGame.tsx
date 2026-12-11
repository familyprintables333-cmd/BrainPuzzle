import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { getRecognizeItemsForPack, RecognizeItem } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX, speakText } from '../utils/sound';

interface RecognizeGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onComplete: (stars: number) => void;
}

const SOUND_POOL = [
  'Meow, meow!',
  'Woof, woof!',
  'Moooo!',
  'Quack, quack!',
  'Bzzzzz!',
  'Roooar!',
  'Pawoo!',
  'Ribbit, ribbit!',
  'Boom, tap, boom!',
  'Tweet, tweet!',
  'Beep, beep!',
  'Wee-ooo, wee-ooo!',
  'Click, whistle!',
  'Hoo, hooo!',
  '3, 2, 1, Blast off!',
  'Choo-choo!',
];

export const RecognizeGame: React.FC<RecognizeGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  voiceEnabled,
  onComplete,
}) => {
  const items = useMemo(() => getRecognizeItemsForPack(variantSeed), [variantSeed]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [stage, setStage] = useState<'word' | 'sound' | 'done'>('word');
  const [pickedWord, setPickedWord] = useState<string | null>(null);
  const [pickedSound, setPickedSound] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    setRoundIdx(0);
    setStage('word');
    setPickedWord(null);
    setPickedSound(null);
    setMistakes(0);
  }, [puzzleId, variantSeed, level]);

  const current: RecognizeItem = items[roundIdx] ?? items[0];

  const wordChoices = useMemo(() => {
    const choiceCount = level === 'basic' ? 3 : 4;
    const others = items.filter((it) => it.id !== current.id).slice(0, choiceCount - 1);
    return [current, ...others].sort((a, b) => a.name.localeCompare(b.name));
  }, [items, current, level]);

  const soundChoices = useMemo(() => {
    if (!current.soundText) return [];
    const distractors = SOUND_POOL.filter((s) => s !== current.soundText).slice(
      (roundIdx * 2) % 8,
      ((roundIdx * 2) % 8) + 2
    );
    const list = [current.soundText, ...distractors];
    return list.sort((a, b) => a.localeCompare(b));
  }, [current.soundText, roundIdx]);

  const handlePickWord = (word: string) => {
    if (stage !== 'word') return;
    setPickedWord(word);
    if (word === current.name) {
      soundFX.success(soundEnabled);
      if (voiceEnabled) {
        speakText(current.name, voiceEnabled);
      }
      if (current.soundText) {
        setStage('sound');
      } else {
        setStage('done');
      }
    } else {
      soundFX.oops(soundEnabled);
      setMistakes((m) => m + 1);
    }
  };

  const handlePickSound = (soundOpt: string) => {
    if (stage !== 'sound') return;
    setPickedSound(soundOpt);
    if (soundOpt === current.soundText) {
      soundFX.success(soundEnabled);
      if (voiceEnabled) {
        speakText(`${current.name} says ${current.soundText}`, voiceEnabled);
      }
      setStage('done');
    } else {
      soundFX.oops(soundEnabled);
      setMistakes((m) => m + 1);
    }
  };

  const handleNext = () => {
    soundFX.tap(soundEnabled);
    if (roundIdx + 1 < items.length) {
      setRoundIdx((r) => r + 1);
      setStage('word');
      setPickedWord(null);
      setPickedSound(null);
    } else {
      soundFX.win(soundEnabled);
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete(stars);
    }
  };

  const soundQuestionText = `What sound does the ${current.name} make?`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Picture {roundIdx + 1} of {items.length}
        </p>
        <button
          type="button"
          onClick={() =>
            speakText(
              stage === 'sound' && current.soundText
                ? soundQuestionText
                : `What is this? ${level === 'difficult' ? current.clue : ''}`,
              true
            )
          }
          className="tap-bounce min-h-[44px] px-3 rounded-xl bg-sky-100 text-sky-950 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-200"
        >
          <Volume2 className="w-4 h-4" />
          <span>Listen</span>
        </button>
      </div>

      <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-200 p-6 text-center">
        <div className="mx-auto w-40 h-40 rounded-3xl overflow-hidden bg-white border-4 border-white shadow-md p-2 flex items-center justify-center">
          <KidIllustration name={current.illustration} className="w-full h-full rounded-2xl" />
        </div>
        <p className="mt-3 text-lg font-bold text-slate-900">
          {stage === 'sound' && current.soundText
            ? soundQuestionText
            : 'Choose the right word!'}
        </p>
        {level !== 'basic' && stage === 'word' && (
          <p className="mt-1 text-sm font-semibold text-emerald-800">Clue: {current.clue}</p>
        )}
      </div>

      {stage === 'word' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {wordChoices.map((opt) => {
            const isWrong = pickedWord === opt.name && opt.name !== current.name;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handlePickWord(opt.name)}
                className={`tap-bounce min-h-[56px] rounded-2xl border-[3px] px-4 py-3 text-lg font-bold transition-all ${
                  isWrong
                    ? 'bg-rose-50 border-rose-400 text-rose-900'
                    : 'bg-white border-sky-200 text-slate-900 hover:border-sky-400 shadow-sm'
                }`}
              >
                {opt.name}
              </button>
            );
          })}
        </div>
      )}

      {stage === 'sound' && soundChoices.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {soundChoices.map((soundOpt) => {
            const isWrong = pickedSound === soundOpt && soundOpt !== current.soundText;
            return (
              <button
                key={soundOpt}
                type="button"
                onClick={() => handlePickSound(soundOpt)}
                className={`tap-bounce min-h-[56px] rounded-2xl border-[3px] px-4 py-3 text-lg font-bold transition-all ${
                  isWrong
                    ? 'bg-rose-50 border-rose-400 text-rose-900'
                    : 'bg-yellow-50 border-yellow-300 text-slate-900 hover:border-yellow-500 shadow-sm'
                }`}
              >
                {soundOpt}
              </button>
            );
          })}
        </div>
      )}

      {stage === 'done' && (
        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-emerald-950">
                {current.name}
                {current.soundText ? ` says "${current.soundText}"` : '!'}
              </p>
              <p className="text-sm text-emerald-900">{current.clue}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="tap-bounce min-h-[48px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-bold flex items-center gap-1.5 hover:bg-emerald-300 shrink-0"
          >
            <span>{roundIdx + 1 < items.length ? 'Next' : 'Finish'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
