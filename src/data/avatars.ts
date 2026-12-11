import { AvatarOption } from '../types/puzzle';

export const AVATAR_OPTIONS: AvatarOption[] = [
  {
    id: 'girl-1',
    label: 'Sunny Mia',
    gender: 'girl',
    image: '/src/assets/images/avatars/avatar_girl_1.jpg',
    bgTint: 'bg-sky-100',
  },
  {
    id: 'girl-2',
    label: 'Clever Maya',
    gender: 'girl',
    image: '/src/assets/images/avatars/avatar_girl_2.jpg',
    bgTint: 'bg-emerald-100',
  },
  {
    id: 'girl-3',
    label: 'Star Zara',
    gender: 'girl',
    image: '/src/assets/images/avatars/avatar_girl_3.jpg',
    bgTint: 'bg-yellow-100',
  },
  {
    id: 'boy-1',
    label: 'Cap Leo',
    gender: 'boy',
    image: '/src/assets/images/avatars/avatar_boy_1.jpg',
    bgTint: 'bg-sky-100',
  },
  {
    id: 'boy-2',
    label: 'Happy Noah',
    gender: 'boy',
    image: '/src/assets/images/avatars/avatar_boy_2.jpg',
    bgTint: 'bg-yellow-100',
  },
  {
    id: 'boy-3',
    label: 'Smart Sam',
    gender: 'boy',
    image: '/src/assets/images/avatars/avatar_boy_3.jpg',
    bgTint: 'bg-rose-100',
  },
];

export function getAvatarById(id?: string | null): AvatarOption {
  return AVATAR_OPTIONS.find((a) => a.id === id) ?? AVATAR_OPTIONS[0];
}
