import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, Lightbulb, RotateCcw } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound';

interface JigsawGameProps {
  imageSrc: string;
  title: string;
  level: DifficultyLevel;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

interface PieceItem {
  id: number;
  correctIndex: number;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const JigsawGame: React.FC<JigsawGameProps> = ({
  imageSrc,
  title,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const gridSize = level === 'basic' ? 2 : level === 'intermediate' ? 3 : 4;
  const totalPieces = gridSize * gridSize;

  const [slots, setSlots] = useState<(number | null)[]>(() => Array(totalPieces).fill(null));
  const [trayPieces, setTrayPieces] = useState<number[]>(() =>
    shuffle(Array.from({ length: totalPieces }, (_, i) => i))
  );
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [moves, setMoves] = useState(0);
  const [dragPiece, setDragPiece] = useState<number | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    setSlots(Array(totalPieces).fill(null));
    setTrayPieces(shuffle(Array.from({ length: totalPieces }, (_, i) => i)));
    setSelectedPiece(null);
    setMoves(0);
  }, [totalPieces, imageSrc]);

  const piecesMeta: PieceItem[] = useMemo(
    () => Array.from({ length: totalPieces }, (_, i) => ({ id: i, correctIndex: i })),
    [totalPieces]
  );

  const correctCount = slots.filter((pieceId, idx) => pieceId === idx).length;

  useEffect(() => {
    if (correctCount === totalPieces && !completedRef.current) {
      completedRef.current = true;
      soundFX.win(soundEnabled);
      const stars = moves <= totalPieces + 3 ? 3 : moves <= totalPieces * 2 ? 2 : 1;
      const timer = window.setTimeout(() => onComplete(stars), 450);
      return () => window.clearTimeout(timer);
    }
  }, [correctCount, totalPieces, moves, soundEnabled, onComplete]);

  const placePieceInSlot = (pieceId: number, slotIndex: number) => {
    setMoves((m) => m + 1);
    const existingInSlot = slots[slotIndex];

    // If piece was already in another slot, remove it from there
    const prevSlotIdx = slots.indexOf(pieceId);

    const nextSlots = [...slots];
    nextSlots[slotIndex] = pieceId;
    if (prevSlotIdx !== -1 && prevSlotIdx !== slotIndex) {
      nextSlots[prevSlotIdx] = existingInSlot ?? null;
    }

    setSlots(nextSlots);

    setTrayPieces((prevTray) => {
      let updated = prevTray.filter((p) => p !== pieceId);
      if (prevSlotIdx === -1 && existingInSlot !== null) {
        updated = [...updated, existingInSlot];
      }
      return updated;
    });

    if (pieceId === slotIndex) {
      soundFX.success(soundEnabled);
    } else {
      soundFX.tap(soundEnabled);
    }
    setSelectedPiece(null);
    setDragPiece(null);
  };

  const returnPieceToTray = (slotIndex: number) => {
    const pieceId = slots[slotIndex];
    if (pieceId === null || pieceId === slotIndex) return; // Lock correctly placed pieces for kid friendliness
    soundFX.tap(soundEnabled);
    const nextSlots = [...slots];
    nextSlots[slotIndex] = null;
    setSlots(nextSlots);
    setTrayPieces((prev) => [...prev, pieceId]);
    setSelectedPiece(null);
  };

  const handleSlotTap = (slotIndex: number) => {
    if (selectedPiece !== null) {
      placePieceInSlot(selectedPiece, slotIndex);
      return;
    }
    const pieceInSlot = slots[slotIndex];
    if (pieceInSlot !== null && pieceInSlot !== slotIndex) {
      returnPieceToTray(slotIndex);
    }
  };

  const handleHint = () => {
    const emptyOrWrongSlot = slots.findIndex((p, idx) => p !== idx);
    if (emptyOrWrongSlot === -1) return;
    if (!onUseHint()) return;
    placePieceInSlot(emptyOrWrongSlot, emptyOrWrongSlot);
  };

  const handleReset = () => {
    soundFX.tap(soundEnabled);
    completedRef.current = false;
    setSlots(Array(totalPieces).fill(null));
    setTrayPieces(shuffle(Array.from({ length: totalPieces }, (_, i) => i)));
    setSelectedPiece(null);
    setMoves(0);
  };

  const getBgStyle = (pieceId: number): React.CSSProperties => {
    const row = Math.floor(pieceId / gridSize);
    const col = pieceId % gridSize;
    const xPct = gridSize > 1 ? (col / (gridSize - 1)) * 100 : 0;
    const yPct = gridSize > 1 ? (row / (gridSize - 1)) * 100 : 0;
    return {
      backgroundImage: `url(${imageSrc})`,
      backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
      backgroundPosition: `${xPct}% ${yPct}%`,
    };
  };

  return (
    <div className="space-y-4">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Placed: <span className="text-sky-700 font-display text-base">{correctCount}</span> / {totalPieces}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundFX.tap(soundEnabled);
              setShowPreview((v) => !v);
            }}
            className="btn-tactile min-h-[40px] px-3.5 rounded-xl bg-sky-100/80 text-sky-950 font-bold text-xs flex items-center gap-1.5 hover:bg-sky-200 border border-sky-200/80 shadow-xs"
          >
            {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showPreview ? 'Hide Picture' : 'Peek Picture'}</span>
          </button>
          <button
            type="button"
            onClick={handleHint}
            className="btn-tactile min-h-[40px] px-3.5 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-yellow-300 shadow-xs"
          >
            <Lightbulb className="w-4 h-4 fill-amber-950" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Restart jigsaw"
            className="btn-tactile min-h-[40px] min-w-[40px] rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Optional Reference Picture */}
      {showPreview && (
        <div className="mx-auto max-w-[200px] rounded-2xl overflow-hidden ring-4 ring-sky-200 shadow-md">
          <img src={imageSrc} alt={title} referrerPolicy="no-referrer" className="w-full aspect-square object-cover" />
        </div>
      )}

      {/* Puzzle Board */}
      <div
        className="mx-auto w-full max-w-[360px] aspect-square rounded-3xl bg-slate-50 border border-slate-200 ring-4 ring-sky-100/70 p-2.5 grid gap-2 shadow-inner"
        style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))` }}
      >
        {piecesMeta.map((_, slotIdx) => {
          const placedPieceId = slots[slotIdx];
          const isCorrect = placedPieceId === slotIdx;

          return (
            <button
              key={slotIdx}
              type="button"
              onClick={() => handleSlotTap(slotIdx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (dragPiece !== null) {
                  placePieceInSlot(dragPiece, slotIdx);
                }
              }}
              aria-label={`Puzzle slot ${slotIdx + 1}`}
              className={`relative w-full h-full min-w-0 min-h-0 rounded-2xl overflow-hidden border transition-all flex items-center justify-center ${
                isCorrect
                  ? 'border-emerald-500 shadow-xs ring-2 ring-emerald-200'
                  : placedPieceId !== null
                  ? 'border-amber-400'
                  : selectedPiece !== null
                  ? 'border-dashed border-sky-400 bg-sky-50'
                  : 'border-dashed border-slate-300 bg-white'
              }`}
            >
              {placedPieceId !== null ? (
                <div
                  draggable={!isCorrect}
                  onDragStart={() => setDragPiece(placedPieceId)}
                  className="w-full h-full"
                  style={getBgStyle(placedPieceId)}
                />
              ) : (
                <span className="text-sm font-bold text-slate-400 tabular-nums">{slotIdx + 1}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Instruction */}
      <p className="text-center text-sm font-semibold text-slate-600">
        {selectedPiece !== null
          ? 'Now tap a numbered box above to drop your piece!'
          : 'Drag a piece onto the board, or tap a piece then tap a box.'}
      </p>

      {/* Piece Tray */}
      {trayPieces.length > 0 && (
        <div className="card-depth rounded-3xl bg-gradient-to-br from-amber-50/80 via-white to-yellow-50/70 border border-amber-200/80 p-4 shadow-xs">
          <p className="text-xs font-bold text-amber-900 mb-2.5">Available Pieces ({trayPieces.length})</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {trayPieces.map((pieceId) => {
              const isSelected = selectedPiece === pieceId;
              return (
                <button
                  key={pieceId}
                  type="button"
                  draggable
                  onDragStart={() => {
                    setDragPiece(pieceId);
                    setSelectedPiece(pieceId);
                  }}
                  onClick={() => {
                    soundFX.tap(soundEnabled);
                    setSelectedPiece(isSelected ? null : pieceId);
                  }}
                  aria-label={`Puzzle piece ${pieceId + 1}`}
                  className={`btn-tactile w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 transition-transform shadow-xs ${
                    isSelected
                      ? 'border-sky-500 scale-105 ring-4 ring-sky-200'
                      : 'border-white hover:border-sky-300'
                  }`}
                  style={getBgStyle(pieceId)}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
