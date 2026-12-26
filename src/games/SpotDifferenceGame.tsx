import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { SPOT_DIFFS_BY_PACK } from '../data/puzzleContent';
import { soundFX } from '../utils/sound'; import spot_house from '../assets/images/art3d/house.png'; import spot_tree from '../assets/images/art3d/tree.png'; import spot_sun from '../assets/images/art3d/sun.png'; import spot_cloud from '../assets/images/art3d/cloud.png'; import spot_flower from '../assets/images/art3d/flower.png'; import spot_butterfly from '../assets/images/art3d/butterfly.png'; import spot_rainbow from '../assets/images/art3d/rainbow.png'; import spot_apple from '../assets/images/art3d/apple.png'; import spot_balloon from '../assets/images/art3d/balloon.png'; import spot_heart from '../assets/images/art3d/heart.png'; import spot_star from '../assets/images/art3d/star.png'; import spot_car from '../assets/images/art3d/car.png'; import spot_fish from '../assets/images/art3d/fish.png'; import spot_bird from '../assets/images/art3d/bird.png'; import spot_ball from '../assets/images/art3d/ball.png'; import spot_kite from '../assets/images/art3d/kite.png'; import spot_moon from '../assets/images/art3d/moon.png'; import spot_mushroom from '../assets/images/art3d/mushroom.png'; import spot_cupcake from '../assets/images/art3d/cupcake.png'; import spot_gift from '../assets/images/art3d/gift.png'; import spot_cat from '../assets/images/art3d/cat.png'; import spot_dog from '../assets/images/art3d/dog.png'; import spot_frog from '../assets/images/art3d/frog.png'; import spot_turtle from '../assets/images/art3d/turtle.png'; type SpotDiff = { id: string; x: number; y: number; label: string }; const DIFF_ICONS: Array<[RegExp, string]> = [[/heart/, spot_heart], [/star/, spot_star], [/flower/, spot_flower], [/apple/, spot_apple], [/balloon/, spot_balloon], [/butterfly/, spot_butterfly], [/sun/, spot_sun], [/cloud/, spot_cloud], [/tree/, spot_tree], [/house/, spot_house], [/car/, spot_car], [/fish/, spot_fish], [/bird/, spot_bird], [/ball/, spot_ball], [/kite/, spot_kite], [/rainbow/, spot_rainbow], [/moon/, spot_moon], [/mushroom/, spot_mushroom], [/cupcake|cake/, spot_cupcake], [/gift/, spot_gift], [/cat/, spot_cat], [/dog/, spot_dog], [/frog/, spot_frog], [/turtle/, spot_turtle]]; function SpotScene({ isModified, diffs, variantSeed }: { isModified: boolean; diffs: SpotDiff[]; variantSeed: number }) {   const skies = ['from-sky-300 via-cyan-200 to-emerald-200', 'from-violet-300 via-pink-200 to-amber-100', 'from-blue-300 via-sky-200 to-lime-200', 'from-rose-200 via-orange-100 to-yellow-100'];   return (     <div className={`absolute inset-0 overflow-hidden bg-gradient-to-b ${skies[Math.abs(variantSeed) % skies.length]}`} aria-hidden="true">       <img src={spot_sun} alt="" className="absolute left-3 top-3 w-1/5 max-w-[84px] drop-shadow-[0_10px_10px_rgba(15,23,42,0.25)]" />       <img src={spot_cloud} alt="" className="absolute right-4 top-3 w-1/4 max-w-[104px]" />       <img src={spot_rainbow} alt="" className="absolute left-1/2 top-2 w-1/3 max-w-[150px] -translate-x-1/2 opacity-95" />       <div className="absolute -bottom-16 -left-10 h-40 w-3/4 rounded-[100%] bg-emerald-400/80" />       <div className="absolute -bottom-20 -right-8 h-44 w-3/4 rounded-[100%] bg-green-500/75" />       <img src={spot_house} alt="" className="absolute bottom-8 left-1/2 w-2/5 max-w-[190px] -translate-x-1/2 drop-shadow-[0_18px_16px_rgba(15,23,42,0.3)]" />       <img src={spot_tree} alt="" className="absolute bottom-10 left-3 w-1/4 max-w-[110px] drop-shadow-[0_14px_12px_rgba(15,23,42,0.28)]" />       <img src={spot_tree} alt="" className="absolute bottom-12 right-3 w-1/5 max-w-[92px] drop-shadow-[0_14px_12px_rgba(15,23,42,0.28)]" />       <img src={spot_flower} alt="" className="absolute bottom-3 left-1/4 w-12" />       <img src={spot_butterfly} alt="" className="absolute right-1/4 top-1/4 w-12" />       {diffs.map((diff) => {         const icon = (DIFF_ICONS.find(([re]) => re.test(diff.label.toLowerCase())) ?? [null, spot_star])[1] as string;         return <img key={diff.id} src={icon} alt="" className="absolute w-12 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_10px_10px_rgba(15,23,42,0.35)] sm:w-16" style={{ left: `${diff.x}%`, top: `${diff.y}%`, filter: isModified ? 'hue-rotate(115deg) saturate(1.25)' : undefined }} />;       })}     </div>   ); }

interface SpotDifferenceGameProps {
  puzzleId: string;
  imageSrc: string;
  variantSeed: number;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
}

export const SpotDifferenceGame: React.FC<SpotDifferenceGameProps> = ({
  puzzleId,
  imageSrc,
  variantSeed,
  soundEnabled,
  onComplete,
}) => {
  const activeDiffs = SPOT_DIFFS_BY_PACK[variantSeed % SPOT_DIFFS_BY_PACK.length];
  const targetCount = activeDiffs.length;

  const [foundIds, setFoundIds] = useState<string[]>([]);
  
  const [mistakes, setMistakes] = useState(0);
  const [missFlash, setMissFlash] = useState(false);
  const [missMessage, setMissMessage] = useState('');
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    setFoundIds([]);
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
  };

  const handleMissTap = () => {
    soundFX.oops(soundEnabled);
    setMistakes((m) => m + 1);
    setMissFlash(true);
    setMissMessage('Good try! Look closely and tap a colour that changed.');
    window.setTimeout(() => setMissFlash(false), 300);
  };
type SpotDiff = { id: string; x: number; y: number; label: string }; const DIFF_ICONS: Array<[RegExp, string]> = [[/heart/, spot_heart], [/star/, spot_star], [/flower/, spot_flower], [/apple/, spot_apple], [/balloon/, spot_balloon], [/butterfly/, spot_butterfly], [/sun/, spot_sun], [/cloud/, spot_cloud], [/tree/, spot_tree], [/house/, spot_house], [/car/, spot_car], [/fish/, spot_fish], [/bird/, spot_bird], [/ball/, spot_ball], [/kite/, spot_kite], [/rainbow/, spot_rainbow], [/moon/, spot_moon], [/mushroom/, spot_mushroom], [/cupcake|cake/, spot_cupcake], [/gift/, spot_gift], [/cat/, spot_cat], [/dog/, spot_dog], [/frog/, spot_frog], [/turtle/, spot_turtle]]; function SpotScene({ isModified, diffs, variantSeed }: { isModified: boolean; diffs: SpotDiff[]; variantSeed: number }) { const skies = ['from-sky-300 via-cyan-200 to-emerald-200', 'from-violet-300 via-pink-200 to-amber-100', 'from-blue-300 via-sky-200 to-lime-200', 'from-rose-200 via-orange-100 to-yellow-100']; return (<div className={`absolute inset-0 overflow-hidden bg-gradient-to-b ${skies[Math.abs(variantSeed) % skies.length]}`} aria-hidden="true"><img src={spot_sun} alt="" className="absolute left-3 top-3 w-1/5 max-w-[84px]" /><img src={spot_cloud} alt="" className="absolute right-4 top-3 w-1/4 max-w-[104px]" /><img src={spot_rainbow} alt="" className="absolute left-1/2 top-2 w-1/3 max-w-[150px] -translate-x-1/2" /><div className="absolute -bottom-16 -left-10 h-40 w-3/4 rounded-[100%] bg-emerald-400/80" /><div className="absolute -bottom-20 -right-8 h-44 w-3/4 rounded-[100%] bg-green-500/75" /><img src={spot_house} alt="" className="absolute bottom-8 left-1/2 w-2/5 max-w-[190px] -translate-x-1/2" /><img src={spot_tree} alt="" className="absolute bottom-10 left-3 w-1/4 max-w-[110px]" /><img src={spot_tree} alt="" className="absolute bottom-12 right-3 w-1/5 max-w-[92px]" /><img src={spot_flower} alt="" className="absolute bottom-3 left-1/4 w-12" /><img src={spot_butterfly} alt="" className="absolute right-1/4 top-1/4 w-12" />{diffs.map((diff) => { const icon = (DIFF_ICONS.find(([re]) => re.test(diff.label.toLowerCase())) ?? [null, spot_star])[1] as string; return <img key={diff.id} src={icon} alt="" className="absolute w-12 -translate-x-1/2 -translate-y-1/2 sm:w-16" style={{ left: `${diff.x}%`, top: `${diff.y}%`, filter: isModified ? 'hue-rotate(115deg) saturate(1.25)' : undefined }} />; })}</div>); }

  

  const handleReset = () => {
    soundFX.tap(soundEnabled);
    completedRef.current = false;
    setFoundIds([]);
    setMistakes(0);
  };

  // Picture B is a pre-generated variant (scripts/generate-spot-b.py):
  // object pixels are recoloured in the image itself, so there is no
  // circular/blob overlay highlighting the differences before a tap.
  const modifiedSrc = imageSrc.replace('/3d_scenes/', '/3d_scenes/spot_b/').replace(/\.jpg$/, '_b.jpg');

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
        <SpotScene isModified={isModified} diffs={activeDiffs} variantSeed={variantSeed} />

        {/* Interactive Hotspot Targets on both Picture A and Picture B */}
        {activeDiffs.map((diff) => {
          const found = foundIds.includes(diff.id);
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
