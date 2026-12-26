import json, os, re, urllib.request
from collections import Counter
def read(p): return open(p,encoding='utf-8').read()
def write(p,s): open(p,'w',encoding='utf-8').write(s)
def subre(p,pat,new,required=True):
    s=read(p); s2,n=re.subn(pat,new,s,count=1,flags=re.S); print('regex',p,n,pat[:70])
    if n==0 and required: raise SystemExit('not found '+pat)
    write(p,s2)
# audit all categories online catalogs
for f in ['public/data/puzzles-intermediate.json','public/data/puzzles-difficult.json']:
    d=json.load(open(f)); items=d if isinstance(d,list) else d.get('puzzles',[])
    print('AUDIT',f,sorted(Counter(x.get('category') for x in items).items()))
# download Fluent 3D assets (MIT)
os.makedirs('src/assets/images/art3d',exist_ok=True)
assets={
'pencil':'Pencil/3D/pencil_3d.png','open-book':'Open%20book/3D/open_book_3d.png','letters':'Input%20latin%20letters/3D/input_latin_letters_3d.png',
'magnifier':'Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png','palette':'Artist%20palette/3D/artist_palette_3d.png',
'paintbrush':'Paintbrush/3D/paintbrush_3d.png','books':'Books/3D/books_3d.png','speech':'Speech%20balloon/3D/speech_balloon_3d.png',
'abacus':'Abacus/3D/abacus_3d.png','numbers':'Input%20numbers/3D/input_numbers_3d.png','ruler':'Straight%20ruler/3D/straight_ruler_3d.png',
'puzzle':'Puzzle%20piece/3D/puzzle_piece_3d.png','brain':'Brain/3D/brain_3d.png','joker':'Joker/3D/joker_3d.png','eyes':'Eyes/3D/eyes_3d.png',
'compass':'Compass/3D/compass_3d.png','map':'World%20map/3D/world_map_3d.png','footprints':'Footprints/3D/footprints_3d.png',
'bulb':'Light%20bulb/3D/light_bulb_3d.png','thinking':'Thinking%20face/3D/thinking_face_3d.png','question':'Red%20question%20mark/3D/red_question_mark_3d.png',
'star':'Star/3D/star_3d.png','flashlight':'Flashlight/3D/flashlight_3d.png','moon':'Crescent%20moon/3D/crescent_moon_3d.png',
'rocket':'Rocket/3D/rocket_3d.png','castle':'Castle/3D/castle_3d.png','dog':'Dog%20face/3D/dog_face_3d.png','cat':'Cat%20face/3D/cat_face_3d.png',
'lion':'Lion/3D/lion_3d.png','elephant':'Elephant/3D/elephant_3d.png','house':'House/3D/house_3d.png','tree':'Deciduous%20tree/3D/deciduous_tree_3d.png',
'sun':'Sun/3D/sun_3d.png','cloud':'Cloud/3D/cloud_3d.png','flower':'Cherry%20blossom/3D/cherry_blossom_3d.png','butterfly':'Butterfly/3D/butterfly_3d.png',
'rainbow':'Rainbow/3D/rainbow_3d.png','apple':'Red%20apple/3D/red_apple_3d.png','balloon':'Balloon/3D/balloon_3d.png','heart':'Red%20heart/3D/red_heart_3d.png',
'car':'Automobile/3D/automobile_3d.png','fish':'Tropical%20fish/3D/tropical_fish_3d.png','bird':'Bird/3D/bird_3d.png','ball':'Soccer%20ball/3D/soccer_ball_3d.png',
'kite':'Kite/3D/kite_3d.png','mushroom':'Mushroom/3D/mushroom_3d.png','cupcake':'Cupcake/3D/cupcake_3d.png','gift':'Wrapped%20gift/3D/wrapped_gift_3d.png',
'trophy':'Trophy/3D/trophy_3d.png','owl':'Owl/3D/owl_3d.png','frog':'Frog/3D/frog_3d.png','turtle':'Turtle/3D/turtle_3d.png'}
for name,path in assets.items():
    data=urllib.request.urlopen('https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/'+path,timeout=30).read()
    assert data[:8]==b'\x89PNG\r\n\x1a\n',(name,len(data))
    open(f'src/assets/images/art3d/{name}.png','wb').write(data); print('asset',name,len(data))
# CategoryArt3D component
imports='\n'.join([f"import {n.replace('-','_')} from '../assets/images/art3d/{n}.png';" for n in assets])
comp=f"""// Category artwork composed from Microsoft Fluent Emoji 3D renders (MIT licence), stored locally.
{imports}
const ART: Record<string, {{ bg: string; items: string[] }}> = {{
  'Crossword Fun': {{ bg: 'from-amber-200 via-orange-300 to-rose-300', items: [letters, pencil, open_book, magnifier] }},
  'Colouring Fun': {{ bg: 'from-pink-200 via-fuchsia-300 to-purple-400', items: [palette, paintbrush, rainbow, flower] }},
  'English Fun': {{ bg: 'from-rose-200 via-pink-300 to-fuchsia-400', items: [open_book, books, speech, pencil] }},
  'Maths Fun': {{ bg: 'from-sky-300 via-blue-400 to-indigo-500', items: [abacus, numbers, ruler, star] }},
  'Shapes Match': {{ bg: 'from-violet-200 via-purple-300 to-indigo-400', items: [star, heart, balloon, puzzle] }},
  'Jigsaw': {{ bg: 'from-teal-200 via-emerald-300 to-green-400', items: [puzzle, castle, rocket, butterfly] }},
  'Memory Match': {{ bg: 'from-indigo-200 via-violet-300 to-purple-500', items: [brain, joker, star, owl] }},
  'Spot the Difference': {{ bg: 'from-lime-200 via-green-300 to-teal-400', items: [magnifier, eyes, house, butterfly] }},
  'Mazes': {{ bg: 'from-emerald-200 via-teal-300 to-cyan-500', items: [compass, map, footprints, tree] }},
  'Riddles': {{ bg: 'from-yellow-200 via-amber-300 to-orange-400', items: [bulb, thinking, question, owl] }},
  'Odd One Out': {{ bg: 'from-cyan-200 via-sky-300 to-blue-400', items: [eyes, magnifier, star, frog] }},
  'Shadow Match': {{ bg: 'from-slate-300 via-indigo-300 to-violet-500', items: [flashlight, moon, star, cat] }},
  'Picture Story Builder': {{ bg: 'from-orange-200 via-rose-300 to-pink-400', items: [open_book, rocket, castle, rainbow] }},
  'Recognize & Name': {{ bg: 'from-green-200 via-lime-300 to-yellow-300', items: [dog, cat, lion, elephant] }},
}};
const FALLBACK = {{ bg: 'from-sky-200 via-cyan-300 to-blue-400', items: [star, rocket, trophy, rainbow] }};
export default function CategoryArt3D({{ category, title, variant = 0, className = '' }}: {{ category: string; title?: string; variant?: number; className?: string }}) {{
  const art = ART[category] ?? FALLBACK;
  const items = art.items.map((_, i) => art.items[(i + Math.abs(variant)) % art.items.length]);
  return (
    <div role="img" aria-label={{title || category}} className={{`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${{art.bg}} ${{className}}`}}>
      <div className="absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-[100%] bg-white/25 blur-md" />
      <img src={{items[1]}} alt="" className="benefit-float-delayed absolute bottom-3 left-3 w-1/4 max-w-[92px] drop-shadow-[0_14px_14px_rgba(15,23,42,0.3)]" />
      <img src={{items[0]}} alt="" className="benefit-float relative w-2/5 max-w-[200px] drop-shadow-[0_22px_20px_rgba(15,23,42,0.35)]" />
      <img src={{items[2]}} alt="" className="benefit-float absolute right-3 top-3 w-1/4 max-w-[92px] drop-shadow-[0_14px_14px_rgba(15,23,42,0.3)]" />
      <img src={{items[3]}} alt="" className="absolute bottom-3 right-4 w-1/5 max-w-[72px] drop-shadow-[0_12px_12px_rgba(15,23,42,0.28)]" />
    </div>
  );
}}
"""
write('src/components/CategoryArt3D.tsx',comp); print('CategoryArt3D written')
# App category card image
p='src/App.tsx'; s=read(p)
if 'CategoryArt3D' not in s:
    s=s.replace("import { useEffect, useMemo, useState } from 'react';","import { useEffect, useMemo, useState } from 'react';\nimport CategoryArt3D from './components/CategoryArt3D';",1); write(p,s)
subre(p,r"<img\s+src=\{cat\.image\}[\s\S]*?/>",lambda m:"<CategoryArt3D category={cat.category} title={cat.title} variant={cat.title.length} className=\"h-full w-full\" />")
# PuzzleCard cover
p='src/components/PuzzleCard.tsx'; s=read(p); print('puzzlecard head',s[:600])
if 'CategoryArt3D' not in s:
    s=s.replace("import React from 'react';","import React from 'react';\nimport CategoryArt3D from './CategoryArt3D';",1); write(p,s)
subre(p,r"<img\s+src=\{coverSrc\}[\s\S]*?/>",lambda m:"{puzzle.category === 'Colouring Fun' ? (<img src={coverSrc} alt={puzzle.title} referrerPolicy=\"no-referrer\" className=\"h-full w-full object-contain\" />) : (<CategoryArt3D category={puzzle.category} title={puzzle.title} variant={puzzle.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0)} className=\"h-full w-full\" />)}")
# HomeSections daily thumb
p='src/components/HomeSections.tsx'; s=read(p)
if 'CategoryArt3D' not in s:
    s=s.replace("import React from 'react';","import React from 'react';\nimport CategoryArt3D from './CategoryArt3D';",1); write(p,s)
subre(p,r"<img\s+src=\{dailyPuzzle\.image\}[\s\S]*?/>",lambda m:"<CategoryArt3D category={dailyPuzzle.category} title={dailyPuzzle.title} variant={3} className=\"h-full w-full\" />",required=False)
# Spot: remove hint completely + 3D scene
p='src/games/SpotDifferenceGame.tsx'; s=read(p)
s=s.replace('Lightbulb, ','').replace(', Lightbulb','')
s=re.sub(r"const \[hintId, setHintId\] = useState[^;]+;",'',s)
s=re.sub(r"const handleHint = \(\) => \{[\s\S]*?\n  \};",'',s,count=1)
s=re.sub(r"<button[^>]*onClick=\{handleHint\}[\s\S]*?</button>",'',s,count=1)
s=s.replace('const hinted = hintId === diff.id;','const hinted = false;')
s=s.replace('onUseHint?: () => void;','')
s=s.replace(', onUseHint','')
# imports + scene component
scene_imports='\n'.join([f"import spot_{n.replace('-','_')} from '../assets/images/art3d/{n}.png';" for n in ['house','tree','sun','cloud','flower','butterfly','rainbow','apple','balloon','heart','star','car','fish','bird','ball','kite','moon','mushroom','cupcake','gift','cat','dog','frog','turtle']])
s=s.replace("import { useEffect, useMemo, useRef, useState } from 'react';","import { useEffect, useMemo, useRef, useState } from 'react';\n"+scene_imports,1)
scene="""
const DIFF_ICONS: Array<[RegExp, string]> = [[/heart/,spot_heart],[/star/,spot_star],[/flower/,spot_flower],[/apple/,spot_apple],[/balloon/,spot_balloon],[/butterfly/,spot_butterfly],[/sun/,spot_sun],[/cloud/,spot_cloud],[/tree/,spot_tree],[/house/,spot_house],[/car/,spot_car],[/fish/,spot_fish],[/bird/,spot_bird],[/ball/,spot_ball],[/kite/,spot_kite],[/rainbow/,spot_rainbow],[/moon/,spot_moon],[/mushroom/,spot_mushroom],[/cupcake|cake/,spot_cupcake],[/gift/,spot_gift],[/cat/,spot_cat],[/dog/,spot_dog],[/frog/,spot_frog],[/turtle/,spot_turtle]];
function SpotScene({ isModified, diffs, variantSeed }: { isModified: boolean; diffs: SpotDiff[]; variantSeed: number }) {
  const skies = ['from-sky-300 via-cyan-200 to-emerald-200','from-violet-300 via-pink-200 to-amber-100','from-blue-300 via-sky-200 to-lime-200','from-rose-200 via-orange-100 to-yellow-100'];
  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-b ${skies[Math.abs(variantSeed) % skies.length]}`} aria-hidden="true">
      <img src={spot_sun} alt="" className="absolute left-3 top-3 w-1/5 max-w-[84px] drop-shadow-[0_10px_10px_rgba(15,23,42,0.25)]" />
      <img src={spot_cloud} alt="" className="absolute right-4 top-3 w-1/4 max-w-[104px]" />
      <img src={spot_rainbow} alt="" className="absolute left-1/2 top-2 w-1/3 max-w-[150px] -translate-x-1/2 opacity-95" />
      <div className="absolute -bottom-16 -left-10 h-40 w-3/4 rounded-[100%] bg-emerald-400/80" />
      <div className="absolute -bottom-20 -right-8 h-44 w-3/4 rounded-[100%] bg-green-500/75" />
      <img src={spot_house} alt="" className="absolute bottom-8 left-1/2 w-2/5 max-w-[190px] -translate-x-1/2 drop-shadow-[0_18px_16px_rgba(15,23,42,0.3)]" />
      <img src={spot_tree} alt="" className="absolute bottom-10 left-3 w-1/4 max-w-[110px] drop-shadow-[0_14px_12px_rgba(15,23,42,0.28)]" />
      <img src={spot_tree} alt="" className="absolute bottom-12 right-3 w-1/5 max-w-[92px] drop-shadow-[0_14px_12px_rgba(15,23,42,0.28)]" />
      <img src={spot_flower} alt="" className="absolute bottom-3 left-1/4 w-12" />
      <img src={spot_butterfly} alt="" className="absolute right-1/4 top-1/4 w-12" />
      {diffs.map((diff) => {
        const icon = (DIFF_ICONS.find(([re]) => re.test(diff.label.toLowerCase())) ?? [null, spot_star])[1] as string;
        return <img key={diff.id} src={icon} alt="" className="absolute w-12 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_10px_10px_rgba(15,23,42,0.35)] sm:w-16" style={{ left: `${diff.x}%`, top: `${diff.y}%`, filter: isModified ? 'hue-rotate(115deg) saturate(1.25)' : undefined }} />;
      })}
    </div>
  );
}
"""
# insert scene before export default
s=s.replace('export default function SpotDifferenceGame',scene+'\nexport default function SpotDifferenceGame',1)
write(p,s)
subre(p,r"<img\s+src=\{isModified \? modifiedSrc : imageSrc\}[\s\S]*?/>",lambda m:"<SpotScene isModified={isModified} diffs={diffs} variantSeed={variantSeed} />")
print('spot hint remaining', 'hint' in read(p).lower(), 'Lightbulb' in read(p))
print('FIX2 DONE')
