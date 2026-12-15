import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, RotateCcw } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound';

type ShapeId = 'circle'|'square'|'triangle'|'rectangle'|'star'|'heart'|'diamond'|'oval'|'pentagon'|'hexagon'|'crescent'|'cross';
interface ShapeDef { id: ShapeId; name: string; color: string; sides: string }
const SHAPES: ShapeDef[] = [
  { id:'circle', name:'Circle', color:'#FF6B6B', sides:'Round, no corners' },
  { id:'square', name:'Square', color:'#2EC4B6', sides:'4 equal sides' },
  { id:'triangle', name:'Triangle', color:'#FFD166', sides:'3 sides' },
  { id:'rectangle', name:'Rectangle', color:'#6C5CE7', sides:'2 long, 2 short sides' },
  { id:'star', name:'Star', color:'#F59E0B', sides:'5 points' },
  { id:'heart', name:'Heart', color:'#EC4899', sides:'Love shape' },
  { id:'diamond', name:'Diamond', color:'#0EA5E9', sides:'4 sides, pointy top' },
  { id:'oval', name:'Oval', color:'#22C55E', sides:'Stretched circle' },
  { id:'pentagon', name:'Pentagon', color:'#8B5CF6', sides:'5 sides' },
  { id:'hexagon', name:'Hexagon', color:'#F97316', sides:'6 sides' },
  { id:'crescent', name:'Crescent', color:'#EAB308', sides:'Moon shape' },
  { id:'cross', name:'Cross', color:'#14B8A6', sides:'Plus shape' },
];

function points(n:number, r=42, rot=-90){ return Array.from({length:n},(_,i)=>{const a=(rot+i*360/n)*Math.PI/180;return `${50+r*Math.cos(a)},${50+r*Math.sin(a)}`}).join(' '); }
export const ShapeSvg: React.FC<{id:ShapeId; fill:string; stroke?:string; dash?:boolean}> = ({id,fill,stroke='#ffffff',dash}) => {
  const common={fill,stroke,strokeWidth:dash?3:2.5,strokeDasharray:dash?'6 5':undefined,strokeLinejoin:'round' as const};
  return (<svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
    {id==='circle'&&<circle cx="50" cy="50" r="40" {...common}/>}
    {id==='oval'&&<ellipse cx="50" cy="50" rx="44" ry="30" {...common}/>}
    {id==='square'&&<rect x="14" y="14" width="72" height="72" rx="8" {...common}/>}
    {id==='rectangle'&&<rect x="8" y="26" width="84" height="48" rx="8" {...common}/>}
    {id==='triangle'&&<polygon points="50,10 90,86 10,86" {...common}/>}
    {id==='diamond'&&<polygon points="50,6 88,50 50,94 12,50" {...common}/>}
    {id==='pentagon'&&<polygon points={points(5)} {...common}/>}
    {id==='hexagon'&&<polygon points={points(6,42,0)} {...common}/>}
    {id==='star'&&<polygon points={Array.from({length:10},(_,i)=>{const a=(-90+i*36)*Math.PI/180;const r=i%2?18:44;return `${50+r*Math.cos(a)},${50+r*Math.sin(a)}`}).join(' ')} {...common}/>}
    {id==='heart'&&<path d="M50 88 C20 62 10 44 10 30 C10 16 20 8 32 8 C42 8 48 14 50 20 C52 14 58 8 68 8 C80 8 90 16 90 30 C90 44 80 62 50 88Z" {...common}/>}
    {id==='crescent'&&<path d="M66 8 A42 42 0 1 0 66 92 A33 33 0 1 1 66 8Z" {...common}/>}
    {id==='cross'&&<path d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38Z" {...common}/>}
  </svg>);
};

interface Props { puzzleId:string; variantSeed:number; level:DifficultyLevel; soundEnabled:boolean; onComplete:(stars:number)=>void; onUseHint:()=>boolean }
export const ShapesMatchGame: React.FC<Props> = ({puzzleId,variantSeed,level,soundEnabled,onComplete,onUseHint}) => {
  const count = level==='basic'?4:level==='intermediate'?6:8;
  const poolSize = level==='basic'?6:level==='intermediate'?10:12;
  const targets = useMemo(()=>{
    const pool=SHAPES.slice(0,poolSize); const start=(variantSeed*3)%pool.length;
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
  return (<div className="space-y-4">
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
          className={`relative aspect-square rounded-2xl border-2 p-3 bg-white flex flex-col items-center justify-center ${hintId===shape.id?'border-yellow-400 animate-pulse':isMatched?'border-emerald-300 bg-emerald-50':'border-sky-200'}`}>
          <div className="w-full flex-1 min-h-0"><ShapeSvg id={shape.id} fill={isMatched?shape.color:'#F1F5F9'} stroke={isMatched?'#ffffff':'#94A3B8'} dash={!isMatched}/></div>
          {level!=='difficult'&&<span className="text-xs font-bold text-slate-600">{shape.name}</span>}
          {isMatched&&<span className="absolute top-1.5 right-1.5 bg-emerald-500 text-white rounded-full p-0.5"><Check className="w-3.5 h-3.5"/></span>}
        </button>);})}
    </div>
    <p className="text-center text-sm font-bold text-slate-500">Tap a shape below 👇</p>
    <div className={`grid ${cols} gap-3`}>
      {options.map(shape=>{const used=matched.includes(shape.id);return (
        <button key={shape.id} type="button" disabled={used} onClick={()=>{soundFX.tap(soundEnabled);setSelected(shape.id);setMessage(`You picked the ${shape.name}. Now tap its outline above.`);}} aria-label={`Shape ${shape.name}`}
          className={`aspect-square rounded-2xl border-2 p-3 bg-white flex flex-col items-center justify-center transition ${used?'opacity-25 border-slate-200':selected===shape.id?'border-yellow-400 ring-4 ring-yellow-200 scale-105':'border-sky-100'}`}>
          <div className="w-full flex-1 min-h-0"><ShapeSvg id={shape.id} fill={shape.color}/></div>
          {level==='basic'&&<span className="text-xs font-bold text-slate-600">{shape.name}</span>}
        </button>);})}
    </div>
  </div>);
};
