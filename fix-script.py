import json, os, re, urllib.request

def read(p): return open(p, encoding='utf-8').read()
def write(p,s): open(p,'w',encoding='utf-8').write(s)
def sub(p, old, new, required=True):
    s=read(p)
    if old not in s:
        print('NOT FOUND in',p,':',old[:120])
        if required: raise SystemExit(1)
        return
    write(p,s.replace(old,new,1)); print('edited',p,old[:60])
def subre(p, pat, new, required=True):
    s=read(p); s2,n=re.subn(pat,new,s,count=1,flags=re.S)
    print('regex',p,n,pat[:60])
    if n==0 and required: raise SystemExit(1)
    write(p,s2)

# diagnostics: intermediate catalog shapes
for f in ['public/data/puzzles-intermediate.json','public/data/puzzles-difficult.json']:
    try:
        d=json.load(open(f)); items=d if isinstance(d,list) else d.get('puzzles',[])
        from collections import Counter
        print(f, len(items), Counter((x.get('category'),x.get('level')) for x in items if 'hape' in str(x.get('category'))))
        print('sample shapes', [x.get('id') for x in items if 'hape' in str(x.get('category'))][:5])
    except Exception as e: print(f,e)
app=read('src/App.tsx')
print('progress var', re.findall(r'const \[(\w+), set\w+\] = useState[^;]*[Pp]rogress', app))
print('mergeCatalogs present', 'mergeCatalogs' in app)
st=read('src/utils/storage.ts')
m=re.search(r'export function isCategoryLevelUnlocked.*?\n}',st,re.S); print(m.group(0) if m else 'no unlock fn')
print('per level', re.findall(r'getPuzzlesPerCategoryForLevel.*?\n}',st,re.S))

# 1) Download licensed Microsoft Fluent Emoji 3D PNGs (MIT)
os.makedirs('src/assets/images/benefits3d',exist_ok=True)
assets={
 'trophy.png':'Trophy/3D/trophy_3d.png','star.png':'Star/3D/star_3d.png','rocket.png':'Rocket/3D/rocket_3d.png',
 'abacus.png':'Abacus/3D/abacus_3d.png','books.png':'Books/3D/books_3d.png','pencil.png':'Pencil/3D/pencil_3d.png',
 'graduation-cap.png':'Graduation%20cap/3D/graduation_cap_3d.png','input-numbers.png':'Input%20numbers/3D/input_numbers_3d.png',
 'open-book.png':'Open%20book/3D/open_book_3d.png'}
for name,path in assets.items():
    url='https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/'+path
    data=urllib.request.urlopen(url,timeout=30).read()
    assert data[:8]==b'\x89PNG\r\n\x1a\n' and len(data)>3000,(name,len(data))
    open('src/assets/images/benefits3d/'+name,'wb').write(data); print('downloaded',name,len(data))

# 2) Benefits copy
p='src/components/HomeSections.tsx'
copy={
 'Memory games help children remember pictures, words and patterns with ease.':"Memory games in these kids brain games ask children to hold pictures, positions and patterns in mind, then recall them after a short delay. This gentle recall practice strengthens working memory and helps children remember instructions, words and sequences more easily in everyday learning.",
 'Spot-the-difference and matching activities train careful looking and attention.':"Spot-the-difference and matching challenges encourage children to look carefully, compare details and stay with one task until it is finished. The calm design supports attention control and careful observation without rushing young learners.",
 'Friendly numbers, letters and words build strong early school skills step by step.':"Counting, number patterns, letters and word play build early maths and English foundations, while tapping, dragging and choosing answers also practise fine motor skills, hand-eye coordination and careful finger control.",
 'Colouring pictures let children choose colours, express ideas and enjoy calm play.':"Colouring activities let children choose palettes, blend shades and decide how a picture should look, building colour awareness, imagination and pride in their own ideas through relaxed creative play.",
 'Mazes, riddles and puzzles teach children to think, plan and find clever answers.':"Mazes, riddles and logic puzzles teach children to plan a route, test an idea and try another approach when the first one does not work, building the step-by-step thinking used in innovative technology and everyday problem solving.",
 'Stars, badges and gentle levels help every child feel proud of each small win.':"Small wins, stars and gradually harder levels show children that practice works. Each completed puzzle builds a can-do mindset, so new maths, reading and thinking challenges feel exciting rather than scary."}
for old,new in copy.items(): sub(p,old,new)

# imports for benefit 3d images
sub(p,"import React from 'react';", "import React from 'react';\n// 3D benefit artwork: Microsoft Fluent Emoji (MIT licence), stored locally.\nimport trophy3d from '../assets/images/benefits3d/trophy.png';\nimport star3d from '../assets/images/benefits3d/star.png';\nimport rocket3d from '../assets/images/benefits3d/rocket.png';\nimport graduationCap3d from '../assets/images/benefits3d/graduation-cap.png';\nimport abacus3d from '../assets/images/benefits3d/abacus.png';\nimport inputNumbers3d from '../assets/images/benefits3d/input-numbers.png';\nimport books3d from '../assets/images/benefits3d/books.png';\nimport openBook3d from '../assets/images/benefits3d/open-book.png';\nimport pencil3d from '../assets/images/benefits3d/pencil.png';")

# benefit image render: replace the benefits <img src={image} ... />
benefit_jsx = """{title === 'Maths & English Skills' ? (
          <div role="img" aria-label="Sharp 3D maths and English learning artwork" className="grid aspect-[16/9] w-full grid-cols-2 overflow-hidden">
            <div className="relative flex items-center justify-center bg-gradient-to-br from-sky-300 via-blue-400 to-indigo-500">
              <img src={abacus3d} alt="" className="benefit-float w-3/5 max-w-[170px] drop-shadow-[0_18px_16px_rgba(30,41,59,0.35)]" />
              <img src={inputNumbers3d} alt="" className="benefit-float-delayed absolute bottom-3 right-3 w-1/4 max-w-[72px] drop-shadow-[0_10px_10px_rgba(30,41,59,0.3)]" />
            </div>
            <div className="relative flex items-center justify-center bg-gradient-to-br from-rose-200 via-pink-300 to-fuchsia-400">
              <img src={openBook3d} alt="" className="benefit-float-delayed w-3/5 max-w-[170px] drop-shadow-[0_18px_16px_rgba(80,7,36,0.3)]" />
              <img src={pencil3d} alt="" className="benefit-float absolute bottom-3 left-3 w-1/5 max-w-[58px] drop-shadow-[0_10px_10px_rgba(80,7,36,0.3)]" />
              <img src={books3d} alt="" className="absolute right-3 top-3 w-1/4 max-w-[72px] drop-shadow-[0_10px_10px_rgba(80,7,36,0.28)]" />
            </div>
          </div>
        ) : title === 'Confidence to Learn' ? (
          <div role="img" aria-label="Sharp 3D trophy, star and rocket confidence artwork" className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-amber-200 via-orange-300 to-rose-400">
            <img src={trophy3d} alt="" className="benefit-float w-2/5 max-w-[190px] drop-shadow-[0_20px_18px_rgba(124,45,18,0.35)]" />
            <img src={star3d} alt="" className="benefit-float-delayed absolute left-5 top-4 w-1/5 max-w-[82px] drop-shadow-[0_12px_12px_rgba(124,45,18,0.3)]" />
            <img src={rocket3d} alt="" className="benefit-float absolute bottom-3 right-5 w-1/4 max-w-[96px] drop-shadow-[0_14px_14px_rgba(124,45,18,0.32)]" />
            <img src={graduationCap3d} alt="" className="absolute bottom-3 left-5 w-1/4 max-w-[92px] drop-shadow-[0_12px_12px_rgba(124,45,18,0.3)]" />
          </div>
        ) : (
          <img src={image} alt={alt} referrerPolicy="no-referrer" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        )}"""
subre(p, r"<img\s+src=\{image\}[\s\S]*?/>", lambda m: benefit_jsx)

# float animation css (only used by the three new benefit images)
css='src/index.css'; s=read(css)
if 'benefit-float' not in s:
    s += "\n/* Gentle float for the three updated benefit banners */\n@keyframes benefitFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }\n.benefit-float { animation: benefitFloat 3.8s ease-in-out infinite; }\n.benefit-float-delayed { animation: benefitFloat 4.6s ease-in-out -1.6s infinite; }\n@media (prefers-reduced-motion: reduce) { .benefit-float, .benefit-float-delayed { animation: none; } }\n"
    write(css,s); print('css added')

# 3) Shapes variety: banner sequence starts varied, game uses full shape pool
p='src/components/PremiumShapes3D.tsx'
subre(p, r"const SHAPE_SEQUENCE[^;]+;", "const SHAPE_SEQUENCE: ShapeKind[] = ['star','heart','hexagon','diamond','pentagon','oval','square','circle','triangle','rectangle','crescent','cross'];")
p='src/games/ShapesMatchGame.tsx'
print('shapes game pool lines', [l for l in read(p).splitlines() if 'pool' in l or 'ALL_SHAPES' in l][:12])
subre(p, r"const pool = [^;]+;", "const pool = ALL_SHAPES;")
subre(p, r"const start = [^;]+;", "const start = (variantSeed * 5 + round * 3) % pool.length;")

# 4) Unlock fixes
# a) count completions by category/level fields as well as id prefix, so saved progress always counts
p='src/utils/storage.ts'
subre(p, r"return entries\.filter\(\(entry\) => entry\.completed && entry\.puzzleId\.startsWith\(`\$\{slug\}-\$\{level\}-`\)\)\.length;",
 "return entries.filter((entry) => entry.completed && (entry.puzzleId.startsWith(`${slug}-${level}-`) || ((entry as { category?: string }).category === category && (entry as { level?: string }).level === level))).length;", required=False)
# b) merge online catalog per category+level so a missing online level never hides fallback puzzles
p='src/App.tsx'
s=read(p)
old_start=s.find('function mergeCatalogs')
print('mergeCatalogs at',old_start)
if old_start!=-1:
    old_end=s.find('\n}\n',old_start)
    print(s[old_start:old_end+3][:1500])
    new_fn='''function mergeCatalogs(online: Puzzle[], fallback: Puzzle[]): Puzzle[] {
  if (!online.length) return fallback;
  const onlineKeys = new Set(online.map((p) => `${p.category}|${p.level}`));
  const missingLevels = fallback.filter((p) => !onlineKeys.has(`${p.category}|${p.level}`));
  const seen = new Set<string>();
  return [...online, ...missingLevels].filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
}'''
    write(p,s[:old_start]+new_fn+s[old_end+2:]); print('mergeCatalogs replaced')
# c) tapping a category whose Intermediate is unlocked scrolls straight to Intermediate
s=read(p)
if 'category-level-intermediate' not in s:
    s=s.replace('<section key={level}', '<section id={`category-level-${level}`} key={level}',1)
    s=s.replace('setSelectedCategory(cat.category);', "setSelectedCategory(cat.category); window.setTimeout(() => { if (isCategoryLevelUnlocked(progress, cat.category, 'intermediate')) document.getElementById('category-level-intermediate')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400);",1)
    write(p,s); print('category scroll added')
print('ALL DONE')
