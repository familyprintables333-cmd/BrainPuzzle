import React from 'react';
import { Star } from 'lucide-react';

const PRAISE = [
  'Wonderful! You did it!',
  'Amazing work, superstar!',
  'Hooray! Great thinking!',
  'Fantastic! You are so clever!',
  'Brilliant! Keep shining!',
  'Super job! Well done!',
];

const COLOURING_PRAISE = [
  'Wonderful! Your picture looks beautiful!',
  'Wow! What lovely colours!',
  'Amazing colouring, superstar artist!',
  'Hooray! Your artwork is shining!',
  'Fantastic! Such pretty colours!',
  'Super job, little artist!',
];

/** Varying appreciation statement, stable for a given activity. */
export function praiseFor(seed: string, isColouring = false): string {
  const list = isColouring ? COLOURING_PRAISE : PRAISE;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return list[hash % list.length];
}

const SPRINKLES = [
  { left: '6%', delay: '0ms', color: '#FF6B6B', rotate: '24deg' },
  { left: '14%', delay: '180ms', color: '#2EC4B6', rotate: '-30deg' },
  { left: '24%', delay: '60ms', color: '#FFD166', rotate: '48deg' },
  { left: '36%', delay: '260ms', color: '#6C5CE7', rotate: '-18deg' },
  { left: '48%', delay: '120ms', color: '#FF6B6B', rotate: '36deg' },
  { left: '58%', delay: '320ms', color: '#2EC4B6', rotate: '-42deg' },
  { left: '68%', delay: '40ms', color: '#FFD166', rotate: '20deg' },
  { left: '78%', delay: '220ms', color: '#6C5CE7', rotate: '-26deg' },
  { left: '87%', delay: '140ms', color: '#FF6B6B', rotate: '52deg' },
  { left: '94%', delay: '300ms', color: '#2EC4B6', rotate: '-14deg' },
];

/** Falling sprinkles/confetti overlay for completion celebrations. */
export const CelebrationSprinkles: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
    {SPRINKLES.map((s, i) => (
      <span
        key={i}
        className="celebration-sprinkle"
        style={
          {
            left: s.left,
            backgroundColor: s.colour,
            animationDelay: s.delay,
            '--sprinkle-rotate': s.rotate,
          } as React.CSSProperties
        }
      />
    ))}
    <Star className="celebration-star left-[10%] top-10 w-5 h-5 fill-yellow-300 text-yellow-400" style={{ animationDelay: '100ms' }} />
    <Star className="celebration-star right-[10%] top-14 w-6 h-6 fill-yellow-300 text-yellow-400" style={{ animationDelay: '280ms' }} />
    <Star className="celebration-star left-[16%] bottom-16 w-4 h-4 fill-amber-300 text-amber-400" style={{ animationDelay: '420ms' }} />
    <Star className="celebration-star right-[16%] bottom-20 w-4 h-4 fill-amber-300 text-amber-400" style={{ animationDelay: '200ms' }} />
  </div>
);
