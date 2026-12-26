import { useId } from 'react';

export type BannerKind = 'maths'|'english'|'colouring'|'memory'|'spot'|'maze'|'stories'|'shapes'|'riddles'|'brain'|'kids'|'trophy';

export function bannerKindFrom(...parts: Array<string|undefined|null>): BannerKind {
  const s = parts.filter(Boolean).join(' ').toLowerCase();
  if (/math|number|count|addition|subtraction|multipl|division|fraction|times table/.test(s)) return 'maths';
  if (/english|letter|word|phonics|reading|spelling|alphabet/.test(s)) return 'english';
  if (/colour|color|paint|crayon|drawing/.test(s)) return 'colouring';
  if (/memory|match|pairs|remember/.test(s)) return 'memory';
  if (/spot|difference|find|seek|hidden/.test(s)) return 'spot';
  if (/maze|labyrinth|path/.test(s)) return 'maze';
  if (/stor|book|tale|adventure/.test(s)) return 'stories';
  if (/shape|geometry|pattern|logic/.test(s)) return 'shapes';
  if (/riddle|quiz|question|trivia/.test(s)) return 'riddles';
  if (/daily|challenge|trophy|reward|star/.test(s)) return 'trophy';
  if (/hero|kids|children|collage|home/.test(s)) return 'kids';
  return 'brain';
}

const PALETTES: Record<BannerKind,[string,string,string,string,string]> = {
  maths:['#7dd3fc','#2563eb','#22c55e','#f59e0b','#ef4444'],
  english:['#fde68a','#fb7185','#38bdf8','#8b5cf6','#22c55e'],
  colouring:['#bae6fd','#a78bfa','#34d399','#f43f5e','#facc15'],
  memory:['#c4b5fd','#6d28d9','#fb7185','#facc15','#38bdf8'],
  spot:['#a7f3d0','#0ea5e9','#facc15','#f97316','#8b5cf6'],
  maze:['#bbf7d0','#16a34a','#f59e0b','#3b82f6','#ef4444'],
  stories:['#312e81','#7c3aed','#f59e0b','#38bdf8','#fb7185'],
  shapes:['#fbcfe8','#db2777','#38bdf8','#facc15','#22c55e'],
  riddles:['#fde68a','#f97316','#0ea5e9','#8b5cf6','#22c55e'],
  brain:['#bae6fd','#6366f1','#fb7185','#facc15','#22c55e'],
  kids:['#7dd3fc','#3b82f6','#22c55e','#f43f5e','#facc15'],
  trophy:['#fde68a','#f59e0b','#38bdf8','#ef4444','#8b5cf6'],
};
const TOKENS: Record<BannerKind,string[]> = {
  maths:['1','2','3','+','='], english:['A','B','C','a','b'], colouring:['R','Y','B','G','P'],
  memory:['★','♥','●','▲','◆'], spot:['?','★','●','▲','♥'], maze:['1','2','3','★','♥'],
  stories:['A','★','☾','B','C'], shapes:['●','▲','■','◆','★'], riddles:['?','!','?','★','♥'],
  brain:['1','A','★','?','♥'], kids:['1','A','★','2','B'], trophy:['★','1','★','♥','★'],
};
const CUBE_COLORS=['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7','#ec4899'];

function Cube({x,y,s,color,label,cls}:{x:number;y:number;s:number;color:string;label:string;cls:string}){
  const d=s*0.32;
  return <g transform={`translate(${x} ${y})`}><g className={cls}>
    <polygon points={`0,0 ${d},${-d} ${s+d},${-d} ${s},0`} fill={color} opacity=".72"/>
    <polygon points={`${s},0 ${s+d},${-d} ${s+d},${s-d} ${s},${s}`} fill={color} opacity=".55"/>
    <rect width={s} height={s} rx={s*0.16} fill={color}/>
    <ellipse cx={s*0.32} cy={s*0.2} rx={s*0.24} ry={s*0.1} fill="#fff" opacity=".45"/>
    <text x={s/2} y={s*0.72} textAnchor="middle" fontFamily="Arial Black,Arial,sans-serif" fontWeight="900" fontSize={s*0.52} fill="#fff" stroke="rgba(0,0,0,.18)" strokeWidth="1.5">{label}</text>
  </g></g>;
}
function Ball({x,y,r,color,cls}:{x:number;y:number;r:number;color:string;cls:string}){
  return <g transform={`translate(${x} ${y})`}><g className={cls}><circle r={r} fill={color}/><ellipse cx={-r*0.35} cy={-r*0.4} rx={r*0.38} ry={r*0.2} fill="#fff" opacity=".65" transform="rotate(-25)"/></g></g>;
}
function Star({x,y,s,color,cls}:{x:number;y:number;s:number;color:string;cls:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}><g className={cls}><path d="M0-34 L10-11 L35-10 L16 5 L22 30 L0 16 L-22 30 L-16 5 L-35-10 L-10-11 Z" fill={color} stroke="#fff" strokeWidth="4" strokeLinejoin="round"/><ellipse cx="-8" cy="-14" rx="9" ry="5" fill="#fff" opacity=".55" transform="rotate(-25)"/></g></g>;
}
function Cloud({x,y,s,cls}:{x:number;y:number;s:number;cls:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity=".95"><g className={cls}><ellipse cx="0" cy="0" rx="58" ry="30" fill="#fff"/><ellipse cx="-34" cy="8" rx="38" ry="24" fill="#fff"/><ellipse cx="36" cy="8" rx="42" ry="25" fill="#eef7ff"/><ellipse cx="-12" cy="-16" rx="24" ry="10" fill="#fff" opacity=".9"/></g></g>;
}
function Face({x,y,s=1}:{x:number;y:number;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="-24" cy="0" r="13" fill="#fff"/><circle cx="24" cy="0" r="13" fill="#fff"/>
    <circle cx="-22" cy="2" r="6.5" fill="#172554"/><circle cx="26" cy="2" r="6.5" fill="#172554"/>
    <circle cx="-24" cy="-1" r="2.2" fill="#fff"/><circle cx="24" cy="-1" r="2.2" fill="#fff"/>
    <path d="M-18 24 Q0 42 18 24" fill="none" stroke="#172554" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="-44" cy="20" r="10" fill="#fb7185" opacity=".75"/><circle cx="44" cy="20" r="10" fill="#fb7185" opacity=".75"/>
  </g>;
}

function Motif({kind,variant}:{kind:BannerKind;variant:number}){
  const t=TOKENS[kind]; const shift=variant%5;
  const cubes=<>
    <Cube x={150} y={300} s={76} color={CUBE_COLORS[(variant)%6]} label={t[shift]} cls="pb-b"/>
    <Cube x={575} y={295} s={82} color={CUBE_COLORS[(variant+2)%6]} label={t[(shift+1)%5]} cls="pb-a"/>
    <Cube x={205} y={112} s={58} color={CUBE_COLORS[(variant+3)%6]} label={t[(shift+2)%5]} cls="pb-c"/>
    <Cube x={540} y={108} s={60} color={CUBE_COLORS[(variant+4)%6]} label={t[(shift+3)%5]} cls="pb-b"/>
  </>;
  if(kind==='maths') return <>{cubes}<g transform="translate(400 255)"><g className="pb-a">
    <rect x="-118" y="-150" width="236" height="300" rx="42" fill="#1d4ed8"/><rect x="-118" y="-150" width="236" height="300" rx="42" fill="url(#pbGloss)"/>
    <rect x="-88" y="-118" width="176" height="76" rx="18" fill="#dcfce7" stroke="#fff" strokeWidth="6"/>
    <text x="0" y="-62" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="46" fill="#166534">{`${(variant%4)+2}+${(variant%3)+3}`}</text>
    {[-62,0,62].map((cx,i)=>[-2,52,106].map((cy,j)=><g key={`${i}-${j}`}><circle cx={cx} cy={cy} r="24" fill={[ '#facc15','#fb7185','#22c55e','#38bdf8','#a78bfa','#f97316','#fff','#facc15','#fb7185'][(i*3+j+variant)%9]}/><ellipse cx={cx-8} cy={cy-9} rx="8" ry="4" fill="#fff" opacity=".65"/></g>))}
    <Face x={0} y={-178} s={0.72}/></g></g></>;
  if(kind==='english'||kind==='stories') return <>{cubes}<g transform="translate(400 285)"><g className="pb-a">
    <path d="M0-105 C-70-145-150-135-185-105 L-185 105 C-140 78-65 82 0 118 C65 82 140 78 185 105 L185-105 C150-135 70-145 0-105Z" fill="#7c3aed"/>
    <path d="M0-88 C-62-122-132-116-164-92 L-164 86 C-124 62-58 66 0 98Z" fill="#fff7ed"/><path d="M0-88 C62-122 132-116 164-92 L164 86 C124 62 58 66 0 98Z" fill="#fff"/>
    <text x="-82" y="18" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="92" fill="#db2777">A</text>
    <text x="84" y="18" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="92" fill="#2563eb">B</text>
    <path d="M-135 48 H-35 M35 48 H135" stroke="#cbd5e1" strokeWidth="10" strokeLinecap="round"/><Face x={0} y={-150} s={0.8}/></g></g>
    {kind==='stories'&&<g transform="translate(612 150) rotate(24)"><g className="pb-c"><path d="M0-72 C38-35 42 25 24 66 L-24 66 C-42 25-38-35 0-72Z" fill="#f43f5e"/><circle cy="-8" r="20" fill="#bae6fd" stroke="#fff" strokeWidth="6"/><path d="M-24 42 L-58 82 L-18 74 M24 42 L58 82 L18 74" fill="#f59e0b"/><path d="M-14 68 Q0 112 14 68Z" fill="#facc15"/></g></g>}</>;
  if(kind==='colouring') return <><g transform="translate(400 330)"><g className="pb-a">
    {[210,172,134,96].map((r,i)=><path key={r} d={`M${-r} 40 A${r} ${r} 0 0 1 ${r} 40`} fill="none" stroke={['#ef4444','#f59e0b','#22c55e','#3b82f6'][i]} strokeWidth="36" strokeLinecap="round"/>)}
    <Cloud x={-205} y={48} s={1.05} cls="pb-b"/><Cloud x={205} y={48} s={1.05} cls="pb-c"/><Face x={0} y={-72}/></g></g>
    {[-1,0,1].map(i=><g key={i} transform={`translate(${400+i*105} 405) rotate(${i*16})`}><g className={i===0?'pb-b':'pb-c'}><rect x="-24" y="-78" width="48" height="130" rx="14" fill={['#ef4444','#facc15','#3b82f6'][i+1]}/><path d="M-24-78 L0-128 L24-78Z" fill="#fde68a"/><path d="M-9-108 L0-128 L9-108Z" fill={['#ef4444','#facc15','#3b82f6'][i+1]}/><rect x="-24" y="-38" width="48" height="18" fill="#fff" opacity=".55"/></g></g>)}</>;
  if(kind==='memory') return <>{cubes}{[-150,0,150].map((x,i)=><g key={x} transform={`translate(${400+x} 260) rotate(${(i-1)*8})`}><g className={i===1?'pb-a':'pb-b'}><rect x="-82" y="-125" width="164" height="250" rx="28" fill={['#38bdf8','#f43f5e','#22c55e'][(i+variant)%3]} stroke="#fff" strokeWidth="10"/><rect x="-58" y="-100" width="116" height="200" rx="20" fill="#fff" opacity=".92"/>{i===1?<Face x={0} y={-18}/>:<text y="38" textAnchor="middle" fontSize="96" fontWeight="900" fill={['#7c3aed','#f59e0b','#db2777'][i]}>{['★','♥','☾'][i]}</text>}</g></g>)}</>;
  if(kind==='spot') return <>{cubes}<Star x={315} y={205} s={1.5} color="#facc15" cls="pb-b"/><Ball x={485} y={190} r={48} color="#fb7185" cls="pb-c"/><polygon points="400,300 455,395 345,395" fill="#22c55e" stroke="#fff" strokeWidth="8" strokeLinejoin="round"/>
    <g transform="translate(455 270) rotate(-18)"><g className="pb-a"><circle r="105" fill="#bae6fd" fillOpacity=".42" stroke="#1d4ed8" strokeWidth="24"/><path d="M-68-62 A92 92 0 0 1 28-88" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" opacity=".8"/><rect x="72" y="72" width="48" height="130" rx="24" transform="rotate(-45 96 137)" fill="#f97316" stroke="#fff" strokeWidth="7"/><Face x={0} y={-5} s={0.9}/></g></g></>;
  if(kind==='maze') return <>{cubes}<g transform="translate(400 260)"><g className="pb-a"><rect x="-190" y="-155" width="380" height="310" rx="42" fill="#14532d" stroke="#fff" strokeWidth="10"/>
    <path d="M-145 105 H-70 V20 H55 V-70 H140 M-145-105 H-15 V-20 H105 V95" fill="none" stroke="#fef3c7" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-145 105 H-70 V20 H55 V-70 H140" fill="none" stroke="#f59e0b" strokeWidth="9" strokeDasharray="2 24" strokeLinecap="round"/>
    <circle cx="-145" cy="105" r="27" fill="#ef4444" stroke="#fff" strokeWidth="7"/><path d="M140-70 V-145 M140-145 L195-128 L140-108" stroke="#fff" strokeWidth="9" fill="#f43f5e" strokeLinejoin="round"/><Face x={-118} y={-118} s={0.62}/></g></g></>;
  if(kind==='shapes') return <>{cubes}<g transform="translate(400 255)"><g className="pb-a">
    <polygon points="-105,-35 -35,-95 55,-95 -15,-35" fill="#f9a8d4"/><polygon points="55,-95 55,45 -15,105 -15,-35" fill="#be185d"/><rect x="-105" y="-35" width="90" height="140" rx="14" fill="#ec4899"/>
    <Face x={-60} y={25} s={0.78}/></g></g><Ball x={525} y={205} r={62} color="#38bdf8" cls="pb-b"/><g transform="translate(285 360)"><g className="pb-c"><polygon points="0,-78 66,58 -66,58" fill="#facc15" stroke="#fff" strokeWidth="8" strokeLinejoin="round"/><ellipse cx="0" cy="58" rx="66" ry="18" fill="#f59e0b"/></g></g><Star x={545} y={355} s={1.25} color="#22c55e" cls="pb-a"/></>;
  if(kind==='riddles') return <>{cubes}<g transform="translate(400 270)"><g className="pb-a">
    <ellipse rx="132" ry="155" fill="#0ea5e9"/><ellipse cy="52" rx="88" ry="98" fill="#e0f2fe"/>
    <polygon points="-105,-118 -58,-168 -35,-105" fill="#0369a1"/><polygon points="105,-118 58,-168 35,-105" fill="#0369a1"/>
    <circle cx="-48" cy="-58" r="42" fill="#fff"/><circle cx="48" cy="-58" r="42" fill="#fff"/><circle cx="-45" cy="-52" r="19" fill="#172554"/><circle cx="51" cy="-52" r="19" fill="#172554"/><circle cx="-52" cy="-60" r="6" fill="#fff"/><circle cx="44" cy="-60" r="6" fill="#fff"/>
    <polygon points="0,-18 24,4 0,28 -24,4" fill="#f59e0b"/><path d="M-125 20 Q-185 80-128 125 M125 20 Q185 80 128 125" fill="none" stroke="#0284c7" strokeWidth="34" strokeLinecap="round"/></g></g>
    <g transform="translate(590 128)"><g className="pb-c"><circle r="58" fill="#fff" stroke="#f59e0b" strokeWidth="8"/><text y="30" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="78" fill="#f97316">?</text></g></g></>;
  if(kind==='trophy') return <>{cubes}<Star x={255} y={150} s={1.2} color="#fff" cls="pb-b"/><Star x={555} y={150} s={1.2} color="#fff" cls="pb-c"/><g transform="translate(400 255)"><g className="pb-a">
    <path d="M-112-135 H112 L96 5 Q82 92 0 98 Q-82 92-96 5Z" fill="#facc15" stroke="#fff" strokeWidth="9"/>
    <path d="M-112-105 Q-190-95-168-18 Q-150 42-82 28 M112-105 Q190-95 168-18 Q150 42 82 28" fill="none" stroke="#f59e0b" strokeWidth="28"/>
    <ellipse cx="-48" cy="-92" rx="42" ry="18" fill="#fff" opacity=".55" transform="rotate(-18)"/><Face x={0} y={-28}/>
    <rect x="-28" y="96" width="56" height="58" fill="#d97706"/><rect x="-88" y="150" width="176" height="38" rx="16" fill="#92400e"/></g></g></>;
  return <>{cubes}<g transform="translate(400 300)"><g className="pb-a">
    {[205,168,131].map((r,i)=><path key={r} d={`M${-r} 55 A${r} ${r} 0 0 1 ${r} 55`} fill="none" stroke={['#ef4444','#facc15','#22c55e'][i]} strokeWidth="34" strokeLinecap="round"/>)}
    <Cloud x={-200} y={62} s={1} cls="pb-b"/><Cloud x={200} y={62} s={1} cls="pb-c"/></g></g>
    <g transform="translate(400 245) rotate(10)"><g className="pb-b"><path d="M0-128 C58-72 66 28 38 92 L-38 92 C-66 28-58-72 0-128Z" fill="#f43f5e" stroke="#fff" strokeWidth="8"/><circle cy="-22" r="34" fill="#bae6fd" stroke="#fff" strokeWidth="9"/><Face x={0} y={-24} s={0.55}/><path d="M-38 55 L-92 118 L-30 104 M38 55 L92 118 L30 104" fill="#f59e0b"/><path d="M-22 94 Q0 160 22 94Z" fill="#facc15"/></g></g></>;
}

export default function PremiumBanner3D({kind='brain',title,className='',variant=0}:{kind?:BannerKind;title?:string;className?:string;variant?:number}){
  const raw=useId().replace(/[^a-zA-Z0-9]/g,''); const p=PALETTES[kind];
  return <div role="img" aria-label={title||'Colourful 3D learning banner'} className={`relative overflow-hidden ${className}`}>
    <style>{`.pb-a,.pb-b,.pb-c{transform-box:fill-box;transform-origin:center}.pb-a{animation:pbFloat 3.6s ease-in-out infinite}.pb-b{animation:pbFloat 4.4s ease-in-out -1.2s infinite}.pb-c{animation:pbFloat 5s ease-in-out -2s infinite}@keyframes pbFloat{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-13px) rotate(1.4deg)}}@media(prefers-reduced-motion:reduce){.pb-a,.pb-b,.pb-c{animation:none}}`}</style>
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={`sky${raw}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p[0]}/><stop offset="1" stopColor={p[1]}/></linearGradient>
        <linearGradient id="pbGloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5"/><stop offset=".45" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <radialGradient id={`sun${raw}`}><stop offset="0" stopColor="#fff7cc"/><stop offset=".55" stopColor="#fde047"/><stop offset="1" stopColor="#f59e0b"/></radialGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#sky${raw})`}/>
      <circle cx="690" cy="82" r="52" fill={`url(#sun${raw})`}/><ellipse cx="672" cy="64" rx="18" ry="9" fill="#fff" opacity=".7"/>
      <Cloud x={118} y={78} s={0.82} cls="pb-c"/><Cloud x={300} y={52} s={0.58} cls="pb-b"/>
      <ellipse cx="130" cy="515" rx="360" ry="150" fill={p[2]} opacity=".92"/><ellipse cx="690" cy="525" rx="380" ry="165" fill={p[2]}/>
      <ellipse cx="400" cy="455" rx="230" ry="34" fill="#052e16" opacity=".2"/>
      <Ball x={92} y={205} r={24} color={p[3]} cls="pb-b"/><Ball x={715} y={225} r={30} color={p[4]} cls="pb-c"/>
      <Star x={112} y={355} s={0.85} color="#facc15" cls="pb-c"/><Star x={700} y={365} s={0.95} color="#fff" cls="pb-b"/>
      <Motif kind={kind} variant={variant}/>
    </svg>
  </div>;
}
