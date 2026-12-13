import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX, stopSpeaking } from '../utils/sound';

interface MathsGameProps {
  puzzleId: string;
  packIndex?: number;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled?: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

interface VisualAid {
  type: 'repeat' | 'addition' | 'single' | 'compare';
  item: string;
  count?: number;
  countB?: number;
  labelA?: string;
  labelB?: string;
}

interface QuestionItem {
  prompt: string;
  visual: VisualAid;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MATHS_QUESTIONS_BY_LEVEL: Record<DifficultyLevel, QuestionItem[]> = {
  basic: [
    {
      prompt: 'Count the 3D apples: How many are there?',
      visual: { type: 'repeat', item: 'apple', count: 3 },
      options: ['2', '3', '4', '5'],
      correctIndex: 1,
      explanation: 'There are 3 delicious red apples!',
    },
    {
      prompt: 'Count the glowing 3D stars: How many are there?',
      visual: { type: 'repeat', item: 'star', count: 5 },
      options: ['4', '5', '6', '3'],
      correctIndex: 1,
      explanation: 'There are 5 bright shining stars!',
    },
    {
      prompt: 'Count the 3D strawberries and find number four:',
      visual: { type: 'repeat', item: 'strawberry', count: 4 },
      options: ['2', '4', '6', '8'],
      correctIndex: 1,
      explanation: 'You found number 4 with 4 sweet strawberries!',
    },
    {
      prompt: 'Count the 3D balloons and find number seven:',
      visual: { type: 'repeat', item: 'balloon', count: 7 },
      options: ['7', '5', '3', '9'],
      correctIndex: 0,
      explanation: 'You found number 7 with 7 cheerful balloons!',
    },
    {
      prompt: 'What number comes next? 1, 2, 3, _',
      visual: { type: 'repeat', item: 'duck', count: 3 },
      options: ['3', '4', '5', '6'],
      correctIndex: 1,
      explanation: '1, 2, 3, 4! Four little ducks!',
    },
    {
      prompt: 'What number comes next? 5, 6, 7, _',
      visual: { type: 'repeat', item: 'turtle', count: 5 },
      options: ['7', '8', '9', '10'],
      correctIndex: 1,
      explanation: '5, 6, 7, 8! Eight turtles!',
    },
    {
      prompt: 'Which number is bigger? 3 or 8',
      visual: { type: 'compare', item: 'carrot', count: 3, countB: 8, labelA: '3 Carrots', labelB: '8 Carrots' },
      options: ['3', '8', 'Both equal', 'Neither'],
      correctIndex: 1,
      explanation: '8 is bigger than 3!',
    },
    {
      prompt: 'Which number is smaller? 9 or 2',
      visual: { type: 'compare', item: 'tree', count: 9, countB: 2, labelA: '9 Trees', labelB: '2 Trees' },
      options: ['9', '2', 'Both equal', 'Neither'],
      correctIndex: 1,
      explanation: '2 is smaller than 9!',
    },
    {
      prompt: 'Match number 3 to the group with 3 items:',
      visual: { type: 'repeat', item: 'apple', count: 3 },
      options: ['2 items', '3 items', '4 items', '1 item'],
      correctIndex: 1,
      explanation: 'Number 3 matches the group with 3 apples!',
    },
    {
      prompt: 'Which shape has 3 sides?',
      visual: { type: 'single', item: 'castle' },
      options: ['Square', 'Circle', 'Triangle', 'Rectangle'],
      correctIndex: 2,
      explanation: 'A Triangle has 3 sides and 3 corners!',
    },
  ],
  intermediate: [
    {
      prompt: 'What is 5 + 4 = ?',
      visual: { type: 'addition', item: 'orange', count: 5, countB: 4 },
      options: ['8', '9', '10', '7'],
      correctIndex: 1,
      explanation: '5 oranges + 4 oranges = 9 oranges!',
    },
    {
      prompt: 'What is 12 - 5 = ?',
      visual: { type: 'repeat', item: 'clownfish', count: 7 },
      options: ['6', '7', '8', '9'],
      correctIndex: 1,
      explanation: '12 - 5 = 7 swimming fish!',
    },
    {
      prompt: 'Skip counting by 2: 2, 4, 6, _',
      visual: { type: 'repeat', item: 'cherry', count: 4 },
      options: ['7', '8', '9', '10'],
      correctIndex: 1,
      explanation: '2, 4, 6, 8 cherries!',
    },
    {
      prompt: 'Skip counting by 5: 5, 10, 15, _',
      visual: { type: 'repeat', item: 'flower', count: 4 },
      options: ['18', '20', '25', '30'],
      correctIndex: 1,
      explanation: '5, 10, 15, 20 flowers!',
    },
    {
      prompt: 'Number pattern: 10, 20, 30, _',
      visual: { type: 'repeat', item: 'train', count: 4 },
      options: ['35', '40', '50', '25'],
      correctIndex: 1,
      explanation: '10, 20, 30, 40! Adding 10 each time!',
    },
    {
      prompt: 'True or False: 15 is greater than 12',
      visual: { type: 'compare', item: 'book', count: 5, countB: 2, labelA: '15 Books', labelB: '12 Books' },
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! 15 is indeed greater than 12.',
    },
    {
      prompt: 'What is 8 + 7 = ?',
      visual: { type: 'addition', item: 'cupcake', count: 8, countB: 7 },
      options: ['14', '15', '16', '13'],
      correctIndex: 1,
      explanation: '8 cupcakes + 7 cupcakes = 15 cupcakes!',
    },
    {
      prompt: 'What is 15 - 6 = ?',
      visual: { type: 'repeat', item: 'sailboat', count: 9 },
      options: ['8', '9', '10', '7'],
      correctIndex: 1,
      explanation: '15 - 6 = 9 sailboats left!',
    },
    {
      prompt: 'Number pattern: 3, 6, 9, _',
      visual: { type: 'repeat', item: 'bus', count: 4 },
      options: ['10', '11', '12', '15'],
      correctIndex: 2,
      explanation: '3, 6, 9, 12! Adding 3 each step!',
    },
    {
      prompt: 'What time is shown when the clock points to 3?',
      visual: { type: 'single', item: 'sun' },
      options: ['3 o\'clock', '6 o\'clock', '12 o\'clock', '9 o\'clock'],
      correctIndex: 0,
      explanation: 'It is 3 o\'clock!',
    },
    {
      prompt: 'What is 9 + 6 = ?',
      visual: { type: 'addition', item: 'pineapple', count: 9, countB: 6 },
      options: ['14', '15', '16', '13'],
      correctIndex: 1,
      explanation: '9 pineapples + 6 pineapples = 15 pineapples!',
    },
    {
      prompt: 'What is 14 - 6 = ?',
      visual: { type: 'repeat', item: 'crab', count: 8 },
      options: ['7', '8', '9', '6'],
      correctIndex: 1,
      explanation: '14 - 6 = 8 little beach crabs!',
    },
    {
      prompt: 'Double 6 avocados (6 + 6) = ?',
      visual: { type: 'addition', item: 'avocado', count: 6, countB: 6 },
      options: ['10', '11', '12', '14'],
      correctIndex: 2,
      explanation: '6 avocados + 6 avocados = 12 green avocados!',
    },
    {
      prompt: 'Skip counting by 2: 12, 14, 16, _',
      visual: { type: 'repeat', item: 'scooter', count: 4 },
      options: ['17', '18', '19', '20'],
      correctIndex: 1,
      explanation: 'Adding 2 each step gives 18!',
    },
    {
      prompt: 'Which number is odd? 4, 8, 11, or 14',
      visual: { type: 'single', item: 'pumpkin' },
      options: ['4', '8', '11', '14'],
      correctIndex: 2,
      explanation: '11 is an odd number while 4, 8, and 14 are even!',
    },
  ],
  difficult: [
    {
      prompt: 'Addition: What is 45 + 23 = ?',
      visual: { type: 'single', item: 'star' },
      options: ['68', '65', '78', '58'],
      correctIndex: 0,
      explanation: '40 + 20 = 60, and 5 + 3 = 8. So 45 + 23 = 68!',
    },
    {
      prompt: 'Subtraction: What is 78 - 34 = ?',
      visual: { type: 'single', item: 'crown' },
      options: ['42', '44', '54', '34'],
      correctIndex: 1,
      explanation: '70 - 30 = 40, and 8 - 4 = 4. So 78 - 34 = 44!',
    },
    {
      prompt: 'Multiplication table: 2 groups of 4 cars (2 × 4) = ?',
      visual: { type: 'repeat', item: 'car', count: 8 },
      options: ['6', '8', '10', '12'],
      correctIndex: 1,
      explanation: '2 × 4 = 8 cars!',
    },
    {
      prompt: 'Multiplication table: 5 × 6 = ?',
      visual: { type: 'repeat', item: 'star', count: 6 },
      options: ['25', '30', '35', '20'],
      correctIndex: 1,
      explanation: '5 × 6 = 30!',
    },
    {
      prompt: 'Missing number: 12, 16, 20, _',
      visual: { type: 'repeat', item: 'rocket', count: 4 },
      options: ['22', '24', '26', '28'],
      correctIndex: 1,
      explanation: 'The numbers count up by 4: 24!',
    },
    {
      prompt: 'Tom has 10 apples and gives 3 away. How many left?',
      visual: { type: 'repeat', item: 'apple', count: 7 },
      options: ['6', '7', '8', '5'],
      correctIndex: 1,
      explanation: '10 - 3 = 7 apples left!',
    },
    {
      prompt: '4 kids have 2 donuts each. How many donuts in total?',
      visual: { type: 'repeat', item: 'donut', count: 8 },
      options: ['6', '8', '10', '12'],
      correctIndex: 1,
      explanation: '4 × 2 = 8 donuts in total!',
    },
    {
      prompt: 'What is half of 8 apples? (8 ÷ 2)',
      visual: { type: 'compare', item: 'apple', count: 4, countB: 4, labelA: 'Half (4)', labelB: 'Half (4)' },
      options: ['3', '4', '5', '2'],
      correctIndex: 1,
      explanation: 'Half of 8 is 4 apples!',
    },
    {
      prompt: 'What is a quarter of 12 stars? (12 ÷ 4)',
      visual: { type: 'repeat', item: 'star', count: 3 },
      options: ['2', '3', '4', '6'],
      correctIndex: 1,
      explanation: 'A quarter of 12 is 3 stars!',
    },
    {
      prompt: 'Multiplication table: 10 × 7 = ?',
      visual: { type: 'repeat', item: 'crown', count: 7 },
      options: ['60', '70', '80', '100'],
      correctIndex: 1,
      explanation: '10 × 7 = 70!',
    },
    {
      prompt: 'Addition: What is 56 + 27 = ?',
      visual: { type: 'single', item: 'violin' },
      options: ['73', '83', '84', '79'],
      correctIndex: 1,
      explanation: '50 + 20 = 70, and 6 + 7 = 13. So 56 + 27 = 83!',
    },
    {
      prompt: 'Subtraction: What is 92 - 38 = ?',
      visual: { type: 'single', item: 'tractor' },
      options: ['54', '56', '64', '44'],
      correctIndex: 0,
      explanation: '92 - 30 = 62, and 62 - 8 = 54!',
    },
    {
      prompt: 'Multiplication table: 3 × 7 = ?',
      visual: { type: 'repeat', item: 'telescope', count: 7 },
      options: ['18', '21', '24', '27'],
      correctIndex: 1,
      explanation: '3 groups of 7 equals 21!',
    },
    {
      prompt: 'Multiplication table: 4 × 6 = ?',
      visual: { type: 'repeat', item: 'lantern', count: 6 },
      options: ['20', '22', '24', '28'],
      correctIndex: 2,
      explanation: '4 × 6 = 24 glowing lanterns!',
    },
    {
      prompt: 'Share 18 shells equally among 3 kids (18 ÷ 3) = ?',
      visual: { type: 'repeat', item: 'submarine', count: 6 },
      options: ['5', '6', '7', '9'],
      correctIndex: 1,
      explanation: '18 ÷ 3 = 6 shells for each child!',
    },
    {
      prompt: 'A baker made 24 croissants and sold 9. How many left?',
      visual: { type: 'single', item: 'croissant' },
      options: ['14', '15', '16', '13'],
      correctIndex: 1,
      explanation: '24 - 9 = 15 warm croissants left!',
    },
    {
      prompt: 'How many sides does a pentagon have?',
      visual: { type: 'single', item: 'flamingo' },
      options: ['4', '5', '6', '8'],
      correctIndex: 1,
      explanation: 'A pentagon always has 5 straight sides!',
    },
    {
      prompt: 'Missing number sequence: 35, 42, 49, _',
      visual: { type: 'repeat', item: 'windmill', count: 4 },
      options: ['54', '56', '58', '63'],
      correctIndex: 1,
      explanation: 'Counting up by 7 each step gives 56!',
    },
    {
      prompt: 'What is half of 30? (30 ÷ 2)',
      visual: { type: 'compare', item: 'whale', count: 5, countB: 5, labelA: 'Half (15)', labelB: 'Half (15)' },
      options: ['12', '14', '15', '16'],
      correctIndex: 2,
      explanation: 'Half of 30 is 15!',
    },
    {
      prompt: '3 squirrels find 8 acorns each. How many acorns in all?',
      visual: { type: 'repeat', item: 'acorn', count: 8 },
      options: ['21', '24', '27', '18'],
      correctIndex: 1,
      explanation: '3 × 8 = 24 crunchy acorns in total!',
    },
  ],
};

export const MathsGame: React.FC<MathsGameProps> = ({
  packIndex,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
}) => {
  const list = MATHS_QUESTIONS_BY_LEVEL[level];
  const levelOffset = level === 'basic' ? 0 : level === 'intermediate' ? 10 : 25;
  const rawIndex = packIndex !== undefined ? packIndex - 1 : Math.max(0, variantSeed - levelOffset);
  const qIndex = rawIndex % list.length;
  const question = list[qIndex];

  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    stopSpeaking();
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    setSelectedOpt(null);
    setIsCorrect(null);
    setAttempts(0);
  }, [packIndex, variantSeed, level]);

  const handleSelect = (idx: number) => {
    if (isCorrect === true) return;
    setSelectedOpt(idx);
    const correct = idx === question.correctIndex;
    setIsCorrect(correct);
    setAttempts((prev) => prev + 1);

    if (correct) {
      soundFX.win(soundEnabled);
      const stars = attempts === 0 ? 3 : attempts === 1 ? 2 : 1;
      onComplete(stars);
    } else {
      soundFX.tap(soundEnabled);
    }
  };

  const renderVisual = () => {
    const { visual } = question;
    const itemSrc = `/src/assets/images/3d_items/${visual.item}.jpg`;

    if (visual.type === 'repeat') {
      const count = visual.count ?? 1;
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-3xl bg-amber-50/70 border border-amber-200/90 shadow-inner max-w-lg mx-auto">
          {Array.from({ length: Math.min(count, 10) }).map((_, i) => (
            <div
              key={i}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-xs border border-amber-200 bg-white ring-2 ring-white"
            >
              <img
                src={itemSrc}
                alt={visual.item}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none"
              />
            </div>
          ))}
        </div>
      );
    }

    if (visual.type === 'addition') {
      const countA = visual.count ?? 1;
      const countB = visual.countB ?? 1;
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 p-3.5 rounded-3xl bg-amber-50/70 border border-amber-200/90 shadow-inner max-w-lg mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {Array.from({ length: Math.min(countA, 8) }).map((_, i) => (
              <div key={i} className="w-12 h-12 rounded-xl overflow-hidden shadow-xs border bg-white">
                <img src={itemSrc} alt={visual.item} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <span className="font-display font-bold text-2xl text-amber-900">+</span>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {Array.from({ length: Math.min(countB, 8) }).map((_, i) => (
              <div key={i} className="w-12 h-12 rounded-xl overflow-hidden shadow-xs border bg-white">
                <img src={itemSrc} alt={visual.item} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (visual.type === 'compare') {
      return (
        <div className="flex items-center justify-center gap-4 p-3 rounded-3xl bg-amber-50/70 border border-amber-200/90 shadow-inner max-w-lg mx-auto">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold text-amber-900">{visual.labelA}</span>
            <div className="flex flex-wrap justify-center gap-1 max-w-[130px]">
              {Array.from({ length: Math.min(visual.count ?? 1, 9) }).map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-xl overflow-hidden shadow-xs border bg-white">
                  <img src={itemSrc} alt={visual.item} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          <span className="font-display font-bold text-xl text-amber-800">vs</span>
          <div className="text-center space-y-1">
            <span className="text-xs font-bold text-amber-900">{visual.labelB}</span>
            <div className="flex flex-wrap justify-center gap-1 max-w-[130px]">
              {Array.from({ length: Math.min(visual.countB ?? 1, 9) }).map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-xl overflow-hidden shadow-xs border bg-white">
                  <img src={itemSrc} alt={visual.item} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="mx-auto w-32 h-32 sm:w-36 sm:h-36 rounded-3xl overflow-hidden shadow-md ring-4 ring-amber-100 bg-white border border-amber-200">
        <img
          src={itemSrc}
          alt={visual.item}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none"
        />
      </div>
    );
  };

  return (
    <div className="max-w-xl mx-auto p-5 sm:p-6 bg-white rounded-3xl card-depth border border-amber-200 text-center space-y-5">
      <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-amber-200">
        <span>Maths Fun Activity</span>
      </div>

      {renderVisual()}

      <div className="space-y-1">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
          {question.prompt}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOpt === idx;
          const showSuccess = isCorrect && isSelected;
          const showError = selectedOpt === idx && isCorrect === false;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`btn-tactile min-h-[58px] rounded-2xl p-3.5 font-display font-bold text-lg sm:text-xl border transition-all flex items-center justify-between shadow-xs ${
                showSuccess
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-emerald-200 scale-[1.02]'
                  : showError
                  ? 'bg-rose-100 border-rose-300 text-rose-900 animate-shake'
                  : isSelected
                  ? 'bg-amber-50 border-amber-400 text-amber-950'
                  : 'bg-slate-50 border-slate-200 hover:bg-amber-50 hover:border-amber-300 text-slate-800'
              }`}
            >
              <span className="flex-1 text-center">{opt}</span>
              {showSuccess && <CheckCircle2 className="w-5 h-5 shrink-0" />}
              {showError && <XCircle className="w-5 h-5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {isCorrect === true && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900 animate-in fade-in space-y-1">
          <p className="font-display font-bold text-base sm:text-lg">Brilliant Maths!</p>
          <p className="text-xs sm:text-sm font-semibold">{question.explanation}</p>
        </div>
      )}

      {isCorrect === false && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-amber-900 text-xs sm:text-sm font-semibold">
          Try again! You can do it.
        </div>
      )}
    </div>
  );
};
