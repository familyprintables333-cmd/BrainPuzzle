import React from 'react';

interface KidIllustrationProps {
  name: string;
  className?: string;
  shadowMode?: boolean;
}

const AVAILABLE_3D_ITEMS = new Set([
  'acorn',
  'airplane',
  'apple',
  'avocado',
  'backpack',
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
  'clock',
  'clownfish',
  'compass',
  'cow',
  'crab',
  'croissant',
  'crown',
  'cupcake',
  'deer',
  'dinosaur',
  'dog',
  'dolphin',
  'donut',
  'drum',
  'duck',
  'elephant',
  'fire_truck',
  'flamingo',
  'flower',
  'fox',
  'frog',
  'giraffe',
  'grapes',
  'guitar',
  'hedgehog',
  'helicopter',
  'key',
  'kite',
  'koala',
  'ladybug',
  'lantern',
  'lion',
  'magnet',
  'milk',
  'moon',
  'mushroom',
  'octopus',
  'orange',
  'owl',
  'paintbrush',
  'panda',
  'pear',
  'penguin',
  'pineapple',
  'plum',
  'pumpkin',
  'rabbit',
  'rainbow',
  'rocket',
  'sailboat',
  'scooter',
  'seahorse',
  'skateboard',
  'snail',
  'snowman',
  'squirrel',
  'star',
  'strawberry',
  'submarine',
  'sun',
  'teddy',
  'telescope',
  'tent',
  'tractor',
  'train',
  'tree',
  'trophy',
  'trumpet',
  'turtle',
  'umbrella',
  'violin',
  'watermelon',
  'whale',
  'windmill',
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
