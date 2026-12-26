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
  | 'oval' | 'diamond' | 'pentagon' | 'hexagon' | 'crescent' | 'cross' | 'zigzag' | 'wavy' | 'straight' | 'curved' | 'dotted' | 'dashed' | 'spiral' | 'arrow' | 'lightning' | 'cloud' | 'leaf' | 'egg' | 'trapezoid' | 'parallelogram' | 'octagon' | 'semicircle' | 'ring' | 'teardrop' | 'sun' | 'flower';

/** Clear teaching sequence used in every banner, left to right. */
export const SHAPE_SEQUENCE: ShapeKind[] = ['zigzag', 'star', 'wavy', 'circle', 'spiral', 'heart', 'straight', 'triangle', 'curved', 'square', 'dotted', 'hexagon', 'dashed', 'diamond', 'arrow', 'oval', 'lightning', 'pentagon', 'cloud', 'rectangle', 'sun', 'crescent', 'flower', 'cross', 'leaf', 'egg', 'trapezoid', 'parallelogram', 'octagon', 'semicircle', 'ring', 'teardrop'];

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
  zigzag: 'M6 64 L26 34 L42 60 L58 30 L74 56 L94 26 L94 44 L74 74 L58 48 L42 78 L26 52 L6 82 Z',
  wavy: 'M6 44 C16 24 26 64 36 44 C46 24 56 64 66 44 C76 24 86 52 94 40 L94 58 C86 70 76 42 66 62 C56 82 46 42 36 62 C26 82 16 42 6 62 Z',
  straight: 'M12 40 H88 Q96 40 96 50 Q96 60 88 60 H12 Q4 60 4 50 Q4 40 12 40 Z',
  curved: 'M16 82 A44 44 0 0 1 84 18 L70 12 A32 32 0 0 0 30 70 Z',
  dotted: 'M6 50 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M24 50 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M42 50 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M60 50 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M78 50 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0',
  dashed: 'M8 42 h14 q4 0 4 8 q0 8 -4 8 h-14 q-4 0 -4 -8 q0 -8 4 -8 Z M34 42 h14 q4 0 4 8 q0 8 -4 8 h-14 q-4 0 -4 -8 q0 -8 4 -8 Z M60 42 h14 q4 0 4 8 q0 8 -4 8 h-14 q-4 0 -4 -8 q0 -8 4 -8 Z M86 42 h8 q4 0 4 8 q0 8 -4 8 h-8 Z',
  spiral: 'M57.5 50.0 L58.1 51.7 L58.0 53.7 L56.8 55.8 L54.8 57.5 L52.0 58.4 L48.7 58.2 L45.5 56.6 L42.9 53.8 L41.3 49.9 L41.2 45.4 L42.9 40.9 L46.2 37.0 L50.9 34.4 L56.6 33.6 L62.5 34.8 L67.9 38.3 L71.9 43.6 L73.9 50.3 L73.4 57.6 L70.2 64.6 L64.7 70.2 L57.2 73.7 L48.6 74.5 L40.1 72.1 L32.6 66.7 L27.3 58.8 L24.9 49.3 L26.1 39.2 L30.8 29.8 L38.6 22.5 L48.8 18.1 L60.2 17.6 L71.4 21.1 L81.0 28.4 L87.6 38.8 L90.2 51.2 L88.4 64.1 L82.2 75.8 L72.0 84.9 L65.0 84.9 L75.2 75.8 L81.4 64.1 L83.2 51.2 L80.6 38.8 L74.0 28.4 L64.4 21.1 L53.2 17.6 L41.8 18.1 L31.6 22.5 L23.8 29.8 L19.1 39.2 L17.9 49.3 L20.3 58.8 L25.6 66.7 L33.1 72.1 L41.6 74.5 L50.2 73.7 L57.7 70.2 L63.2 64.6 L66.4 57.6 L66.9 50.3 L64.9 43.6 L60.9 38.3 L55.5 34.8 L49.6 33.6 L43.9 34.4 L39.2 37.0 L35.9 40.9 L34.2 45.4 L34.3 49.9 L35.9 53.8 L38.5 56.6 L41.7 58.2 L45.0 58.4 L47.8 57.5 L49.8 55.8 L51.0 53.7 L51.1 51.7 L50.5 50.0 Z',
  arrow: 'M14 38 H58 V22 L90 50 L58 78 V62 H14 Q8 62 8 56 V44 Q8 38 14 38 Z',
  lightning: 'M56 6 L22 54 H44 L36 94 L78 40 H54 Z',
  cloud: 'M28 78 a16 16 0 0 1 -2 -32 a22 22 0 0 1 40 -8 a17 17 0 0 1 12 40 Z',
  leaf: 'M84 16 C50 18 22 40 18 82 C60 80 84 52 84 16 Z',
  egg: 'M50 8 C66 8 80 36 80 58 a30 30 0 0 1 -60 0 C20 36 34 8 50 8 Z',
  trapezoid: 'M28 22 H72 L90 78 H10 Z',
  parallelogram: 'M30 20 H92 L70 80 H8 Z',
  octagon: 'M32 10 H68 L90 32 V68 L68 90 H32 L10 68 V32 Z',
  semicircle: 'M10 72 A40 40 0 0 1 90 72 Z',
  ring: 'M50 8 a42 42 0 1 0 0.1 0 M50 30 a20 20 0 1 1 -0.1 0 Z',
  teardrop: 'M50 6 C62 26 80 44 80 64 a30 28 0 0 1 -60 0 C20 44 38 26 50 6 Z',
  sun: 'M94 50 L78 61 L81 81 L61 78 L50 94 L39 78 L19 81 L22 61 L6 50 L22 39 L19 19 L39 22 L50 6 L61 22 L81 19 L78 39 Z',
  flower: 'M61 50 a15 15 0 1 0 0.1 0 M48 73 a15 15 0 1 0 0.1 0 M22 73 a15 15 0 1 0 0.1 0 M9 50 a15 15 0 1 0 0.1 0 M22 27 a15 15 0 1 0 0.1 0 M48 27 a15 15 0 1 0 0.1 0',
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
  zigzag: ('#FDE68A', '#F59E0B', '#B45309'),
  wavy: ('#A5F3FC', '#06B6D4', '#155E75'),
  straight: ('#FBCFE8', '#EC4899', '#9D174D'),
  curved: ('#BBF7D0', '#22C55E', '#166534'),
  dotted: ('#FDE68A', '#F59E0B', '#B45309'),
  dashed: ('#A5F3FC', '#06B6D4', '#155E75'),
  spiral: ('#FBCFE8', '#EC4899', '#9D174D'),
  arrow: ('#BBF7D0', '#22C55E', '#166534'),
  lightning: ('#FDE68A', '#F59E0B', '#B45309'),
  cloud: ('#A5F3FC', '#06B6D4', '#155E75'),
  leaf: ('#FBCFE8', '#EC4899', '#9D174D'),
  egg: ('#BBF7D0', '#22C55E', '#166534'),
  trapezoid: ('#FDE68A', '#F59E0B', '#B45309'),
  parallelogram: ('#A5F3FC', '#06B6D4', '#155E75'),
  octagon: ('#FBCFE8', '#EC4899', '#9D174D'),
  semicircle: ('#BBF7D0', '#22C55E', '#166534'),
  ring: ('#FDE68A', '#F59E0B', '#B45309'),
  teardrop: ('#A5F3FC', '#06B6D4', '#155E75'),
  sun: ('#FBCFE8', '#EC4899', '#9D174D'),
  flower: ('#BBF7D0', '#22C55E', '#166534'),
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
