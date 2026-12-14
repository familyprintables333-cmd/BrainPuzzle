import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Lightbulb, RotateCcw } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { generateMazeGrid, MAZE_ACTOR_PAIRS } from '../data/puzzleContent';
import { KidIllustration } from '../components/KidIllustrations';
import { soundFX } from '../utils/sound';

interface MazeGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

interface Coord {
  r: number;
  c: number;
}

function findNextStep(grid: number[][], start: Coord, goal: Coord): Coord | null {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue: Coord[][] = [[start]];
  const visited = new Set<string>([`${start.r},${start.c}`]);
  const dirs = [
    { r: -1, c: 0 },
    { r: 1, c: 0 },
    { r: 0, c: -1 },
    { r: 0, c: 1 },
  ];

  while (queue.length > 0) {
    const path = queue.shift()!;
    const curr = path[path.length - 1];
    if (curr.r === goal.r && curr.c === goal.c) {
      return path[1] ?? null;
    }
    for (const d of dirs) {
      const nr = curr.r + d.r;
      const nc = curr.c + d.c;
      const key = `${nr},${nc}`;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0 && !visited.has(key)) {
        visited.add(key);
        queue.push([...path, { r: nr, c: nc }]);
      }
    }
  }
  return null;
}

export const MazeGame: React.FC<MazeGameProps> = ({
  puzzleId,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const grid = useMemo(() => generateMazeGrid(level, variantSeed), [level, variantSeed]);
  const actors = MAZE_ACTOR_PAIRS[variantSeed % MAZE_ACTOR_PAIRS.length];
  const rows = grid.length;
  const cols = grid[0].length;
  const goal: Coord = { r: rows - 1, c: cols - 1 };

  const [pos, setPos] = useState<Coord>({ r: 0, c: 0 });
  const [trail, setTrail] = useState<string[]>(['0,0']);
  const [hintCell, setHintCell] = useState<Coord | null>(null);
  const [dragging, setDragging] = useState(false);
  const [steps, setSteps] = useState(0);
  const completedRef = useRef(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    completedRef.current = false;
    setPos({ r: 0, c: 0 });
    setTrail(['0,0']);
    setHintCell(null);
    setSteps(0);
  }, [puzzleId, variantSeed, level]);

  useEffect(() => {
    if (pos.r === goal.r && pos.c === goal.c && !completedRef.current) {
      completedRef.current = true;
      soundFX.win(soundEnabled);
      const stars = steps <= rows * 2 + 4 ? 3 : steps <= rows * 3 + 6 ? 2 : 1;
      const timer = window.setTimeout(() => onComplete(stars), 400);
      return () => window.clearTimeout(timer);
    }
  }, [pos, goal.r, goal.c, steps, rows, soundEnabled, onComplete]);

  const tryMoveTo = (nr: number, nc: number) => {
    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) return;
    const dist = Math.abs(nr - pos.r) + Math.abs(nc - pos.c);
    if (dist !== 1) return;
    if (grid[nr][nc] === 1) {
      soundFX.oops(soundEnabled);
      return;
    }
    soundFX.tap(soundEnabled);
    setPos({ r: nr, c: nc });
    setSteps((s) => s + 1);
    setHintCell(null);
    const key = `${nr},${nc}`;
    setTrail((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return;
    const c = Math.floor((x / rect.width) * cols);
    const r = Math.floor((y / rect.height) * rows);
    if (r !== pos.r || c !== pos.c) {
      tryMoveTo(r, c);
    }
  };

  const handleHint = () => {
    const next = findNextStep(grid, pos, goal);
    if (!next) return;
    if (!onUseHint()) return;
    soundFX.tap(soundEnabled);
    setHintCell(next);
  };

  const handleReset = () => {
    soundFX.tap(soundEnabled);
    completedRef.current = false;
    setPos({ r: 0, c: 0 });
    setTrail(['0,0']);
    setHintCell(null);
    setSteps(0);
  };

  return (
    <div
      className="space-y-4 select-none"
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Steps: {steps} · Drag or tap path!
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            className="tap-bounce min-h-[44px] px-3 rounded-xl bg-yellow-300 text-slate-950 font-bold text-sm flex items-center gap-1.5 hover:bg-yellow-200"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Restart maze"
            className="tap-bounce min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center hover:bg-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={gridRef}
        onPointerMove={handlePointerMove}
        className="mx-auto w-full max-w-[356px] aspect-square rounded-3xl p-2.5 border-4 border-sky-300 grid gap-1.5 touch-none shadow-md"
        style={{
          backgroundColor: actors.bg,
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${grid.length}, minmax(0, 1fr))`,
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isPlayer = pos.r === r && pos.c === c;
            const isGoal = goal.r === r && goal.c === c;
            const isHint = hintCell?.r === r && hintCell?.c === c;
            const visited = trail.includes(`${r},${c}`);

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onPointerDown={() => {
                  if (isPlayer) setDragging(true);
                  else tryMoveTo(r, c);
                }}
                aria-label={`Maze cell ${r + 1},${c + 1}`}
                className={`relative w-full h-full min-w-0 min-h-0 rounded-xl overflow-hidden flex items-center justify-center transition-transform ${
                  cell === 1 ? '' : 'border border-sky-100'
                }`}
                style={{
                  backgroundColor: cell === 1 ? actors.wall : isHint ? '#FEF08A' : '#FFFFFF',
                  boxShadow:
                    cell === 1
                      ? `inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -3px 0 ${actors.wallShade}`
                      : 'inset 0 1px 2px rgba(15,23,42,0.06)',
                }}
              >
                {visited && cell === 0 && !isPlayer && !isGoal && (
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-xs" />
                )}
                {isGoal && !isPlayer && (
                  <div className="w-full h-full p-0.5 rounded-xl bg-yellow-100 ring-2 ring-yellow-400 flex items-center justify-center">
                    <KidIllustration name={actors.goal} className="w-full h-full rounded-lg" />
                  </div>
                )}
                {isPlayer && (
                  <div className="w-full h-full p-0.5 rounded-xl bg-white ring-2 ring-sky-500 shadow-sm flex items-center justify-center">
                    <KidIllustration name={actors.player} className="w-full h-full rounded-lg" />
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>

      <div className="flex flex-col items-center gap-1.5 pt-1">
        <button
          type="button"
          onClick={() => tryMoveTo(pos.r - 1, pos.c)}
          aria-label="Move Up"
          className="tap-bounce w-14 h-12 rounded-2xl bg-sky-400 text-slate-950 flex items-center justify-center shadow-sm hover:bg-sky-300"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => tryMoveTo(pos.r, pos.c - 1)}
            aria-label="Move Left"
            className="tap-bounce w-14 h-12 rounded-2xl bg-sky-400 text-slate-950 flex items-center justify-center shadow-sm hover:bg-sky-300"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => tryMoveTo(pos.r + 1, pos.c)}
            aria-label="Move Down"
            className="tap-bounce w-14 h-12 rounded-2xl bg-sky-400 text-slate-950 flex items-center justify-center shadow-sm hover:bg-sky-300"
          >
            <ArrowDown className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => tryMoveTo(pos.r, pos.c + 1)}
            aria-label="Move Right"
            className="tap-bounce w-14 h-12 rounded-2xl bg-sky-400 text-slate-950 flex items-center justify-center shadow-sm hover:bg-sky-300"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
