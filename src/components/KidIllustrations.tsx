import React from 'react';

interface KidIllustrationProps {
  name: string;
  className?: string;
  shadowMode?: boolean;
}

const AVAILABLE_3D_ITEMS = new Set([
  'airplane',
  'apple',
  'balloon',
  'banana',
  'bear',
  'bee',
  'bicycle',
  'bird',
  'boat',
  'book',
  'bus',
  'butterfly',
  'cake',
  'car',
  'carrot',
  'castle',
  'cat',
  'cherry',
  'clownfish',
  'cow',
  'crown',
  'cupcake',
  'dinosaur',
  'dog',
  'dolphin',
  'donut',
  'drum',
  'duck',
  'elephant',
  'fire_truck',
  'flower',
  'fox',
  'frog',
  'giraffe',
  'grapes',
  'guitar',
  'helicopter',
  'kite',
  'ladybug',
  'lion',
  'moon',
  'mushroom',
  'octopus',
  'orange',
  'owl',
  'panda',
  'pear',
  'penguin',
  'rabbit',
  'rainbow',
  'rocket',
  'sailboat',
  'snail',
  'snowman',
  'star',
  'strawberry',
  'sun',
  'teddy',
  'train',
  'tree',
  'turtle',
  'umbrella',
  'watermelon',
  'zebra',
]);

function resolveItemKey(name: string): string {
  const normalized = name.trim().toLowerCase();
  if (normalized === 'fish') return 'clownfish';
  if (AVAILABLE_3D_ITEMS.has(normalized)) return normalized;
  return 'star';
}

export const KidIllustration: React.FC<KidIllustrationProps> = ({
  name,
  className = 'w-20 h-20',
  shadowMode = false,
}) => {
  const key = resolveItemKey(name);

  if (shadowMode) {
    return (
      <img
        src={`/src/assets/images/3d_shadows/${key}.png`}
        alt={`${key} shadow`}
        referrerPolicy="no-referrer"
        className={`object-contain select-none ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <img
      src={`/src/assets/images/3d_items/${key}.jpg`}
      alt={key.replace('_', ' ')}
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
      draggable={false}
    />
  );
};
