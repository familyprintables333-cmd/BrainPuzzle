import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react';
import { SPOT_DIFFS_BY_PACK } from '../data/puzzleContent';
import { soundFX } from '../utils/sound';

interface SpotDifferenceGameProps {
  puzzleId: string;
  imageSrc: string;
  variantSeed: number;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

export const SpotDifferenceGame: React.FC<SpotDifferenceGameProps> = ({
  puzzleId,
  imageSrc,
  variantSeed,
  soundEnabled,
  onComplete,
  onUseHint,
}) => {
  const activeDiffs = SPOT_DIFFS_BY_PACK[variantSeed % SPOT_DIFFS_BY_PACK.length];
  const targetCount = activeDiffs.length;

  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [hintId, setHintId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [missFlash, setMissFlash] = useState(false);
  const [missMessage, setMissMessage] = useState('');
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    setFoundIds([]);
    setHintId(null);
    setMistakes(0);
    setMissFlash(false);
    setMissMessage('');
  }, [puzzleId, variantSeed]);

  useEffect(() => {
    if (foundIds.length === targetCount && !completedRef.current) {
      completedRef.current = true;
      soundFX.win(soundEnabled);
      const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
      const timer = window.setTimeout(() => onComplete(stars), 500);
      return () => window.clearTimeout(timer);
    }
  }, [foundIds, targetCount, mistakes, soundEnabled, onComplete]);

  const handleDiffTap = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (foundIds.includes(id)) return;
    soundFX.success(soundEnabled);
    setFoundIds((prev) => [...prev, id]);
    if (hintId === id) setHintId(null);
  };

  const handleMissTap = () => {
    soundFX.oops(soundEnabled);
    setMistakes((m) => m + 1);
    setMissFlash(true);
    setMissMessage('Good try! Look closely and tap a colour that changed.');
    window.setTimeout(() => setMissFlash(false), 300);
  };

  const handleHint = () => {
    const remaining = activeDiffs.find((d) => !foundIds.includes(d.id));
    if (!remaining) return;
    if (!onUseHint()) return;
    soundFX.tap(soundEnabled);
    setHintId(remaining.id);
  };

  const handleReset = () => {
    soundFX.tap(soundEnabled);
    completedRef.current = false;
    setFoundIds([]);
    setHintId(null);
    setMistakes(0);
  };

  const renderPicture = (isModified: boolean, label: string) => (
    <div>
      <p className="text-xs font-bold text-slate-600 mb-1.5 flex items-center justify-between">
        <span>{label}</span>
        <span className="text-[11px] font-semibold text-sky-700">
          {isModified ? 'Spot the colour changes' : 'Original 3D Picture'}
        </span>
      </p>
      <div
        onClick={handleMissTap}
        className={`relative w-full aspect-square rounded-2xl overflow-hidden border-2 cursor-pointer select-none shadow-sm transition-colors ${
          missFlash ? 'border-rose-400' : 'border-sky-200'
        }`}
      >
        <img
          src={imageSrc}
          alt={label}
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-cover"
        />

        {/* Localized 3D-integrated colour changes on Picture B */}
        {isModified &&
          activeDiffs.map((diff) => {
            const wPct = diff.rx * 1.45;
            const hPct = diff.ry * 1.45;
            return (
              <div
                key={`patch-${diff.id}`}
                aria-hidden="true"
                className="absolute pointer-events-none"
                style={{
                  left: `${diff.x - wPct / 2}%`,
                  top: `${diff.y - hPct / 2}%`,
                  width: `${wPct}%`,
                  height: `${hPct}%`,
                  backdropFilter: diff.filter,
                  WebkitBackdropFilter: diff.filter,
                  borderRadius: '58% 42% 55% 45% / 48% 60% 40% 52%',
                  opacity: 0.62,
                  maskImage: 'radial-gradient(ellipse, black 35%, rgba(0,0,0,0.6) 62%, transparent 88%)',
                  WebkitMaskImage: 'radial-gradient(ellipse, black 35%, rgba(0,0,0,0.6) 62%, transparent 88%)',
                }}
              />
            );
          })}

        {/* Interactive Hotspot Targets on both Picture A and Picture B */}
        {activeDiffs.map((diff) => {
          const found = foundIds.includes(diff.id);
          const hinted = hintId === diff.id;
          const boxW = Math.max(diff.rx * 2.1, 16);
          const boxH = Math.max(diff.ry * 2.1, 16);

          return (
            <button
              key={`spot-${diff.id}`}
              type="button"
              onClick={(e) => handleDiffTap(diff.id, e)}
              aria-label="Tap a difference"
              className="absolute rounded-full flex items-center justify-center focus-visible:outline-2 focus-visible:outline-yellow-400"
              style={{
                left: `${diff.x - boxW / 2}%`,
                top: `${diff.y - boxH / 2}%`,
                width: `${boxW}%`,
                height: `${boxH}%`,
              }}
            >
              {found && (
                <span className="w-full h-full rounded-full border-4 border-emerald-400 shadow-[0_0_0_2px_rgba(255,255,255,0.95)] bg-emerald-400/15" />
              )}
              {hinted && !found && (
                <span className="w-full h-full rounded-full border-4 border-dashed border-yellow-300 shadow-[0_0_0_2px_rgba(15,23,42,0.5)] animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-700 tabular-nums">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span>
            Found: {foundIds.length} / {targetCount}
          </span>
        </div>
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
            aria-label="Restart spot the difference"
            className="tap-bounce min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center hover:bg-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-sm font-semibold text-slate-600 text-center">
        Look closely and tap all {targetCount} differences between Picture A and Picture B!
      </p>
      {missMessage && foundIds.length < targetCount && (
        <p className="text-sm font-semibold text-rose-600 text-center" aria-live="polite">{missMessage}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {renderPicture(false, 'Picture A')}
        {renderPicture(true, 'Picture B')}
      </div>

      {foundIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {activeDiffs.map((diff) => {
            const found = foundIds.includes(diff.id);
            return (
              <span
                key={diff.id}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                  found
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                {found ? diff.label : '???'}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};
