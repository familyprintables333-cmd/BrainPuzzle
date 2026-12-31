import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, RotateCcw } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound'; import { Shape3D, ShapesBanner3D } from '../components/PremiumShapes3D';

type ShapeId = 'zigzag' | 'star' | 'wavy' | 'circle' | 'spiral' | 'heart' | 'straight' | 'triangle' | 'curved' | 'square' | 'dotted' | 'hexagon' | 'dashed' | 'diamond' | 'arrow' | 'oval' | 'lightning' | 'pentagon' | 'cloud' | 'rectangle' | 'sun' | 'crescent' | 'flower' | 'cross' | 'leaf' | 'egg' | 'trapezoid' | 'parallelogram' | 'octagon' | 'semicircle' | 'ring' | 'teardrop';
interface ShapeDef { id: ShapeId; name: string; color: string; sides: string }
const SHAPES: ShapeDef[] = [
  { id: 'zigzag', name: 'Zigzag Line', color: '#FF6B6B', sides: 'It zigzags up and down!' },
  { id: 'star', name: 'Star', color: '#4ECDC4', sides: 'It has 5 points!' },
  { id: 'wavy', name: 'Wavy Line', color: '#FFD93D', sides: 'It waves like water!' },
  { id: 'circle', name: 'Circle', color: '#6C5CE7', sides: 'It is perfectly round!' },
  { id: 'spiral', name: 'Spiral', color: '#00B894', sides: 'It curls round and round!' },
  { id: 'heart', name: 'Heart', color: '#FD79A8', sides: 'It is shaped like a heart!' },
  { id: 'straight', name: 'Straight Line', color: '#0984E3', sides: 'It goes straight across!' },
  { id: 'triangle', name: 'Triangle', color: '#E17055', sides: 'It has 3 sides!' },
  { id: 'curved', name: 'Curved Line', color: '#FF6B6B', sides: 'It bends in a curve!' },
  { id: 'square', name: 'Square', color: '#4ECDC4', sides: 'It has 4 equal sides!' },
  { id: 'dotted', name: 'Dotted Line', color: '#FFD93D', sides: 'It is made of dots!' },
  { id: 'hexagon', name: 'Hexagon', color: '#6C5CE7', sides: 'It has 6 sides!' },
  { id: 'dashed', name: 'Dashed Line', color: '#00B894', sides: 'It is made of dashes!' },
  { id: 'diamond', name: 'Diamond', color: '#FD79A8', sides: 'It has 4 sides!' },
  { id: 'arrow', name: 'Arrow', color: '#0984E3', sides: 'It points the way!' },
  { id: 'oval', name: 'Oval', color: '#E17055', sides: 'It is a stretched circle!' },
  { id: 'lightning', name: 'Lightning', color: '#FF6B6B', sides: 'It flashes like lightning!' },
  { id: 'pentagon', name: 'Pentagon', color: '#4ECDC4', sides: 'It has 5 sides!' },
  { id: 'cloud', name: 'Cloud', color: '#FFD93D', sides: 'It floats like a cloud!' },
  { id: 'rectangle', name: 'Rectangle', color: '#6C5CE7', sides: 'It has 4 sides!' },
  { id: 'sun', name: 'Sun', color: '#00B894', sides: 'It shines like the sun!' },
  { id: 'crescent', name: 'Crescent', color: '#FD79A8', sides: 'It looks like the moon!' },
  { id: 'flower', name: 'Flower', color: '#0984E3', sides: 'It has round petals!' },
  { id: 'cross', name: 'Cross', color: '#E17055', sides: 'It has 12 sides!' },
  { id: 'leaf', name: 'Leaf', color: '#FF6B6B', sides: 'It grows on a tree!' },
  { id: 'egg', name: 'Egg', color: '#4ECDC4', sides: 'It is egg shaped!' },
  { id: 'trapezoid', name: 'Trapezoid', color: '#FFD93D', sides: 'It has 4 sides!' },
  { id: 'parallelogram', name: 'Parallelogram', color: '#6C5CE7', sides: 'It leans to one side!' },
  { id: 'octagon', name: 'Octagon', color: '#00B894', sides: 'It has 8 sides!' },
  { id: 'semicircle', name: 'Semicircle', color: '#FD79A8', sides: 'It is half a circle!' },
  { id: 'ring', name: 'Ring', color: '#0984E3', sides: 'It has a hole in the middle!' },
  { id: 'teardrop', name: 'Teardrop', color: '#E17055', sides: 'It is shaped like a drop!' },
];

export const ShapeSvg: React.FC<{id:ShapeId; fill:string; stroke?:string; dash?:boolean}> = ({id,dash}) => (<Shape3D name={id} outline={!!dash} className="w-full h-full" />);

interface Props { puzzleId:string; variantSeed:number; level:DifficultyLevel; soundEnabled:boolean; onComplete:(stars:number)=>void; onUseHint:()=>boolean }
export const ShapesMatchGame: React.FC<Props> = ({puzzleId,variantSeed,level,soundEnabled,onComplete,onUseHint}) => {
  const count = level==='basic'?4:level==='intermediate'?6:8;
  const poolSize = SHAPES.length;
  const targets = useMemo(()=>{
    const pool=SHAPES; const start=(variantSeed*7+(level==='intermediate'?11:level==='difficult'?22:0))%pool.length;
    const rotated=[...pool.slice(start),...pool.slice(0,start)]; const picked=rotated.slice(0,count);
    // deterministic shuffle by seed
    return picked.map((s,i)=>({s,k:(variantSeed+1)*(i+3)%7})).sort((a,b)=>a.k-b.k).map(x=>x.s);
  },[variantSeed,count,poolSize]);
  const options = useMemo(()=>[...targets].map((s,i)=>({s,k:(variantSeed+2)*(i+5)%11})).sort((a,b)=>a.k-b.k).map(x=>x.s),[targets,variantSeed]);
  const [matched,setMatched]=useState<ShapeId[]>([]);
  const [selected,setSelected]=useState<ShapeId|null>(null);
  const [mistakes,setMistakes]=useState(0);
  const [message,setMessage]=useState('Tap a colourful shape, then tap its matching outline!');
  const [hintId,setHintId]=useState<ShapeId|null>(null);
  const doneRef=useRef(false);
  useEffect(()=>{setMatched([]);setSelected(null);setMistakes(0);setHintId(null);doneRef.current=false;setMessage('Tap a colourful shape, then tap its matching outline!');},[puzzleId]);
  useEffect(()=>{ if(matched.length===targets.length&&targets.length>0&&!doneRef.current){doneRef.current=true;soundFX.win(soundEnabled);const t=setTimeout(()=>onComplete(mistakes<=1?3:mistakes<=4?2:1),600);return ()=>clearTimeout(t);} },[matched,targets,mistakes,soundEnabled,onComplete]);

  const tapOutline=(shape:ShapeDef)=>{
    if(matched.includes(shape.id))return;
    if(!selected){setMessage(`First tap the colourful ${level==='difficult'?'shape':shape.name}, then its outline.`);return;}
    if(selected===shape.id){soundFX.success(soundEnabled);setMatched(m=>[...m,shape.id]);setSelected(null);setHintId(null);setMessage(`Great! That is a ${shape.name}. ${shape.sides}.`);}
    else{soundFX.oops(soundEnabled);setMistakes(m=>m+1);setMessage('Good try! Look at the outline shape and try another one.');}
  };
  const hint=()=>{const rem=targets.find(s=>!matched.includes(s.id));if(!rem||!onUseHint())return;soundFX.tap(soundEnabled);setHintId(rem.id);setSelected(rem.id);setMessage(`Hint: find the ${rem.name} outline.`);};
  const cols = count<=4?'grid-cols-2 sm:grid-cols-4':count<=6?'grid-cols-3':'grid-cols-4';
  return (<div className="space-y-4"><div className="rounded-3xl overflow-hidden ring-1 ring-black/5 shadow-md"><ShapesBanner3D variant={variantSeed} wide className="w-full aspect-[40/13] block" /></div>
    <div className="flex items-center justify-between gap-2">
      <p className="font-bold text-slate-700">Matched: {matched.length} / {targets.length}</p>
      <div className="flex gap-2">
        <button type="button" onClick={hint} className="tap-bounce min-h-[44px] px-3 rounded-xl bg-yellow-300 font-bold text-sm flex items-center gap-1.5"><Lightbulb className="w-4 h-4"/>Hint</button>
        <button type="button" aria-label="Restart shapes match" onClick={()=>{setMatched([]);setSelected(null);setMistakes(0);doneRef.current=false;}} className="tap-bounce min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 flex items-center justify-center"><RotateCcw className="w-4 h-4"/></button>
      </div>
    </div>
    <p className="text-center font-semibold text-slate-600" aria-live="polite">{message}</p>
    <div className={`grid ${cols} gap-3`}>
      {targets.map(shape=>{const isMatched=matched.includes(shape.id);return (
        <button key={shape.id} type="button" onClick={()=>tapOutline(shape)} aria-label={`Outline ${shape.name}`}
          className={`relative aspect-square rounded-3xl border-2 p-3 bg-gradient-to-b from-white to-sky-50 shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_10px_20px_rgba(56,189,248,0.16)] flex flex-col items-center justify-center ${hintId===shape.id?'border-yellow-400 animate-pulse':isMatched?'border-emerald-300 bg-emerald-50':'border-sky-200'}`}>
          <div className="w-full flex-1 min-h-0"><ShapeSvg id={shape.id} fill={isMatched?shape.color:'#F1F5F9'} stroke={isMatched?'#ffffff':'#94A3B8'} dash={!isMatched}/></div>
          {level!=='difficult'&&<span className="text-xs font-bold text-slate-600">{shape.name}</span>}
          {isMatched&&<span className="absolute top-1.5 right-1.5 bg-emerald-500 text-white rounded-full p-0.5"><Check className="w-3.5 h-3.5"/></span>}
        </button>);})}
    </div>
    <p className="text-center text-sm font-bold text-slate-500">Tap a shape below 👇</p>
    <div className={`grid ${cols} gap-3`}>
      {options.map(shape=>{const used=matched.includes(shape.id);return (
        <button key={shape.id} type="button" disabled={used} onClick={()=>{soundFX.tap(soundEnabled);setSelected(shape.id);setMessage(`You picked the ${shape.name}. Now tap its outline above.`);}} aria-label={`Shape ${shape.name}`}
          className={`aspect-square rounded-3xl border-2 p-3 bg-gradient-to-b from-white to-violet-50 shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_12px_22px_rgba(124,58,237,0.16)] flex flex-col items-center justify-center transition ${used?'opacity-25 border-slate-200':selected===shape.id?'border-yellow-400 ring-4 ring-yellow-200 scale-105':'border-sky-100'}`}>
          <div className="w-full flex-1 min-h-0"><ShapeSvg id={shape.id} fill={shape.colour}/></div>
          {level==='basic'&&<span className="text-xs font-bold text-slate-600">{shape.name}</span>}
        </button>);})}
    </div>
  </div>);
};
