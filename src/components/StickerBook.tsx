import React, { useState } from 'react';
import { Award, Lock, Star, X } from 'lucide-react';
import { STICKER_REWARDS, StickerItem } from '../data/puzzlesCatalog';
import { soundFX } from '../utils/sound';
interface Props { totalStars: number; earnedStickers: string[]; soundEnabled: boolean; }
export default function StickerBook({ totalStars, earnedStickers, soundEnabled }: Props) {
  const [selected, setSelected] = useState<StickerItem | null>(null);
  const isUnlocked = (s: StickerItem) => totalStars >= s.requiredStars || earnedStickers.includes(s.id);
  const collected = STICKER_REWARDS.filter(isUnlocked).length;
  const next = STICKER_REWARDS.find((s) => !isUnlocked(s));
  const open = (s: StickerItem) => { setSelected(s); if (isUnlocked(s)) soundFX.win(soundEnabled); };
  return (
    <div className="bg-[#FFFDF4] border-2 border-amber-200 rounded-3xl p-4 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-lg font-extrabold text-slate-800 flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-amber-400 text-white flex items-center justify-center"><Award className="w-4 h-4" /></span>My 3D Sticker Book</h2>
        <span className="text-xs font-extrabold text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-full flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />{totalStars} Stars</span>
      </div>
      <p className="text-sm font-bold text-slate-600 mb-3">Finish puzzles, earn stars, and collect all {STICKER_REWARDS.length} stickers! You have {collected} of {STICKER_REWARDS.length}.</p>
      {next ? <p className="text-xs font-extrabold text-purple-700 bg-purple-50 border border-purple-200 rounded-full px-3 py-1.5 inline-block mb-4">Next sticker: {next.name} — earn {next.requiredStars - totalStars} more {next.requiredStars - totalStars === 1 ? 'star' : 'stars'}!</p> : <p className="text-xs font-extrabold text-green-700 bg-green-50 border border-green-200 rounded-full px-3 py-1.5 inline-block mb-4">You collected every sticker. Well done!</p>}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STICKER_REWARDS.map((sticker, idx) => { const unlocked = isUnlocked(sticker); return (
          <button key={sticker.id} type="button" onClick={() => open(sticker)} aria-label={sticker.name} className={unlocked ? 'rounded-3xl border-2 border-dashed border-amber-300 bg-white p-3 text-center shadow-sm active:scale-95 transition' : 'rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-3 text-center active:scale-95 transition'}>
            <span className={idx % 2 ? 'block rotate-2' : 'block -rotate-2'}><img src={sticker.sceneImage} alt={sticker.name} className={unlocked ? 'w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain bg-white rounded-full border-4 border-white shadow-md p-1' : 'w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain bg-slate-200 rounded-full border-4 border-white shadow-inner p-1 grayscale opacity-50'} /></span>
            <span className="block text-sm font-extrabold text-slate-800 mt-2">{sticker.name}</span>
            {unlocked ? <span className="text-[11px] font-extrabold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Collected! Tap me</span> : <span className="text-[11px] font-extrabold text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full inline-flex items-center gap-1"><Lock className="w-3 h-3" />{sticker.requiredStars} stars</span>}
          </button>
        ); })}
      </div>
      <p className="text-[10px] text-slate-400 mt-3">3D sticker art: Microsoft Fluent Emoji, MIT licence.</p>{selected && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="sticker-pop bg-[#FFFDF4] rounded-[2rem] border-4 border-dashed border-amber-300 p-6 text-center max-w-xs w-full shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Close" onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center"><X className="w-4 h-4" /></button>
            <img src={selected.sceneImage} alt={selected.name} className={isUnlocked(selected) ? 'w-40 h-40 mx-auto object-contain bg-white rounded-full border-8 border-white shadow-lg p-2' : 'w-40 h-40 mx-auto object-contain bg-slate-200 rounded-full border-8 border-white shadow-inner p-2 grayscale opacity-50'} />
            <h3 className="text-xl font-extrabold text-slate-800 mt-3">{selected.name}</h3>
            <p className="text-sm font-bold text-slate-600 mt-1">{isUnlocked(selected) ? 'You collected this sticker. Well done!' : 'Earn ' + selected.requiredStars + ' stars to unlock this sticker. You have ' + totalStars + ' stars.'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
