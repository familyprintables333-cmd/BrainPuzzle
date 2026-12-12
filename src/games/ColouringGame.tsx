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

// 30 Cute, Rounded, High-Quality 3D-Style Outline Character Drawings with Proper Anatomy
const DRAWINGS_BY_LEVEL: Record<DifficultyLevel, DrawingItem[]> = {
  basic: [
    {
      title: 'Friendly Elephant',
      shapes: [
        { id: 'body', label: 'Round Body', path: 'M 100 95 C 65 95 60 140 65 175 C 70 205 110 205 145 205 C 180 205 195 180 195 145 C 195 105 160 95 100 95 Z' },
        { id: 'belly', label: 'Soft Belly', path: 'M 90 160 C 115 190 155 190 175 160 C 160 200 110 200 90 160 Z' },
        { id: 'head', label: 'Chubby Head', path: 'M 155 70 C 135 70 125 90 125 115 C 125 140 155 150 185 150 C 215 150 230 130 230 105 C 230 75 195 70 155 70 Z' },
        { id: 'ear_out', label: 'Big Outer Ear', path: 'M 135 70 C 100 55 80 85 85 120 C 90 155 125 160 145 135 C 138 115 132 95 135 70 Z' },
        { id: 'ear_in', label: 'Inner Pink Ear', path: 'M 128 85 C 110 75 98 95 102 118 C 106 138 124 142 135 128 C 130 112 125 98 128 85 Z' },
        { id: 'trunk', label: 'Curved Trunk', path: 'M 205 115 C 235 115 255 130 250 155 C 245 175 225 175 220 160 C 225 150 235 150 235 140 C 235 130 215 128 195 132 Z' },
        { id: 'leg_fl', label: 'Front-Left Leg', path: 'M 145 175 C 145 195 142 225 150 230 C 160 235 175 235 175 220 C 175 195 172 175 170 170 Z' },
        { id: 'leg_fr', label: 'Front-Right Leg', path: 'M 175 170 C 178 190 178 220 188 225 C 198 230 210 230 210 215 C 210 190 200 165 192 155 Z' },
        { id: 'leg_bl', label: 'Back-Left Leg', path: 'M 75 160 C 73 185 70 220 80 225 C 90 230 105 230 105 215 C 105 195 100 175 95 165 Z' },
        { id: 'leg_br', label: 'Back-Right Leg', path: 'M 105 170 C 105 190 108 218 118 222 C 128 225 138 225 138 210 C 136 190 130 175 125 170 Z' },
        { id: 'tail', label: 'Little Tail', path: 'M 65 145 C 50 155 48 175 54 180 C 58 180 58 170 62 160 Z' },
      ],
    },
    {
      title: 'Singing Bird',
      shapes: [
        { id: 'head', label: 'Round Head', path: 'M 95 65 C 70 65 65 95 65 115 C 65 135 90 145 120 145 C 135 145 145 130 145 105 C 145 75 125 65 95 65 Z' },
        { id: 'beak', label: 'Cute Beak', path: 'M 65 105 L 35 115 L 65 125 Z' },
        { id: 'body', label: 'Chubby Torso', path: 'M 100 115 C 75 115 70 165 75 195 C 80 215 135 215 175 205 C 205 195 215 165 215 135 C 215 115 180 115 140 115 Z' },
        { id: 'chest', label: 'Fluffy Breast', path: 'M 85 135 C 115 140 135 175 105 200 C 75 200 70 165 85 135 Z' },
        { id: 'wing', label: 'Layered Wing', path: 'M 125 125 C 165 120 185 145 175 180 C 160 190 135 185 120 160 Z' },
        { id: 'tail', label: 'Tail Feathers', path: 'M 205 175 C 235 170 250 185 245 205 C 230 210 200 205 185 195 Z' },
        { id: 'branch', label: 'Wooden Branch', path: 'M 40 210 C 100 215 180 210 250 215 L 250 230 C 180 225 100 230 40 225 Z' },
        { id: 'leaf', label: 'Branch Leaf', path: 'M 75 225 C 55 235 55 250 75 245 C 95 240 85 230 75 225 Z' },
      ],
    },
    {
      title: 'Jungle Lion',
      shapes: [
        { id: 'mane', label: 'Puffy Cloud Mane', path: 'M 140 40 C 90 30 65 80 65 125 C 65 175 100 205 140 205 C 185 205 220 175 220 125 C 220 75 195 30 140 40 Z' },
        { id: 'head', label: 'Chubby Face', path: 'M 140 70 C 105 70 100 105 100 130 C 100 160 125 175 140 175 C 155 175 180 160 180 130 C 180 105 175 70 140 70 Z' },
        { id: 'ear_l_out', label: 'Outer Left Ear', path: 'M 98 65 C 80 45 68 70 85 85 Z' },
        { id: 'ear_l_in', label: 'Inner Left Ear', path: 'M 95 68 C 85 58 78 72 88 80 Z' },
        { id: 'ear_r_out', label: 'Outer Right Ear', path: 'M 182 65 C 200 45 212 70 195 85 Z' },
        { id: 'ear_r_in', label: 'Inner Right Ear', path: 'M 185 68 C 195 58 202 72 192 80 Z' },
        { id: 'muzzle', label: 'Cute Muzzle', path: 'M 140 125 C 120 125 115 145 125 155 C 135 160 145 160 155 155 C 165 145 160 125 140 125 Z' },
        { id: 'body', label: 'Sitting Body', path: 'M 105 175 L 95 230 C 115 235 165 235 185 230 L 175 175 Z' },
        { id: 'paw_l', label: 'Left Paw', path: 'M 95 215 C 85 215 85 240 110 240 C 120 240 120 225 110 215 Z' },
        { id: 'paw_r', label: 'Right Paw', path: 'M 165 215 C 155 215 155 240 180 240 C 190 240 190 225 180 215 Z' },
        { id: 'tail', label: 'Tufted Tail', path: 'M 185 195 C 225 195 235 165 230 145 C 220 140 215 155 220 165 Z' },
      ],
    },
    {
      title: 'Ocean Fish',
      shapes: [
        { id: 'body', label: 'Chubby Fish Body', path: 'M 70 125 C 110 65 175 65 205 125 C 175 185 110 185 70 125 Z' },
        { id: 'belly_strip', label: 'White Curved Belly', path: 'M 90 135 C 120 170 160 170 185 135 C 165 180 115 180 90 135 Z' },
        { id: 'tail_fin', label: 'Flowing Tail Fin', path: 'M 205 125 C 235 85 260 85 250 125 C 260 165 235 165 205 125 Z' },
        { id: 'fin_top', label: 'Dorsal Fin', path: 'M 115 85 C 135 45 165 55 170 85 Z' },
        { id: 'fin_side', label: 'Side Flipper', path: 'M 115 125 C 145 125 150 155 125 155 Z' },
        { id: 'fin_bot', label: 'Bottom Fin', path: 'M 125 165 C 145 195 165 185 165 165 Z' },
        { id: 'lips', label: 'Smiling Lips', path: 'M 70 125 C 55 120 55 135 70 130 Z' },
      ],
    },
    {
      title: 'Garden Butterfly',
      shapes: [
        { id: 'head', label: 'Cute Round Head', path: 'M 140 65 C 125 65 125 90 140 90 C 155 90 155 65 140 65 Z' },
        { id: 'body', label: 'Segmented Body', path: 'M 132 90 C 130 110 130 165 135 185 C 140 195 145 185 148 165 C 150 110 148 90 132 90 Z' },
        { id: 'wing_tl', label: 'Top-Left Wing', path: 'M 132 100 C 65 45 35 105 65 150 C 95 160 125 140 132 125 Z' },
        { id: 'spot_tl', label: 'Top-Left 3D Drop', path: 'M 85 95 C 65 95 65 120 85 120 C 105 120 105 95 85 95 Z' },
        { id: 'wing_bl', label: 'Bottom-Left Wing', path: 'M 132 135 C 75 160 65 195 95 215 C 125 215 135 180 135 160 Z' },
        { id: 'wing_tr', label: 'Top-Right Wing', path: 'M 148 100 C 215 45 245 105 215 150 C 185 160 155 140 148 125 Z' },
        { id: 'spot_tr', label: 'Top-Right 3D Drop', path: 'M 195 95 C 175 95 175 120 195 120 C 215 120 215 95 195 95 Z' },
        { id: 'wing_br', label: 'Bottom-Right Wing', path: 'M 148 135 C 205 160 215 195 185 215 C 155 215 145 180 145 160 Z' },
      ],
    },
    {
      title: 'Crunchy Apple',
      shapes: [
        { id: 'apple', label: 'Volumetric Apple', path: 'M 140 75 C 90 65 65 110 65 150 C 65 200 115 225 140 215 C 165 225 215 200 215 150 C 215 110 190 65 140 75 Z' },
        { id: 'shine', label: '3D Shine Crescent', path: 'M 95 100 C 80 125 80 160 100 180 C 88 160 88 125 95 100 Z' },
        { id: 'stem', label: 'Curved Wood Stem', path: 'M 137 75 C 130 50 145 35 150 40 C 145 45 142 55 143 75 Z' },
        { id: 'leaf', label: 'Curved Plump Leaf', path: 'M 145 55 C 185 35 205 55 185 75 C 165 75 150 65 145 55 Z' },
      ],
    },
    {
      title: 'Sweet Banana',
      shapes: [
        { id: 'fruit', label: 'Delicious Banana Body', path: 'M 65 160 C 105 215 195 175 225 95 C 200 115 160 145 105 155 Z' },
        { id: 'peel_left', label: 'Left Peel Flap', path: 'M 65 160 C 95 165 125 185 115 215 C 85 210 65 185 65 160 Z' },
        { id: 'peel_right', label: 'Right Peel Flap', path: 'M 105 155 C 135 155 175 165 185 195 C 155 205 125 185 105 155 Z' },
        { id: 'stalk', label: 'Top Stalk', path: 'M 225 95 C 235 80 240 65 230 65 C 220 70 218 85 225 95 Z' },
        { id: 'tip', label: 'Bottom Tip', path: 'M 65 160 L 52 166 L 56 174 L 68 166 Z' },
      ],
    },
    {
      title: 'Cozy House',
      shapes: [
        { id: 'roof', label: 'Thatched Eaves Roof', path: 'M 140 45 C 95 65 45 105 45 115 L 235 115 C 235 105 185 65 140 45 Z' },
        { id: 'chimney', label: 'Stone Chimney', path: 'M 175 55 L 175 85 L 195 85 L 195 65 Z' },
        { id: 'smoke', label: 'Puffy Smoke', path: 'M 195 55 C 190 35 210 25 215 35 C 225 35 225 50 215 55 Z' },
        { id: 'wall', label: 'Front Wall', path: 'M 65 115 L 65 215 L 215 215 L 215 115 Z' },
        { id: 'door', label: 'Arched Doorway', path: 'M 115 150 C 115 135 165 135 165 150 L 165 215 L 115 215 Z' },
        { id: 'window_l', label: 'Left Window', path: 'M 80 135 L 80 165 L 100 165 L 100 135 Z' },
        { id: 'window_r', label: 'Right Window', path: 'M 180 135 L 180 165 L 200 165 L 200 135 Z' },
      ],
    },
    {
      title: 'Sunny Flower',
      shapes: [
        { id: 'center', label: 'Smiling Center Disc', path: 'M 140 85 C 115 85 115 135 140 135 C 165 135 165 85 140 85 Z' },
        { id: 'petal_t', label: 'Top Petal', path: 'M 140 85 C 120 50 160 50 140 85 Z' },
        { id: 'petal_tr', label: 'Top-Right Petal', path: 'M 158 97 C 190 75 205 110 158 97 Z' },
        { id: 'petal_r', label: 'Right Petal', path: 'M 165 110 C 200 110 200 140 165 125 Z' },
        { id: 'petal_br', label: 'Bottom-Right Petal', path: 'M 155 128 C 185 160 155 175 145 135 Z' },
        { id: 'petal_b', label: 'Bottom Petal', path: 'M 140 135 C 150 170 120 170 135 135 Z' },
        { id: 'petal_bl', label: 'Bottom-Left Petal', path: 'M 125 128 C 95 160 115 175 130 135 Z' },
        { id: 'petal_l', label: 'Left Petal', path: 'M 115 110 C 80 110 80 140 115 125 Z' },
        { id: 'petal_tl', label: 'Top-Left Petal', path: 'M 122 97 C 90 75 75 110 122 97 Z' },
        { id: 'stem', label: 'Green Stem', path: 'M 136 145 L 136 235 L 144 235 L 144 145 Z' },
        { id: 'leaf', label: 'Plump Green Leaf', path: 'M 144 185 C 185 170 195 205 144 205 Z' },
      ],
    },
    {
      title: 'Bright Sun',
      shapes: [
        { id: 'sphere', label: 'Sun Sphere', path: 'M 140 75 C 95 75 95 165 140 165 C 185 165 185 75 140 75 Z' },
        { id: 'ray_1', label: 'Top Ray', path: 'M 135 65 C 130 35 150 35 145 65 Z' },
        { id: 'ray_2', label: 'Top-Right Ray', path: 'M 168 85 C 195 65 205 85 178 95 Z' },
        { id: 'ray_3', label: 'Right Ray', path: 'M 185 115 C 215 110 215 130 185 125 Z' },
        { id: 'ray_4', label: 'Bottom-Right Ray', path: 'M 172 148 C 200 170 185 185 162 162 Z' },
        { id: 'ray_5', label: 'Bottom Ray', path: 'M 145 175 C 150 205 130 205 135 175 Z' },
        { id: 'ray_6', label: 'Bottom-Left Ray', path: 'M 112 148 C 80 170 95 185 118 162 Z' },
        { id: 'ray_7', label: 'Left Ray', path: 'M 95 115 C 65 110 65 130 95 125 Z' },
        { id: 'ray_8', label: 'Top-Left Ray', path: 'M 112 85 C 85 65 75 85 102 95 Z' },
      ],
    },
  ],
  intermediate: [
    {
      title: 'Wise Turtle',
      shapes: [
        { id: 'shell', label: 'Domed Shell', path: 'M 85 95 C 140 50 200 80 215 135 C 215 185 150 195 95 175 C 65 150 65 120 85 95 Z' },
        { id: 'scute_center', label: 'Center Hexagon', path: 'M 140 100 L 165 115 L 165 145 L 140 160 L 115 145 L 115 115 Z' },
        { id: 'head', label: 'Chubby Head', path: 'M 75 115 C 40 110 35 145 65 155 C 80 155 85 135 75 115 Z' },
        { id: 'flipper_fl', label: 'Front-Left Flipper', path: 'M 85 165 C 65 195 55 225 85 220 C 110 215 115 190 95 170 Z' },
        { id: 'flipper_fr', label: 'Front-Right Flipper', path: 'M 195 155 C 225 185 240 215 215 220 C 195 215 185 185 185 165 Z' },
        { id: 'flipper_bl', label: 'Back Flipper', path: 'M 115 180 C 105 205 125 215 135 185 Z' },
        { id: 'tail', label: 'Little Tail', path: 'M 215 140 C 235 145 235 155 215 155 Z' },
      ],
    },
    {
      title: 'Night Owl',
      shapes: [
        { id: 'body', label: 'Plump Owl Body', path: 'M 95 75 C 65 95 65 175 75 215 C 105 225 175 225 195 215 C 205 175 205 95 165 75 Z' },
        { id: 'eye_disc_l', label: 'Left Eye Ring', path: 'M 100 105 C 80 105 80 135 100 135 C 120 135 120 105 100 105 Z' },
        { id: 'eye_disc_r', label: 'Right Eye Ring', path: 'M 160 105 C 140 105 140 135 160 135 C 180 135 180 105 160 105 Z' },
        { id: 'beak', label: 'Golden Beak', path: 'M 120 120 L 140 120 L 130 145 Z' },
        { id: 'chest_scallop', label: 'Feather Scallops', path: 'M 95 155 C 130 185 165 155 C 145 205 115 205 95 155 Z' },
        { id: 'wing_l', label: 'Left Wing', path: 'M 75 125 C 60 160 70 195 90 205 C 80 175 75 145 75 125 Z' },
        { id: 'wing_r', label: 'Right Wing', path: 'M 185 125 C 200 160 190 195 170 205 C 180 175 185 145 185 125 Z' },
        { id: 'branch', label: 'Perched Branch', path: 'M 45 215 C 105 210 185 215 245 210 L 245 225 C 185 225 105 220 45 225 Z' },
      ],
    },
    {
      title: 'Curious Cat',
      shapes: [
        { id: 'head', label: 'Cute Kitten Head', path: 'M 140 65 C 105 65 95 105 95 130 C 95 155 120 165 140 165 C 160 165 185 155 185 130 C 185 105 175 65 140 65 Z' },
        { id: 'ear_l_out', label: 'Left Ear', path: 'M 105 75 L 85 35 L 120 55 Z' },
        { id: 'ear_l_in', label: 'Inner Left Pink', path: 'M 105 70 L 92 45 L 115 58 Z' },
        { id: 'ear_r_out', label: 'Right Ear', path: 'M 175 75 L 195 35 L 160 55 Z' },
        { id: 'ear_r_in', label: 'Inner Right Pink', path: 'M 175 70 L 188 45 L 165 58 Z' },
        { id: 'muzzle', label: 'Puffy White Muzzle', path: 'M 140 130 C 125 130 120 148 132 154 C 140 156 148 156 158 148 C 155 130 145 130 140 130 Z' },
        { id: 'body', label: 'Sitting Cat Body', path: 'M 95 155 L 85 225 C 120 235 160 235 185 225 L 175 155 Z' },
        { id: 'bib', label: 'Chest Fur Bib', path: 'M 125 155 C 140 185 155 155 140 155 Z' },
        { id: 'paw_fl', label: 'Front Paw L', path: 'M 110 215 C 105 215 105 235 125 235 C 130 235 130 220 125 215 Z' },
        { id: 'paw_fr', label: 'Front Paw R', path: 'M 145 215 C 140 215 140 235 160 235 C 165 235 165 220 160 215 Z' },
        { id: 'tail', label: 'Swishing Tail', path: 'M 185 205 C 235 195 235 155 210 135 C 205 145 215 170 195 185 Z' },
      ],
    },
    {
      title: 'Friendly Dog',
      shapes: [
        { id: 'head', label: 'Puppy Face', path: 'M 140 65 C 105 65 95 105 95 135 C 95 160 120 170 140 170 C 160 170 185 160 185 135 C 185 105 175 65 140 65 Z' },
        { id: 'snout', label: 'Chubby Snout', path: 'M 140 125 C 120 125 115 150 130 160 C 140 162 150 162 160 150 C 160 125 150 125 140 125 Z' },
        { id: 'ear_l', label: 'Floppy Left Ear', path: 'M 100 80 C 70 95 65 140 90 145 C 105 135 105 105 100 80 Z' },
        { id: 'ear_r', label: 'Floppy Right Ear', path: 'M 180 80 C 210 95 215 140 190 145 C 175 135 175 105 180 80 Z' },
        { id: 'collar', label: 'Red Collar', path: 'M 110 165 L 170 165 L 165 178 L 115 178 Z' },
        { id: 'tag', label: 'Golden Tag', path: 'M 140 180 C 132 180 132 196 140 196 C 148 196 148 180 140 180 Z' },
        { id: 'body', label: 'Playful Body', path: 'M 95 175 L 85 230 C 120 235 160 235 185 230 L 175 175 Z' },
        { id: 'paw_fl', label: 'Left Paw', path: 'M 105 215 C 95 215 95 238 120 238 C 125 238 125 220 120 215 Z' },
        { id: 'paw_fr', label: 'Right Paw', path: 'M 150 215 C 140 215 140 238 165 238 C 170 238 170 220 165 215 Z' },
        { id: 'tail', label: 'Happy Wagging Tail', path: 'M 85 185 C 55 175 45 145 60 135 C 65 145 65 165 80 175 Z' },
      ],
    },
    {
      title: 'Sailing Boat',
      shapes: [
        { id: 'hull_top', label: 'Wooden Hull Deck', path: 'M 50 165 L 80 215 L 210 215 L 240 165 Z' },
        { id: 'hull_bot', label: 'Keel Strip', path: 'M 80 215 L 105 235 L 185 235 L 210 215 Z' },
        { id: 'mast', label: 'Tall Mast', path: 'M 137 45 L 137 165 L 143 165 L 143 45 Z' },
        { id: 'sail_main', label: 'Billowing Mainsail', path: 'M 145 55 L 145 155 C 205 155 215 125 195 95 Z' },
        { id: 'sail_jib', label: 'Front Jib Sail', path: 'M 135 75 L 135 155 L 75 155 Z' },
        { id: 'flag', label: 'Pennant Flag', path: 'M 145 42 L 175 50 L 145 58 Z' },
        { id: 'waves', label: 'Ocean Waves', path: 'M 40 230 C 80 220 120 240 160 230 C 200 220 240 240 260 230 L 260 245 L 40 245 Z' },
      ],
    },
    {
      title: 'Space Rocket',
      shapes: [
        { id: 'fuselage', label: 'Smooth Fuselage', path: 'M 140 45 C 105 75 95 135 95 195 L 185 195 C 185 135 175 75 140 45 Z' },
        { id: 'nose', label: 'Red Nose Cone', path: 'M 140 20 C 120 45 110 75 140 85 C 170 75 160 45 140 20 Z' },
        { id: 'porthole_ring', label: 'Porthole Outer Rim', path: 'M 140 115 C 118 115 118 155 140 155 C 162 155 162 115 140 115 Z' },
        { id: 'porthole_glass', label: 'Porthole Glass', path: 'M 140 122 C 126 122 126 148 140 148 C 154 148 154 122 140 122 Z' },
        { id: 'fin_l', label: 'Left Wing Fin', path: 'M 95 165 L 55 215 L 95 205 Z' },
        { id: 'fin_r', label: 'Right Wing Fin', path: 'M 185 165 L 225 215 L 185 205 Z' },
        { id: 'flame', label: 'Thrust Flame', path: 'M 115 195 C 140 250 140 250 165 195 Z' },
      ],
    },
    {
      title: 'Spreading Tree',
      shapes: [
        { id: 'trunk', label: 'Gnarled Trunk', path: 'M 125 135 C 115 175 105 215 95 235 L 185 235 C 175 215 165 175 155 135 Z' },
        { id: 'crown_center', label: 'Center Foliage Cloud', path: 'M 140 45 C 85 45 80 105 90 145 C 140 160 170 150 190 145 C 200 105 195 45 140 45 Z' },
        { id: 'crown_left', label: 'Left Foliage Cloud', path: 'M 90 95 C 45 95 40 145 65 170 C 95 175 110 150 90 95 Z' },
        { id: 'crown_right', label: 'Right Foliage Cloud', path: 'M 190 95 C 235 95 240 145 215 170 C 185 175 170 150 190 95 Z' },
        { id: 'apple_1', label: 'Hanging Red Apple 1', path: 'M 115 125 C 105 125 105 140 115 140 C 125 140 125 125 115 125 Z' },
        { id: 'apple_2', label: 'Hanging Red Apple 2', path: 'M 165 115 C 155 115 155 130 165 130 C 175 130 175 115 165 115 Z' },
      ],
    },
    {
      title: 'Yummy Ice Cream',
      shapes: [
        { id: 'cone', label: 'Waffle Cone', path: 'M 140 240 L 95 135 L 185 135 Z' },
        { id: 'scoop_bottom', label: 'Bottom Scoop', path: 'M 140 135 C 85 135 85 90 140 90 C 195 90 195 135 140 135 Z' },
        { id: 'scoop_top', label: 'Top Scoop', path: 'M 140 90 C 95 90 95 50 140 50 C 185 50 185 90 140 90 Z' },
        { id: 'cherry', label: 'Glossy Cherry', path: 'M 140 38 C 128 38 128 54 140 54 C 152 54 152 38 140 38 Z' },
        { id: 'stem', label: 'Cherry Stem', path: 'M 140 38 C 135 20 150 15 155 20 Z' },
        { id: 'wafer', label: 'Wafer Stick', path: 'M 165 45 L 205 15 L 215 25 L 175 55 Z' },
      ],
    },
    {
      title: 'Little Duck',
      shapes: [
        { id: 'body', label: 'Floating Body', path: 'M 85 125 C 55 125 55 175 65 205 C 105 215 175 215 195 185 C 205 155 185 125 135 125 Z' },
        { id: 'head', label: 'Round Head', path: 'M 155 95 C 130 95 125 125 155 135 C 185 135 185 95 155 95 Z' },
        { id: 'bill', label: 'Cute Orange Bill', path: 'M 175 105 C 195 98 215 105 185 120 Z' },
        { id: 'wing', label: 'Folded Wing', path: 'M 95 145 C 135 140 150 175 115 185 C 95 185 85 165 95 145 Z' },
        { id: 'tail', label: 'Little Tail', path: 'M 65 145 C 45 135 45 155 65 165 Z' },
        { id: 'water', label: 'Water Ripples', path: 'M 45 215 C 95 205 185 205 235 215 C 185 225 95 225 45 215 Z' },
      ],
    },
    {
      title: 'Buzzing Bee',
      shapes: [
        { id: 'head', label: 'Bee Head', path: 'M 140 85 C 120 85 120 115 140 115 C 160 115 160 85 140 85 Z' },
        { id: 'collar', label: 'Pollen Collar', path: 'M 120 110 C 115 125 165 125 160 110 Z' },
        { id: 'stripe_1', label: 'Yellow Stripe 1', path: 'M 95 125 C 120 120 160 120 185 125 L 185 150 C 160 145 120 145 95 150 Z' },
        { id: 'stripe_2', label: 'Black Stripe 2', path: 'M 95 150 C 120 145 160 145 185 150 L 180 175 C 160 170 120 170 100 175 Z' },
        { id: 'stripe_3', label: 'Yellow Stripe 3', path: 'M 100 175 C 120 170 160 170 180 175 L 165 200 C 145 205 135 205 115 200 Z' },
        { id: 'stinger', label: 'Tiny Stinger', path: 'M 137 200 L 140 215 L 143 200 Z' },
        { id: 'wing_l', label: 'Left Translucent Wing', path: 'M 125 115 C 75 65 65 105 115 125 Z' },
        { id: 'wing_r', label: 'Right Translucent Wing', path: 'M 155 115 C 205 65 215 105 165 125 Z' },
      ],
    },
  ],
  difficult: [
    {
      title: 'Royal Castle',
      shapes: [
        { id: 'keep', label: 'Center Keep Wall', path: 'M 95 115 L 95 225 L 185 225 L 185 115 Z' },
        { id: 'crenels', label: 'Center Battlements', path: 'M 90 100 L 90 115 L 190 115 L 190 100 L 175 100 L 175 108 L 160 108 L 160 100 L 145 100 L 145 108 L 130 108 L 130 100 L 115 100 L 115 108 L 105 108 L 105 100 Z' },
        { id: 'tower_l', label: 'Left Round Tower', path: 'M 55 95 L 55 225 L 95 225 L 95 95 Z' },
        { id: 'spire_l', label: 'Left Tower Spire', path: 'M 50 95 L 75 35 L 100 95 Z' },
        { id: 'tower_r', label: 'Right Round Tower', path: 'M 185 95 L 185 225 L 225 225 L 225 95 Z' },
        { id: 'spire_r', label: 'Right Tower Spire', path: 'M 180 95 L 205 35 L 230 95 Z' },
        { id: 'gate', label: 'Arched Timber Gate', path: 'M 120 165 C 120 145 160 145 160 165 L 160 225 L 120 225 Z' },
        { id: 'flag_l', label: 'Flag Left', path: 'M 75 35 L 105 45 L 75 55 Z' },
        { id: 'flag_r', label: 'Flag Right', path: 'M 205 35 L 235 45 L 205 55 Z' },
      ],
    },
    {
      title: 'Choo Choo Train',
      shapes: [
        { id: 'boiler', label: 'Steam Boiler Cylinder', path: 'M 65 130 L 65 205 L 165 205 L 165 130 Z' },
        { id: 'stack', label: 'Smokestack', path: 'M 85 95 L 80 130 L 110 130 L 105 95 Z' },
        { id: 'smoke', label: 'Steam Puff Cloud', path: 'M 95 70 C 85 50 115 45 125 55 C 135 45 155 55 145 75 Z' },
        { id: 'cab', label: 'Engineer Cab', path: 'M 165 95 L 165 205 L 225 205 L 225 95 Z' },
        { id: 'window', label: 'Cab Window', path: 'M 180 110 L 180 145 L 210 145 L 210 110 Z' },
        { id: 'cowcatcher', label: 'Cowcatcher Wedge', path: 'M 65 175 L 35 210 L 65 210 Z' },
        { id: 'wheel_driver', label: 'Large Drive Wheel', path: 'M 195 205 C 172 205 172 245 195 245 C 218 245 218 205 195 205 Z' },
        { id: 'wheel_front1', label: 'Small Wheel 1', path: 'M 85 205 C 72 205 72 235 85 235 C 98 235 98 205 85 205 Z' },
        { id: 'wheel_front2', label: 'Small Wheel 2', path: 'M 135 205 C 122 205 122 235 135 235 C 148 235 148 205 135 205 Z' },
      ],
    },
    {
      title: 'Friendly Dinosaur',
      shapes: [
        { id: 'body', label: 'Chubby Dino Body', path: 'M 85 125 C 135 95 185 125 185 210 L 85 210 Z' },
        { id: 'belly', label: 'Soft Underbelly', path: 'M 95 155 C 135 180 175 160 175 210 L 95 210 Z' },
        { id: 'neck', label: 'Curved Neck & Head', path: 'M 85 135 C 45 115 55 65 75 55 C 95 55 105 95 95 135 Z' },
        { id: 'plate_1', label: 'Back Plate 1', path: 'M 115 110 L 125 75 L 135 110 Z' },
        { id: 'plate_2', label: 'Back Plate 2', path: 'M 145 110 L 155 75 L 165 110 Z' },
        { id: 'tail', label: 'Long Tapered Tail', path: 'M 185 145 C 245 135 245 185 215 195 Z' },
        { id: 'leg_fl', label: 'Front Leg', path: 'M 95 205 L 95 240 L 120 240 L 120 205 Z' },
        { id: 'leg_bl', label: 'Back Leg', path: 'M 155 205 L 155 240 L 180 240 L 180 205 Z' },
      ],
    },
    {
      title: 'Giant Panda',
      shapes: [
        { id: 'head_white', label: 'White Face', path: 'M 140 85 C 105 85 95 125 95 150 C 95 175 120 185 140 185 C 160 185 185 175 185 150 C 185 125 175 85 140 85 Z' },
        { id: 'ear_l', label: 'Black Left Ear', path: 'M 105 85 C 85 65 85 95 105 100 Z' },
        { id: 'ear_r', label: 'Black Right Ear', path: 'M 175 85 C 195 65 195 95 175 100 Z' },
        { id: 'patch_l', label: 'Black Eye Patch L', path: 'M 118 120 C 108 120 108 140 118 140 C 128 140 128 120 118 120 Z' },
        { id: 'patch_r', label: 'Black Eye Patch R', path: 'M 162 120 C 152 120 152 140 162 140 C 172 140 172 120 162 120 Z' },
        { id: 'snout', label: 'Cute Muzzle', path: 'M 140 140 C 130 140 125 158 135 162 C 145 165 150 155 140 140 Z' },
        { id: 'body_white', label: 'White Round Tummy', path: 'M 95 165 L 85 235 C 120 245 160 245 185 235 L 175 165 Z' },
        { id: 'arm_l', label: 'Black Arm L', path: 'M 85 165 C 65 190 75 220 95 210 Z' },
        { id: 'arm_r', label: 'Black Arm R', path: 'M 175 165 C 195 190 185 220 165 210 Z' },
        { id: 'bamboo', label: 'Green Bamboo Stalk', path: 'M 195 145 L 205 240 L 215 240 L 205 145 Z' },
      ],
    },
    {
      title: 'Toy Robot',
      shapes: [
        { id: 'head', label: 'Curved Block Head', path: 'M 100 65 L 100 115 L 180 115 L 180 65 Z' },
        { id: 'antenna', label: 'Antenna Ball', path: 'M 136 65 L 136 40 L 144 40 L 144 65 Z' },
        { id: 'ear_dial_l', label: 'Dial Ear Left', path: 'M 90 80 L 100 80 L 100 100 L 90 100 Z' },
        { id: 'ear_dial_r', label: 'Dial Ear Right', path: 'M 180 80 L 190 80 L 190 100 L 180 100 Z' },
        { id: 'screen', label: 'Eye Visor Screen', path: 'M 115 80 L 115 102 L 165 102 L 165 80 Z' },
        { id: 'body', label: 'Robot Torso', path: 'M 90 115 L 90 195 L 190 195 L 190 115 Z' },
        { id: 'gauge', label: 'Center Gauge Meter', path: 'M 140 155 C 122 155 122 185 140 185 C 158 185 158 155 140 155 Z' },
        { id: 'arm_l', label: 'Left Tube Arm & Claw', path: 'M 65 125 L 65 175 L 90 175 L 90 125 Z' },
        { id: 'arm_r', label: 'Right Tube Arm & Claw', path: 'M 190 125 L 215 125 L 215 175 L 190 175 Z' },
        { id: 'treads', label: 'Mobility Tread Base', path: 'M 80 195 L 80 235 L 200 235 L 200 195 Z' },
      ],
    },
    {
      title: 'Gentle Whale',
      shapes: [
        { id: 'body', label: 'Streamlined Body', path: 'M 65 130 C 145 75 210 130 210 185 C 145 205 65 175 65 130 Z' },
        { id: 'belly', label: 'Pleated Throat Pouch', path: 'M 85 160 C 145 185 190 165 190 165 C 145 195 85 160 85 160 Z' },
        { id: 'tail', label: 'Crescent Fluke Tail', path: 'M 210 155 L 255 125 L 240 185 Z' },
        { id: 'flipper', label: 'Side Swimming Fin', path: 'M 115 165 C 145 175 145 205 115 185 Z' },
        { id: 'spout', label: 'Geyser Spout Fountain', path: 'M 125 90 C 105 45 125 35 125 90 C 145 35 145 45 125 90 Z' },
        { id: 'dorsal', label: 'Dorsal Fin', path: 'M 175 115 C 185 95 195 105 185 125 Z' },
      ],
    },
    {
      title: 'Majestic Tiger',
      shapes: [
        { id: 'head', label: 'Tiger Face', path: 'M 140 70 C 105 70 95 110 95 135 C 95 165 120 175 140 175 C 160 175 185 165 185 135 C 185 110 175 70 140 70 Z' },
        { id: 'ear_l', label: 'Round Left Ear', path: 'M 105 75 C 85 55 75 80 95 90 Z' },
        { id: 'ear_r', label: 'Round Right Ear', path: 'M 175 75 C 195 55 205 80 185 90 Z' },
        { id: 'snout', label: 'White Snout & Muzzle', path: 'M 140 130 C 120 130 115 155 130 162 C 140 165 150 165 160 155 C 160 130 150 130 140 130 Z' },
        { id: 'body', label: 'Muscular Tiger Body', path: 'M 65 125 C 65 215 185 215 185 125 Z' },
        { id: 'belly', label: 'White Underbelly', path: 'M 85 175 C 120 195 160 195 165 175 C 150 215 100 215 85 175 Z' },
        { id: 'paw_fl', label: 'Front-Left Paw', path: 'M 105 205 L 105 240 L 125 240 L 125 205 Z' },
        { id: 'paw_fr', label: 'Front-Right Paw', path: 'M 155 205 L 155 240 L 175 240 L 175 205 Z' },
        { id: 'tail', label: 'Curved Striped Tail', path: 'M 65 145 C 25 135 35 185 55 185 Z' },
      ],
    },
    {
      title: 'Tall Giraffe',
      shapes: [
        { id: 'head', label: 'Graceful Giraffe Head', path: 'M 140 55 C 122 55 122 90 140 90 C 158 90 158 55 140 55 Z' },
        { id: 'horn_l', label: 'Left Knob Horn', path: 'M 130 40 L 130 25 L 136 25 L 136 40 Z' },
        { id: 'horn_r', label: 'Right Knob Horn', path: 'M 144 40 L 144 25 L 150 25 L 150 40 Z' },
        { id: 'ear_l', label: 'Left Leaf Ear', path: 'M 125 60 C 105 55 105 75 125 70 Z' },
        { id: 'ear_r', label: 'Right Leaf Ear', path: 'M 155 60 C 175 55 175 75 155 70 Z' },
        { id: 'neck', label: 'Long Slender Neck', path: 'M 130 85 L 125 165 L 155 165 L 150 85 Z' },
        { id: 'patch_1', label: 'Top Spot Patch', path: 'M 132 100 C 130 115 145 115 145 100 Z' },
        { id: 'patch_2', label: 'Lower Spot Patch', path: 'M 130 130 C 128 145 148 145 148 130 Z' },
        { id: 'body', label: 'Sloping Body', path: 'M 95 160 L 95 235 L 185 235 L 185 160 Z' },
      ],
    },
    {
      title: 'Pirate Galleon',
      shapes: [
        { id: 'hull', label: 'Heavy Galleon Hull', path: 'M 50 165 L 80 225 L 210 225 L 245 165 Z' },
        { id: 'stern', label: 'Captain Stern Castle', path: 'M 50 135 L 50 165 L 90 165 L 90 135 Z' },
        { id: 'mast', label: 'Center Main Mast', path: 'M 137 40 L 137 165 L 143 165 L 143 40 Z' },
        { id: 'sail_lower', label: 'Billowing Lower Sail', path: 'M 105 110 L 75 155 L 145 155 Z' },
        { id: 'sail_upper', label: 'Billowing Upper Sail', path: 'M 110 65 L 85 105 L 135 105 Z' },
        { id: 'crows_nest', label: 'Crows Nest Lookout', path: 'M 130 55 L 130 68 L 150 68 L 150 55 Z' },
        { id: 'flag', label: 'Jolly Roger Skull Flag', path: 'M 143 40 L 175 50 L 143 60 Z' },
        { id: 'waves', label: 'Curling Ocean Crests', path: 'M 40 225 C 80 215 120 235 160 225 C 200 215 240 235 255 225 L 255 245 L 40 245 Z' },
      ],
    },
    {
      title: 'Magical Unicorn',
      shapes: [
        { id: 'head', label: 'Sculpted Equine Head', path: 'M 145 75 C 120 75 110 110 120 135 C 135 145 165 145 175 125 C 185 105 175 75 145 75 Z' },
        { id: 'horn', label: 'Spiral Magic Horn', path: 'M 165 75 L 185 25 L 155 65 Z' },
        { id: 'ear', label: 'Perky Equine Ear', path: 'M 135 75 L 125 45 L 148 60 Z' },
        { id: 'snout', label: 'Gentle Muzzle', path: 'M 120 135 C 105 140 115 160 135 155 Z' },
        { id: 'mane_top', label: 'Top Mane Wave', path: 'M 125 75 C 100 95 105 125 125 115 Z' },
        { id: 'mane_mid', label: 'Middle Mane Wave', path: 'M 115 115 C 90 135 95 165 115 155 Z' },
        { id: 'body', label: 'Rounded Torso', path: 'M 85 135 L 85 220 L 175 220 L 175 135 Z' },
        { id: 'hoof_fl', label: 'Golden Front Hoof', path: 'M 95 205 L 95 235 L 120 235 L 120 205 Z' },
        { id: 'hoof_fr', label: 'Golden Rear Hoof', path: 'M 145 205 L 145 235 L 170 235 L 170 205 Z' },
        { id: 'tail', label: 'Flowing Plume Tail', path: 'M 85 155 C 55 165 45 205 75 215 Z' },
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

  // Clear removes all color fills from every shape, resetting completely to white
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
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!hasAnyFill || completed}
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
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
