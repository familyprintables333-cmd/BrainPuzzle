import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Delete,
  Grid2x2,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import {
  CROSSWORD_PUZZLES,
  CrosswordClue,
  CrosswordDirection,
} from '../data/crosswordPuzzles';
import { soundFX, stopSpeaking } from '../utils/sound';

interface CrosswordGameProps {
  puzzleId: string;
  packIndex?: number;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled?: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

const KEYBOARD_ROWS: string[][] = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const CluePicture: React.FC<{ clue: CrosswordClue; size?: 'sm' | 'lg' }> = ({
  clue,
  size = 'lg',
}) => {
  const boxClass =
    size === 'lg'
      ? 'w-16 h-16 sm:w-20 sm:h-20 rounded-2xl'
      : 'w-11 h-11 rounded-xl';

  if (clue.pictureType === '3d') {
    return (
      <div
        className={`${boxClass} overflow-hidden bg-white border border-sky-200/80 shadow-xs shrink-0 flex items-center justify-center p-1`}
      >
        <img
          src={`/src/assets/images/3d_items/${clue.pictureValue}.jpg`}
          alt={clue.clue}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain select-none rounded-xl"
          draggable={false}
        />
      </div>
    );
  }

  if (clue.pictureType === 'color') {
    return (
      <div
        className={`${boxClass} bg-white border border-slate-200 shadow-xs shrink-0 flex items-center justify-center p-2`}
        aria-label={clue.clue}
      >
        <span
          className="w-full h-full rounded-xl border border-black/10 shadow-inner"
          style={{ backgroundColor: clue.pictureValue }}
        />
      </div>
    );
  }

  return (
    <div
      className={`${boxClass} bg-white border border-sky-200/80 shadow-xs shrink-0 flex items-center justify-center select-none ${
        size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-2xl'
      }`}
      aria-hidden="true"
    >
      {clue.pictureValue}
    </div>
  );
};

function clueKey(clue: CrosswordClue): string {
  return `${clue.direction}-${clue.number}`;
}

function getClueCells(clue: CrosswordClue): { r: number; c: number }[] {
  const cells: { r: number; c: number }[] = [];
  for (let i = 0; i < clue.answer.length; i++) {
    cells.push({
      r: clue.row + (clue.direction === 'down' ? i : 0),
      c: clue.col + (clue.direction === 'across' ? i : 0),
    });
  }
  return cells;
}

export const CrosswordGame: React.FC<CrosswordGameProps> = ({
  packIndex,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const list = CROSSWORD_PUZZLES[level];
  const levelOffset = level === 'basic' ? 0 : level === 'intermediate' ? 10 : 25;
  const rawIndex = packIndex !== undefined ? packIndex - 1 : Math.max(0, variantSeed - levelOffset);
  const puzzle = list[rawIndex % list.length];

  // Solution matrix & cell numbers
  const { solutionGrid, numberGrid } = useMemo(() => {
    const sol: (string | null)[][] = Array.from({ length: puzzle.rows }, () =>
      Array(puzzle.cols).fill(null)
    );
    const nums: (number | null)[][] = Array.from({ length: puzzle.rows }, () =>
      Array(puzzle.cols).fill(null)
    );
    for (const clue of puzzle.clues) {
      if (nums[clue.row][clue.col] === null) {
        nums[clue.row][clue.col] = clue.number;
      }
      for (let i = 0; i < clue.answer.length; i++) {
        const r = clue.row + (clue.direction === 'down' ? i : 0);
        const c = clue.col + (clue.direction === 'across' ? i : 0);
        sol[r][c] = clue.answer[i];
      }
    }
    return { solutionGrid: sol, numberGrid: nums };
  }, [puzzle]);

  const [entries, setEntries] = useState<string[][]>(() =>
    Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill(''))
  );
  const [checkedStatus, setCheckedStatus] = useState<('none' | 'correct' | 'wrong')[][]>(() =>
    Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill('none'))
  );
  const [activeClueKey, setActiveClueKey] = useState<string>(() => clueKey(puzzle.clues[0]));
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number }>(() => ({
    r: puzzle.clues[0].row,
    c: puzzle.clues[0].col,
  }));
  const [checkAttempts, setCheckAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'info' | 'warn' | 'success'; text: string } | null>(
    null
  );
  const [completed, setCompleted] = useState(false);

  // Stop any stray speech and reset state cleanly whenever puzzle/level changes
  useEffect(() => {
    stopSpeaking();
    setEntries(Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill('')));
    setCheckedStatus(Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill('none')));
    setActiveClueKey(clueKey(puzzle.clues[0]));
    setSelectedCell({ r: puzzle.clues[0].row, c: puzzle.clues[0].col });
    setCheckAttempts(0);
    setHintsUsed(0);
    setFeedback(null);
    setCompleted(false);
    return () => {
      stopSpeaking();
    };
  }, [puzzle]);

  const activeClue = useMemo(
    () => puzzle.clues.find((c) => clueKey(c) === activeClueKey) ?? puzzle.clues[0],
    [puzzle.clues, activeClueKey]
  );

  const activeClueCellSet = useMemo(() => {
    const s = new Set<string>();
    for (const cell of getClueCells(activeClue)) {
      s.add(`${cell.r},${cell.c}`);
    }
    return s;
  }, [activeClue]);

  const findCluesAtCell = useCallback(
    (r: number, c: number): CrosswordClue[] =>
      puzzle.clues.filter((clue) =>
        getClueCells(clue).some((cell) => cell.r === r && cell.c === c)
      ),
    [puzzle.clues]
  );

  const finishPuzzle = useCallback(
    (attemptsUsed: number, hintCount: number) => {
      setCompleted(true);
      soundFX.win(soundEnabled);
      setFeedback({
        type: 'success',
        text: 'Awesome! Every word is spelled right!',
      });
      const penalty = Math.max(0, attemptsUsed - 1) + hintCount;
      const stars = penalty === 0 ? 3 : penalty <= 2 ? 2 : 1;
      onComplete(stars);
    },
    [onComplete, soundEnabled]
  );

  const handleCellTap = (r: number, c: number) => {
    if (completed || solutionGrid[r][c] === null) return;
    soundFX.tap(soundEnabled);
    const matching = findCluesAtCell(r, c);
    if (matching.length === 0) return;

    const sameCell = selectedCell.r === r && selectedCell.c === c;
    if (sameCell && matching.length > 1) {
      const otherDir: CrosswordDirection = activeClue.direction === 'across' ? 'down' : 'across';
      const toggled = matching.find((m) => m.direction === otherDir) ?? matching[0];
      setActiveClueKey(clueKey(toggled));
    } else {
      const keepDir = matching.find((m) => m.direction === activeClue.direction) ?? matching[0];
      setActiveClueKey(clueKey(keepDir));
    }
    setSelectedCell({ r, c });
  };

  const handleSelectClue = (clue: CrosswordClue) => {
    if (completed) return;
    soundFX.tap(soundEnabled);
    setActiveClueKey(clueKey(clue));
    const cells = getClueCells(clue);
    const firstEmpty = cells.find(({ r, c }) => !entries[r][c]);
    setSelectedCell(firstEmpty ?? cells[0]);
  };

  const handleLetterInput = useCallback(
    (letter: string) => {
      if (completed) return;
      const { r, c } = selectedCell;
      if (solutionGrid[r]?.[c] === null) return;

      soundFX.tap(soundEnabled);
      const upper = letter.toUpperCase();

      setEntries((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = upper;
        return next;
      });
      setCheckedStatus((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = 'none';
        return next;
      });
      setFeedback(null);

      // Move cursor to next square in activeClue (preferring next empty square ahead)
      const cells = getClueCells(activeClue);
      const curIdx = cells.findIndex((cell) => cell.r === r && cell.c === c);
      if (curIdx >= 0 && curIdx < cells.length - 1) {
        const nextEmptyAhead = cells.slice(curIdx + 1).find((cell) => !entries[cell.r][cell.c]);
        setSelectedCell(nextEmptyAhead ?? cells[curIdx + 1]);
      }
    },
    [activeClue, completed, entries, selectedCell, solutionGrid, soundEnabled]
  );

  const handleBackspace = useCallback(() => {
    if (completed) return;
    const { r, c } = selectedCell;
    if (solutionGrid[r]?.[c] === null) return;

    soundFX.tap(soundEnabled);
    setFeedback(null);

    if (entries[r][c]) {
      setEntries((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = '';
        return next;
      });
      setCheckedStatus((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = 'none';
        return next;
      });
      return;
    }

    const cells = getClueCells(activeClue);
    const curIdx = cells.findIndex((cell) => cell.r === r && cell.c === c);
    if (curIdx > 0) {
      const prevCell = cells[curIdx - 1];
      setSelectedCell(prevCell);
      setEntries((prev) => {
        const next = prev.map((row) => [...row]);
        next[prevCell.r][prevCell.c] = '';
        return next;
      });
      setCheckedStatus((prev) => {
        const next = prev.map((row) => [...row]);
        next[prevCell.r][prevCell.c] = 'none';
        return next;
      });
    }
  }, [activeClue, completed, entries, selectedCell, solutionGrid, soundEnabled]);

  const handleCheckAnswers = useCallback(() => {
    if (completed) return;

    let totalCells = 0;
    let filledCells = 0;
    let wrongCells = 0;

    const nextStatus: ('none' | 'correct' | 'wrong')[][] = Array.from(
      { length: puzzle.rows },
      () => Array(puzzle.cols).fill('none')
    );

    for (let r = 0; r < puzzle.rows; r++) {
      for (let c = 0; c < puzzle.cols; c++) {
        const target = solutionGrid[r][c];
        if (!target) continue;
        totalCells++;
        const val = entries[r][c].trim().toUpperCase();
        if (!val) {
          nextStatus[r][c] = 'none';
        } else {
          filledCells++;
          if (val === target) {
            nextStatus[r][c] = 'correct';
          } else {
            nextStatus[r][c] = 'wrong';
            wrongCells++;
          }
        }
      }
    }

    setCheckedStatus(nextStatus);
    const nextAttempt = checkAttempts + 1;
    setCheckAttempts(nextAttempt);

    if (filledCells === totalCells && wrongCells === 0) {
      finishPuzzle(nextAttempt, hintsUsed);
      return;
    }

    soundFX.tap(soundEnabled);
    if (wrongCells > 0) {
      setFeedback({
        type: 'warn',
        text: 'Almost there! Fix the pink squares and fill any empty boxes.',
      });
    } else {
      setFeedback({
        type: 'info',
        text: 'All typed letters look great! Fill the remaining empty squares.',
      });
    }
  }, [
    checkAttempts,
    completed,
    entries,
    finishPuzzle,
    hintsUsed,
    puzzle.cols,
    puzzle.rows,
    solutionGrid,
    soundEnabled,
  ]);

  const handleHint = () => {
    if (completed) return;
    // Find an empty or incorrect cell, prioritizing activeClue first
    const activeCells = getClueCells(activeClue);
    let targetCell = activeCells.find(
      ({ r, c }) => entries[r][c].toUpperCase() !== solutionGrid[r][c]
    );

    if (!targetCell) {
      for (let r = 0; r < puzzle.rows && !targetCell; r++) {
        for (let c = 0; c < puzzle.cols && !targetCell; c++) {
          if (solutionGrid[r][c] && entries[r][c].toUpperCase() !== solutionGrid[r][c]) {
            targetCell = { r, c };
          }
        }
      }
    }

    if (!targetCell) return;

    const allowed = onUseHint();
    if (!allowed) return;

    soundFX.tap(soundEnabled);
    const { r, c } = targetCell;
    const correctChar = solutionGrid[r][c]!;

    const nextEntries = entries.map((row) => [...row]);
    nextEntries[r][c] = correctChar;
    setEntries(nextEntries);

    const nextStatus = checkedStatus.map((row) => [...row]);
    nextStatus[r][c] = 'correct';
    setCheckedStatus(nextStatus);

    const nextHints = hintsUsed + 1;
    setHintsUsed(nextHints);
    setSelectedCell({ r, c });
    setFeedback({
      type: 'info',
      text: `Hint filled letter "${correctChar}"!`,
    });

    // Check if the whole grid is now complete and correct
    let allRight = true;
    for (let rr = 0; rr < puzzle.rows && allRight; rr++) {
      for (let cc = 0; cc < puzzle.cols && allRight; cc++) {
        if (solutionGrid[rr][cc] && nextEntries[rr][cc].toUpperCase() !== solutionGrid[rr][cc]) {
          allRight = false;
        }
      }
    }
    if (allRight) {
      finishPuzzle(Math.max(1, checkAttempts), nextHints);
    }
  };

  const handleClearBoard = () => {
    if (completed) return;
    soundFX.tap(soundEnabled);
    setEntries(Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill('')));
    setCheckedStatus(Array.from({ length: puzzle.rows }, () => Array(puzzle.cols).fill('none')));
    setSelectedCell({ r: activeClue.row, c: activeClue.col });
    setFeedback(null);
  };

  // Support physical keyboard typing alongside the on-screen letter keyboard
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (completed) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        handleLetterInput(e.key.toUpperCase());
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleCheckAnswers();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completed, handleBackspace, handleCheckAnswers, handleLetterInput]);

  const acrossClues = useMemo(
    () => puzzle.clues.filter((c) => c.direction === 'across'),
    [puzzle.clues]
  );
  const downClues = useMemo(
    () => puzzle.clues.filter((c) => c.direction === 'down'),
    [puzzle.clues]
  );

  const isClueComplete = (clue: CrosswordClue) =>
    getClueCells(clue).every(
      ({ r, c }) =>
        checkedStatus[r][c] === 'correct' && entries[r][c].toUpperCase() === solutionGrid[r][c]
    );

  // Every cell is an equal square: the grid track width decides the size,
  // never the letter inside, so filled and empty boxes stay identical.
  const cellSizeClass = 'w-full aspect-square min-w-0 text-lg sm:text-2xl';

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 bg-white rounded-3xl card-depth border border-sky-200 space-y-4 sm:space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-900 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-sky-200">
          <Grid2x2 className="w-4 h-4 text-sky-600" />
          <span>Crossword Fun · {puzzle.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={completed}
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs flex items-center gap-1.5 border border-amber-200 disabled:opacity-40 shadow-xs"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={handleClearBoard}
            disabled={completed}
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Active Picture Clue Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-white to-amber-50/70 border border-sky-200/80 p-3.5 sm:p-4 flex items-center gap-3.5 shadow-xs">
        <CluePicture clue={activeClue} size="lg" />
        <div className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#38BDF8] text-slate-950 font-display font-bold text-xs">
              {activeClue.number} {activeClue.direction === 'across' ? 'Across' : 'Down'}
            </span>
            <span className="text-xs font-bold text-slate-500">
              {activeClue.answer.length} letters
            </span>
          </div>
          <p className="mt-1 font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
            {activeClue.clue}
          </p>
        </div>
      </div>

      {/* Crossword Grid */}
      <div className="flex justify-center py-1">
        <div
          className="grid w-full gap-1 sm:gap-1.5 p-2.5 sm:p-3.5 rounded-3xl bg-sky-50/80 border border-sky-200/80 shadow-inner"
          style={{
            gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${puzzle.rows}, minmax(0, 1fr))`,
            maxWidth: `${puzzle.cols * 56 + 28}px`,
          }}
        >
          {solutionGrid.map((rowArr, r) =>
            rowArr.map((targetLetter, c) => {
              if (targetLetter === null) {
                return (
                  <div
                    key={`${r}-${c}`}
                    aria-hidden="true"
                    className={`${cellSizeClass} rounded-xl bg-sky-100/40`}
                  />
                );
              }

              const num = numberGrid[r][c];
              const isSelected = selectedCell.r === r && selectedCell.c === c;
              const isInActiveWord = activeClueCellSet.has(`${r},${c}`);
              const status = checkedStatus[r][c];
              const letter = entries[r][c];

              let cellStyle =
                'bg-white border-slate-300 text-slate-900 hover:border-sky-400';
              if (status === 'correct') {
                cellStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950';
              } else if (status === 'wrong') {
                cellStyle = 'bg-rose-100 border-rose-400 text-rose-900';
              } else if (isSelected) {
                cellStyle = 'bg-yellow-200 border-amber-500 ring-2 ring-amber-300 text-slate-950';
              } else if (isInActiveWord) {
                cellStyle = 'bg-sky-100 border-sky-400 text-slate-950';
              }

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellTap(r, c)}
                  aria-label={`Row ${r + 1} Column ${c + 1}${letter ? `, letter ${letter}` : ', empty'}`}
                  className={`relative ${cellSizeClass} rounded-xl border-2 font-display font-bold flex items-center justify-center overflow-hidden transition-all select-none shadow-xs ${cellStyle}`}
                >
                  {num !== null && (
                    <span className="absolute top-0.5 left-1 text-[9px] sm:text-[10px] font-bold text-slate-500 leading-none">
                      {num}
                    </span>
                  )}
                  <span className="mt-0.5">{letter}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Gentle Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm font-bold text-center border ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : feedback.type === 'warn'
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-sky-50 border-sky-200 text-sky-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* On-Screen Letter Keyboard */}
      <div
        aria-label="On-screen letter keyboard"
        className="rounded-2xl bg-slate-50 border border-slate-200 p-2 sm:p-3 space-y-1.5 shadow-inner"
      >
        {KEYBOARD_ROWS.map((rowKeys, rowIdx) => (
          <div key={rowIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
            {rowKeys.map((keyVal) => {
              if (keyVal === 'BACK') {
                return (
                  <button
                    key="BACK"
                    type="button"
                    disabled={completed}
                    onClick={handleBackspace}
                    aria-label="Delete letter"
                    className="btn-tactile min-h-[42px] px-2.5 sm:px-4 rounded-xl bg-rose-100 hover:bg-rose-200 border border-rose-200 text-rose-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-1 shadow-xs disabled:opacity-40"
                  >
                    <Delete className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">Del</span>
                  </button>
                );
              }
              return (
                <button
                  key={keyVal}
                  type="button"
                  disabled={completed}
                  onClick={() => handleLetterInput(keyVal)}
                  className="btn-tactile flex-1 max-w-[44px] min-h-[42px] rounded-xl bg-white hover:bg-sky-100 active:bg-sky-200 border border-slate-200/90 text-slate-900 font-display font-bold text-sm sm:text-base flex items-center justify-center shadow-xs disabled:opacity-40"
                >
                  {keyVal}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Check Answers Button */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleCheckAnswers}
          disabled={completed}
          className="btn-tactile w-full sm:w-auto min-h-[50px] px-8 rounded-2xl bg-[#FACC15] hover:bg-yellow-300 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 shadow-[0_6px_18px_-4px_rgba(250,204,21,0.5)] disabled:opacity-50"
        >
          <Check className="w-5 h-5 stroke-[3]" />
          <span>{completed ? 'Crossword Solved!' : 'Check Answers'}</span>
        </button>
      </div>

      {/* Picture + Word Clues Lists (Across & Down) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {[
          { title: 'Across Clues', list: acrossClues },
          { title: 'Down Clues', list: downClues },
        ].map(({ title, list: clueList }) => (
          <div
            key={title}
            className="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-3 space-y-2"
          >
            <h3 className="font-display font-bold text-sm text-slate-800 px-1">{title}</h3>
            <div className="space-y-1.5">
              {clueList.map((clue) => {
                const key = clueKey(clue);
                const selected = key === clueKey(activeClue);
                const solved = isClueComplete(clue);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectClue(clue)}
                    className={`w-full text-left rounded-xl p-2 border flex items-center gap-2.5 transition-all ${
                      selected
                        ? 'bg-sky-100/90 border-sky-400 shadow-xs'
                        : solved
                        ? 'bg-emerald-50/80 border-emerald-200 hover:bg-emerald-50'
                        : 'bg-white border-slate-200/80 hover:border-sky-300'
                    }`}
                  >
                    <CluePicture clue={clue} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-sky-800">
                          {clue.number}. ({clue.answer.length})
                        </span>
                        {solved && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs font-semibold text-slate-700 leading-snug">
                        {clue.clue}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
