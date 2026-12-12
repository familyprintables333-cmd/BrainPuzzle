import React, { useEffect, useState } from 'react';
import { Check, Download, Eraser, Palette, RotateCcw, Trash2 } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound';

interface ColouringGameProps {
  puzzleId: string;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

const PALETTE = [
  { name: 'Red', hex: '#ef4444' },
  { name: 'Rose', hex: '#f43f5e' },
  { name: 'Orange', hex: '#f97316' },
  { name: 'Amber', hex: '#f59e0b' },
  { name: 'Yellow', hex: '#eab308' },
  { name: 'Lime', hex: '#84cc16' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Teal', hex: '#14b8a6' },
  { name: 'Sky Blue', hex: '#0ea5e9' },
  { name: 'Royal Blue', hex: '#3b82f6' },
  { name: 'Indigo', hex: '#6366f1' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Hot Pink', hex: '#ec4899' },
  { name: 'Brown', hex: '#854d0e' },
  { name: 'Grey', hex: '#64748b' },
  { name: 'Black', hex: '#0f172a' },
];

interface DrawingShape {
  id: string;
  label: string;
  path: string;
}

interface DrawingItem {
  title: string;
  shapes: DrawingShape[];
}

// 30 Original 3D-Style Outline Drawings with Volumetric Contours & Layered Parts
const DRAWINGS_BY_LEVEL: Record<DifficultyLevel, DrawingItem[]> = {
  basic: [
    {
      title: 'Friendly Elephant',
      shapes: [
        { id: 'body', label: 'Body', path: 'M 90 140 Q 60 110 60 80 Q 60 40 110 30 Q 160 20 190 60 L 220 60 Q 250 60 250 95 Q 250 130 220 140 L 220 195 Q 220 220 195 220 L 175 220 Q 155 220 155 195 L 155 145 Z' },
        { id: 'belly', label: 'Belly Curve', path: 'M 110 140 Q 150 170 190 140 L 180 185 Q 150 195 120 185 Z' },
        { id: 'ear_out', label: 'Outer Ear', path: 'M 105 55 Q 65 70 75 125 Q 95 155 135 120 Z' },
        { id: 'ear_in', label: 'Inner Ear', path: 'M 95 75 Q 80 90 85 120 Q 105 135 120 115 Z' },
        { id: 'trunk', label: 'Trunk', path: 'M 190 60 Q 235 60 240 100 Q 245 145 210 175 Q 225 185 235 155 Q 255 110 225 70 Q 195 40 165 50 Z' },
        { id: 'leg_front', label: 'Front Leg', path: 'M 85 145 L 85 215 Q 85 235 105 235 L 125 235 Q 145 235 145 215 L 145 145 Z' },
        { id: 'leg_back', label: 'Back Leg', path: 'M 155 145 L 155 200 Q 155 220 175 220 L 195 220 Q 215 220 215 200 L 215 145 Z' },
        { id: 'eye', label: 'Eye Disc', path: 'M 160 80 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0' },
      ],
    },
    {
      title: 'Singing Bird',
      shapes: [
        { id: 'body', label: 'Chubby Body', path: 'M 115 90 Q 70 90 70 140 Q 70 190 130 190 Q 190 190 190 140 Q 190 90 115 90 Z' },
        { id: 'chest', label: 'Chest Puff', path: 'M 90 125 Q 120 130 140 165 Q 105 185 85 145 Z' },
        { id: 'wing', label: '3D Wing', path: 'M 110 120 Q 145 115 160 145 Q 150 175 115 155 Z' },
        { id: 'beak', label: 'Beak', path: 'M 50 130 L 75 115 L 75 145 Z' },
        { id: 'tail', label: 'Tail Feathers', path: 'M 180 155 L 225 135 L 215 175 Z' },
        { id: 'eye', label: 'Big Eye', path: 'M 95 110 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0' },
      ],
    },
    {
      title: 'Jungle Lion',
      shapes: [
        { id: 'mane', label: 'Puffy Mane', path: 'M 130 50 Q 80 40 60 90 Q 40 140 80 180 Q 130 210 180 180 Q 220 140 200 90 Q 180 40 130 50 Z' },
        { id: 'face', label: 'Face Sphere', path: 'M 130 75 m -40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0' },
        { id: 'snout', label: 'Muzzle Puff', path: 'M 130 120 m -20 0 a 20 14 0 1 0 40 0 a 20 14 0 1 0 -40 0' },
        { id: 'ear_l', label: 'Left Ear', path: 'M 85 75 Q 70 50 95 55 Z' },
        { id: 'ear_r', label: 'Right Ear', path: 'M 175 75 Q 190 50 165 55 Z' },
        { id: 'body', label: 'Body', path: 'M 95 160 L 95 225 Q 95 235 115 235 L 145 235 Q 165 235 165 225 L 165 160 Z' },
      ],
    },
    {
      title: 'Ocean Fish',
      shapes: [
        { id: 'body', label: 'Round Body', path: 'M 75 125 Q 135 65 185 125 Q 135 185 75 125 Z' },
        { id: 'belly', label: 'Belly Layer', path: 'M 95 135 Q 135 165 170 135 Q 140 175 95 135 Z' },
        { id: 'tail', label: 'Tail Fin', path: 'M 185 125 L 235 85 Q 220 125 235 165 Z' },
        { id: 'top_fin', label: 'Top Fin', path: 'M 115 90 Q 135 55 155 85 Z' },
        { id: 'side_fin', label: 'Side Fin', path: 'M 115 125 Q 145 130 135 155 Z' },
        { id: 'eye', label: 'Eye', path: 'M 105 110 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0' },
      ],
    },
    {
      title: 'Garden Butterfly',
      shapes: [
        { id: 'wing_tl', label: 'Top Left Wing', path: 'M 125 115 Q 45 55 45 125 Q 55 165 125 145 Z' },
        { id: 'spot_tl', label: 'Spot TL', path: 'M 85 105 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0' },
        { id: 'wing_bl', label: 'Bottom Left Wing', path: 'M 125 145 Q 60 175 80 205 Q 115 215 125 170 Z' },
        { id: 'wing_tr', label: 'Top Right Wing', path: 'M 135 115 Q 215 55 215 125 Q 205 165 135 145 Z' },
        { id: 'spot_tr', label: 'Spot TR', path: 'M 175 105 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0' },
        { id: 'wing_br', label: 'Bottom Right Wing', path: 'M 135 145 Q 200 175 180 205 Q 145 215 135 170 Z' },
        { id: 'body', label: 'Puffy Body', path: 'M 122 75 Q 130 65 138 75 L 138 190 Q 130 200 122 190 Z' },
      ],
    },
    {
      title: 'Crunchy Apple',
      shapes: [
        { id: 'apple', label: 'Apple Sphere', path: 'M 130 75 Q 80 75 75 130 Q 75 195 130 220 Q 185 195 185 130 Q 180 75 130 75 Z' },
        { id: 'highlight', label: '3D Shine Crescent', path: 'M 100 100 Q 85 130 100 160 Q 90 145 92 115 Z' },
        { id: 'stem', label: 'Stem', path: 'M 125 75 Q 120 45 135 40 L 140 45 Q 130 55 132 75 Z' },
        { id: 'leaf', label: 'Leaf', path: 'M 135 55 Q 170 35 175 60 Q 155 75 135 55 Z' },
      ],
    },
    {
      title: 'Sweet Banana',
      shapes: [
        { id: 'body_main', label: 'Main Banana', path: 'M 65 160 Q 115 215 195 145 Q 215 120 220 85 Q 185 115 150 140 Q 105 160 65 160 Z' },
        { id: 'body_ridge', label: '3D Top Ridge', path: 'M 75 155 Q 125 185 185 130 Q 205 110 215 85 Q 195 105 160 125 Q 115 145 75 155 Z' },
        { id: 'stem', label: 'Top Stalk', path: 'M 218 85 L 230 65 L 222 62 L 212 80 Z' },
        { id: 'tip', label: 'Bottom Tip', path: 'M 65 160 L 52 165 L 56 172 L 68 165 Z' },
      ],
    },
    {
      title: 'Cozy House',
      shapes: [
        { id: 'roof_front', label: 'Roof Eaves', path: 'M 125 45 L 45 115 L 205 115 Z' },
        { id: 'roof_side', label: 'Roof Depth', path: 'M 125 45 L 205 115 L 235 95 L 165 35 Z' },
        { id: 'chimney', label: 'Chimney', path: 'M 165 45 L 165 75 L 185 75 L 185 55 Z' },
        { id: 'walls', label: 'Front Wall', path: 'M 65 115 L 65 210 L 185 210 L 185 115 Z' },
        { id: 'door', label: 'Arched Door', path: 'M 105 145 Q 125 135 145 145 L 145 210 L 105 210 Z' },
        { id: 'window', label: 'Round Window', path: 'M 125 90 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0' },
      ],
    },
    {
      title: 'Sunny Flower',
      shapes: [
        { id: 'center', label: '3D Center Disc', path: 'M 130 115 m -28 0 a 28 28 0 1 0 56 0 a 28 28 0 1 0 -56 0' },
        { id: 'petal_t', label: 'Top Petal', path: 'M 130 87 Q 130 45 110 65 Q 130 87 130 87 Z' },
        { id: 'petal_b', label: 'Bottom Petal', path: 'M 130 143 Q 130 185 110 165 Q 130 143 130 143 Z' },
        { id: 'petal_l', label: 'Left Petal', path: 'M 102 115 Q 60 115 80 95 Q 102 115 102 115 Z' },
        { id: 'petal_r', label: 'Right Petal', path: 'M 158 115 Q 200 115 180 95 Q 158 115 158 115 Z' },
        { id: 'stem', label: 'Stem', path: 'M 126 143 L 126 235 L 134 235 L 134 143 Z' },
        { id: 'leaf_l', label: 'Left Leaf', path: 'M 126 185 Q 85 175 95 205 Q 126 200 126 185 Z' },
      ],
    },
    {
      title: 'Bright Sun',
      shapes: [
        { id: 'face', label: 'Sun Sphere', path: 'M 130 125 m -42 0 a 42 42 0 1 0 84 0 a 42 42 0 1 0 -84 0' },
        { id: 'cheek_l', label: 'Left Cheek', path: 'M 105 140 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0' },
        { id: 'cheek_r', label: 'Right Cheek', path: 'M 155 140 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0' },
        { id: 'ray_1', label: 'Top Ray', path: 'M 120 75 L 130 35 L 140 75 Z' },
        { id: 'ray_2', label: 'Right Ray', path: 'M 175 115 L 215 125 L 175 135 Z' },
        { id: 'ray_3', label: 'Bottom Ray', path: 'M 120 175 L 130 215 L 140 175 Z' },
        { id: 'ray_4', label: 'Left Ray', path: 'M 85 115 L 45 125 L 85 135 Z' },
      ],
    },
  ],
  intermediate: [
    {
      title: 'Wise Turtle',
      shapes: [
        { id: 'shell_dome', label: 'Domed Shell', path: 'M 95 95 Q 150 55 205 95 Q 235 135 205 175 Q 150 195 95 175 Q 65 135 95 95 Z' },
        { id: 'scute_center', label: 'Center Hex', path: 'M 150 100 L 175 115 L 175 145 L 150 160 L 125 145 L 125 115 Z' },
        { id: 'head', label: 'Chubby Head', path: 'M 75 115 Q 35 115 35 140 Q 35 165 75 155 Z' },
        { id: 'flipper_fl', label: 'Front Flipper', path: 'M 85 165 L 65 210 L 105 195 Z' },
        { id: 'flipper_fr', label: 'Rear Flipper', path: 'M 195 165 L 215 210 L 175 195 Z' },
      ],
    },
    {
      title: 'Night Owl',
      shapes: [
        { id: 'body', label: 'Plump Body', path: 'M 95 75 Q 65 95 65 175 Q 65 225 130 225 Q 195 225 195 175 Q 195 95 165 75 Z' },
        { id: 'eye_l', label: 'Left Eye Ring', path: 'M 95 105 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0' },
        { id: 'pupil_l', label: 'Left Pupil', path: 'M 95 105 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0' },
        { id: 'eye_r', label: 'Right Eye Ring', path: 'M 165 105 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0' },
        { id: 'pupil_r', label: 'Right Pupil', path: 'M 165 105 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0' },
        { id: 'beak', label: '3D Beak', path: 'M 120 115 L 140 115 L 130 145 Z' },
        { id: 'chest', label: 'Chest Feathers', path: 'M 95 155 Q 130 185 165 155 Q 130 215 95 155 Z' },
      ],
    },
    {
      title: 'Curious Cat',
      shapes: [
        { id: 'head', label: 'Head Sphere', path: 'M 130 85 m -38 0 a 38 38 0 1 0 76 0 a 38 38 0 1 0 -76 0' },
        { id: 'ear_l', label: 'Left Ear', path: 'M 98 60 L 85 25 L 118 48 Z' },
        { id: 'ear_r', label: 'Right Ear', path: 'M 162 60 L 175 25 L 142 48 Z' },
        { id: 'body', label: 'Sitting Body', path: 'M 85 120 L 85 215 L 175 215 L 175 120 Z' },
        { id: 'chest', label: 'Chest Fur Bib', path: 'M 110 120 Q 130 160 150 120 Z' },
        { id: 'tail', label: 'Curved Tail', path: 'M 175 190 Q 225 180 210 125 Q 195 125 195 165 Z' },
      ],
    },
    {
      title: 'Friendly Dog',
      shapes: [
        { id: 'head', label: 'Puppy Head', path: 'M 140 95 m -38 0 a 38 38 0 1 0 76 0 a 38 38 0 1 0 -76 0' },
        { id: 'ear_l', label: 'Left Floppy Ear', path: 'M 105 75 Q 75 95 85 140 Q 105 130 110 100 Z' },
        { id: 'ear_r', label: 'Right Floppy Ear', path: 'M 175 75 Q 205 95 195 140 Q 175 130 170 100 Z' },
        { id: 'snout', label: 'Chubby Snout', path: 'M 140 115 m -20 0 a 20 15 0 1 0 40 0 a 20 15 0 1 0 -40 0' },
        { id: 'body', label: 'Body', path: 'M 75 135 L 75 220 L 175 220 L 175 135 Z' },
        { id: 'collar', label: 'Collar Band', path: 'M 105 135 L 175 135 L 170 150 L 110 150 Z' },
      ],
    },
    {
      title: 'Sailing Boat',
      shapes: [
        { id: 'hull_top', label: 'Hull Deck', path: 'M 55 165 L 85 210 L 215 210 L 245 165 Z' },
        { id: 'hull_bot', label: 'Waterline Keel', path: 'M 85 210 L 105 235 L 195 235 L 215 210 Z' },
        { id: 'sail_main', label: 'Curved Mainsail', path: 'M 140 55 L 140 155 Q 205 155 195 105 Z' },
        { id: 'sail_front', label: 'Front Jib', path: 'M 125 75 L 125 155 L 75 155 Z' },
        { id: 'flag', label: 'Mast Flag', path: 'M 140 40 L 170 48 L 140 56 Z' },
      ],
    },
    {
      title: 'Space Rocket',
      shapes: [
        { id: 'fuselage', label: 'Rocket Cylinder', path: 'M 125 45 L 95 125 L 95 195 L 155 195 L 155 125 Z' },
        { id: 'nosecone', label: 'Nose Cone', path: 'M 125 25 L 95 125 L 155 125 Z' },
        { id: 'window_rim', label: 'Window Ring', path: 'M 125 120 m -18 0 a 18 18 0 1 0 36 0 a 18 18 0 1 0 -36 0' },
        { id: 'window_glass', label: 'Porthole Glass', path: 'M 125 120 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0' },
        { id: 'fin_l', label: 'Left Fin', path: 'M 95 165 L 65 210 L 95 195 Z' },
        { id: 'fin_r', label: 'Right Fin', path: 'M 155 165 L 185 210 L 155 195 Z' },
        { id: 'flame', label: 'Thrust Flame', path: 'M 110 195 Q 125 245 140 195 Z' },
      ],
    },
    {
      title: 'Spreading Tree',
      shapes: [
        { id: 'trunk', label: 'Trunk with Roots', path: 'M 115 145 L 105 230 L 145 230 L 135 145 Z' },
        { id: 'crown_center', label: 'Center Foliage', path: 'M 125 50 Q 75 50 75 105 Q 75 155 125 155 Q 175 155 175 105 Q 175 50 125 50 Z' },
        { id: 'crown_left', label: 'Left Foliage', path: 'M 85 95 Q 45 95 45 135 Q 45 165 95 155 Z' },
        { id: 'crown_right', label: 'Right Foliage', path: 'M 165 95 Q 205 95 205 135 Q 205 165 155 155 Z' },
      ],
    },
    {
      title: 'Yummy Ice Cream',
      shapes: [
        { id: 'cone', label: 'Waffle Cone', path: 'M 125 235 L 85 135 L 165 135 Z' },
        { id: 'scoop_bottom', label: 'Bottom Scoop', path: 'M 125 135 m -35 0 a 35 30 0 1 0 70 0 a 35 30 0 1 0 -70 0' },
        { id: 'scoop_top', label: 'Top Scoop', path: 'M 125 90 m -30 0 a 30 26 0 1 0 60 0 a 30 26 0 1 0 -60 0' },
        { id: 'cherry', label: 'Glossy Cherry', path: 'M 125 55 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0' },
      ],
    },
    {
      title: 'Little Duck',
      shapes: [
        { id: 'body', label: 'Duck Body', path: 'M 85 125 Q 55 125 55 165 Q 55 205 135 205 Q 185 205 185 165 Q 185 125 135 125 Z' },
        { id: 'head', label: 'Round Head', path: 'M 155 100 m -24 0 a 24 24 0 1 0 48 0 a 24 24 0 1 0 -48 0' },
        { id: 'bill', label: 'Flat Bill', path: 'M 175 95 L 205 90 L 180 108 Z' },
        { id: 'wing', label: 'Side Wing', path: 'M 95 145 Q 135 140 145 175 Q 115 185 95 145 Z' },
      ],
    },
    {
      title: 'Buzzing Bee',
      shapes: [
        { id: 'body_stripe1', label: 'Yellow Stripe 1', path: 'M 85 110 L 85 190 L 115 190 L 115 110 Z' },
        { id: 'body_stripe2', label: 'Black Stripe 2', path: 'M 115 110 L 115 190 L 145 190 L 145 110 Z' },
        { id: 'body_stripe3', label: 'Yellow Stripe 3', path: 'M 145 110 L 145 190 L 175 190 L 175 110 Z' },
        { id: 'wing_l', label: 'Left Wing', path: 'M 95 110 Q 75 60 125 85 Z' },
        { id: 'wing_r', label: 'Right Wing', path: 'M 155 110 Q 185 60 135 85 Z' },
        { id: 'head', label: 'Bee Head', path: 'M 130 90 m -18 0 a 18 18 0 1 0 36 0 a 18 18 0 1 0 -36 0' },
      ],
    },
  ],
  difficult: [
    {
      title: 'Royal Castle',
      shapes: [
        { id: 'tower_l', label: 'Left Tower', path: 'M 55 95 L 55 225 L 90 225 L 90 95 Z' },
        { id: 'spire_l', label: 'Left Spire', path: 'M 50 95 L 72 45 L 95 95 Z' },
        { id: 'tower_r', label: 'Right Tower', path: 'M 160 95 L 160 225 L 195 225 L 195 95 Z' },
        { id: 'spire_r', label: 'Right Spire', path: 'M 155 95 L 177 45 L 200 95 Z' },
        { id: 'keep', label: 'Center Keep', path: 'M 90 125 L 90 225 L 160 225 L 160 125 Z' },
        { id: 'gate', label: 'Arched Gate', path: 'M 110 165 Q 125 150 140 165 L 140 225 L 110 225 Z' },
      ],
    },
    {
      title: 'Choo Choo Train',
      shapes: [
        { id: 'boiler', label: 'Locomotive Boiler', path: 'M 65 135 L 65 205 L 155 205 L 155 135 Z' },
        { id: 'stack', label: 'Smokestack', path: 'M 85 95 L 80 135 L 105 135 L 100 95 Z' },
        { id: 'cab', label: 'Driver Cab', path: 'M 155 110 L 155 205 L 215 205 L 215 110 Z' },
        { id: 'wheel_1', label: 'Big Wheel Back', path: 'M 185 205 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0' },
        { id: 'wheel_2', label: 'Small Wheel Front', path: 'M 90 205 m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0' },
        { id: 'smoke', label: 'Puff of Smoke', path: 'M 90 75 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0' },
      ],
    },
    {
      title: 'Friendly Dinosaur',
      shapes: [
        { id: 'body', label: 'Dino Body', path: 'M 85 125 Q 135 95 185 125 L 185 210 L 85 210 Z' },
        { id: 'neck_head', label: 'Curved Neck & Head', path: 'M 85 135 Q 45 115 55 75 Q 75 55 95 105 Z' },
        { id: 'plate_1', label: 'Back Plate 1', path: 'M 115 110 L 125 80 L 135 110 Z' },
        { id: 'plate_2', label: 'Back Plate 2', path: 'M 145 110 L 155 80 L 165 110 Z' },
        { id: 'tail', label: 'Tapered Tail', path: 'M 185 145 Q 235 135 225 185 Z' },
        { id: 'leg_front', label: 'Front Leg', path: 'M 95 210 L 95 235 L 120 235 L 120 210 Z' },
        { id: 'leg_back', label: 'Back Leg', path: 'M 150 210 L 150 235 L 175 235 L 175 210 Z' },
      ],
    },
    {
      title: 'Giant Panda',
      shapes: [
        { id: 'head_white', label: 'White Face', path: 'M 130 95 m -38 0 a 38 38 0 1 0 76 0 a 38 38 0 1 0 -76 0' },
        { id: 'ear_l', label: 'Left Black Ear', path: 'M 95 65 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0' },
        { id: 'ear_r', label: 'Right Black Ear', path: 'M 165 65 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0' },
        { id: 'patch_l', label: 'Left Eye Patch', path: 'M 110 95 m -10 0 a 10 14 0 1 0 20 0 a 10 14 0 1 0 -20 0' },
        { id: 'patch_r', label: 'Right Eye Patch', path: 'M 150 95 m -10 0 a 10 14 0 1 0 20 0 a 10 14 0 1 0 -20 0' },
        { id: 'body_tummy', label: 'White Tummy', path: 'M 85 130 L 85 225 L 175 225 L 175 130 Z' },
      ],
    },
    {
      title: 'Toy Robot',
      shapes: [
        { id: 'head', label: '3D Block Head', path: 'M 100 65 L 100 110 L 160 110 L 160 65 Z' },
        { id: 'antenna', label: 'Antenna', path: 'M 127 65 L 127 40 L 133 40 L 133 65 Z' },
        { id: 'chest', label: 'Chest Screen', path: 'M 90 110 L 90 195 L 170 195 L 170 110 Z' },
        { id: 'gauge', label: 'Dial Gauge', path: 'M 130 150 m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0' },
        { id: 'arm_l', label: 'Left Claw Arm', path: 'M 65 120 L 65 175 L 90 175 L 90 120 Z' },
        { id: 'arm_r', label: 'Right Claw Arm', path: 'M 170 120 L 170 175 L 195 175 L 195 120 Z' },
      ],
    },
    {
      title: 'Gentle Whale',
      shapes: [
        { id: 'body', label: 'Whale Body', path: 'M 65 130 Q 145 75 210 130 Q 240 150 210 185 Q 145 205 65 175 Z' },
        { id: 'belly_grooves', label: 'Throat Grooves', path: 'M 85 160 Q 145 185 190 165 Q 145 195 85 160 Z' },
        { id: 'tail', label: 'Crescent Fluke', path: 'M 210 155 L 245 125 L 235 185 Z' },
        { id: 'spout', label: 'Water Geyser', path: 'M 125 90 Q 110 50 125 40 Q 140 50 125 90 Z' },
      ],
    },
    {
      title: 'Majestic Tiger',
      shapes: [
        { id: 'head', label: 'Tiger Face', path: 'M 155 105 m -32 0 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0' },
        { id: 'ruff_l', label: 'Left Cheek Ruff', path: 'M 120 105 L 105 120 L 125 125 Z' },
        { id: 'ruff_r', label: 'Right Cheek Ruff', path: 'M 185 105 L 205 120 L 185 125 Z' },
        { id: 'body', label: 'Striped Body', path: 'M 65 125 L 65 215 L 185 215 L 185 125 Z' },
        { id: 'tail', label: 'Striped Tail', path: 'M 65 145 Q 25 135 35 185 Z' },
      ],
    },
    {
      title: 'Tall Giraffe',
      shapes: [
        { id: 'neck', label: 'Long Neck', path: 'M 125 65 L 125 155 L 150 155 L 150 65 Z' },
        { id: 'head', label: 'Giraffe Head', path: 'M 137 55 m -18 0 a 18 18 0 1 0 36 0 a 18 18 0 1 0 -36 0' },
        { id: 'horn_l', label: 'Left Horn', path: 'M 128 40 L 128 25 L 134 25 L 134 40 Z' },
        { id: 'horn_r', label: 'Right Horn', path: 'M 142 40 L 142 25 L 148 25 L 148 40 Z' },
        { id: 'body', label: 'Flank Body', path: 'M 95 150 L 95 225 L 185 225 L 185 150 Z' },
      ],
    },
    {
      title: 'Pirate Galleon',
      shapes: [
        { id: 'hull', label: 'Galleon Hull', path: 'M 55 165 L 85 225 L 215 225 L 245 165 Z' },
        { id: 'sail_tier1', label: 'Lower Main Sail', path: 'M 105 110 L 75 155 L 145 155 Z' },
        { id: 'sail_tier2', label: 'Upper Main Sail', path: 'M 110 65 L 85 105 L 135 105 Z' },
        { id: 'flag', label: 'Jolly Roger Flag', path: 'M 110 40 L 145 50 L 110 60 Z' },
      ],
    },
    {
      title: 'Magical Unicorn',
      shapes: [
        { id: 'head', label: 'Unicorn Profile', path: 'M 145 95 m -26 0 a 26 26 0 1 0 52 0 a 26 26 0 1 0 -52 0' },
        { id: 'horn', label: 'Spiral Horn', path: 'M 170 75 L 185 30 L 158 68 Z' },
        { id: 'mane_lock1', label: 'Mane Wave 1', path: 'M 125 85 Q 105 115 135 135 Z' },
        { id: 'mane_lock2', label: 'Mane Wave 2', path: 'M 115 115 Q 95 145 125 165 Z' },
        { id: 'body', label: 'Body Torso', path: 'M 85 135 L 85 215 L 175 215 L 175 135 Z' },
      ],
    },
  ],
};

export const ColouringGame: React.FC<ColouringGameProps> = ({
  variantSeed,
  level,
  soundEnabled,
  onComplete,
}) => {
  const drawingList = DRAWINGS_BY_LEVEL[level];
  const drawingIndex = variantSeed % drawingList.length;
  const drawing = drawingList[drawingIndex];

  const [selectedColor, setSelectedColor] = useState<string>(PALETTE[0].hex);
  const [filledShapes, setFilledShapes] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const [completed, setCompleted] = useState(false);

  // Initialize all shapes cleanly to white whenever drawing or level changes
  useEffect(() => {
    const initialMap: Record<string, string> = {};
    drawing.shapes.forEach((s) => {
      initialMap[s.id] = '#ffffff';
    });
    setFilledShapes(initialMap);
    setHistory([]);
    setCompleted(false);
  }, [variantSeed, level, drawing]);

  const handleShapeClick = (shapeId: string) => {
    if (completed) return;
    soundFX.tap(soundEnabled);
    setHistory((prev) => [...prev, filledShapes]);
    setFilledShapes((prev) => ({
      ...prev,
      [shapeId]: selectedColor,
    }));
  };

  const handleUndo = () => {
    if (history.length === 0 || completed) return;
    soundFX.tap(soundEnabled);
    const lastState = history[history.length - 1];
    setFilledShapes(lastState);
    setHistory((prev) => prev.slice(0, prev.length - 1));
  };

  // Clear removes all color fills from every shape, resetting to white
  const handleClear = () => {
    if (completed) return;
    soundFX.tap(soundEnabled);
    setHistory((prev) => [...prev, filledShapes]);
    const resetMap: Record<string, string> = {};
    drawing.shapes.forEach((s) => {
      resetMap[s.id] = '#ffffff';
    });
    setFilledShapes(resetMap);
  };

  const handleDone = () => {
    if (completed) return;
    setCompleted(true);
    soundFX.win(soundEnabled);
    onComplete(3);
  };

  const handleDownload = () => {
    soundFX.tap(soundEnabled);
    const svgEl = document.getElementById('colouring-svg-canvas');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `${drawing.title.toLowerCase().replace(/\s+/g, '_')}_coloured.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const hasAnyFill = Object.values(filledShapes).some((c) => c && c.toLowerCase() !== '#ffffff');

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-3xl card-depth border border-emerald-200 text-center space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-emerald-200">
          <Palette className="w-4 h-4 text-emerald-600" />
          <span>Colouring Fun · {drawing.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0 || completed}
            className="btn-tactile min-h-[38px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 disabled:opacity-40"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!hasAnyFill || completed}
            className="btn-tactile min-h-[38px] px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1 disabled:opacity-40"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-slate-600">
        Tap a colour or the eraser below, then tap any part of the 3D picture to fill it!
      </p>

      {/* Colour Palette + Eraser */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 shadow-inner">
        {PALETTE.map((col) => {
          const isSelected = selectedColor === col.hex;
          return (
            <button
              key={col.name}
              type="button"
              onClick={() => {
                soundFX.tap(soundEnabled);
                setSelectedColor(col.hex);
              }}
              title={col.name}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full transition-all border-2 shadow-xs ${
                isSelected
                  ? 'scale-125 border-slate-900 ring-4 ring-sky-200 z-10'
                  : 'border-white hover:scale-110'
              }`}
              style={{ backgroundColor: col.hex }}
            />
          );
        })}

        {/* Eraser Tool */}
        <button
          type="button"
          onClick={() => {
            soundFX.tap(soundEnabled);
            setSelectedColor('#ffffff');
          }}
          className={`btn-tactile min-h-[38px] px-3 rounded-xl border flex items-center gap-1.5 font-bold text-xs transition-all shadow-xs ${
            selectedColor === '#ffffff'
              ? 'bg-sky-100 border-sky-400 text-sky-950 ring-2 ring-sky-300'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Eraser className="w-4 h-4 text-slate-600" />
          <span>Eraser</span>
        </button>
      </div>

      {/* SVG Canvas Area with 3D Depth Outline Rendering */}
      <div className="relative w-full aspect-[4/3] max-w-lg mx-auto rounded-3xl bg-slate-50 border-2 border-dashed border-slate-300 p-4 flex items-center justify-center overflow-hidden shadow-inner">
        <svg
          id="colouring-svg-canvas"
          viewBox="0 0 280 250"
          className="w-full h-full max-h-[320px] select-none"
        >
          <defs>
            <filter id="shadow3d" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.18" />
            </filter>
          </defs>
          <g filter="url(#shadow3d)">
            {drawing.shapes.map((shape) => {
              const fillColor = filledShapes[shape.id] || '#ffffff';
              return (
                <path
                  key={shape.id}
                  d={shape.path}
                  fill={fillColor}
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="cursor-pointer transition-colors duration-150 hover:opacity-90 active:scale-[0.99]"
                  onClick={() => handleShapeClick(shape.id)}
                />
              );
            })}
          </g>
        </svg>
      </div>

      {/* Action Buttons: Done & Download */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        {!completed ? (
          <button
            type="button"
            onClick={handleDone}
            className="btn-tactile w-full sm:w-auto min-h-[50px] px-8 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.35)]"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>I&apos;m Done Colouring!</span>
          </button>
        ) : (
          <div className="w-full space-y-3 animate-in fade-in">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-900 text-center font-display font-bold text-lg">
              Wonderful artwork! 3 Stars Earned
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="btn-tactile min-h-[46px] px-6 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm flex items-center gap-2 shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download Picture</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
