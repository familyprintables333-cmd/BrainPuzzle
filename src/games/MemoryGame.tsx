import React, { useEffect, useRef, useState } from 'react';
import { Eye, Lightbulb, RotateCcw, Star } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { MEMORY_POOLS } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX } from '../utils/sound';

interface MemoryGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

interface MemoryCard {
  uid: number;
  illustration: string;
  matched: boolean;
}

function buildDeck(variantSeed: number): { cards: MemoryCard[]; pairCount: number } {
  const pool = MEMORY_POOLS[variantSeed % MEMORY_POOLS.length];
  const doubled = [...pool, ...pool].map((illustration, idx) => ({
    uid: idx,
    illustration,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return { cards: doubled, pairCount: pool.length };
}

export const MemoryGame: React.FC<MemoryGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const initialDeck = buildDeck(variantSeed);
  const [cards, setCards] = useState<MemoryCard[]>(initialDeck.cards);
  const [pairCount, setPairCount] = useState<number>(initialDeck.pairCount);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [peekIndices, setPeekIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const completedRef = useRef(false);
  const peekTimerRef = useRef<number | null>(null);

  const clearPeekTimer = () => {
    if (peekTimerRef.current !== null) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearPeekTimer();
    completedRef.current = false;
    const fresh = buildDeck(variantSeed);
    setCards(fresh.cards);
    setPairCount(fresh.pairCount);
    setFlippedIndices([]);
    setPeekIndices([]);
    setMoves(0);
    setLocked(false);
    return () => clearPeekTimer();
  }, [puzzleId, variantSeed, level]);

  const matchedPairs = cards.filter((c) => c.matched).length / 2;

  useEffect(() => {
    if (pairCount > 0 && matchedPairs === pairCount && !completedRef.current) {
      completedRef.current = true;
      soundFX.win(soundEnabled);
      const stars = moves <= pairCount + 4 ? 3 : moves <= pairCount * 2 ? 2 : 1;
      const timer = window.setTimeout(() => onComplete(stars), 450);
      return () => window.clearTimeout(timer);
    }
  }, [matchedPairs, pairCount, moves, soundEnabled, onComplete]);

  const handleCardTap = (idx: number) => {
    if (locked || cards[idx].matched || flippedIndices.includes(idx)) return;
    soundFX.flip(soundEnabled);

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const [first, second] = nextFlipped;
      if (cards[first].illustration === cards[second].illustration) {
        window.setTimeout(() => {
          soundFX.success(soundEnabled);
          setCards((prev) =>
            prev.map((c, i) => (i === first || i === second ? { ...c, matched: true } : c))
          );
          setFlippedIndices([]);
          setPeekIndices([]);
          setLocked(false);
        }, 320);
      } else {
        window.setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 780);
      }
    }
  };

  const handleHint = () => {
    if (locked || peekIndices.length > 0) return;
    const unmatched = cards
      .map((c, i) => ({ c, i }))
      .filter(({ c }) => !c.matched);
    if (unmatched.length < 2) return;

    // Prefer matching the currently flipped card if one card is already open
    const openIdx = flippedIndices.length === 1 ? flippedIndices[0] : -1;
    const first =
      openIdx !== -1
        ? unmatched.find((x) => x.i === openIdx) ?? unmatched[0]
        : unmatched[0];
    const match = unmatched.find(
      (x) => x.i !== first.i && x.c.illustration === first.c.illustration
    );
    if (!match) return;
    if (!onUseHint()) return;

    soundFX.flip(soundEnabled);
    clearPeekTimer();
    setPeekIndices([first.i, match.i]);
    peekTimerRef.current = window.setTimeout(() => {
      setPeekIndices([]);
      peekTimerRef.current = null;
    }, 2200);
  };

  const handleReset = () => {
    soundFX.tap(soundEnabled);
    clearPeekTimer();
    completedRef.current = false;
    const fresh = buildDeck(variantSeed);
    setCards(fresh.cards);
    setPairCount(fresh.pairCount);
    setFlippedIndices([]);
    setPeekIndices([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
        <div className="text-sm font-bold text-slate-700 tabular-nums">
          Pairs: <span className="font-display text-sky-700 text-base">{matchedPairs}</span> / {pairCount} · Moves: {moves}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={locked || peekIndices.length > 0}
            className="btn-tactile min-h-[40px] px-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-yellow-300 disabled:opacity-60 shadow-xs"
          >
            <Lightbulb className="w-4 h-4 fill-amber-950" />
            <span>Peek Pair</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Restart memory game"
            className="btn-tactile min-h-[40px] min-w-[40px] rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {peekIndices.length === 2 && (
        <div className="rounded-2xl bg-gradient-to-r from-amber-100 to-yellow-100 border border-amber-300/90 px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-950 flex items-center justify-center gap-2 shadow-xs animate-pulse">
          <Eye className="w-4 h-4 text-amber-700 shrink-0" />
          <span>Peek Pair! Remember these two glowing cards!</span>
        </div>
      )}

      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto pt-2">
        {cards.map((card, idx) => {
          const isPeeked = peekIndices.includes(idx);
          const isOpen = card.matched || flippedIndices.includes(idx) || isPeeked;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardTap(idx)}
              aria-label={isOpen ? card.illustration.replace('_', ' ') : `Hidden card ${idx + 1}`}
              className={`btn-tactile w-full min-w-0 aspect-square rounded-2xl overflow-hidden flex items-center justify-center transition-all ${
                isPeeked
                  ? 'bg-yellow-50 border-2 border-amber-400 ring-4 ring-yellow-300 shadow-lg scale-105 p-1'
                  : card.matched
                  ? 'bg-emerald-50 border border-emerald-400 shadow-xs p-1'
                  : isOpen
                  ? 'bg-white border-2 border-sky-400 shadow-md p-1 scale-105'
                  : 'bg-gradient-to-br from-sky-400 via-sky-500 to-sky-600 border border-sky-300/80 hover:from-sky-300 shadow-sm'
              }`}
            >
              {isOpen ? (
                <KidIllustration
                  name={card.illustration}
                  className="w-full h-full rounded-xl bg-white shadow-inner"
                />
              ) : (
                <Star className="w-8 h-8 fill-yellow-300 text-yellow-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
