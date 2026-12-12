import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound';

interface EnglishGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

interface QuestionItem {
  prompt: string;
  subPrompt?: string;
  image3D: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ENGLISH_QUESTIONS_BY_LEVEL: Record<DifficultyLevel, QuestionItem[]> = {
  basic: [
    { prompt: 'What letter does Apple start with?', image3D: '/src/assets/images/3d_items/apple.jpg', options: ['B', 'A', 'C', 'D'], correctIndex: 1, explanation: 'Apple starts with the letter A!' },
    { prompt: 'What letter does Banana start with?', image3D: '/src/assets/images/3d_items/banana.jpg', options: ['B', 'A', 'S', 'T'], correctIndex: 0, explanation: 'Banana starts with the letter B!' },
    { prompt: 'What letter does Cat start with?', image3D: '/src/assets/images/3d_items/cat.jpg', options: ['D', 'C', 'A', 'B'], correctIndex: 1, explanation: 'Cat starts with the letter C!' },
    { prompt: 'What letter does Dog start with?', image3D: '/src/assets/images/3d_items/dog.jpg', options: ['D', 'P', 'B', 'M'], correctIndex: 0, explanation: 'Dog starts with the letter D!' },
    { prompt: 'What letter does Elephant start with?', image3D: '/src/assets/images/3d_items/elephant.jpg', options: ['A', 'E', 'F', 'G'], correctIndex: 1, explanation: 'Elephant starts with E!' },
    { prompt: 'Which word rhymes with Cat?', image3D: '/src/assets/images/3d_items/cat.jpg', options: ['Dog', 'Hat', 'Sun', 'Car'], correctIndex: 1, explanation: 'Cat and Hat rhyme together!' },
    { prompt: 'Which word rhymes with Pig?', image3D: '/src/assets/images/3d_items/rabbit.jpg', options: ['Wig', 'Box', 'Pen', 'Cup'], correctIndex: 0, explanation: 'Pig and Wig rhyme together!' },
    { prompt: 'Find the missing letter in C _ T', image3D: '/src/assets/images/3d_items/cat.jpg', options: ['A', 'O', 'I', 'E'], correctIndex: 0, explanation: 'CAT is spelled with A!' },
    { prompt: 'Find the missing letter in D _ G', image3D: '/src/assets/images/3d_items/dog.jpg', options: ['U', 'O', 'I', 'A'], correctIndex: 1, explanation: 'DOG is spelled with O!' },
    { prompt: 'Match: A is for...', image3D: '/src/assets/images/3d_items/apple.jpg', options: ['Apple', 'Ball', 'Cat', 'Dog'], correctIndex: 0, explanation: 'A is for Apple!' },
  ],
  intermediate: [
    { prompt: 'Complete the word: S _ N', image3D: '/src/assets/images/3d_items/sun.jpg', options: ['U', 'A', 'I', 'O'], correctIndex: 0, explanation: 'SUN is spelled S-U-N!' },
    { prompt: 'What is the opposite of Hot?', image3D: '/src/assets/images/3d_items/snowman.jpg', options: ['Warm', 'Cold', 'Wet', 'Soft'], correctIndex: 1, explanation: 'The opposite of Hot is Cold!' },
    { prompt: 'What is the opposite of Big?', image3D: '/src/assets/images/3d_items/snail.jpg', options: ['Tall', 'Small', 'Fast', 'Dark'], correctIndex: 1, explanation: 'The opposite of Big is Small!' },
    { prompt: 'Which one is the odd word out?', image3D: '/src/assets/images/3d_items/dog.jpg', options: ['Apple', 'Banana', 'Dog', 'Orange'], correctIndex: 2, explanation: 'Dog is an animal, while the others are fruits!' },
    { prompt: 'Spell the 4-letter word for a flying animal:', image3D: '/src/assets/images/3d_items/bird.jpg', options: ['BIRD', 'FISH', 'TREE', 'BOOK'], correctIndex: 0, explanation: 'B-I-R-D spells Bird!' },
    { prompt: 'Spell the 4-letter word that swims in water:', image3D: '/src/assets/images/3d_items/clownfish.jpg', options: ['BIRD', 'FISH', 'LION', 'STAR'], correctIndex: 1, explanation: 'F-I-S-H spells Fish!' },
    { prompt: 'Which word rhymes with Star?', image3D: '/src/assets/images/3d_items/star.jpg', options: ['Car', 'Dog', 'Sun', 'Hat'], correctIndex: 0, explanation: 'Star and Car rhyme!' },
    { prompt: 'Find the missing letter in B _ O K', image3D: '/src/assets/images/3d_items/book.jpg', options: ['O', 'A', 'E', 'I'], correctIndex: 0, explanation: 'BOOK is spelled B-O-O-K!' },
    { prompt: 'Which word means the same as happy?', image3D: '/src/assets/images/3d_items/teddy.jpg', options: ['Sad', 'Joyful', 'Mad', 'Tired'], correctIndex: 1, explanation: 'Joyful means happy!' },
    { prompt: 'Choose the correct spelling of House:', image3D: '/src/assets/images/3d_items/castle.jpg', options: ['Hous', 'House', 'Howse', 'Hows'], correctIndex: 1, explanation: 'House is spelled H-O-U-S-E!' },
  ],
  difficult: [
    { prompt: 'Spell the 5-letter word for a growing plant:', image3D: '/src/assets/images/3d_items/tree.jpg', options: ['PLANT', 'TIGER', 'STONE', 'HOUSE'], correctIndex: 0, explanation: 'P-L-A-N-T spells Plant!' },
    { prompt: 'Choose correct spelling for a striped jungle cat:', image3D: '/src/assets/images/3d_items/lion.jpg', options: ['TIGER', 'TYGER', 'TAIGER', 'TIGAR'], correctIndex: 0, explanation: 'Tiger is spelled T-I-G-E-R!' },
    { prompt: 'Which word is a synonym for Fast?', image3D: '/src/assets/images/3d_items/airplane.jpg', options: ['Slow', 'Quick', 'Heavy', 'Quiet'], correctIndex: 1, explanation: 'Quick means the same as fast!' },
    { prompt: 'Complete the sentence: The cat drinks ...', image3D: '/src/assets/images/3d_items/cat.jpg', options: ['milk', 'rock', 'paper', 'air'], correctIndex: 0, explanation: 'Cats love to drink milk!' },
    { prompt: 'Complete the sentence: The bird flies in the ...', image3D: '/src/assets/images/3d_items/bird.jpg', options: ['water', 'sky', 'ground', 'box'], correctIndex: 1, explanation: 'Birds fly high in the sky!' },
    { prompt: 'What does "Tiny" mean?', image3D: '/src/assets/images/3d_items/ladybug.jpg', options: ['Very big', 'Very small', 'Very loud', 'Very old'], correctIndex: 1, explanation: 'Tiny means very small!' },
    { prompt: 'What does "Brave" mean?', image3D: '/src/assets/images/3d_items/crown.jpg', options: ['Scared', 'Fearless & bold', 'Sleepy', 'Cold'], correctIndex: 1, explanation: 'Brave means fearless and bold!' },
    { prompt: 'Alphabetical order: Which word comes first?', image3D: '/src/assets/images/3d_items/apple.jpg', options: ['Cat', 'Apple', 'Dog'], correctIndex: 1, explanation: 'Apple comes first in the alphabet (A).' },
    { prompt: 'Alphabetical order: Which word comes last?', image3D: '/src/assets/images/3d_items/zebra.jpg', options: ['Bear', 'Lion', 'Zebra'], correctIndex: 2, explanation: 'Zebra comes last in the alphabet (Z).' },
    { prompt: 'Choose the correct compound word:', image3D: '/src/assets/images/3d_items/flower.jpg', options: ['Sun+flower = Sunflower', 'Cat+dog = Catdog', 'Tree+house = Trehouse', 'Book+shelf = Bookshel'], correctIndex: 0, explanation: 'Sun + Flower makes Sunflower!' },
  ],
};

export const EnglishGame: React.FC<EnglishGameProps> = ({
  variantSeed,
  level,
  soundEnabled,
  voiceEnabled,
  onComplete,
}) => {
  const list = ENGLISH_QUESTIONS_BY_LEVEL[level];
  const qIndex = variantSeed % list.length;
  const question = list[qIndex];

  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    setSelectedOpt(null);
    setIsCorrect(null);
    setAttempts(0);
  }, [variantSeed, level]);

  const handleSelect = (idx: number) => {
    if (isCorrect === true) return;
    setSelectedOpt(idx);
    const correct = idx === question.correctIndex;
    setIsCorrect(correct);
    setAttempts((prev) => prev + 1);

    if (correct) {
      soundFX.win(soundEnabled);
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(question.explanation);
        window.speechSynthesis.speak(utter);
      }
      const stars = attempts === 0 ? 3 : attempts === 1 ? 2 : 1;
      onComplete(stars);
    } else {
      soundFX.tap(soundEnabled);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-5 sm:p-6 bg-white rounded-3xl card-depth border border-sky-200 text-center space-y-5">
      <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-sky-200">
        <span>English Fun Activity</span>
      </div>

      {/* 3D Illustration Scene Card */}
      <div className="mx-auto w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden shadow-md ring-4 ring-sky-100 bg-slate-50 border border-sky-200 flex items-center justify-center">
        <img
          src={question.image3D}
          alt={question.prompt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none transition-transform hover:scale-105 duration-300"
        />
      </div>

      <div className="space-y-1">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
          {question.prompt}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOpt === idx;
          const showSuccess = isCorrect && isSelected;
          const showError = selectedOpt === idx && isCorrect === false;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`btn-tactile min-h-[56px] rounded-2xl p-3.5 font-display font-bold text-base sm:text-lg border transition-all flex items-center justify-between shadow-xs ${
                showSuccess
                  ? 'bg-emerald-500 border-emerald-600 text-white shadow-emerald-200 scale-[1.02]'
                  : showError
                  ? 'bg-rose-100 border-rose-300 text-rose-900 animate-shake'
                  : isSelected
                  ? 'bg-sky-50 border-sky-400 text-sky-950'
                  : 'bg-slate-50 border-slate-200 hover:bg-sky-50 hover:border-sky-300 text-slate-800'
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
          <p className="font-display font-bold text-base sm:text-lg">Fantastic!</p>
          <p className="text-xs sm:text-sm font-semibold">{question.explanation}</p>
        </div>
      )}

      {isCorrect === false && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-amber-900 text-xs sm:text-sm font-semibold">
          Not quite! Try another choice.
        </div>
      )}
    </div>
  );
};
