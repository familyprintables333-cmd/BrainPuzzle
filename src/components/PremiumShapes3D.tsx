import React, { useId } from 'react';

/**
 * Premium glossy 3D shapes for Shapes Match (ages 4-10).
 * One consistent visual system everywhere the category appears:
 * the Categories card, every level banner inside the category,
 * the in-game banner, the matching outlines and the playable pieces.
 * Each shape is drawn as a layered SVG: soft ground shadow,
 * two darker extrusion layers for real depth, a radial-gradient
 * body (light top-left to deep bottom-right), an inner bevel,
 * a clipped gloss highlight and a sparkle. No flat fills, no
 * repeated low-quality raster images.
 */
export type PremiumShapeName =
  | 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart'
  | 'oval' | 'diamond' | 'pentagon' | 'hexagon' | 'crescent' | 'cross';

/** Clear teaching sequence used in every banner, left to right. */
export const SHAPE_SEQUENCE: PremiumShapeName[] = [
  'circle', 'square', 'triangle', 'rectangle', 'star', 'heart',
  'diamond', 'oval', 'pentagon', 'hexagon', 'crescent', 'cross',
];

const PATHS: Record<PremiumShapeName, string> = {
  circle: 'M50 6a44 44 0 1 1-.01 0Z',
  square: 'M28 12h44a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H28a16 16 0 0 1-16-16V28a16 16 0 0 1 16-16Z',
  triangle: 'M50 9c2.4-3.4 7.6-3.4 10 0l29 63c2.4 5.2-1.4 11-7.2 11H18.2c-5.8 0-9.6-5.8-7.2-11l29-63c2.4-3.4 7.6-3.4 10 0Z',
  rectangle: 'M24 25h52a16 16 0 0 1 16 16v18a16 16 0 0 1-16 16H24a16 16 0 0 1-16-16V41a16 16 0 0 1 16-16Z',
  star: 'M50 5l12.6 27.4L92 35.8l-21.8 20.4L76.4 85 50 70.2 23.6 85l6.2-28.8L8 35.8l29.4-3.4Z',
  heart: 'M50 87S13 63 13 35.5C13 22.6 22 13 33 13c7.4 0 13.8 4.2 17 10.4C53.2 17.2 59.6 13 67 13c11 0 20 9.6 20 22.5C87 63 50 87 50 87Z',
  oval: 'M6 50a44 32 0 1 0 88 0a44 32 0 1 0-88 0Z',
  diamond: 'M50 4l39 46-39 46L11 50Z',
  pentagon: 'M50 6l42 31-16 49H24L8 37Z',
  hexagon: 'M50 6l38 22v44L50 94 12 72V28Z',
  crescent: 'M67 5a45 45 0 1 0 28 76A36 36 0 0 1 67 5Z',
  cross: 'M38 9h24v29h29v24H62v29H38V62H9V38h29Z',
};

/** light / base / dark / deep extrusion colours per shape. */
const PALETTE: Record<PremiumShapeName, [string, string, string, string]> = {
  circle: ['#FFE3E6', '#FF6B7A', '#E11D48', '#9F1239'],
  square: ['#CCFBF1', '#2DD4BF', '#0D9488', '#115E59'],
  triangle: ['#FEF3C7', '#FBBF24', '#D97706', '#92400E'],
  rectangle: ['#E0E7FF', '#818CF8', '#4F46E5', '#312E81'],
  star: ['#FEF9C3', '#FACC15', '#F59E0B', '#B45309'],
  heart: ['#FCE7F3', '#F472B6', '#DB2777', '#831843'],
  oval: ['#DCFCE7', '#4ADE80', '#16A34A', '#14532D'],
  diamond: ['#E0F2FE', '#38BDF8', '#0284C7', '#0C4A6E'],
  pentagon: ['#EDE9FE', '#A78BFA', '#7C3AED', '#4C1D95'],
  hexagon: ['#FFEDD5', '#FB923C', '#EA580C', '#7C2D12'],
  crescent: ['#FEF9C3', '#FDE047', '#CA8A04', '#854D0E'],
  cross: ['#D1FAE5', '#34D399', '#059669', '#064E3B'],
};

const ShapeDefs: React.FC<{ uid: string; names: PremiumShapeName[] }> = ({ uid, names }) => (
  <defs>
    {names.map((name) => {
      const [light, base, dark, deep] = PALETTE[name];
      return (
        <React.Fragment key={name}>
          <radialGradient id={`${uid}-${name}`} cx="34%" cy="26%" r="88%">
            <stop offset="0%" stopColor={light} />
            <stop offset="34%" stopColor={base} />
            <stop offset="76%" stopColor={dark} />
            <stop offset="100%" stopColor={deep} />
          </radialGradient>
          <clipPath id={`${uid}-clip-${name}`}>
            <path d={PATHS[name]} />
          </clipPath>
        </React.Fragment>
      );
    })}
    <radialGradient id={`${uid}-gloss`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
      <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.38" />
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.34" />
      <stop offset="70%" stopColor="#1E1B4B" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** One glossy 3D shape drawn inside a 100x100 box at (x, y). */
const ShapeGroup: React.FC<{
  uid: string; name: PremiumShapeName; x: number; y: number; size: number; rotate?: number;
}> = ({ uid, name, x, y, size, rotate = 0 }) => {
  const [, , dark, deep] = PALETTE[name];
  const d = PATHS[name];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate} ${size / 2} ${size / 2}) scale(${size / 100})`}>
      <ellipse cx="50" cy="94" rx="34" ry="7" fill={`url(#${uid}-shadow)`} />
      <path d={d} transform="translate(0 6.5)" fill={deep} stroke={deep} strokeWidth="5" strokeLinejoin="round" />
      <path d={d} transform="translate(0 3.4)" fill={dark} stroke={dark} strokeWidth="5" strokeLinejoin="round" />
      <path d={d} fill={`url(#${uid}-${name})`} stroke={`url(#${uid}-${name})`} strokeWidth="4" strokeLinejoin="round" />
      <g clipPath={`url(#${uid}-clip-${name})`}>
        <ellipse cx="50" cy="92" rx="38" ry="16" fill={deep} opacity="0.20" />
        <ellipse cx="35" cy="25" rx="27" ry="13" transform="rotate(-24 35 25)" fill={`url(#${uid}-gloss)`} />
      </g>
      <g transform="translate(50 50) scale(0.80) translate(-50 -50)">
        <path d={d} fill="#FFFFFF" opacity="0.14" />
        <path d={d} fill="none" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="2.2" strokeLinejoin="round" />
      </g>
      <circle cx="31" cy="21" r="4.6" fill="#FFFFFF" opacity="0.92" />
      <circle cx="72" cy="66" r="2.6" fill="#FFFFFF" opacity="0.38" />
    </g>
  );
};

/** Single premium 3D shape (playable piece / matched target), or its soft outline slot. */
export const Shape3D: React.FC<{
  name: PremiumShapeName; className?: string; outline?: boolean;
}> = ({ name, className, outline = false }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (outline) {
    return (
      <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`${name} outline`}>
        <ShapeDefs uid={uid} names={[name]} />
        <ellipse cx="50" cy="94" rx="32" ry="6" fill={`url(#${uid}-shadow)`} opacity="0.55" />
        <path d={PATHS[name]} transform="translate(0 3)" fill="#DCE8F7" stroke="#B9CBE4" strokeWidth="4" strokeLinejoin="round" />
        <path d={PATHS[name]} fill="#F2F7FF" stroke="#7C93B8" strokeWidth="3.4" strokeDasharray="7 6" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(50 50) scale(0.80) translate(-50 -50)">
          <path d={PATHS[name]} fill="#FFFFFF" opacity="0.65" />
        </g>
        <ellipse cx="35" cy="24" rx="22" ry="9" transform="rotate(-24 35 24)" fill={`url(#${uid}-gloss)`} opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={name}>
      <ShapeDefs uid={uid} names={[name]} />
      <ShapeGroup uid={uid} name={name} x={2} y={0} size={96} />
    </svg>
  );
};

const BANNER_BG: Array<[string, string, string]> = [
  ['#7DD3FC', '#818CF8', '#6D28D9'],
  ['#6EE7B7', '#2DD4BF', '#0369A1'],
  ['#FDBA74', '#FB7185', '#9333EA'],
  ['#FDE68A', '#FB923C', '#DC2626'],
  ['#A5B4FC', '#60A5FA', '#0F766E'],
  ['#F9A8D4', '#A78BFA', '#2563EB'],
  ['#86EFAC', '#38BDF8', '#7C3AED'],
  ['#FCA5A5', '#F472B6', '#9D174D'],
];

const CONFETTI = ['#FFFFFF', '#FDE68A', '#F9A8D4', '#6EE7B7', '#7DD3FC'];

/**
 * Attractive 3D shapes banner. `hero` shows all 12 shapes in sequence
 * (two rows of six) for the Categories card. Otherwise five consecutive
 * shapes from the sequence, left to right, with the starting shape,
 * background, arrangement and confetti all varying by `variant`, so
 * every level banner inside the category is distinct - never a
 * repeated rough image.
 */
export const ShapesBanner3D: React.FC<{
  variant?: number; hero?: boolean; wide?: boolean; className?: string;
}> = ({ variant = 0, hero = false, wide = false, className }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const v = Math.abs(Math.floor(variant));
  const [bgA, bgB, bgC] = BANNER_BG[(hero ? 0 : v) % BANNER_BG.length];
  const start = (v * 5) % SHAPE_SEQUENCE.length;
  const shapes = hero
    ? SHAPE_SEQUENCE
    : Array.from({ length: 5 }, (_, i) => SHAPE_SEQUENCE[(start + i) % SHAPE_SEQUENCE.length]);
  const arrangements = [
    [{ x: 50, y: 166, s: 74, r: -6 }, { x: 126, y: 144, s: 84, r: 4 }, { x: 202, y: 134, s: 98, r: 0 }, { x: 280, y: 144, s: 84, r: -4 }, { x: 354, y: 166, s: 74, r: 6 }],
    [{ x: 50, y: 144, s: 78, r: 5 }, { x: 126, y: 170, s: 76, r: -5 }, { x: 202, y: 140, s: 96, r: 0 }, { x: 280, y: 170, s: 76, r: 5 }, { x: 354, y: 144, s: 78, r: -5 }],
    [{ x: 48, y: 176, s: 68, r: -4 }, { x: 122, y: 162, s: 78, r: 3 }, { x: 198, y: 148, s: 90, r: 0 }, { x: 278, y: 140, s: 94, r: -3 }, { x: 354, y: 158, s: 80, r: 5 }],
  ];
  const slots = arrangements[v % arrangements.length];
  const confetti = Array.from({ length: 26 }, (_, i) => ({
    cx: (v * 41 + i * 57 + 18) % 400,
    cy: (v * 29 + i * 37 + 12) % (wide ? 130 : 300),
    r: 1.8 + ((i + v) % 3),
    fill: CONFETTI[(i + v) % CONFETTI.length],
    opacity: 0.35 + ((i * 7 + v) % 4) * 0.14,
  }));
  const height = wide ? 130 : 300;
  return (
    <svg viewBox={`0 0 400 ${height}`} preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Glossy 3D shapes in sequence">
      <ShapeDefs uid={uid} names={SHAPE_SEQUENCE} />
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={bgA} />
          <stop offset="52%" stopColor={bgB} />
          <stop offset="100%" stopColor={bgC} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height={height} fill={`url(#${uid}-bg)`} />
      <ellipse cx="86" cy="34" rx="150" ry="86" fill={`url(#${uid}-glow)`} />
      <ellipse cx="338" cy={height - 18} rx="140" ry="78" fill={`url(#${uid}-glow)`} opacity="0.55" />
      <path d={`M-20 ${height - 52} Q200 ${height - 118} 420 ${height - 52} L420 ${height} L-20 ${height} Z`} fill="#FFFFFF" opacity="0.16" />
      <ellipse cx="200" cy={wide ? 112 : 268} rx="178" ry="24" fill="#FFFFFF" opacity="0.20" />
      <ellipse cx="200" cy={wide ? 108 : 264} rx="142" ry="17" fill="#FFFFFF" opacity="0.18" />
      {confetti.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={c.fill} opacity={c.opacity} />
      ))}
      <g stroke="#FFFFFF" strokeOpacity="0.45" fill="none" strokeWidth="2">
        <circle cx="34" cy="42" r="13" />
        <circle cx="368" cy="52" r="17" />
        <circle cx="330" cy={height - 44} r="10" />
      </g>
      {hero
        ? shapes.map((name, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const size = 70;
            return (
              <ShapeGroup key={name} uid={uid} name={name} size={size}
                x={38 + col * 65 - size / 2} y={(row === 0 ? 86 : 196) - size / 2}
                rotate={col % 2 === 0 ? -4 : 4} />
            );
          })
        : shapes.map((name, i) => (
            <ShapeGroup key={`${name}-${i}`} uid={uid} name={name} size={slots[i].s * (wide ? 0.72 : 1)}
              x={slots[i].x - (slots[i].s * (wide ? 0.72 : 1)) / 2} y={slots[i].y - (wide ? 82 : 0) - (slots[i].s * (wide ? 0.72 : 1)) / 2} rotate={slots[i].r} />
          ))}
    </svg>
  );
};
