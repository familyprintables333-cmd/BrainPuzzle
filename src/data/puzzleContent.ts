import { DifficultyLevel } from '../types/puzzle';

// 1. Memory Match — 45 unique themed decks (0..9 Basic 4 pairs, 10..24 Interm 6 pairs, 25..44 Difficult 8 pairs)
export const MEMORY_POOLS: string[][] = [
  // Basic (0..9) — 4 pairs each
  ['cow', 'duck', 'frog', 'rabbit'],
  ['apple', 'strawberry', 'watermelon', 'grapes'],
  ['car', 'bus', 'train', 'boat'],
  ['lion', 'elephant', 'giraffe', 'zebra'],
  ['sun', 'moon', 'star', 'rainbow'],
  ['cat', 'dog', 'bird', 'owl'],
  ['butterfly', 'bee', 'ladybug', 'flower'],
  ['clownfish', 'dolphin', 'octopus', 'turtle'],
  ['cake', 'cupcake', 'donut', 'cherry'],
  ['rocket', 'helicopter', 'airplane', 'balloon'],

  // Intermediate (10..24) — 6 pairs each
  ['cat', 'dog', 'cow', 'duck', 'frog', 'rabbit'],
  ['apple', 'banana', 'orange', 'strawberry', 'pear', 'cherry'],
  ['car', 'bus', 'train', 'fire_truck', 'bicycle', 'sailboat'],
  ['lion', 'elephant', 'giraffe', 'zebra', 'panda', 'dinosaur'],
  ['sun', 'moon', 'star', 'rainbow', 'flower', 'tree'],
  ['clownfish', 'dolphin', 'octopus', 'turtle', 'duck', 'frog'],
  ['bear', 'fox', 'owl', 'rabbit', 'mushroom', 'tree'],
  ['butterfly', 'bee', 'ladybug', 'snail', 'flower', 'carrot'],
  ['cake', 'cupcake', 'donut', 'apple', 'banana', 'grapes'],
  ['rocket', 'airplane', 'helicopter', 'balloon', 'kite', 'star'],
  ['koala', 'hedgehog', 'squirrel', 'deer', 'acorn', 'mushroom'],
  ['whale', 'crab', 'seahorse', 'submarine', 'dolphin', 'clownfish'],
  ['pineapple', 'avocado', 'plum', 'croissant', 'milk', 'apple'],
  ['scooter', 'skateboard', 'tractor', 'windmill', 'bicycle', 'car'],
  ['trumpet', 'violin', 'paintbrush', 'trophy', 'guitar', 'drum'],

  // Difficult (25..44) — 8 pairs each
  ['lion', 'elephant', 'giraffe', 'zebra', 'panda', 'bear', 'fox', 'dinosaur'],
  ['clownfish', 'dolphin', 'octopus', 'turtle', 'penguin', 'duck', 'frog', 'sailboat'],
  ['apple', 'banana', 'orange', 'strawberry', 'watermelon', 'grapes', 'pear', 'cherry'],
  ['car', 'bus', 'train', 'fire_truck', 'bicycle', 'boat', 'airplane', 'helicopter'],
  ['sun', 'moon', 'star', 'rainbow', 'rocket', 'balloon', 'kite', 'umbrella'],
  ['butterfly', 'bee', 'ladybug', 'snail', 'flower', 'mushroom', 'tree', 'carrot'],
  ['cat', 'dog', 'cow', 'duck', 'rabbit', 'teddy', 'book', 'crown'],
  ['cake', 'cupcake', 'donut', 'cherry', 'apple', 'strawberry', 'pear', 'orange'],
  ['castle', 'crown', 'guitar', 'drum', 'teddy', 'book', 'kite', 'balloon'],
  ['penguin', 'snowman', 'bear', 'owl', 'moon', 'star', 'tree', 'fox'],
  ['tent', 'backpack', 'lantern', 'compass', 'telescope', 'fox', 'owl', 'bear'],
  ['crab', 'whale', 'seahorse', 'submarine', 'dolphin', 'octopus', 'turtle', 'sailboat'],
  ['koala', 'flamingo', 'deer', 'hedgehog', 'squirrel', 'panda', 'lion', 'giraffe'],
  ['croissant', 'milk', 'pineapple', 'avocado', 'plum', 'pumpkin', 'cake', 'cupcake'],
  ['tractor', 'windmill', 'acorn', 'pumpkin', 'cow', 'duck', 'carrot', 'pear'],
  ['trumpet', 'violin', 'guitar', 'drum', 'trophy', 'crown', 'castle', 'star'],
  ['key', 'clock', 'magnet', 'paintbrush', 'book', 'teddy', 'backpack', 'lantern'],
  ['scooter', 'skateboard', 'bicycle', 'car', 'bus', 'train', 'airplane', 'helicopter'],
  ['flamingo', 'penguin', 'duck', 'bird', 'owl', 'butterfly', 'bee', 'ladybug'],
  ['telescope', 'rocket', 'moon', 'star', 'sun', 'rainbow', 'compass', 'balloon'],
];

// 2. Spot the Difference — 45 distinct verified object-patch packs (3 Basic, 5 Interm, 7 Difficult)
export interface SpotDiffPatch {
  id: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  filter: string;
  label: string;
}

export const SPOT_DIFFS_BY_PACK: SpotDiffPatch[][] = [
  // Basic 0..9 (3 diffs each)
  // 0: scene_coastal_lighthouse
  [
    { id: 's0-1', x: 35, y: 23, rx: 10, ry: 12, filter: 'hue-rotate(175deg) saturate(1.8)', label: 'Lighthouse lantern' },
    { id: 's0-2', x: 84, y: 80, rx: 12, ry: 10, filter: 'hue-rotate(140deg) saturate(1.8)', label: 'Right fishing boat' },
    { id: 's0-3', x: 16, y: 80, rx: 11, ry: 10, filter: 'hue-rotate(210deg) saturate(1.8)', label: 'Left wooden boat' },
  ],
  // 1: scene_balloon_hills
  [
    { id: 's1-1', x: 25, y: 31, rx: 11, ry: 15, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Red striped balloon' },
    { id: 's1-2', x: 64, y: 40, rx: 10, ry: 13, filter: 'hue-rotate(170deg) saturate(2)', label: 'Yellow blue balloon' },
    { id: 's1-3', x: 84, y: 20, rx: 9, ry: 12, filter: 'hue-rotate(200deg) saturate(1.9)', label: 'Corner rainbow balloon' },
  ],
  // 2: scene2_pirate_ship
  [
    { id: 's2-1', x: 48, y: 50, rx: 12, ry: 13, filter: 'hue-rotate(155deg) saturate(1.9)', label: 'Pirate skull sail' },
    { id: 's2-2', x: 47, y: 8, rx: 8, ry: 7, filter: 'hue-rotate(180deg) saturate(2)', label: 'Top mast flag' },
    { id: 's2-3', x: 61, y: 72, rx: 11, ry: 9, filter: 'hue-rotate(135deg) saturate(1.9)', label: 'Golden ship bow' },
  ],
  // 3: scene2_snow_train
  [
    { id: 's3-1', x: 41, y: 54, rx: 12, ry: 13, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Train locomotive' },
    { id: 's3-2', x: 73, y: 46, rx: 11, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Passenger carriage' },
    { id: 's3-3', x: 92, y: 65, rx: 9, ry: 15, filter: 'hue-rotate(115deg) saturate(1.8)', label: 'Snowy pine tree' },
  ],
  // 4: scene2_dragon_cookies
  [
    { id: 's4-1', x: 18, y: 58, rx: 11, ry: 13, filter: 'hue-rotate(165deg) saturate(2)', label: 'Stone fire oven' },
    { id: 's4-2', x: 69, y: 56, rx: 10, ry: 12, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Dragon orange wing' },
    { id: 's4-3', x: 46, y: 72, rx: 13, ry: 9, filter: 'hue-rotate(190deg) saturate(1.9)', label: 'Cookie rolling pin' },
  ],
  // 5: scene2_panda_lanterns
  [
    { id: 's5-1', x: 62, y: 48, rx: 12, ry: 15, filter: 'hue-rotate(135deg) saturate(1.8)', label: 'Bamboo treat' },
    { id: 's5-2', x: 18, y: 22, rx: 8, ry: 10, filter: 'hue-rotate(180deg) saturate(2)', label: 'Top glowing lantern' },
    { id: 's5-3', x: 85, y: 78, rx: 10, ry: 11, filter: 'hue-rotate(160deg) saturate(2)', label: 'River corner lantern' },
  ],
  // 6: scene2_barn_tractor
  [
    { id: 's6-1', x: 27, y: 63, rx: 12, ry: 12, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Red farm tractor' },
    { id: 's6-2', x: 62, y: 36, rx: 11, ry: 12, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Barn loft window' },
    { id: 's6-3', x: 84, y: 72, rx: 12, ry: 11, filter: 'hue-rotate(120deg) saturate(1.9)', label: 'Golden hay bales' },
  ],
  // 7: scene2_firehouse_dalmatian
  [
    { id: 's7-1', x: 25, y: 77, rx: 10, ry: 13, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Dalmatian puppy collar' },
    { id: 's7-2', x: 70, y: 69, rx: 14, ry: 12, filter: 'hue-rotate(170deg) saturate(1.9)', label: 'Shiny fire engine' },
    { id: 's7-3', x: 53, y: 16, rx: 8, ry: 8, filter: 'hue-rotate(210deg) saturate(1.9)', label: 'Firehouse clock' },
  ],
  // 8: scene2_ferris_wheel
  [
    { id: 's8-1', x: 54, y: 28, rx: 12, ry: 12, filter: 'hue-rotate(170deg) saturate(2)', label: 'Ferris wheel top' },
    { id: 's8-2', x: 22, y: 68, rx: 13, ry: 11, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Carnival carousel' },
    { id: 's8-3', x: 85, y: 68, rx: 11, ry: 11, filter: 'hue-rotate(205deg) saturate(1.9)', label: 'Striped snack stall' },
  ],
  // 9: scene2_flower_brook
  [
    { id: 's9-1', x: 52, y: 20, rx: 14, ry: 10, filter: 'hue-rotate(145deg) saturate(2)', label: 'Pink flower arch' },
    { id: 's9-2', x: 50, y: 55, rx: 14, ry: 11, filter: 'hue-rotate(180deg) saturate(1.8)', label: 'Stone brook bridge' },
    { id: 's9-3', x: 20, y: 82, rx: 11, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Corner blossoms' },
  ],

  // Intermediate 10..19 (5 diffs each)
  // 10: scene_yellow_submarine
  [
    { id: 's10-1', x: 55, y: 52, rx: 13, ry: 11, filter: 'hue-rotate(185deg) saturate(1.9)', label: 'Yellow submarine hull' },
    { id: 's10-2', x: 61, y: 31, rx: 7, ry: 9, filter: 'hue-rotate(135deg) saturate(2)', label: 'Periscope top' },
    { id: 's10-3', x: 18, y: 82, rx: 11, ry: 11, filter: 'hue-rotate(155deg) saturate(1.9)', label: 'Left purple coral' },
    { id: 's10-4', x: 84, y: 78, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(1.9)', label: 'Right pink coral' },
    { id: 's10-5', x: 16, y: 62, rx: 8, ry: 7, filter: 'hue-rotate(190deg) saturate(2)', label: 'Small orange fish' },
  ],
  // 11: scene_arctic_penguins
  [
    { id: 's11-1', x: 75, y: 17, rx: 9, ry: 9, filter: 'hue-rotate(170deg) saturate(2)', label: 'Arctic sun' },
    { id: 's11-2', x: 22, y: 63, rx: 9, ry: 11, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Left penguin' },
    { id: 's11-3', x: 47, y: 64, rx: 9, ry: 12, filter: 'hue-rotate(200deg) saturate(1.9)', label: 'Middle penguin' },
    { id: 's11-4', x: 68, y: 54, rx: 8, ry: 10, filter: 'hue-rotate(125deg) saturate(1.9)', label: 'Top iceberg penguin' },
    { id: 's11-5', x: 86, y: 78, rx: 8, ry: 9, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Right ice penguin' },
  ],
  // 12: scene2_space_station
  [
    { id: 's12-1', x: 51, y: 48, rx: 10, ry: 9, filter: 'hue-rotate(160deg) saturate(2)', label: 'Blue station dome' },
    { id: 's12-2', x: 75, y: 55, rx: 10, ry: 9, filter: 'hue-rotate(190deg) saturate(2)', label: 'Space ring lights' },
    { id: 's12-3', x: 54, y: 27, rx: 12, ry: 9, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Striped ringed planet' },
    { id: 's12-4', x: 18, y: 21, rx: 8, ry: 8, filter: 'hue-rotate(120deg) saturate(2)', label: 'Top left moon' },
    { id: 's12-5', x: 79, y: 79, rx: 8, ry: 8, filter: 'hue-rotate(215deg) saturate(2)', label: 'Bottom orange planet' },
  ],
  // 13: scene2_coral_castle
  [
    { id: 's13-1', x: 24, y: 33, rx: 10, ry: 9, filter: 'hue-rotate(150deg) saturate(2)', label: 'Left sea turtle' },
    { id: 's13-2', x: 78, y: 34, rx: 10, ry: 9, filter: 'hue-rotate(185deg) saturate(2)', label: 'Right sea turtle' },
    { id: 's13-3', x: 52, y: 24, rx: 9, ry: 11, filter: 'hue-rotate(135deg) saturate(1.9)', label: 'Coral castle spire' },
    { id: 's13-4', x: 14, y: 57, rx: 8, ry: 8, filter: 'hue-rotate(200deg) saturate(2)', label: 'Yellow reef fish' },
    { id: 's13-5', x: 14, y: 84, rx: 11, ry: 10, filter: 'hue-rotate(115deg) saturate(1.9)', label: 'Purple reef coral' },
  ],
  // 14: scene2_jungle_bridge
  [
    { id: 's14-1', x: 23, y: 23, rx: 10, ry: 10, filter: 'hue-rotate(175deg) saturate(2)', label: 'Upper toucan beak' },
    { id: 's14-2', x: 28, y: 45, rx: 10, ry: 10, filter: 'hue-rotate(140deg) saturate(2)', label: 'Branch toucan' },
    { id: 's14-3', x: 78, y: 36, rx: 11, ry: 11, filter: 'hue-rotate(195deg) saturate(1.8)', label: 'Jungle treehouse' },
    { id: 's14-4', x: 62, y: 46, rx: 8, ry: 8, filter: 'hue-rotate(120deg) saturate(2)', label: 'Bridge toucan' },
    { id: 's14-5', x: 48, y: 18, rx: 10, ry: 10, filter: 'hue-rotate(220deg) saturate(1.9)', label: 'Golden canopy glow' },
  ],
  // 15: scene2_sub_treasure
  [
    { id: 's15-1', x: 35, y: 44, rx: 13, ry: 11, filter: 'hue-rotate(170deg) saturate(1.9)', label: 'Yellow sub cabin' },
    { id: 's15-2', x: 35, y: 23, rx: 8, ry: 8, filter: 'hue-rotate(135deg) saturate(2)', label: 'Submarine periscope' },
    { id: 's15-3', x: 79, y: 74, rx: 12, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Pearl treasure chest' },
    { id: 's15-4', x: 80, y: 29, rx: 10, ry: 8, filter: 'hue-rotate(115deg) saturate(2)', label: 'Green sea turtle' },
    { id: 's15-5', x: 22, y: 78, rx: 9, ry: 8, filter: 'hue-rotate(155deg) saturate(2)', label: 'Striped clownfish' },
  ],
  // 16: scene2_block_crane
  [
    { id: 's16-1', x: 52, y: 47, rx: 9, ry: 9, filter: 'hue-rotate(170deg) saturate(2)', label: 'Top red cube' },
    { id: 's16-2', x: 52, y: 61, rx: 11, ry: 9, filter: 'hue-rotate(135deg) saturate(2)', label: 'Blue arch block' },
    { id: 's16-3', x: 65, y: 70, rx: 9, ry: 8, filter: 'hue-rotate(200deg) saturate(2)', label: 'Yellow block' },
    { id: 's16-4', x: 76, y: 65, rx: 8, ry: 8, filter: 'hue-rotate(115deg) saturate(2)', label: 'Green tower block' },
    { id: 's16-5', x: 26, y: 64, rx: 10, ry: 11, filter: 'hue-rotate(155deg) saturate(1.9)', label: 'Yellow toy crane' },
  ],
  // 17: scene2_bunny_castle
  [
    { id: 's17-1', x: 13, y: 75, rx: 8, ry: 9, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Left hopping bunny' },
    { id: 's17-2', x: 38, y: 79, rx: 9, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Middle bunny' },
    { id: 's17-3', x: 69, y: 78, rx: 9, ry: 10, filter: 'hue-rotate(125deg) saturate(1.9)', label: 'Right bunny' },
    { id: 's17-4', x: 51, y: 26, rx: 10, ry: 12, filter: 'hue-rotate(175deg) saturate(2)', label: 'Blue castle spire' },
    { id: 's17-5', x: 82, y: 88, rx: 11, ry: 8, filter: 'hue-rotate(140deg) saturate(2)', label: 'Garden flowers' },
  ],
  // 18: scene2_teddy_tea
  [
    { id: 's18-1', x: 38, y: 38, rx: 11, ry: 11, filter: 'hue-rotate(150deg) saturate(1.8)', label: 'Teddy bear bow' },
    { id: 's18-2', x: 46, y: 51, rx: 8, ry: 8, filter: 'hue-rotate(185deg) saturate(2)', label: 'Teddy teacup' },
    { id: 's18-3', x: 76, y: 66, rx: 9, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Porcelain teapot' },
    { id: 's18-4', x: 48, y: 73, rx: 9, ry: 7, filter: 'hue-rotate(210deg) saturate(2)', label: 'Picnic teacup' },
    { id: 's18-5', x: 19, y: 70, rx: 7, ry: 7, filter: 'hue-rotate(165deg) saturate(2)', label: 'Mini cream jar' },
  ],
  // 19: scene2_fox_tent
  [
    { id: 's19-1', x: 25, y: 64, rx: 10, ry: 12, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Orange fox cub' },
    { id: 's19-2', x: 65, y: 58, rx: 10, ry: 10, filter: 'hue-rotate(190deg) saturate(2)', label: 'Glowing tent window' },
    { id: 's19-3', x: 12, y: 72, rx: 8, ry: 9, filter: 'hue-rotate(135deg) saturate(1.9)', label: 'Fluffy fox tail' },
    { id: 's19-4', x: 54, y: 75, rx: 9, ry: 10, filter: 'hue-rotate(115deg) saturate(1.9)', label: 'Tent door' },
    { id: 's19-5', x: 45, y: 15, rx: 11, ry: 9, filter: 'hue-rotate(220deg) saturate(2)', label: 'Night stars' },
  ],
  // 20: scene3_spot_toy_workshop
  [
    { id: 's30-1', x: 52, y: 17, rx: 11, ry: 10, filter: 'hue-rotate(170deg) saturate(1.9)', label: 'Red biplane' },
    { id: 's30-2', x: 32, y: 76, rx: 11, ry: 11, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Blue dump truck' },
    { id: 's30-3', x: 62, y: 86, rx: 12, ry: 9, filter: 'hue-rotate(200deg) saturate(1.9)', label: 'Pastel xylophone' },
    { id: 's30-4', x: 77, y: 50, rx: 11, ry: 12, filter: 'hue-rotate(120deg) saturate(1.9)', label: 'Teddy bear' },
    { id: 's30-5', x: 60, y: 62, rx: 11, ry: 10, filter: 'hue-rotate(155deg) saturate(1.9)', label: 'Toy locomotive' },
  ],
  // 21: scene3_spot_pirate_dock
  [
    { id: 's31-1', x: 41, y: 9, rx: 8, ry: 8, filter: 'hue-rotate(175deg) saturate(2)', label: 'Pirate skull flag' },
    { id: 's31-2', x: 34, y: 28, rx: 11, ry: 11, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Pirate ship sail' },
    { id: 's31-3', x: 57, y: 61, rx: 13, ry: 12, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Treasure chest' },
    { id: 's31-4', x: 76, y: 26, rx: 9, ry: 13, filter: 'hue-rotate(120deg) saturate(1.9)', label: 'Striped lighthouse' },
    { id: 's31-5', x: 65, y: 34, rx: 8, ry: 8, filter: 'hue-rotate(210deg) saturate(1.9)', label: 'White seagull' },
  ],
  // 22: scene3_spot_meadow_picnic
  [
    { id: 's32-1', x: 25, y: 19, rx: 10, ry: 11, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Yellow balloon' },
    { id: 's32-2', x: 39, y: 13, rx: 10, ry: 11, filter: 'hue-rotate(135deg) saturate(2)', label: 'Red balloon' },
    { id: 's32-3', x: 46, y: 44, rx: 14, ry: 13, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Picnic basket' },
    { id: 's32-4', x: 62, y: 58, rx: 11, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Blue teapot' },
    { id: 's32-5', x: 84, y: 44, rx: 10, ry: 12, filter: 'hue-rotate(215deg) saturate(1.9)', label: 'White bunny' },
  ],
  // 23: scene3_spot_harbor_pier
  [
    { id: 's33-1', x: 13, y: 24, rx: 9, ry: 14, filter: 'hue-rotate(170deg) saturate(1.9)', label: 'Red lighthouse' },
    { id: 's33-2', x: 56, y: 33, rx: 9, ry: 11, filter: 'hue-rotate(135deg) saturate(2)', label: 'Tugboat funnel' },
    { id: 's33-3', x: 37, y: 59, rx: 14, ry: 12, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Blue tug hull' },
    { id: 's33-4', x: 71, y: 72, rx: 10, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Orange lifebuoy' },
    { id: 's33-5', x: 83, y: 20, rx: 10, ry: 9, filter: 'hue-rotate(155deg) saturate(1.9)', label: 'Flying pelican' },
  ],
  // 24: scene3_spot_farm_tractor
  [
    { id: 's34-1', x: 35, y: 32, rx: 14, ry: 13, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Red barn' },
    { id: 's34-2', x: 66, y: 56, rx: 15, ry: 14, filter: 'hue-rotate(135deg) saturate(2)', label: 'Blue tractor' },
    { id: 's34-3', x: 21, y: 56, rx: 11, ry: 12, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Brown pony' },
    { id: 's34-4', x: 45, y: 74, rx: 10, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Woolly sheep' },
    { id: 's34-5', x: 84, y: 74, rx: 9, ry: 10, filter: 'hue-rotate(210deg) saturate(1.9)', label: 'Red hen' },
  ],

  // Difficult 25..44 (7 diffs each)
  // 20: scene_moon_base
  [
    { id: 's20-1', x: 16, y: 61, rx: 11, ry: 10, filter: 'hue-rotate(160deg) saturate(1.9)', label: 'Moon rover' },
    { id: 's20-2', x: 53, y: 42, rx: 10, ry: 10, filter: 'hue-rotate(190deg) saturate(1.9)', label: 'Astronaut helmet' },
    { id: 's20-3', x: 54, y: 60, rx: 9, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Chest suit badge' },
    { id: 's20-4', x: 87, y: 71, rx: 10, ry: 11, filter: 'hue-rotate(200deg) saturate(2)', label: 'Orange moon tent' },
    { id: 's20-5', x: 21, y: 19, rx: 9, ry: 9, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Glowing full moon' },
    { id: 's20-6', x: 70, y: 22, rx: 8, ry: 8, filter: 'hue-rotate(220deg) saturate(2)', label: 'Star cluster' },
    { id: 's20-7', x: 22, y: 44, rx: 6, ry: 8, filter: 'hue-rotate(175deg) saturate(2)', label: 'Rover flag' },
  ],
  // 21: scene_bakery_cupcakes
  [
    { id: 's21-1', x: 35, y: 27, rx: 8, ry: 9, filter: 'hue-rotate(160deg) saturate(2)', label: 'Pink shelf cupcake' },
    { id: 's21-2', x: 56, y: 26, rx: 8, ry: 9, filter: 'hue-rotate(190deg) saturate(2)', label: 'Blue shelf cupcake' },
    { id: 's21-3', x: 75, y: 27, rx: 8, ry: 9, filter: 'hue-rotate(130deg) saturate(2)', label: 'Choco shelf cupcake' },
    { id: 's21-4', x: 24, y: 54, rx: 8, ry: 7, filter: 'hue-rotate(210deg) saturate(2)', label: 'Left glazed donut' },
    { id: 's21-5', x: 64, y: 78, rx: 8, ry: 7, filter: 'hue-rotate(145deg) saturate(2)', label: 'Lower tray donut' },
    { id: 's21-6', x: 88, y: 45, rx: 7, ry: 8, filter: 'hue-rotate(180deg) saturate(1.9)', label: 'Right pink rose pastry' },
    { id: 's21-7', x: 18, y: 8, rx: 11, ry: 7, filter: 'hue-rotate(140deg) saturate(1.9)', label: 'Striped shop awning' },
  ],
  // 22: scene2_harbor_tug
  [
    { id: 's22-1', x: 48, y: 54, rx: 10, ry: 11, filter: 'hue-rotate(165deg) saturate(2)', label: 'Tugboat cabin' },
    { id: 's22-2', x: 17, y: 50, rx: 8, ry: 10, filter: 'hue-rotate(195deg) saturate(2)', label: 'Pink sail boat' },
    { id: 's22-3', x: 66, y: 40, rx: 8, ry: 10, filter: 'hue-rotate(135deg) saturate(2)', label: 'Blue yellow sail' },
    { id: 's22-4', x: 85, y: 54, rx: 8, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Right sailboat' },
    { id: 's22-5', x: 25, y: 22, rx: 10, ry: 8, filter: 'hue-rotate(120deg) saturate(1.9)', label: 'Harbour village roofs' },
    { id: 's22-6', x: 44, y: 44, rx: 6, ry: 7, filter: 'hue-rotate(180deg) saturate(2)', label: 'Tug smoke stack' },
    { id: 's22-7', x: 56, y: 74, rx: 10, ry: 8, filter: 'hue-rotate(145deg) saturate(2)', label: 'Tug hull tires' },
  ],
  // 23: scene2_kitten_easel
  [
    { id: 's23-1', x: 44, y: 50, rx: 12, ry: 11, filter: 'hue-rotate(160deg) saturate(2)', label: 'Painted rainbow' },
    { id: 's23-2', x: 78, y: 56, rx: 10, ry: 12, filter: 'hue-rotate(190deg) saturate(1.8)', label: 'Kitten fur' },
    { id: 's23-3', x: 63, y: 88, rx: 10, ry: 7, filter: 'hue-rotate(135deg) saturate(2)', label: 'Paint palette' },
    { id: 's23-4', x: 13, y: 82, rx: 9, ry: 10, filter: 'hue-rotate(210deg) saturate(2)', label: 'Brush jar' },
    { id: 's23-5', x: 68, y: 13, rx: 9, ry: 8, filter: 'hue-rotate(120deg) saturate(2)', label: 'Wall rainbow frame' },
    { id: 's23-6', x: 85, y: 20, rx: 9, ry: 11, filter: 'hue-rotate(175deg) saturate(1.9)', label: 'Pink window curtain' },
    { id: 's23-7', x: 75, y: 79, rx: 9, ry: 8, filter: 'hue-rotate(145deg) saturate(1.9)', label: 'Wooden stool' },
  ],
  // 24: scene2_dino_valley
  [
    { id: 's24-1', x: 52, y: 42, rx: 11, ry: 10, filter: 'hue-rotate(165deg) saturate(2)', label: 'Baby dino head' },
    { id: 's24-2', x: 20, y: 76, rx: 10, ry: 9, filter: 'hue-rotate(195deg) saturate(2)', label: 'Curved dino tail' },
    { id: 's24-3', x: 42, y: 35, rx: 8, ry: 9, filter: 'hue-rotate(130deg) saturate(2)', label: 'Spiky back crest' },
    { id: 's24-4', x: 18, y: 18, rx: 11, ry: 10, filter: 'hue-rotate(210deg) saturate(1.9)', label: 'Top fern leaves' },
    { id: 's24-5', x: 84, y: 78, rx: 10, ry: 10, filter: 'hue-rotate(140deg) saturate(2)', label: 'Jungle corner fern' },
    { id: 's24-6', x: 48, y: 18, rx: 11, ry: 9, filter: 'hue-rotate(180deg) saturate(1.9)', label: 'Golden sunbeams' },
    { id: 's24-7', x: 16, y: 58, rx: 9, ry: 10, filter: 'hue-rotate(115deg) saturate(1.9)', label: 'Valley mossy rock' },
  ],
  // 25: scene2_duckling_pond
  [
    { id: 's25-1', x: 70, y: 40, rx: 10, ry: 11, filter: 'hue-rotate(175deg) saturate(2)', label: 'Mother duck head' },
    { id: 's25-2', x: 54, y: 67, rx: 7, ry: 8, filter: 'hue-rotate(145deg) saturate(2)', label: 'First duckling' },
    { id: 's25-3', x: 42, y: 67, rx: 7, ry: 8, filter: 'hue-rotate(205deg) saturate(2)', label: 'Middle duckling' },
    { id: 's25-4', x: 28, y: 67, rx: 7, ry: 8, filter: 'hue-rotate(120deg) saturate(2)', label: 'Last duckling' },
    { id: 's25-5', x: 13, y: 48, rx: 8, ry: 7, filter: 'hue-rotate(160deg) saturate(2)', label: 'Pink pond lotus' },
    { id: 's25-6', x: 32, y: 85, rx: 11, ry: 7, filter: 'hue-rotate(190deg) saturate(2)', label: 'Green lily pad' },
    { id: 's25-7', x: 48, y: 18, rx: 12, ry: 9, filter: 'hue-rotate(135deg) saturate(1.9)', label: 'Distant pond trees' },
  ],
  // 26: scene2_bee_sunflower
  [
    { id: 's26-1', x: 44, y: 44, rx: 10, ry: 10, filter: 'hue-rotate(170deg) saturate(2)', label: 'Fuzzy honeybee' },
    { id: 's26-2', x: 76, y: 36, rx: 12, ry: 14, filter: 'hue-rotate(140deg) saturate(2)', label: 'Tall right sunflower' },
    { id: 's26-3', x: 21, y: 61, rx: 12, ry: 14, filter: 'hue-rotate(200deg) saturate(2)', label: 'Left sunflower' },
    { id: 's26-4', x: 76, y: 82, rx: 12, ry: 12, filter: 'hue-rotate(120deg) saturate(2)', label: 'Bottom sunflower' },
    { id: 's26-5', x: 36, y: 33, rx: 8, ry: 8, filter: 'hue-rotate(220deg) saturate(2)', label: 'Bee wings' },
    { id: 's26-6', x: 45, y: 16, rx: 11, ry: 9, filter: 'hue-rotate(155deg) saturate(2)', label: 'Sunny sky cloud' },
    { id: 's26-7', x: 38, y: 85, rx: 9, ry: 9, filter: 'hue-rotate(185deg) saturate(2)', label: 'Small field bloom' },
  ],
  // 27: scene2_owl_moon
  [
    { id: 's27-1', x: 24, y: 25, rx: 10, ry: 11, filter: 'hue-rotate(165deg) saturate(2)', label: 'Crescent moon' },
    { id: 's27-2', x: 51, y: 48, rx: 10, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Owl eyebrows' },
    { id: 's27-3', x: 52, y: 66, rx: 10, ry: 10, filter: 'hue-rotate(135deg) saturate(1.9)', label: 'Owl chest feathers' },
    { id: 's27-4', x: 46, y: 45, rx: 7, ry: 7, filter: 'hue-rotate(115deg) saturate(2)', label: 'Owl left eye' },
    { id: 's27-5', x: 82, y: 22, rx: 11, ry: 11, filter: 'hue-rotate(155deg) saturate(2)', label: 'Night oak leaves' },
    { id: 's27-6', x: 18, y: 86, rx: 12, ry: 8, filter: 'hue-rotate(215deg) saturate(1.9)', label: 'Mossy oak branch' },
    { id: 's27-7', x: 56, y: 14, rx: 10, ry: 8, filter: 'hue-rotate(180deg) saturate(2)', label: 'Midnight stars' },
  ],
  // 28: scene2_dolphin_wave
  [
    { id: 's28-1', x: 56, y: 42, rx: 11, ry: 10, filter: 'hue-rotate(165deg) saturate(2)', label: 'Dolphin snout' },
    { id: 's28-2', x: 36, y: 24, rx: 10, ry: 10, filter: 'hue-rotate(195deg) saturate(2)', label: 'Ocean wave crest' },
    { id: 's28-3', x: 72, y: 62, rx: 11, ry: 10, filter: 'hue-rotate(130deg) saturate(2)', label: 'Sunrise horizon' },
    { id: 's28-4', x: 41, y: 38, rx: 9, ry: 8, filter: 'hue-rotate(215deg) saturate(2)', label: 'Dolphin fin' },
    { id: 's28-5', x: 26, y: 75, rx: 10, ry: 9, filter: 'hue-rotate(120deg) saturate(2)', label: 'Dolphin tail splash' },
    { id: 's28-6', x: 18, y: 52, rx: 10, ry: 11, filter: 'hue-rotate(155deg) saturate(2)', label: 'Left foaming wave' },
    { id: 's28-7', x: 82, y: 84, rx: 11, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Golden sea ripples' },
  ],
  // 29: scene2_circus_tent
  [
    { id: 's29-1', x: 53, y: 11, rx: 9, ry: 8, filter: 'hue-rotate(175deg) saturate(2)', label: 'Top circus flag' },
    { id: 's29-2', x: 51, y: 78, rx: 10, ry: 13, filter: 'hue-rotate(195deg) saturate(2)', label: 'Red tent curtain' },
    { id: 's29-3', x: 24, y: 27, rx: 11, ry: 8, filter: 'hue-rotate(135deg) saturate(2)', label: 'Left pennant flags' },
    { id: 's29-4', x: 78, y: 27, rx: 11, ry: 8, filter: 'hue-rotate(215deg) saturate(2)', label: 'Right pennant flags' },
    { id: 's29-5', x: 35, y: 55, rx: 9, ry: 12, filter: 'hue-rotate(120deg) saturate(2)', label: 'Yellow tent stripe' },
    { id: 's29-6', x: 60, y: 55, rx: 9, ry: 12, filter: 'hue-rotate(155deg) saturate(2)', label: 'Blue tent stripe' },
    { id: 's29-7', x: 20, y: 62, rx: 9, ry: 10, filter: 'hue-rotate(180deg) saturate(2)', label: 'Circus lights' },
  ],
  // 35: scene3_spot_music_stage
  [
    { id: 's35-1', x: 20, y: 68, rx: 9, ry: 14, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Acoustic guitar' },
    { id: 's35-2', x: 27, y: 45, rx: 10, ry: 10, filter: 'hue-rotate(135deg) saturate(2)', label: 'Brass tambourine' },
    { id: 's35-3', x: 62, y: 46, rx: 13, ry: 13, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Stage piano' },
    { id: 's35-4', x: 74, y: 72, rx: 11, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Stage drum' },
    { id: 's35-5', x: 25, y: 18, rx: 8, ry: 8, filter: 'hue-rotate(215deg) saturate(2)', label: 'Star banner' },
    { id: 's35-6', x: 45, y: 10, rx: 12, ry: 7, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Stage arch' },
    { id: 's35-7', x: 88, y: 28, rx: 8, ry: 10, filter: 'hue-rotate(180deg) saturate(2)', label: 'Party balloon' },
  ],
  // 36: scene3_spot_arctic_walrus
  [
    { id: 's36-1', x: 26, y: 46, rx: 14, ry: 13, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Friendly walrus' },
    { id: 's36-2', x: 74, y: 36, rx: 14, ry: 13, filter: 'hue-rotate(135deg) saturate(2)', label: 'Snow igloo' },
    { id: 's36-3', x: 26, y: 80, rx: 14, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Front striped sled' },
    { id: 's36-4', x: 53, y: 62, rx: 9, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Middle penguin' },
    { id: 's36-5', x: 76, y: 72, rx: 9, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Front penguin' },
    { id: 's36-6', x: 88, y: 54, rx: 8, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Right penguin' },
    { id: 's36-7', x: 50, y: 10, rx: 14, ry: 8, filter: 'hue-rotate(180deg) saturate(2)', label: 'Aurora sky' },
  ],
  // 37: scene3_spot_mountain_camp
  [
    { id: 's37-1', x: 35, y: 52, rx: 15, ry: 15, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Striped tent' },
    { id: 's37-2', x: 17, y: 71, rx: 10, ry: 13, filter: 'hue-rotate(135deg) saturate(2)', label: 'Red backpack' },
    { id: 's37-3', x: 59, y: 77, rx: 10, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Campfire flame' },
    { id: 's37-4', x: 84, y: 56, rx: 10, ry: 11, filter: 'hue-rotate(120deg) saturate(2)', label: 'Smiling raccoon' },
    { id: 's37-5', x: 65, y: 28, rx: 10, ry: 14, filter: 'hue-rotate(215deg) saturate(2)', label: 'Pine tree' },
    { id: 's37-6', x: 20, y: 10, rx: 10, ry: 7, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Left cloud' },
    { id: 's37-7', x: 25, y: 82, rx: 8, ry: 6, filter: 'hue-rotate(180deg) saturate(2)', label: 'Rolled sleeping mat' },
  ],
  // 38: scene3_spot_koala_carnival
  [
    { id: 's38-1', x: 20, y: 60, rx: 11, ry: 11, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Koala bear' },
    { id: 's38-2', x: 48, y: 38, rx: 12, ry: 12, filter: 'hue-rotate(135deg) saturate(2)', label: 'Garden windmill' },
    { id: 's38-3', x: 78, y: 64, rx: 11, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Park scooter' },
    { id: 's38-4', x: 20, y: 24, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Sky balloon' },
    { id: 's38-5', x: 48, y: 76, rx: 10, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Gold trophy' },
    { id: 's38-6', x: 76, y: 30, rx: 10, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Orange pumpkin' },
    { id: 's38-7', x: 82, y: 86, rx: 8, ry: 8, filter: 'hue-rotate(180deg) saturate(2)', label: 'Milk bottle' },
  ],
  // 39: scene3_spot_coral_expedition
  [
    { id: 's39-1', x: 24, y: 42, rx: 13, ry: 13, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Yellow submarine' },
    { id: 's39-2', x: 74, y: 26, rx: 12, ry: 12, filter: 'hue-rotate(135deg) saturate(2)', label: 'Blue whale' },
    { id: 's39-3', x: 18, y: 78, rx: 10, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Coral seahorse' },
    { id: 's39-4', x: 50, y: 80, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Beach crab' },
    { id: 's39-5', x: 52, y: 48, rx: 9, ry: 9, filter: 'hue-rotate(215deg) saturate(2)', label: 'Striped clownfish' },
    { id: 's39-6', x: 82, y: 58, rx: 10, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Sea turtle' },
    { id: 's39-7', x: 82, y: 84, rx: 9, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Brass compass' },
  ],
  // 40: scene3_spot_orchestra_meadow
  [
    { id: 's40-1', x: 20, y: 58, rx: 11, ry: 11, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Wooden violin' },
    { id: 's40-2', x: 48, y: 36, rx: 11, ry: 11, filter: 'hue-rotate(135deg) saturate(2)', label: 'Golden trumpet' },
    { id: 's40-3', x: 78, y: 56, rx: 11, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Acoustic guitar' },
    { id: 's40-4', x: 48, y: 76, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Parade drum' },
    { id: 's40-5', x: 20, y: 24, rx: 10, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Pink flamingo' },
    { id: 's40-6', x: 80, y: 84, rx: 9, ry: 9, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Little hedgehog' },
    { id: 's40-7', x: 76, y: 24, rx: 9, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Artist brush' },
  ],
  // 41: scene3_spot_fruit_fiesta
  [
    { id: 's41-1', x: 22, y: 56, rx: 11, ry: 11, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Sunny pineapple' },
    { id: 's41-2', x: 50, y: 46, rx: 10, ry: 10, filter: 'hue-rotate(135deg) saturate(2)', label: 'Green avocado' },
    { id: 's41-3', x: 78, y: 58, rx: 11, ry: 11, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Golden croissant' },
    { id: 's41-4', x: 22, y: 84, rx: 9, ry: 9, filter: 'hue-rotate(120deg) saturate(2)', label: 'Purple plum' },
    { id: 's41-5', x: 50, y: 80, rx: 10, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Red strawberry' },
    { id: 's41-6', x: 80, y: 84, rx: 10, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Watermelon slice' },
    { id: 's41-7', x: 26, y: 24, rx: 9, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Buzzing honeybee' },
  ],
  // 42: scene3_spot_night_observatory
  [
    { id: 's42-1', x: 24, y: 54, rx: 12, ry: 12, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Brass telescope' },
    { id: 's42-2', x: 52, y: 74, rx: 10, ry: 10, filter: 'hue-rotate(135deg) saturate(2)', label: 'Camp lantern' },
    { id: 's42-3', x: 78, y: 58, rx: 12, ry: 12, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Explorer tent' },
    { id: 's42-4', x: 22, y: 22, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Night owl' },
    { id: 's42-5', x: 54, y: 28, rx: 10, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Space rocket' },
    { id: 's42-6', x: 22, y: 84, rx: 10, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Trail backpack' },
    { id: 's42-7', x: 82, y: 84, rx: 9, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Red magnet' },
  ],
  // 43: scene3_spot_autumn_woodland
  [
    { id: 's43-1', x: 22, y: 54, rx: 12, ry: 12, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Woodland deer' },
    { id: 's43-2', x: 52, y: 46, rx: 11, ry: 11, filter: 'hue-rotate(135deg) saturate(2)', label: 'Acorn squirrel' },
    { id: 's43-3', x: 80, y: 82, rx: 10, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Oak acorn' },
    { id: 's43-4', x: 52, y: 80, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Harvest pumpkin' },
    { id: 's43-5', x: 20, y: 82, rx: 10, ry: 10, filter: 'hue-rotate(215deg) saturate(2)', label: 'Spotted mushroom' },
    { id: 's43-6', x: 78, y: 52, rx: 11, ry: 11, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Red forest fox' },
    { id: 's43-7', x: 26, y: 22, rx: 9, ry: 9, filter: 'hue-rotate(180deg) saturate(2)', label: 'Forest songbird' },
  ],
  // 44: scene3_spot_castle_courtyard
  [
    { id: 's44-1', x: 24, y: 46, rx: 13, ry: 13, filter: 'hue-rotate(165deg) saturate(1.9)', label: 'Royal castle' },
    { id: 's44-2', x: 52, y: 78, rx: 10, ry: 10, filter: 'hue-rotate(135deg) saturate(2)', label: 'Golden key' },
    { id: 's44-3', x: 78, y: 34, rx: 10, ry: 10, filter: 'hue-rotate(195deg) saturate(1.9)', label: 'Castle clock' },
    { id: 's44-4', x: 52, y: 28, rx: 10, ry: 10, filter: 'hue-rotate(120deg) saturate(2)', label: 'Gem crown' },
    { id: 's44-5', x: 78, y: 66, rx: 11, ry: 11, filter: 'hue-rotate(215deg) saturate(2)', label: 'Cool skateboard' },
    { id: 's44-6', x: 20, y: 82, rx: 10, ry: 10, filter: 'hue-rotate(150deg) saturate(1.9)', label: 'Storybook' },
    { id: 's44-7', x: 80, y: 86, rx: 10, ry: 10, filter: 'hue-rotate(180deg) saturate(2)', label: 'Friendly dino' },
  ],
];

// 3. Mazes — 45 distinct player/goal pairs & palettes + verified BFS-solvable grid builder
export function generateMazeGrid(level: DifficultyLevel, variantSeed: number): number[][] {
  const size = level === 'basic' ? 5 : level === 'intermediate' ? 7 : 9;
  const grid: number[][] = Array.from({ length: size }, () => Array(size).fill(1));

  let rng = (variantSeed * 9301 + size * 497 + 1237) % 233280;
  const nextRand = () => {
    rng = (rng * 9301 + 49297) % 233280;
    return rng / 233280;
  };

  const dirs = [
    [-2, 0],
    [2, 0],
    [0, -2],
    [0, 2],
  ];

  const carve = (r: number, c: number) => {
    grid[r][c] = 0;
    const order = [...dirs].sort(() => nextRand() - 0.5);
    for (const [dr, dc] of order) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr][nc] === 1) {
        grid[r + dr / 2][c + dc / 2] = 0;
        carve(nr, nc);
      }
    }
  };

  carve(0, 0);
  grid[0][0] = 0;
  grid[size - 1][size - 1] = 0;

  if (variantSeed % 3 === 1 && size >= 5) {
    grid[2][1] = 0;
  } else if (variantSeed % 3 === 2 && size >= 7) {
    grid[2][3] = 0;
    grid[4][3] = 0;
  }

  return grid;
}

export const MAZE_ACTOR_PAIRS: {
  player: string;
  goal: string;
  bg: string;
  wall: string;
  wallShade: string;
}[] = [
  // Basic 0..9
  { player: 'butterfly', goal: 'sun', bg: '#ECFDF5', wall: '#34D399', wallShade: '#059669' },
  { player: 'frog', goal: 'umbrella', bg: '#EFF6FF', wall: '#60A5FA', wallShade: '#2563EB' },
  { player: 'dog', goal: 'teddy', bg: '#FEFCE8', wall: '#FBBF24', wallShade: '#D97706' },
  { player: 'rabbit', goal: 'carrot', bg: '#F0FDF4', wall: '#4ADE80', wallShade: '#16A34A' },
  { player: 'bee', goal: 'flower', bg: '#FFFBEB', wall: '#F59E0B', wallShade: '#B45309' },
  { player: 'cat', goal: 'cake', bg: '#FFF1F2', wall: '#FB7185', wallShade: '#E11D48' },
  { player: 'duck', goal: 'boat', bg: '#ECFEFF', wall: '#22D3EE', wallShade: '#0891B2' },
  { player: 'panda', goal: 'tree', bg: '#F0FDF4', wall: '#4ADE80', wallShade: '#15803D' },
  { player: 'ladybug', goal: 'mushroom', bg: '#FEF2F2', wall: '#F87171', wallShade: '#DC2626' },
  { player: 'bear', goal: 'apple', bg: '#FFF7ED', wall: '#FB923C', wallShade: '#C2410C' },

  // Intermediate 10..19
  { player: 'rocket', goal: 'moon', bg: '#EEF2FF', wall: '#818CF8', wallShade: '#4F46E5' },
  { player: 'clownfish', goal: 'sailboat', bg: '#ECFEFF', wall: '#06B6D4', wallShade: '#0E7490' },
  { player: 'fox', goal: 'book', bg: '#FFF7ED', wall: '#F97316', wallShade: '#C2410C' },
  { player: 'penguin', goal: 'snowman', bg: '#F0F9FF', wall: '#38BDF8', wallShade: '#0284C7' },
  { player: 'dolphin', goal: 'octopus', bg: '#E0F2FE', wall: '#0EA5E9', wallShade: '#0369A1' },
  { player: 'giraffe', goal: 'banana', bg: '#FEFCE8', wall: '#EAB308', wallShade: '#A16207' },
  { player: 'owl', goal: 'star', bg: '#EEF2FF', wall: '#6366F1', wallShade: '#4338CA' },
  { player: 'turtle', goal: 'watermelon', bg: '#ECFDF5', wall: '#10B981', wallShade: '#047857' },
  { player: 'snail', goal: 'strawberry', bg: '#FFF1F2', wall: '#F43F5E', wallShade: '#BE123C' },
  { player: 'bicycle', goal: 'kite', bg: '#F0FDF4', wall: '#22C55E', wallShade: '#15803D' },
  { player: 'koala', goal: 'windmill', bg: '#F0FDF4', wall: '#34D399', wallShade: '#059669' },
  { player: 'whale', goal: 'submarine', bg: '#E0F2FE', wall: '#0EA5E9', wallShade: '#0369A1' },
  { player: 'squirrel', goal: 'acorn', bg: '#FFFBEB', wall: '#F59E0B', wallShade: '#B45309' },
  { player: 'crab', goal: 'seahorse', bg: '#FFF1F2', wall: '#FB7185', wallShade: '#E11D48' },
  { player: 'hedgehog', goal: 'pumpkin', bg: '#FFF7ED', wall: '#FB923C', wallShade: '#C2410C' },

  // Difficult 25..44
  { player: 'dinosaur', goal: 'castle', bg: '#ECFDF5', wall: '#10B981', wallShade: '#047857' },
  { player: 'train', goal: 'cupcake', bg: '#FFF1F2', wall: '#FB7185', wallShade: '#E11D48' },
  { player: 'helicopter', goal: 'rainbow', bg: '#EFF6FF', wall: '#3B82F6', wallShade: '#1D4ED8' },
  { player: 'lion', goal: 'crown', bg: '#FEFCE8', wall: '#F59E0B', wallShade: '#B45309' },
  { player: 'fire_truck', goal: 'drum', bg: '#FEF2F2', wall: '#EF4444', wallShade: '#B91C1C' },
  { player: 'zebra', goal: 'orange', bg: '#F8FAFC', wall: '#64748B', wallShade: '#334155' },
  { player: 'elephant', goal: 'grapes', bg: '#F5F3FF', wall: '#8B5CF6', wallShade: '#6D28D9' },
  { player: 'bird', goal: 'cherry', bg: '#FFF1F2', wall: '#EC4899', wallShade: '#BE185D' },
  { player: 'airplane', goal: 'balloon', bg: '#E0F2FE', wall: '#38BDF8', wallShade: '#0369A1' },
  { player: 'cow', goal: 'pear', bg: '#F0FDF4', wall: '#4ADE80', wallShade: '#15803D' },
  { player: 'deer', goal: 'tent', bg: '#ECFDF5', wall: '#34D399', wallShade: '#059669' },
  { player: 'flamingo', goal: 'pineapple', bg: '#FFF1F2', wall: '#F43F5E', wallShade: '#BE123C' },
  { player: 'scooter', goal: 'trophy', bg: '#EFF6FF', wall: '#60A5FA', wallShade: '#2563EB' },
  { player: 'skateboard', goal: 'backpack', bg: '#FEFCE8', wall: '#EAB308', wallShade: '#A16207' },
  { player: 'tractor', goal: 'plum', bg: '#F0FDF4', wall: '#22C55E', wallShade: '#15803D' },
  { player: 'trumpet', goal: 'violin', bg: '#FFFBEB', wall: '#F59E0B', wallShade: '#B45309' },
  { player: 'compass', goal: 'telescope', bg: '#EEF2FF', wall: '#6366F1', wallShade: '#4338CA' },
  { player: 'lantern', goal: 'key', bg: '#FFF7ED', wall: '#F97316', wallShade: '#C2410C' },
  { player: 'magnet', goal: 'clock', bg: '#FEF2F2', wall: '#F87171', wallShade: '#DC2626' },
  { player: 'paintbrush', goal: 'croissant', bg: '#F5F3FF', wall: '#A855F7', wallShade: '#7E22CE' },
];

// 4. Riddles — 90 completely distinct riddles across 45 packs (2 per pack, 90 unique answers!)
export interface RiddleItem {
  id: string;
  question: string;
  hintText: string;
  hintIllustration: string;
  choices: { label: string; illustration: string }[];
  answer: string;
  funFact: string;
}

const RIDDLE_BANK: RiddleItem[] = [
  // Pack 0 (Basic 1)
  {
    id: 'rb-01',
    question: 'I shine bright and warm high in the daytime sky. What am I?',
    hintText: 'Look up on a bright summer morning!',
    hintIllustration: 'sun',
    choices: [
      { label: 'Sun', illustration: 'sun' },
      { label: 'Moon', illustration: 'moon' },
      { label: 'Umbrella', illustration: 'umbrella' },
      { label: 'Train', illustration: 'train' },
    ],
    answer: 'Sun',
    funFact: 'Sunlight helps green plants and trees grow tall!',
  },
  {
    id: 'rb-02',
    question: 'I hop from lily pad to lily pad and say ribbit! What am I?',
    hintText: 'I love green ponds and rainy puddles!',
    hintIllustration: 'frog',
    choices: [
      { label: 'Cow', illustration: 'cow' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Car', illustration: 'car' },
      { label: 'Apple', illustration: 'apple' },
    ],
    answer: 'Frog',
    funFact: 'Frogs have super stretchy tongues to catch flies!',
  },
  // Pack 1 (Basic 2)
  {
    id: 'rb-03',
    question: 'I moo on the farm and give fresh milk for breakfast. What am I?',
    hintText: 'I have black and white spots!',
    hintIllustration: 'cow',
    choices: [
      { label: 'Cow', illustration: 'cow' },
      { label: 'Lion', illustration: 'lion' },
      { label: 'Rocket', illustration: 'rocket' },
      { label: 'Duck', illustration: 'duck' },
    ],
    answer: 'Cow',
    funFact: 'Cows spend hours happily munching fresh meadow grass!',
  },
  {
    id: 'rb-04',
    question: 'I have a curly yellow peel and monkeys love to eat me. What am I?',
    hintText: 'Peel me slowly before taking a bite!',
    hintIllustration: 'banana',
    choices: [
      { label: 'Banana', illustration: 'banana' },
      { label: 'Book', illustration: 'book' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Bus', illustration: 'bus' },
    ],
    answer: 'Banana',
    funFact: 'Bananas grow in big hanging bunches on sunny trees!',
  },
  // Pack 2 (Basic 3)
  {
    id: 'rb-05',
    question: 'I purr softly in your lap and chase string toys. What am I?',
    hintText: 'I say meow when it is dinner time!',
    hintIllustration: 'cat',
    choices: [
      { label: 'Cat', illustration: 'cat' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Apple', illustration: 'apple' },
      { label: 'Boat', illustration: 'boat' },
    ],
    answer: 'Cat',
    funFact: 'Cats use their long whiskers to feel spaces around them!',
  },
  {
    id: 'rb-06',
    question: 'I wag my tail fast and bark happily when you come home. What am I?',
    hintText: 'I love playing fetch with a red ball!',
    hintIllustration: 'dog',
    choices: [
      { label: 'Owl', illustration: 'owl' },
      { label: 'Dog', illustration: 'dog' },
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Cake', illustration: 'cake' },
    ],
    answer: 'Dog',
    funFact: 'A happy puppy can smell treats from across the room!',
  },
  // Pack 3 (Basic 4)
  {
    id: 'rb-07',
    question: 'I am crunchy, round, and red, and grow on orchard trees. What am I?',
    hintText: 'I taste sweet in pies and juice boxes!',
    hintIllustration: 'apple',
    choices: [
      { label: 'Apple', illustration: 'apple' },
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Bus', illustration: 'bus' },
      { label: 'Duck', illustration: 'duck' },
    ],
    answer: 'Apple',
    funFact: 'Apples float on water because a quarter of them is air!',
  },
  {
    id: 'rb-08',
    question: 'I waddle beside the pond and quack in yellow feathers. What am I?',
    hintText: 'My webbed feet help me paddle fast!',
    hintIllustration: 'duck',
    choices: [
      { label: 'Bear', illustration: 'bear' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Car', illustration: 'car' },
      { label: 'Banana', illustration: 'banana' },
    ],
    answer: 'Duck',
    funFact: 'Duck feathers stay dry because of a natural waterproof oil!',
  },
  // Pack 4 (Basic 5)
  {
    id: 'rb-09',
    question: 'Hold me over your head so raindrops bounce right off. What am I?',
    hintText: 'Open me on gray rainy mornings!',
    hintIllustration: 'umbrella',
    choices: [
      { label: 'Cake', illustration: 'cake' },
      { label: 'Umbrella', illustration: 'umbrella' },
      { label: 'Lion', illustration: 'lion' },
      { label: 'Apple', illustration: 'apple' },
    ],
    answer: 'Umbrella',
    funFact: 'Bright umbrellas keep you cosy and easy to spot on walks!',
  },
  {
    id: 'rb-10',
    question: 'I have candles on top and frosting for birthday wishes. What am I?',
    hintText: 'Everyone sings before blowing out my candles!',
    hintIllustration: 'cake',
    choices: [
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Cake', illustration: 'cake' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Bicycle', illustration: 'bicycle' },
    ],
    answer: 'Cake',
    funFact: 'Warm vanilla and berry cupcakes are tiny cakes for one!',
  },
  // Pack 5 (Basic 6)
  {
    id: 'rb-11',
    question: 'I have long floppy ears and love nibbling orange carrots. What am I?',
    hintText: 'I bounce softly across clover grass!',
    hintIllustration: 'rabbit',
    choices: [
      { label: 'Rabbit', illustration: 'rabbit' },
      { label: 'Cow', illustration: 'cow' },
      { label: 'Train', illustration: 'train' },
      { label: 'Pear', illustration: 'pear' },
    ],
    answer: 'Rabbit',
    funFact: 'Happy rabbits sometimes jump and spin in the air!',
  },
  {
    id: 'rb-12',
    question: 'I am orange, pointy, and grow underground with leafy green tops. What am I?',
    hintText: 'Rabbits think I am the best crunch!',
    hintIllustration: 'carrot',
    choices: [
      { label: 'Grapes', illustration: 'grapes' },
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Drum', illustration: 'drum' },
    ],
    answer: 'Carrot',
    funFact: 'Carrots are roots that grow deep inside soft garden soil!',
  },
  // Pack 6 (Basic 7)
  {
    id: 'rb-13',
    question: 'I am gray and huge with big ears and a long swinging trunk. What am I?',
    hintText: 'I spray cool water like a fountain!',
    hintIllustration: 'elephant',
    choices: [
      { label: 'Elephant', illustration: 'elephant' },
      { label: 'Fox', illustration: 'fox' },
      { label: 'Donut', illustration: 'donut' },
      { label: 'Boat', illustration: 'boat' },
    ],
    answer: 'Elephant',
    funFact: 'An elephant uses its trunk to greet friends and pick fruit!',
  },
  {
    id: 'rb-14',
    question: 'I roar across the sunny savanna wearing a golden mane. What am I?',
    hintText: 'People call me the king of the jungle!',
    hintIllustration: 'lion',
    choices: [
      { label: 'Penguin', illustration: 'penguin' },
      { label: 'Lion', illustration: 'lion' },
      { label: 'Apple', illustration: 'apple' },
      { label: 'Bus', illustration: 'bus' },
    ],
    answer: 'Lion',
    funFact: 'A lion roar can be heard miles away across the savanna!',
  },
  // Pack 7 (Basic 8)
  {
    id: 'rb-15',
    question: 'I have four round wheels and take families for drives on the road. What am I?',
    hintText: 'Buckle up your seat belt inside me!',
    hintIllustration: 'car',
    choices: [
      { label: 'Car', illustration: 'car' },
      { label: 'Boat', illustration: 'boat' },
      { label: 'Owl', illustration: 'owl' },
      { label: 'Strawberry', illustration: 'strawberry' },
    ],
    answer: 'Car',
    funFact: 'Cars have headlights like bright eyes for driving at night!',
  },
  {
    id: 'rb-16',
    question: 'I carry dozens of kids to school along bright yellow roads. What am I?',
    hintText: 'Look for my flashing stop sign!',
    hintIllustration: 'bus',
    choices: [
      { label: 'Bicycle', illustration: 'bicycle' },
      { label: 'Bus', illustration: 'bus' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Star', illustration: 'star' },
    ],
    answer: 'Bus',
    funFact: 'School buses are painted bright yellow so everyone spots them fast!',
  },
  // Pack 8 (Basic 9)
  {
    id: 'rb-17',
    question: 'I am tiny, bright red with tiny dots, and wear a green leafy cap. What am I?',
    hintText: 'Sweet on cereal and sunny picnics!',
    hintIllustration: 'strawberry',
    choices: [
      { label: 'Strawberry', illustration: 'strawberry' },
      { label: 'Banana', illustration: 'banana' },
      { label: 'Train', illustration: 'train' },
      { label: 'Frog', illustration: 'frog' },
    ],
    answer: 'Strawberry',
    funFact: 'Strawberries are the only fruit with tiny seeds on the outside!',
  },
  {
    id: 'rb-18',
    question: 'I am striped green outside and bright pink juicy red inside. What am I?',
    hintText: 'Kids love slices of me on hot summer days!',
    hintIllustration: 'watermelon',
    choices: [
      { label: 'Orange', illustration: 'orange' },
      { label: 'Watermelon', illustration: 'watermelon' },
      { label: 'Dog', illustration: 'dog' },
      { label: 'Kite', illustration: 'kite' },
    ],
    answer: 'Watermelon',
    funFact: 'A big watermelon is more than ninety percent crisp cool water!',
  },
  // Pack 9 (Basic 10)
  {
    id: 'rb-19',
    question: 'I shine up in the night sky and twinkle alongside the moon. What am I?',
    hintText: 'Kids make wishes when they spot me!',
    hintIllustration: 'star',
    choices: [
      { label: 'Star', illustration: 'star' },
      { label: 'Tree', illustration: 'tree' },
      { label: 'Boat', illustration: 'boat' },
      { label: 'Carrot', illustration: 'carrot' },
    ],
    answer: 'Star',
    funFact: 'Our daytime sun is actually the closest star to Earth!',
  },
  {
    id: 'rb-20',
    question: 'Turn my paper pages to read magical stories before bedtime. What am I?',
    hintText: 'Libraries are full of me!',
    hintIllustration: 'book',
    choices: [
      { label: 'Drum', illustration: 'drum' },
      { label: 'Book', illustration: 'book' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Orange', illustration: 'orange' },
    ],
    answer: 'Book',
    funFact: 'Reading picture stories grows thousands of new words in your mind!',
  },

  // Intermediate Packs 10..19 (rb-21..rb-40)
  // Pack 10
  {
    id: 'rb-21',
    question: 'I begin life as a crawling caterpillar before growing colourful wings. What am I?',
    hintText: 'I love drinking sweet flower nectar!',
    hintIllustration: 'butterfly',
    choices: [
      { label: 'Butterfly', illustration: 'butterfly' },
      { label: 'Snail', illustration: 'snail' },
      { label: 'Fish', illustration: 'clownfish' },
      { label: 'Tree', illustration: 'tree' },
    ],
    answer: 'Butterfly',
    funFact: 'Butterflies taste flowers with sensors on their tiny feet!',
  },
  {
    id: 'rb-22',
    question: 'I buzz from flower to flower making golden honey back at the hive. What am I?',
    hintText: 'Look for my black and yellow stripes!',
    hintIllustration: 'bee',
    choices: [
      { label: 'Ladybug', illustration: 'ladybug' },
      { label: 'Bee', illustration: 'bee' },
      { label: 'Bird', illustration: 'bird' },
      { label: 'Rocket', illustration: 'rocket' },
    ],
    answer: 'Bee',
    funFact: 'Bees do a tiny figure-eight waggle dance to show friends where flowers are!',
  },
  // Pack 11
  {
    id: 'rb-23',
    question: 'I have orange and white stripes and hide safely inside sea anemones. What am I?',
    hintText: 'I blow tiny bubbles underwater!',
    hintIllustration: 'clownfish',
    choices: [
      { label: 'Clownfish', illustration: 'clownfish' },
      { label: 'Dolphin', illustration: 'dolphin' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Zebra', illustration: 'zebra' },
    ],
    answer: 'Clownfish',
    funFact: 'Clownfish live inside swaying sea anemones that protect them from big fish!',
  },
  {
    id: 'rb-24',
    question: 'I leap gracefully out of ocean waves and whistle to my pod friends. What am I?',
    hintText: 'I am a smart ocean mammal!',
    hintIllustration: 'dolphin',
    choices: [
      { label: 'Penguin', illustration: 'penguin' },
      { label: 'Dolphin', illustration: 'dolphin' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Boat', illustration: 'boat' },
    ],
    answer: 'Dolphin',
    funFact: 'Dolphins click and listen to echoes to find fish under the waves!',
  },
  // Pack 12
  {
    id: 'rb-25',
    question: 'You push my pedals with your feet to roll on two spinning wheels. What am I?',
    hintText: 'Always wear a helmet when riding me!',
    hintIllustration: 'bicycle',
    choices: [
      { label: 'Bicycle', illustration: 'bicycle' },
      { label: 'Bus', illustration: 'bus' },
      { label: 'Airplane', illustration: 'airplane' },
      { label: 'Snail', illustration: 'snail' },
    ],
    answer: 'Bicycle',
    funFact: 'Riding a bicycle is one of the cleanest, fastest ways to explore a park!',
  },
  {
    id: 'rb-26',
    question: 'I zoom straight into outer space with roaring flames behind me. What am I?',
    hintText: 'Count down 3, 2, 1 before I launch!',
    hintIllustration: 'rocket',
    choices: [
      { label: 'Train', illustration: 'train' },
      { label: 'Rocket', illustration: 'rocket' },
      { label: 'Kite', illustration: 'kite' },
      { label: 'Helicopter', illustration: 'helicopter' },
    ],
    answer: 'Rocket',
    funFact: 'Real rockets travel faster than sound to leave Earth behind!',
  },
  // Pack 13
  {
    id: 'rb-27',
    question: 'I wear a spotted golden coat and my super long neck reaches tall treetops. What am I?',
    hintText: 'I am the tallest animal walking on land!',
    hintIllustration: 'giraffe',
    choices: [
      { label: 'Giraffe', illustration: 'giraffe' },
      { label: 'Zebra', illustration: 'zebra' },
      { label: 'Elephant', illustration: 'elephant' },
      { label: 'Lion', illustration: 'lion' },
    ],
    answer: 'Giraffe',
    funFact: 'A giraffe has a long purple tongue to grab leafy acacia branches!',
  },
  {
    id: 'rb-28',
    question: 'I gallop across grasslands wearing a coat of black and white stripes. What am I?',
    hintText: 'I look like a striped savanna pony!',
    hintIllustration: 'zebra',
    choices: [
      { label: 'Cow', illustration: 'cow' },
      { label: 'Zebra', illustration: 'zebra' },
      { label: 'Panda', illustration: 'panda' },
      { label: 'Dog', illustration: 'dog' },
    ],
    answer: 'Zebra',
    funFact: 'Every zebra has a stripe pattern as unique as your fingerprint!',
  },
  // Pack 14
  {
    id: 'rb-29',
    question: 'I float gracefully across blue lakes and oceans with no wheels at all. What am I?',
    hintText: 'Hop aboard with oars or a motor!',
    hintIllustration: 'boat',
    choices: [
      { label: 'Boat', illustration: 'boat' },
      { label: 'Train', illustration: 'train' },
      { label: 'Car', illustration: 'car' },
      { label: 'Butterfly', illustration: 'butterfly' },
    ],
    answer: 'Boat',
    funFact: 'Boats glide smoothly over waves using paddles, motors, or wind!',
  },
  {
    id: 'rb-30',
    question: 'I chug along steel tracks pulling colourful carriages behind me. What am I?',
    hintText: 'Listen for my loud choo-choo whistle!',
    hintIllustration: 'train',
    choices: [
      { label: 'Airplane', illustration: 'airplane' },
      { label: 'Train', illustration: 'train' },
      { label: 'Fire Truck', illustration: 'fire_truck' },
      { label: 'Bicycle', illustration: 'bicycle' },
    ],
    answer: 'Train',
    funFact: 'Trains roll on two smooth metal rails across bridges and tunnels!',
  },
  // Pack 15
  {
    id: 'rb-31',
    question: 'I am round and bright orange, bursting with sweet vitamin C juice. What am I?',
    hintText: 'Peel my fragrant skin into juicy slices!',
    hintIllustration: 'orange',
    choices: [
      { label: 'Orange', illustration: 'orange' },
      { label: 'Pear', illustration: 'pear' },
      { label: 'Grapes', illustration: 'grapes' },
      { label: 'Sun', illustration: 'sun' },
    ],
    answer: 'Orange',
    funFact: 'Orange trees bloom with white flowers that smell sweet like springtime!',
  },
  {
    id: 'rb-32',
    question: 'We grow together in a purple bunch on sunny wooden vines. What are we?',
    hintText: 'Tiny round berries packed in clusters!',
    hintIllustration: 'grapes',
    choices: [
      { label: 'Cherry', illustration: 'cherry' },
      { label: 'Grapes', illustration: 'grapes' },
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Apple', illustration: 'apple' },
    ],
    answer: 'Grapes',
    funFact: 'Dried purple grapes turn into sweet chewy raisins!',
  },
  // Pack 16
  {
    id: 'rb-33',
    question: 'I am a cuddly stuffed toy with soft brown fur who hugs you at bedtime. What am I?',
    hintText: 'Kids often tuck me right beside their pillow!',
    hintIllustration: 'teddy',
    choices: [
      { label: 'Teddy', illustration: 'teddy' },
      { label: 'Fox', illustration: 'fox' },
      { label: 'Crown', illustration: 'crown' },
      { label: 'Book', illustration: 'book' },
    ],
    answer: 'Teddy',
    funFact: 'Teddy bears have been favourite storybook buddies for over a century!',
  },
  {
    id: 'rb-34',
    question: 'Hold onto my string in the breeze and watch my colourful tail dance high! What am I?',
    hintText: 'I love windy meadow hills!',
    hintIllustration: 'kite',
    choices: [
      { label: 'Umbrella', illustration: 'umbrella' },
      { label: 'Kite', illustration: 'kite' },
      { label: 'Airplane', illustration: 'airplane' },
      { label: 'Bird', illustration: 'bird' },
    ],
    answer: 'Kite',
    funFact: 'Warm moving wind pushes up underneath a kite to keep it flying!',
  },
  // Pack 17
  {
    id: 'rb-35',
    question: 'I wear a shiny red shell dotted with black spots and crawl on garden leaves. What am I?',
    hintText: 'Gardeners cheer when I visit their roses!',
    hintIllustration: 'ladybug',
    choices: [
      { label: 'Ladybug', illustration: 'ladybug' },
      { label: 'Bee', illustration: 'bee' },
      { label: 'Snail', illustration: 'snail' },
      { label: 'Strawberry', illustration: 'strawberry' },
    ],
    answer: 'Ladybug',
    funFact: 'Ladybugs tuck two thin clear wings neatly under their red shell!',
  },
  {
    id: 'rb-36',
    question: 'I glide super slowly leaving a silvery trail and carry my spiral house everywhere. What am I?',
    hintText: 'I peek out after gentle garden rain!',
    hintIllustration: 'snail',
    choices: [
      { label: 'Turtle', illustration: 'turtle' },
      { label: 'Snail', illustration: 'snail' },
      { label: 'Frog', illustration: 'frog' },
      { label: 'Mushroom', illustration: 'mushroom' },
    ],
    answer: 'Snail',
    funFact: 'A garden snail curls safely inside its spiral shell when sleepy!',
  },
  // Pack 18
  {
    id: 'rb-37',
    question: 'I swoop above the clouds with two wide wings carrying travellers far away. What am I?',
    hintText: 'Look up to see my white cloud trail!',
    hintIllustration: 'airplane',
    choices: [
      { label: 'Airplane', illustration: 'airplane' },
      { label: 'Helicopter', illustration: 'helicopter' },
      { label: 'Bird', illustration: 'bird' },
      { label: 'Boat', illustration: 'boat' },
    ],
    answer: 'Airplane',
    funFact: 'Curved wings lift airplanes cleanly up into the sky!',
  },
  {
    id: 'rb-38',
    question: 'I hover straight up in the air using a big spinning rotor blade on top. What am I?',
    hintText: 'I can land right on small rooftops!',
    hintIllustration: 'helicopter',
    choices: [
      { label: 'Rocket', illustration: 'rocket' },
      { label: 'Helicopter', illustration: 'helicopter' },
      { label: 'Train', illustration: 'train' },
      { label: 'Kite', illustration: 'kite' },
    ],
    answer: 'Helicopter',
    funFact: 'Spinning rotor blades let helicopters fly forwards, backwards, or hover!',
  },
  // Pack 19
  {
    id: 'rb-39',
    question: 'I wear a cute pink frosty swirl on top of a rainbow paper wrapper. What am I?',
    hintText: 'A party treat just the right size for one hand!',
    hintIllustration: 'cupcake',
    choices: [
      { label: 'Cupcake', illustration: 'cupcake' },
      { label: 'Donut', illustration: 'donut' },
      { label: 'Apple', illustration: 'apple' },
      { label: 'Mushroom', illustration: 'mushroom' },
    ],
    answer: 'Cupcake',
    funFact: 'Cupcakes bake super fast because they are baked in cosy little cups!',
  },
  {
    id: 'rb-40',
    question: 'I am a sweet round pastry ring covered in pink icing and rainbow sprinkles. What am I?',
    hintText: 'Peek right through the hole in my middle!',
    hintIllustration: 'donut',
    choices: [
      { label: 'Cake', illustration: 'cake' },
      { label: 'Donut', illustration: 'donut' },
      { label: 'Sun', illustration: 'sun' },
      { label: 'Orange', illustration: 'orange' },
    ],
    answer: 'Donut',
    funFact: 'Bakers dip warm donuts into sweet icing before topping with sprinkles!',
  },
  // Pack 20 (Interm 11)
  {
    id: 'rb-61',
    question: 'I cuddle eucalyptus branches in Australia with soft gray fur and big round ears. What am I?',
    hintText: 'I love peaceful naps high up in gum trees!',
    hintIllustration: 'koala',
    choices: [
      { label: 'Koala', illustration: 'koala' },
      { label: 'Panda', illustration: 'panda' },
      { label: 'Squirrel', illustration: 'squirrel' },
      { label: 'Bear', illustration: 'bear' },
    ],
    answer: 'Koala',
    funFact: 'Koalas munch fragrant eucalyptus leaves that also give them water!',
  },
  {
    id: 'rb-62',
    question: 'I curl into a tiny prickly ball when startled and snuffle under garden leaves. What am I?',
    hintText: 'My nose pokes gently out from cozy spines!',
    hintIllustration: 'hedgehog',
    choices: [
      { label: 'Squirrel', illustration: 'squirrel' },
      { label: 'Hedgehog', illustration: 'hedgehog' },
      { label: 'Rabbit', illustration: 'rabbit' },
      { label: 'Fox', illustration: 'fox' },
    ],
    answer: 'Hedgehog',
    funFact: 'Hedgehogs walk miles through gardens at night hunting crunchy beetles!',
  },
  // Pack 21 (Interm 12)
  {
    id: 'rb-63',
    question: 'I am the biggest animal on Earth and spout salty mist into the ocean sky. What am I?',
    hintText: 'I sing deep songs across blue oceans!',
    hintIllustration: 'whale',
    choices: [
      { label: 'Whale', illustration: 'whale' },
      { label: 'Dolphin', illustration: 'dolphin' },
      { label: 'Submarine', illustration: 'submarine' },
      { label: 'Crab', illustration: 'crab' },
    ],
    answer: 'Whale',
    funFact: 'A blue whale’s heart is nearly as big as a small bumper car!',
  },
  {
    id: 'rb-64',
    question: 'I scuttle sideways across sandy beaches waving two red pincer claws. What am I?',
    hintText: 'I carry a sturdy hard shell on my back!',
    hintIllustration: 'crab',
    choices: [
      { label: 'Turtle', illustration: 'turtle' },
      { label: 'Crab', illustration: 'crab' },
      { label: 'Seahorse', illustration: 'seahorse' },
      { label: 'Snail', illustration: 'snail' },
    ],
    answer: 'Crab',
    funFact: 'Crabs communicate by drumming or waving their claws on wet sand!',
  },
  // Pack 22 (Interm 13)
  {
    id: 'rb-65',
    question: 'I wear a spiky green leafy crown on top of my sweet golden diamond-patterned fruit. What am I?',
    hintText: 'Tropical fruit that tastes sunny and tangy!',
    hintIllustration: 'pineapple',
    choices: [
      { label: 'Pineapple', illustration: 'pineapple' },
      { label: 'Pumpkin', illustration: 'pumpkin' },
      { label: 'Crown', illustration: 'crown' },
      { label: 'Pear', illustration: 'pear' },
    ],
    answer: 'Pineapple',
    funFact: 'A pineapple actually grows as dozens of tiny berries joined together!',
  },
  {
    id: 'rb-66',
    question: 'I am a creamy green fruit hiding one big round brown pit right inside my middle. What am I?',
    hintText: 'Kids mash me onto warm morning toast!',
    hintIllustration: 'avocado',
    choices: [
      { label: 'Pear', illustration: 'pear' },
      { label: 'Avocado', illustration: 'avocado' },
      { label: 'Plum', illustration: 'plum' },
      { label: 'Watermelon', illustration: 'watermelon' },
    ],
    answer: 'Avocado',
    funFact: 'Avocados grow on warm evergreen trees and are full of healthy energy!',
  },
  // Pack 23 (Interm 14)
  {
    id: 'rb-67',
    question: 'I dash up oak trunks with a fluffy curved tail and tuck winter acorns away. What am I?',
    hintText: 'I leap gracefully from branch to branch!',
    hintIllustration: 'squirrel',
    choices: [
      { label: 'Squirrel', illustration: 'squirrel' },
      { label: 'Fox', illustration: 'fox' },
      { label: 'Koala', illustration: 'koala' },
      { label: 'Deer', illustration: 'deer' },
    ],
    answer: 'Squirrel',
    funFact: 'A squirrel’s bushy tail works like a parachute to help it balance!',
  },
  {
    id: 'rb-68',
    question: 'I wear a tiny bumpy woodland cap and drop from tall oak trees to grow new forests. What am I?',
    hintText: 'Squirrels bury me in autumn leaves!',
    hintIllustration: 'acorn',
    choices: [
      { label: 'Mushroom', illustration: 'mushroom' },
      { label: 'Acorn', illustration: 'acorn' },
      { label: 'Plum', illustration: 'plum' },
      { label: 'Carrot', illustration: 'carrot' },
    ],
    answer: 'Acorn',
    funFact: 'One tiny acorn holds everything needed to sprout a giant oak tree!',
  },
  // Pack 24 (Interm 15)
  {
    id: 'rb-69',
    question: 'I rumble across farm fields on huge knobby tires helping farmers plant and haul crops. What am I?',
    hintText: 'Look for my giant back wheels!',
    hintIllustration: 'tractor',
    choices: [
      { label: 'Tractor', illustration: 'tractor' },
      { label: 'Fire Truck', illustration: 'fire_truck' },
      { label: 'Train', illustration: 'train' },
      { label: 'Bus', illustration: 'bus' },
    ],
    answer: 'Tractor',
    funFact: 'Big wide tractor tires keep heavy machines from sinking into soft soil!',
  },
  {
    id: 'rb-70',
    question: 'My four wooden sails spin round and round whenever fresh breezes blow across tulip fields. What am I?',
    hintText: 'Look at my spinning blades atop a cozy tower!',
    hintIllustration: 'windmill',
    choices: [
      { label: 'Castle', illustration: 'castle' },
      { label: 'Windmill', illustration: 'windmill' },
      { label: 'Helicopter', illustration: 'helicopter' },
      { label: 'Kite', illustration: 'kite' },
    ],
    answer: 'Windmill',
    funFact: 'Windmills turn blowing wind power into helpful energy for farms!',
  },

  // Difficult Packs 25..44 (rb-41..rb-60 existing + rb-71..rb-90 new)
  // Pack 20
  {
    id: 'rb-41',
    question: 'I change shape from a thin glowing crescent to a bright white circle in the night sky. What am I?',
    hintText: 'Astronauts walked on my dusty craters!',
    hintIllustration: 'moon',
    choices: [
      { label: 'Moon', illustration: 'moon' },
      { label: 'Sun', illustration: 'sun' },
      { label: 'Star', illustration: 'star' },
      { label: 'Balloon', illustration: 'balloon' },
    ],
    answer: 'Moon',
    funFact: 'The moon reflects warm sunlight so it glows softly at night!',
  },
  {
    id: 'rb-42',
    question: 'I sleep inside cozy oak hollows by day and hoot wisely through the forest night. What am I?',
    hintText: 'I can swivel my head almost all the way around!',
    hintIllustration: 'owl',
    choices: [
      { label: 'Bird', illustration: 'bird' },
      { label: 'Owl', illustration: 'owl' },
      { label: 'Penguin', illustration: 'penguin' },
      { label: 'Fox', illustration: 'fox' },
    ],
    answer: 'Owl',
    funFact: 'Soft owl wing feathers let them fly through forests almost silently!',
  },
  // Pack 21
  {
    id: 'rb-43',
    question: 'I wear a black and white furry coat and happily crunch green bamboo stalks. What am I?',
    hintText: 'I live in misty green bamboo groves!',
    hintIllustration: 'panda',
    choices: [
      { label: 'Panda', illustration: 'panda' },
      { label: 'Bear', illustration: 'bear' },
      { label: 'Zebra', illustration: 'zebra' },
      { label: 'Cow', illustration: 'cow' },
    ],
    answer: 'Panda',
    funFact: 'Giant pandas spend half the day peacefully munching crunchy bamboo!',
  },
  {
    id: 'rb-44',
    question: 'I wear a shiny red orange coat with a white-tipped fluffy tail in the autumn woods. What am I?',
    hintText: 'I am clever, swift, and have pointy ears!',
    hintIllustration: 'fox',
    choices: [
      { label: 'Dog', illustration: 'dog' },
      { label: 'Fox', illustration: 'fox' },
      { label: 'Cat', illustration: 'cat' },
      { label: 'Lion', illustration: 'lion' },
    ],
    answer: 'Fox',
    funFact: 'A fox wraps its big fluffy tail around its nose like a warm blanket!',
  },
  // Pack 22
  {
    id: 'rb-45',
    question: 'I have eight bendy suction-cup arms and glide softly around deep coral caves. What am I?',
    hintText: 'I can change color to blend into sea rocks!',
    hintIllustration: 'octopus',
    choices: [
      { label: 'Octopus', illustration: 'octopus' },
      { label: 'Turtle', illustration: 'turtle' },
      { label: 'Clownfish', illustration: 'clownfish' },
      { label: 'Dolphin', illustration: 'dolphin' },
    ],
    answer: 'Octopus',
    funFact: 'An octopus has three hearts and super clever arms!',
  },
  {
    id: 'rb-46',
    question: 'I carry a strong green patterned shell across sunny beaches and ocean reefs. What am I?',
    hintText: 'My flippers steer me smoothly through turquoise water!',
    hintIllustration: 'turtle',
    choices: [
      { label: 'Frog', illustration: 'frog' },
      { label: 'Turtle', illustration: 'turtle' },
      { label: 'Snail', illustration: 'snail' },
      { label: 'Dinosaur', illustration: 'dinosaur' },
    ],
    answer: 'Turtle',
    funFact: 'Green sea turtles can glide across entire oceans to return home!',
  },
  // Pack 23
  {
    id: 'rb-47',
    question: 'I stand tall with stone towers and pointy flags in classic fairytale kingdoms. What am I?',
    hintText: 'Kings, queens, and dragons visit my gates!',
    hintIllustration: 'castle',
    choices: [
      { label: 'Castle', illustration: 'castle' },
      { label: 'Crown', illustration: 'crown' },
      { label: 'Tree', illustration: 'tree' },
      { label: 'Train', illustration: 'train' },
    ],
    answer: 'Castle',
    funFact: 'Old stone castles had drawbridges over deep moats for protection!',
  },
  {
    id: 'rb-48',
    question: 'I gleam with polished gold and jewel gems on top of a royal head. What am I?',
    hintText: 'Princes and queens wear me on special days!',
    hintIllustration: 'crown',
    choices: [
      { label: 'Star', illustration: 'star' },
      { label: 'Crown', illustration: 'crown' },
      { label: 'Cake', illustration: 'cake' },
      { label: 'Flower', illustration: 'flower' },
    ],
    answer: 'Crown',
    funFact: 'Crowns were traditionally crafted by goldsmiths for royal ceremonies!',
  },
  // Pack 24
  {
    id: 'rb-49',
    question: 'Strum my six wooden strings carefully to fill a room with sunny melodies. What am I?',
    hintText: 'A favourite instrument around campfires!',
    hintIllustration: 'guitar',
    choices: [
      { label: 'Guitar', illustration: 'guitar' },
      { label: 'Drum', illustration: 'drum' },
      { label: 'Book', illustration: 'book' },
      { label: 'Boat', illustration: 'boat' },
    ],
    answer: 'Guitar',
    funFact: 'Pressing different spots on guitar strings changes each musical note!',
  },
  {
    id: 'rb-50',
    question: 'Tap my tight top skin with two wooden sticks to keep a steady parade beat! What am I?',
    hintText: 'Boom, tap, rat-a-tat!',
    hintIllustration: 'drum',
    choices: [
      { label: 'Cake', illustration: 'cake' },
      { label: 'Drum', illustration: 'drum' },
      { label: 'Balloon', illustration: 'balloon' },
      { label: 'Cupcake', illustration: 'cupcake' },
    ],
    answer: 'Drum',
    funFact: 'Drums are one of the oldest musical instruments around the whole world!',
  },
  // Pack 25
  {
    id: 'rb-51',
    question: 'I wear a tuxedo of feathers and slide across snow, though I swim better than I fly. What am I?',
    hintText: 'I love icy Antarctic beaches!',
    hintIllustration: 'penguin',
    choices: [
      { label: 'Penguin', illustration: 'penguin' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Owl', illustration: 'owl' },
      { label: 'Snowman', illustration: 'snowman' },
    ],
    answer: 'Penguin',
    funFact: 'Emperor penguins huddle together in big circles to stay toasty warm!',
  },
  {
    id: 'rb-52',
    question: 'Stack three frosty snowballs, add a carrot nose and red scarf, and smile! What am I?',
    hintText: 'Kids build me on snowy winter afternoons!',
    hintIllustration: 'snowman',
    choices: [
      { label: 'Bear', illustration: 'bear' },
      { label: 'Snowman', illustration: 'snowman' },
      { label: 'Penguin', illustration: 'penguin' },
      { label: 'Tree', illustration: 'tree' },
    ],
    answer: 'Snowman',
    funFact: 'Fresh sticky snow packs easiest for rolling giant snowman snowballs!',
  },
  // Pack 26
  {
    id: 'rb-53',
    question: 'I appear in seven bright curved stripes whenever sunshine meets gentle rain. What am I?',
    hintText: 'Red, orange, yellow, green, blue, indigo, violet!',
    hintIllustration: 'rainbow',
    choices: [
      { label: 'Rainbow', illustration: 'rainbow' },
      { label: 'Umbrella', illustration: 'umbrella' },
      { label: 'Kite', illustration: 'kite' },
      { label: 'Flower', illustration: 'flower' },
    ],
    answer: 'Rainbow',
    funFact: 'Every tiny raindrop bends sunlight like a miniature glass prism!',
  },
  {
    id: 'rb-54',
    question: 'I wear a red polka-dot cap in shady forest clearings after gentle showers. What am I?',
    hintText: 'Fairytale hedgehogs love sitting under me!',
    hintIllustration: 'mushroom',
    choices: [
      { label: 'Flower', illustration: 'flower' },
      { label: 'Mushroom', illustration: 'mushroom' },
      { label: 'Apple', illustration: 'apple' },
      { label: 'Tree', illustration: 'tree' },
    ],
    answer: 'Mushroom',
    funFact: 'Mushrooms help recycle fallen forest leaves back into rich soil!',
  },
  // Pack 27
  {
    id: 'rb-55',
    question: 'I speed to emergencies with flashing red lights, a loud siren, and tall ladders. What am I?',
    hintText: 'Firefighters drive me quickly to help people!',
    hintIllustration: 'fire_truck',
    choices: [
      { label: 'Fire Truck', illustration: 'fire_truck' },
      { label: 'Bus', illustration: 'bus' },
      { label: 'Train', illustration: 'train' },
      { label: 'Car', illustration: 'car' },
    ],
    answer: 'Fire Truck',
    funFact: 'Fire trucks carry miles of strong hose and tall extending ladders!',
  },
  {
    id: 'rb-56',
    question: 'I lift people softly above treetops inside a wicker basket beneath a giant balloon. What am I?',
    hintText: 'Warm air inside keeps me floating calmly!',
    hintIllustration: 'balloon',
    choices: [
      { label: 'Helicopter', illustration: 'helicopter' },
      { label: 'Balloon', illustration: 'balloon' },
      { label: 'Rocket', illustration: 'rocket' },
      { label: 'Airplane', illustration: 'airplane' },
    ],
    answer: 'Balloon',
    funFact: 'Hot air rises upward above cool air, lifting balloons gently skyward!',
  },
  // Pack 28
  {
    id: 'rb-57',
    question: 'I lived millions of years ago with tiny arms, a strong green tail, and giant footprints. What am I?',
    hintText: 'Scientists study my fossils in museums!',
    hintIllustration: 'dinosaur',
    choices: [
      { label: 'Dinosaur', illustration: 'dinosaur' },
      { label: 'Turtle', illustration: 'turtle' },
      { label: 'Elephant', illustration: 'elephant' },
      { label: 'Frog', illustration: 'frog' },
    ],
    answer: 'Dinosaur',
    funFact: 'Some prehistoric dinosaurs grew as tall as a four-story building!',
  },
  {
    id: 'rb-58',
    question: 'I am bell-shaped, sweet, and juicy, turning golden-green on sunny orchard trees. What am I?',
    hintText: 'Wider at the bottom and slender at the stem!',
    hintIllustration: 'pear',
    choices: [
      { label: 'Apple', illustration: 'apple' },
      { label: 'Pear', illustration: 'pear' },
      { label: 'Banana', illustration: 'banana' },
      { label: 'Orange', illustration: 'orange' },
    ],
    answer: 'Pear',
    funFact: 'Pears ripen best after being gently picked from the orchard branch!',
  },
  // Pack 29
  {
    id: 'rb-59',
    question: 'We hang as a glossy red pair on a green stem and make great cupcake toppers. What are we?',
    hintText: 'Two small bright red berries joined together!',
    hintIllustration: 'cherry',
    choices: [
      { label: 'Cherry', illustration: 'cherry' },
      { label: 'Strawberry', illustration: 'strawberry' },
      { label: 'Grapes', illustration: 'grapes' },
      { label: 'Apple', illustration: 'apple' },
    ],
    answer: 'Cherry',
    funFact: 'Cherry trees blossom with clouds of pink petals every spring!',
  },
  {
    id: 'rb-60',
    question: 'Catch the ocean breeze in my tall white sails to glide across calm blue bays. What am I?',
    hintText: 'Wind pushes me silently without an engine!',
    hintIllustration: 'sailboat',
    choices: [
      { label: 'Boat', illustration: 'boat' },
      { label: 'Sailboat', illustration: 'sailboat' },
      { label: 'Kite', illustration: 'kite' },
      { label: 'Duck', illustration: 'duck' },
    ],
    answer: 'Sailboat',
    funFact: 'Sailors angle triangular sails to catch side breezes effortlessly!',
  },
  // Pack 35 (Diff 11)
  {
    id: 'rb-71',
    question: 'I dive deep beneath ocean waves with glowing round windows and a tall periscope. What am I?',
    hintText: 'Scientists explore coral trenches inside me!',
    hintIllustration: 'submarine',
    choices: [
      { label: 'Submarine', illustration: 'submarine' },
      { label: 'Sailboat', illustration: 'sailboat' },
      { label: 'Whale', illustration: 'whale' },
      { label: 'Rocket', illustration: 'rocket' },
    ],
    answer: 'Submarine',
    funFact: 'Submarines dive and rise smoothly by adjusting water in ballast tanks!',
  },
  {
    id: 'rb-72',
    question: 'I curl my tail around sea grass and swim upright like a tiny pony of the coral reef. What am I?',
    hintText: 'I am actually a delicate curly-tailed fish!',
    hintIllustration: 'seahorse',
    choices: [
      { label: 'Crab', illustration: 'crab' },
      { label: 'Seahorse', illustration: 'seahorse' },
      { label: 'Clownfish', illustration: 'clownfish' },
      { label: 'Octopus', illustration: 'octopus' },
    ],
    answer: 'Seahorse',
    funFact: 'A seahorse flutters a tiny dorsal fin thirty times a second to swim!',
  },
  // Pack 36 (Diff 12)
  {
    id: 'rb-73',
    question: 'I balance gracefully on one long slender leg in shallow lagoons wearing bright pink feathers. What am I?',
    hintText: 'I look tall and pink by tropical water!',
    hintIllustration: 'flamingo',
    choices: [
      { label: 'Flamingo', illustration: 'flamingo' },
      { label: 'Owl', illustration: 'owl' },
      { label: 'Duck', illustration: 'duck' },
      { label: 'Bird', illustration: 'bird' },
    ],
    answer: 'Flamingo',
    funFact: 'Flamingos get their rosy pink feathers from nutrients in lagoon food!',
  },
  {
    id: 'rb-74',
    question: 'I tread softly through sunny woodland clearings on slender hooves with gentle spots or antlers. What am I?',
    hintText: 'I leap lightly over fallen moss logs!',
    hintIllustration: 'deer',
    choices: [
      { label: 'Fox', illustration: 'fox' },
      { label: 'Deer', illustration: 'deer' },
      { label: 'Giraffe', illustration: 'giraffe' },
      { label: 'Koala', illustration: 'koala' },
    ],
    answer: 'Deer',
    funFact: 'Baby fawns wear white meadow spots that camouflage them in sunlight!',
  },
  // Pack 37 (Diff 13)
  {
    id: 'rb-75',
    question: 'I am a flaky golden crescent pastry baked warm in French morning bakeries. What am I?',
    hintText: 'My buttery layers curl like a crescent moon!',
    hintIllustration: 'croissant',
    choices: [
      { label: 'Croissant', illustration: 'croissant' },
      { label: 'Donut', illustration: 'donut' },
      { label: 'Banana', illustration: 'banana' },
      { label: 'Cake', illustration: 'cake' },
    ],
    answer: 'Croissant',
    funFact: 'Bakers fold dough and butter over and over to create dozens of airy layers!',
  },
  {
    id: 'rb-76',
    question: 'Pour me cold beside warm cookies to build strong bones and healthy teeth. What am I?',
    hintText: 'I come fresh and creamy from dairy farms!',
    hintIllustration: 'milk',
    choices: [
      { label: 'Cupcake', illustration: 'cupcake' },
      { label: 'Milk', illustration: 'milk' },
      { label: 'Apple', illustration: 'apple' },
      { label: 'Orange', illustration: 'orange' },
    ],
    answer: 'Milk',
    funFact: 'Calcium inside every glass of milk helps kids’ bones grow sturdy!',
  },
  // Pack 38 (Diff 14)
  {
    id: 'rb-77',
    question: 'I am a smooth deep-purple summer fruit with sweet golden flesh and one pit inside. What am I?',
    hintText: 'I hang like glossy purple drops on orchard branches!',
    hintIllustration: 'plum',
    choices: [
      { label: 'Plum', illustration: 'plum' },
      { label: 'Grapes', illustration: 'grapes' },
      { label: 'Cherry', illustration: 'cherry' },
      { label: 'Pear', illustration: 'pear' },
    ],
    answer: 'Plum',
    funFact: 'Plums come in purple, gold, and ruby colours when ripe in summer!',
  },
  {
    id: 'rb-78',
    question: 'I grow big, round, ribbed, and bright orange on trailing autumn farm vines. What am I?',
    hintText: 'Kids bake pies with me in cool October weather!',
    hintIllustration: 'pumpkin',
    choices: [
      { label: 'Orange', illustration: 'orange' },
      { label: 'Pumpkin', illustration: 'pumpkin' },
      { label: 'Carrot', illustration: 'carrot' },
      { label: 'Watermelon', illustration: 'watermelon' },
    ],
    answer: 'Pumpkin',
    funFact: 'Every pumpkin blossom blooms bright yellow before growing giant fruit!',
  },
  // Pack 39 (Diff 15)
  {
    id: 'rb-79',
    question: 'Stand on my deck, hold the tall T-shaped handlebar, and kick your foot to zip along sidewalks. What am I?',
    hintText: 'A light two-wheel kick ride for parks!',
    hintIllustration: 'scooter',
    choices: [
      { label: 'Scooter', illustration: 'scooter' },
      { label: 'Bicycle', illustration: 'bicycle' },
      { label: 'Skateboard', illustration: 'skateboard' },
      { label: 'Car', illustration: 'car' },
    ],
    answer: 'Scooter',
    funFact: 'Kick scooters fold neatly flat so kids can tuck them in hallways!',
  },
  {
    id: 'rb-80',
    question: 'Balance on my flat painted wooden deck and roll smoothly on four small urethane wheels. What am I?',
    hintText: 'No handlebars — just steer by leaning your feet!',
    hintIllustration: 'skateboard',
    choices: [
      { label: 'Train', illustration: 'train' },
      { label: 'Skateboard', illustration: 'skateboard' },
      { label: 'Scooter', illustration: 'scooter' },
      { label: 'Tractor', illustration: 'tractor' },
    ],
    answer: 'Skateboard',
    funFact: 'Always pair knee pads, elbow pads, and a helmet with every skateboard ride!',
  },
  // Pack 40 (Diff 16)
  {
    id: 'rb-81',
    question: 'Press my three brass valves and blow steadily to send bright fanfare notes soaring. What am I?',
    hintText: 'Shiny gold horn that leads joyful brass bands!',
    hintIllustration: 'trumpet',
    choices: [
      { label: 'Trumpet', illustration: 'trumpet' },
      { label: 'Violin', illustration: 'violin' },
      { label: 'Drum', illustration: 'drum' },
      { label: 'Guitar', illustration: 'guitar' },
    ],
    answer: 'Trumpet',
    funFact: 'Unwinding all the brass tubing of a trumpet stretches nearly two metres!',
  },
  {
    id: 'rb-82',
    question: 'Rest my smooth wooden body under your chin and glide a horsehair bow across four strings. What am I?',
    hintText: 'Small stringed instrument singing sweet melodies!',
    hintIllustration: 'violin',
    choices: [
      { label: 'Guitar', illustration: 'guitar' },
      { label: 'Violin', illustration: 'violin' },
      { label: 'Trumpet', illustration: 'trumpet' },
      { label: 'Clock', illustration: 'clock' },
    ],
    answer: 'Violin',
    funFact: 'A violinist rubs golden tree resin onto the bow so strings sing clearly!',
  },
  // Pack 41 (Diff 17)
  {
    id: 'rb-83',
    question: 'My spinning magnetized needle always points North to guide hikers along winding trails. What am I?',
    hintText: 'A round pocket direction finder!',
    hintIllustration: 'compass',
    choices: [
      { label: 'Compass', illustration: 'compass' },
      { label: 'Clock', illustration: 'clock' },
      { label: 'Magnet', illustration: 'magnet' },
      { label: 'Key', illustration: 'key' },
    ],
    answer: 'Compass',
    funFact: 'Planet Earth acts like a giant magnet that gently guides every compass needle!',
  },
  {
    id: 'rb-84',
    question: 'Peek through my glass eyepiece on a clear night to spot moon craters and distant stars close up. What am I?',
    hintText: 'Stargazers mount my long tube on a tripod!',
    hintIllustration: 'telescope',
    choices: [
      { label: 'Rocket', illustration: 'rocket' },
      { label: 'Telescope', illustration: 'telescope' },
      { label: 'Lantern', illustration: 'lantern' },
      { label: 'Compass', illustration: 'compass' },
    ],
    answer: 'Telescope',
    funFact: 'Big observatory telescopes gather faint starlight from millions of light-years away!',
  },
  // Pack 42 (Diff 18)
  {
    id: 'rb-85',
    question: 'Carry me by my top handle so my warm golden bulb lights up dark trails and camp tents. What am I?',
    hintText: 'A portable glowing lamp behind clear glass!',
    hintIllustration: 'lantern',
    choices: [
      { label: 'Lantern', illustration: 'lantern' },
      { label: 'Sun', illustration: 'sun' },
      { label: 'Trophy', illustration: 'trophy' },
      { label: 'Clock', illustration: 'clock' },
    ],
    answer: 'Lantern',
    funFact: 'Camp lanterns bounce warm light softly inside protective glass shields!',
  },
  {
    id: 'rb-86',
    question: 'Zip open my fabric doorway and peg my poles in the meadow for a cozy starry sleepover. What am I?',
    hintText: 'Campers carry me folded inside a pack!',
    hintIllustration: 'tent',
    choices: [
      { label: 'Castle', illustration: 'castle' },
      { label: 'Tent', illustration: 'tent' },
      { label: 'Umbrella', illustration: 'umbrella' },
      { label: 'Backpack', illustration: 'backpack' },
    ],
    answer: 'Tent',
    funFact: 'Domed camp tents bend smoothly so breezy mountain winds glide right past!',
  },
  // Pack 43 (Diff 19)
  {
    id: 'rb-87',
    question: 'Slip your arms through my padded straps to carry notebooks, water bottles, and snacks to school. What am I?',
    hintText: 'Zip me shut before heading out the front door!',
    hintIllustration: 'backpack',
    choices: [
      { label: 'Backpack', illustration: 'backpack' },
      { label: 'Book', illustration: 'book' },
      { label: 'Teddy', illustration: 'teddy' },
      { label: 'Tent', illustration: 'tent' },
    ],
    answer: 'Backpack',
    funFact: 'Wearing both shoulder straps evenly helps your back stay comfy and strong!',
  },
  {
    id: 'rb-88',
    question: 'Slide my notched brass teeth into a padlock and turn gently to open treasure boxes! What am I?',
    hintText: 'Small shiny metal opener on a ring!',
    hintIllustration: 'key',
    choices: [
      { label: 'Magnet', illustration: 'magnet' },
      { label: 'Key', illustration: 'key' },
      { label: 'Crown', illustration: 'crown' },
      { label: 'Paintbrush', illustration: 'paintbrush' },
    ],
    answer: 'Key',
    funFact: 'Each tiny notch along a key matches spring pins hidden inside the lock!',
  },
  // Pack 44 (Diff 20)
  {
    id: 'rb-89',
    question: 'My two pointed hands tick around numbers one to twelve so you always know the time. What am I?',
    hintText: 'I ring gently when it is morning wake-up time!',
    hintIllustration: 'clock',
    choices: [
      { label: 'Clock', illustration: 'clock' },
      { label: 'Compass', illustration: 'compass' },
      { label: 'Sun', illustration: 'sun' },
      { label: 'Drum', illustration: 'drum' },
    ],
    answer: 'Clock',
    funFact: 'A clock’s short hand marks hours while its long hand races through minutes!',
  },
  {
    id: 'rb-90',
    question: 'I shine like a golden two-handled cup awarded to hardworking teams and puzzle champions! What am I?',
    hintText: 'Winners lift me high after big games!',
    hintIllustration: 'trophy',
    choices: [
      { label: 'Crown', illustration: 'crown' },
      { label: 'Trophy', illustration: 'trophy' },
      { label: 'Lantern', illustration: 'lantern' },
      { label: 'Star', illustration: 'star' },
    ],
    answer: 'Trophy',
    funFact: 'Sporting winners have received gleaming silver and gold trophies for centuries!',
  },
];

export function getRiddlesForPack(variantSeed: number): RiddleItem[] {
  const start = (variantSeed % 45) * 2;
  return [RIDDLE_BANK[start], RIDDLE_BANK[start + 1]];
}

// 5. Odd One Out — 90 completely distinct puzzles across 45 packs (2 rounds per pack)
export interface OddOneOutRound {
  id: string;
  prompt: string;
  items: { label: string; illustration: string }[];
  oddIndex: number;
  explanation: string;
}

const ODD_BANK: OddOneOutRound[] = [
  // Pack 0
  { id: 'ob-01', prompt: 'Spot the item that is NOT a fruit!', items: [{ label: 'Apple', illustration: 'apple' }, { label: 'Banana', illustration: 'banana' }, { label: 'Car', illustration: 'car' }, { label: 'Grapes', illustration: 'grapes' }], oddIndex: 2, explanation: 'A car has wheels — the other three are sweet fruits!' },
  { id: 'ob-02', prompt: 'Spot the one that does NOT belong with these berries!', items: [{ label: 'Strawberry', illustration: 'strawberry' }, { label: 'Cherry', illustration: 'cherry' }, { label: 'Watermelon', illustration: 'watermelon' }, { label: 'Drum', illustration: 'drum' }], oddIndex: 3, explanation: 'A drum is a musical instrument, not a yummy fruit!' },
  // Pack 1
  { id: 'ob-03', prompt: 'Spot the friend that does NOT fly!', items: [{ label: 'Bird', illustration: 'bird' }, { label: 'Butterfly', illustration: 'butterfly' }, { label: 'Cow', illustration: 'cow' }, { label: 'Owl', illustration: 'owl' }], oddIndex: 2, explanation: 'Cows walk on the meadow — birds, owls, and butterflies have wings!' },
  { id: 'ob-04', prompt: 'Spot what does NOT travel on roads!', items: [{ label: 'Car', illustration: 'car' }, { label: 'Bus', illustration: 'bus' }, { label: 'Fire Truck', illustration: 'fire_truck' }, { label: 'Boat', illustration: 'boat' }], oddIndex: 3, explanation: 'Boats float on water while the rest drive on roads!' },
  // Pack 2
  { id: 'ob-05', prompt: 'Spot the one that does NOT live in the ocean!', items: [{ label: 'Clownfish', illustration: 'clownfish' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Octopus', illustration: 'octopus' }, { label: 'Lion', illustration: 'lion' }], oddIndex: 3, explanation: 'Lions live on sunny grasslands — the others live in the ocean!' },
  { id: 'ob-06', prompt: 'Spot the one that is NOT a farm or pet friend!', items: [{ label: 'Cat', illustration: 'cat' }, { label: 'Dog', illustration: 'dog' }, { label: 'Cow', illustration: 'cow' }, { label: 'Rocket', illustration: 'rocket' }], oddIndex: 3, explanation: 'A rocket blasts into space — cat, dog, and cow are animals!' },
  // Pack 3
  { id: 'ob-07', prompt: 'Spot what is NOT in the sky!', items: [{ label: 'Sun', illustration: 'sun' }, { label: 'Moon', illustration: 'moon' }, { label: 'Star', illustration: 'star' }, { label: 'Carrot', illustration: 'carrot' }], oddIndex: 3, explanation: 'Carrots grow underground — sun, moon, and stars shine in the sky!' },
  { id: 'ob-08', prompt: 'Spot the one that does NOT belong in the forest!', items: [{ label: 'Bear', illustration: 'bear' }, { label: 'Fox', illustration: 'fox' }, { label: 'Owl', illustration: 'owl' }, { label: 'Submarine', illustration: 'boat' }], oddIndex: 3, explanation: 'A boat sails on water — bear, fox, and owl live in woods!' },
  // Pack 4
  { id: 'ob-09', prompt: 'Spot the one that is NOT sweet bakery food!', items: [{ label: 'Cake', illustration: 'cake' }, { label: 'Cupcake', illustration: 'cupcake' }, { label: 'Donut', illustration: 'donut' }, { label: 'Hammer/Bicycle', illustration: 'bicycle' }], oddIndex: 3, explanation: 'You ride a bicycle — cake, cupcakes, and donuts are sweet treats!' },
  { id: 'ob-10', prompt: 'Spot what is NOT a pond creature!', items: [{ label: 'Frog', illustration: 'frog' }, { label: 'Duck', illustration: 'duck' }, { label: 'Turtle', illustration: 'turtle' }, { label: 'Airplane', illustration: 'airplane' }], oddIndex: 3, explanation: 'Airplanes fly high in clouds — frogs, ducks, and turtles love water!' },
  // Pack 5
  { id: 'ob-11', prompt: 'Spot the one that does NOT grow in a garden!', items: [{ label: 'Flower', illustration: 'flower' }, { label: 'Tree', illustration: 'tree' }, { label: 'Mushroom', illustration: 'mushroom' }, { label: 'Train', illustration: 'train' }], oddIndex: 3, explanation: 'Trains roll on steel tracks — flowers, trees, and mushrooms grow outside!' },
  { id: 'ob-12', prompt: 'Spot the one that is NOT a tiny bug!', items: [{ label: 'Butterfly', illustration: 'butterfly' }, { label: 'Bee', illustration: 'bee' }, { label: 'Ladybug', illustration: 'ladybug' }, { label: 'Elephant', illustration: 'elephant' }], oddIndex: 3, explanation: 'An elephant is gigantic — butterflies, bees, and ladybugs are tiny insects!' },
  // Pack 6
  { id: 'ob-13', prompt: 'Spot the one that does NOT belong with wild savanna animals!', items: [{ label: 'Lion', illustration: 'lion' }, { label: 'Giraffe', illustration: 'giraffe' }, { label: 'Zebra', illustration: 'zebra' }, { label: 'Banana', illustration: 'banana' }], oddIndex: 3, explanation: 'A banana is a fruit — lions, giraffes, and zebras are savanna animals!' },
  { id: 'ob-14', prompt: 'Spot what you CANNOT wear or carry for rain/wind!', items: [{ label: 'Umbrella', illustration: 'umbrella' }, { label: 'Kite', illustration: 'kite' }, { label: 'Balloon', illustration: 'balloon' }, { label: 'Rabbit', illustration: 'rabbit' }], oddIndex: 3, explanation: 'Rabbits are hopping animals — umbrellas, kites, and balloons catch wind!' },
  // Pack 7
  { id: 'ob-15', prompt: 'Spot the one that is NOT a musical or storybook toy!', items: [{ label: 'Guitar', illustration: 'guitar' }, { label: 'Drum', illustration: 'drum' }, { label: 'Book', illustration: 'book' }, { label: 'Pear', illustration: 'pear' }], oddIndex: 3, explanation: 'A pear is juicy fruit — guitar, drum, and book are creative indoor fun!' },
  { id: 'ob-16', prompt: 'Spot what does NOT live in snowy cold places!', items: [{ label: 'Penguin', illustration: 'penguin' }, { label: 'Snowman', illustration: 'snowman' }, { label: 'Bear', illustration: 'bear' }, { label: 'Orange', illustration: 'orange' }], oddIndex: 3, explanation: 'Oranges grow in warm sunny groves — not chilly snow!' },
  // Pack 8 (cleaned ob-17 inline)
  { id: 'ob-17', prompt: 'Spot the one that does NOT belong in the sky!', items: [{ label: 'Rainbow', illustration: 'rainbow' }, { label: 'Airplane', illustration: 'airplane' }, { label: 'Rocket', illustration: 'rocket' }, { label: 'Crown', illustration: 'crown' }], oddIndex: 3, explanation: 'A golden crown sits on a head — rainbows, airplanes, and rockets belong high in the sky!' },
  { id: 'ob-18', prompt: 'Spot what has NO wheels!', items: [{ label: 'Car', illustration: 'car' }, { label: 'Bicycle', illustration: 'bicycle' }, { label: 'Bus', illustration: 'bus' }, { label: 'Sailboat', illustration: 'sailboat' }], oddIndex: 3, explanation: 'A sailboat glides on water using sails, with zero wheels!' },
  // Pack 9
  { id: 'ob-19', prompt: 'Spot the animal that does NOT lay eggs!', items: [{ label: 'Duck', illustration: 'duck' }, { label: 'Penguin', illustration: 'penguin' }, { label: 'Owl', illustration: 'owl' }, { label: 'Dog', illustration: 'dog' }], oddIndex: 3, explanation: 'Dogs are mammals with puppies — ducks, penguins, and owls hatch from eggs!' },
  { id: 'ob-20', prompt: 'Spot what is NOT red!', items: [{ label: 'Strawberry', illustration: 'strawberry' }, { label: 'Apple', illustration: 'apple' }, { label: 'Fire Truck', illustration: 'fire_truck' }, { label: 'Sun', illustration: 'sun' }], oddIndex: 3, explanation: 'The sun glows golden yellow while the others are bright red!' },

  // Intermediate 10..24 (ob-21..ob-40 existing + ob-61..ob-70 new)
  { id: 'ob-21', prompt: 'Spot the fruit that is NOT orange or yellow!', items: [{ label: 'Banana', illustration: 'banana' }, { label: 'Orange', illustration: 'orange' }, { label: 'Pear', illustration: 'pear' }, { label: 'Grapes', illustration: 'grapes' }], oddIndex: 3, explanation: 'Purple grapes stand out from yellow/golden fruits!' },
  { id: 'ob-22', prompt: 'Spot what CANNOT fly up into the sky!', items: [{ label: 'Airplane', illustration: 'airplane' }, { label: 'Helicopter', illustration: 'helicopter' }, { label: 'Rocket', illustration: 'rocket' }, { label: 'Train', illustration: 'train' }], oddIndex: 3, explanation: 'Trains stay on iron tracks on the ground!' },
  { id: 'ob-23', prompt: 'Spot the friend that has NO stripes or spots!', items: [{ label: 'Zebra', illustration: 'zebra' }, { label: 'Giraffe', illustration: 'giraffe' }, { label: 'Ladybug', illustration: 'ladybug' }, { label: 'Elephant', illustration: 'elephant' }], oddIndex: 3, explanation: 'Elephants have smooth gray skin without stripes or spots!' },
  { id: 'ob-24', prompt: 'Spot the creature that does NOT crawl on the ground!', items: [{ label: 'Snail', illustration: 'snail' }, { label: 'Ladybug', illustration: 'ladybug' }, { label: 'Frog', illustration: 'frog' }, { label: 'Dolphin', illustration: 'dolphin' }], oddIndex: 3, explanation: 'Dolphins swim underwater in ocean waves!' },
  { id: 'ob-25', prompt: 'Spot the item from a fairytale castle, NOT a fruit basket!', items: [{ label: 'Apple', illustration: 'apple' }, { label: 'Cherry', illustration: 'cherry' }, { label: 'Orange', illustration: 'orange' }, { label: 'Crown', illustration: 'crown' }], oddIndex: 3, explanation: 'A golden crown belongs to a king or queen, not a picnic basket!' },
  { id: 'ob-26', prompt: 'Spot the one that does NOT stay awake mainly at night!', items: [{ label: 'Owl', illustration: 'owl' }, { label: 'Moon', illustration: 'moon' }, { label: 'Star', illustration: 'star' }, { label: 'Sun', illustration: 'sun' }], oddIndex: 3, explanation: 'The sun rules bright daytime while moon, stars, and owls love night!' },
  { id: 'ob-27', prompt: 'Spot what you do NOT play music with!', items: [{ label: 'Guitar', illustration: 'guitar' }, { label: 'Drum', illustration: 'drum' }, { label: 'Bird', illustration: 'bird' }, { label: 'Bell/Carrot', illustration: 'carrot' }], oddIndex: 3, explanation: 'Carrots are crunchy veggies — guitars, drums, and songbirds make music!' },
  { id: 'ob-28', prompt: 'Spot the black-and-white friend that does NOT live in China or the savanna!', items: [{ label: 'Panda', illustration: 'panda' }, { label: 'Zebra', illustration: 'zebra' }, { label: 'Penguin', illustration: 'penguin' }, { label: 'Lion', illustration: 'lion' }], oddIndex: 3, explanation: 'Golden lions are tawny gold, while panda, zebra, and penguin wear black and white!' },
  { id: 'ob-29', prompt: 'Spot what does NOT grow from soil!', items: [{ label: 'Tree', illustration: 'tree' }, { label: 'Flower', illustration: 'flower' }, { label: 'Carrot', illustration: 'carrot' }, { label: 'Cupcake', illustration: 'cupcake' }], oddIndex: 3, explanation: 'Cupcakes are baked in warm ovens, not grown in gardens!' },
  { id: 'ob-30', prompt: 'Spot the one that does NOT have wings!', items: [{ label: 'Bird', illustration: 'bird' }, { label: 'Bee', illustration: 'bee' }, { label: 'Duck', illustration: 'duck' }, { label: 'Fox', illustration: 'fox' }], oddIndex: 3, explanation: 'Foxes walk on four furry paws without wings!' },
  { id: 'ob-31', prompt: 'Spot what is NOT built for sailing on water!', items: [{ label: 'Boat', illustration: 'boat' }, { label: 'Sailboat', illustration: 'sailboat' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Helicopter', illustration: 'helicopter' }], oddIndex: 3, explanation: 'Helicopters spin through the air, not ocean water!' },
  { id: 'ob-32', prompt: 'Spot the pet that does NOT belong in a wild jungle!', items: [{ label: 'Elephant', illustration: 'elephant' }, { label: 'Panda', illustration: 'panda' }, { label: 'Dinosaur', illustration: 'dinosaur' }, { label: 'Bus', illustration: 'bus' }], oddIndex: 3, explanation: 'A yellow school bus drives city streets, not wild jungles!' },
  { id: 'ob-33', prompt: 'Spot what does NOT come from a bakery!', items: [{ label: 'Cake', illustration: 'cake' }, { label: 'Cupcake', illustration: 'cupcake' }, { label: 'Donut', illustration: 'donut' }, { label: 'Mushroom', illustration: 'mushroom' }], oddIndex: 3, explanation: 'Mushrooms sprout in shady woods, not cake ovens!' },
  { id: 'ob-34', prompt: 'Spot the creature with NO legs!', items: [{ label: 'Clownfish', illustration: 'clownfish' }, { label: 'Cat', illustration: 'cat' }, { label: 'Dog', illustration: 'dog' }, { label: 'Lion', illustration: 'lion' }], oddIndex: 0, explanation: 'Fish swim smoothly with fins and have zero legs!' },
  { id: 'ob-35', prompt: 'Spot the toy that is NOT soft or cuddly!', items: [{ label: 'Teddy', illustration: 'teddy' }, { label: 'Rabbit', illustration: 'rabbit' }, { label: 'Bear', illustration: 'bear' }, { label: 'Fire Truck', illustration: 'fire_truck' }], oddIndex: 3, explanation: 'A shiny red fire truck is hard metal, not soft and furry!' },
  { id: 'ob-36', prompt: 'Spot what is NOT circular or round!', items: [{ label: 'Orange', illustration: 'orange' }, { label: 'Donut', illustration: 'donut' }, { label: 'Sun', illustration: 'sun' }, { label: 'Book', illustration: 'book' }], oddIndex: 3, explanation: 'Books have straight rectangle corners while the rest are round!' },
  { id: 'ob-37', prompt: 'Spot the one that does NOT wear a tall pointy shape!', items: [{ label: 'Castle', illustration: 'castle' }, { label: 'Rocket', illustration: 'rocket' }, { label: 'Carrot', illustration: 'carrot' }, { label: 'Watermelon', illustration: 'watermelon' }], oddIndex: 3, explanation: 'Watermelon is plump and oval — castle spires, rockets, and carrots taper to points!' },
  { id: 'ob-38', prompt: 'Spot the one that does NOT belong at a birthday party!', items: [{ label: 'Cake', illustration: 'cake' }, { label: 'Balloon', illustration: 'balloon' }, { label: 'Crown', illustration: 'crown' }, { label: 'Snail', illustration: 'snail' }], oddIndex: 3, explanation: 'Garden snails nap under leaves rather than at birthday parties!' },
  { id: 'ob-39', prompt: 'Spot what is NOT powered by wind!', items: [{ label: 'Kite', illustration: 'kite' }, { label: 'Sailboat', illustration: 'sailboat' }, { label: 'Balloon', illustration: 'balloon' }, { label: 'Train', illustration: 'train' }], oddIndex: 3, explanation: 'Trains chug along steel tracks on engines rather than riding wind!' },
  { id: 'ob-40', prompt: 'Spot the fruit that grows UNDER a bush/vine on the ground, not high on a tree!', items: [{ label: 'Apple', illustration: 'apple' }, { label: 'Pear', illustration: 'pear' }, { label: 'Orange', illustration: 'orange' }, { label: 'Strawberry', illustration: 'strawberry' }], oddIndex: 3, explanation: 'Strawberries hug low ground bushes while apples, pears, and oranges hang on trees!' },
  // New Intermediate Packs 20..24 (ob-61..ob-70)
  { id: 'ob-61', prompt: 'Spot the item that is NOT a juicy fruit!', items: [{ label: 'Pineapple', illustration: 'pineapple' }, { label: 'Avocado', illustration: 'avocado' }, { label: 'Plum', illustration: 'plum' }, { label: 'Tractor', illustration: 'tractor' }], oddIndex: 3, explanation: 'Tractors drive farm fields — pineapple, avocado, and plum are fruits!' },
  { id: 'ob-62', prompt: 'Spot what does NOT live under the ocean!', items: [{ label: 'Whale', illustration: 'whale' }, { label: 'Crab', illustration: 'crab' }, { label: 'Seahorse', illustration: 'seahorse' }, { label: 'Koala', illustration: 'koala' }], oddIndex: 3, explanation: 'Koalas sleep in tall gum trees, while whales, crabs, and seahorses love ocean water!' },
  { id: 'ob-63', prompt: 'Spot the item that is NOT a musical instrument!', items: [{ label: 'Trumpet', illustration: 'trumpet' }, { label: 'Violin', illustration: 'violin' }, { label: 'Guitar', illustration: 'guitar' }, { label: 'Acorn', illustration: 'acorn' }], oddIndex: 3, explanation: 'An acorn is an oak seed — trumpet, violin, and guitar play music!' },
  { id: 'ob-64', prompt: 'Spot the animal that does NOT have soft fur!', items: [{ label: 'Squirrel', illustration: 'squirrel' }, { label: 'Koala', illustration: 'koala' }, { label: 'Deer', illustration: 'deer' }, { label: 'Submarine', illustration: 'submarine' }], oddIndex: 3, explanation: 'Submarines are sturdy metal vessels, not furry woodland animals!' },
  { id: 'ob-65', prompt: 'Spot what is NOT a pastry or morning snack!', items: [{ label: 'Croissant', illustration: 'croissant' }, { label: 'Milk', illustration: 'milk' }, { label: 'Donut', illustration: 'donut' }, { label: 'Compass', illustration: 'compass' }], oddIndex: 3, explanation: 'A compass guides trail hikers — croissant, milk, and donut belong at breakfast!' },
  { id: 'ob-66', prompt: 'Spot what does NOT roll on wheels!', items: [{ label: 'Scooter', illustration: 'scooter' }, { label: 'Skateboard', illustration: 'skateboard' }, { label: 'Tractor', illustration: 'tractor' }, { label: 'Flamingo', illustration: 'flamingo' }], oddIndex: 3, explanation: 'Pink flamingos walk on two long legs rather than rolling on wheels!' },
  { id: 'ob-67', prompt: 'Spot the item that is NOT an outdoor camping gear piece!', items: [{ label: 'Tent', illustration: 'tent' }, { label: 'Backpack', illustration: 'backpack' }, { label: 'Lantern', illustration: 'lantern' }, { label: 'Pumpkin', illustration: 'pumpkin' }], oddIndex: 3, explanation: 'Pumpkins grow on garden vines — tent, backpack, and lantern go camping!' },
  { id: 'ob-68', prompt: 'Spot what does NOT live in autumn oak woods!', items: [{ label: 'Hedgehog', illustration: 'hedgehog' }, { label: 'Squirrel', illustration: 'squirrel' }, { label: 'Deer', illustration: 'deer' }, { label: 'Whale', illustration: 'whale' }], oddIndex: 3, explanation: 'Giant whales swim deep oceans while hedgehogs, squirrels, and deer live in woods!' },
  { id: 'ob-69', prompt: 'Spot what you do NOT use for painting or crafts!', items: [{ label: 'Paintbrush', illustration: 'paintbrush' }, { label: 'Book', illustration: 'book' }, { label: 'Flower', illustration: 'flower' }, { label: 'Telescope', illustration: 'telescope' }], oddIndex: 3, explanation: 'Telescopes look far up at stars and moons!' },
  { id: 'ob-70', prompt: 'Spot what is NOT round like a wheel or fruit!', items: [{ label: 'Pumpkin', illustration: 'pumpkin' }, { label: 'Clock', illustration: 'clock' }, { label: 'Plum', illustration: 'plum' }, { label: 'Key', illustration: 'key' }], oddIndex: 3, explanation: 'Keys are slim metal shapes with teeth — clocks, pumpkins, and plums are round!' },

  // Difficult 25..44 (ob-41..ob-60 existing + ob-71..ob-90 new)
  { id: 'ob-41', prompt: 'Spot the animal that is NOT a mammal!', items: [{ label: 'Lion', illustration: 'lion' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Elephant', illustration: 'elephant' }, { label: 'Turtle', illustration: 'turtle' }], oddIndex: 3, explanation: 'Turtles are shelled reptiles, while lions, elephants, and dolphins are mammals!' },
  { id: 'ob-42', prompt: 'Spot the only living creature among these sky travelers!', items: [{ label: 'Airplane', illustration: 'airplane' }, { label: 'Helicopter', illustration: 'helicopter' }, { label: 'Rocket', illustration: 'rocket' }, { label: 'Owl', illustration: 'owl' }], oddIndex: 3, explanation: 'Owls are living birds — airplanes, helicopters, and rockets are machines!' },
  { id: 'ob-43', prompt: 'Spot the fruit whose seeds sit OUTSIDE on its skin!', items: [{ label: 'Strawberry', illustration: 'strawberry' }, { label: 'Apple', illustration: 'apple' }, { label: 'Watermelon', illustration: 'watermelon' }, { label: 'Orange', illustration: 'orange' }], oddIndex: 0, explanation: 'Tiny golden seeds cover the outside of a strawberry!' },
  { id: 'ob-44', prompt: 'Spot the ocean animal that does NOT have a backbone (invertebrate)!', items: [{ label: 'Octopus', illustration: 'octopus' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Clownfish', illustration: 'clownfish' }, { label: 'Turtle', illustration: 'turtle' }], oddIndex: 0, explanation: 'An octopus is soft-bodied with zero bones inside!' },
  { id: 'ob-45', prompt: 'Spot the one that shines its OWN light instead of reflecting sunlight!', items: [{ label: 'Sun', illustration: 'sun' }, { label: 'Moon', illustration: 'moon' }, { label: 'Rocket', illustration: 'rocket' }, { label: 'Airplane', illustration: 'airplane' }], oddIndex: 0, explanation: 'The sun is a blazing star making its own light and heat!' },
  { id: 'ob-46', prompt: 'Spot the insect that has FOUR colourful wings, not a hard beetle shell!', items: [{ label: 'Butterfly', illustration: 'butterfly' }, { label: 'Ladybug', illustration: 'ladybug' }, { label: 'Snail', illustration: 'snail' }, { label: 'Turtle', illustration: 'turtle' }], oddIndex: 0, explanation: 'Butterflies flutter on four delicate painted wings with no shell!' },
  { id: 'ob-47', prompt: 'Spot the animal that lived ONLY in prehistoric times!', items: [{ label: 'Dinosaur', illustration: 'dinosaur' }, { label: 'Giraffe', illustration: 'giraffe' }, { label: 'Panda', illustration: 'panda' }, { label: 'Fox', illustration: 'fox' }], oddIndex: 0, explanation: 'Dinosaurs lived millions of years ago — giraffes, pandas, and foxes live today!' },
  { id: 'ob-48', prompt: 'Spot the vehicle that has NO engine — powered only by YOUR legs!', items: [{ label: 'Bicycle', illustration: 'bicycle' }, { label: 'Car', illustration: 'car' }, { label: 'Bus', illustration: 'bus' }, { label: 'Fire Truck', illustration: 'fire_truck' }], oddIndex: 0, explanation: 'Your feet pedal a bicycle — cars, buses, and fire trucks use engines!' },
  { id: 'ob-49', prompt: 'Spot the plant that is a FUNGUS and makes NO flowers or seeds!', items: [{ label: 'Mushroom', illustration: 'mushroom' }, { label: 'Flower', illustration: 'flower' }, { label: 'Tree', illustration: 'tree' }, { label: 'Strawberry', illustration: 'strawberry' }], oddIndex: 0, explanation: 'Mushrooms belong to fungi and release tiny spores instead of seeds!' },
  { id: 'ob-50', prompt: 'Spot the bird that CANNOT fly through the sky!', items: [{ label: 'Penguin', illustration: 'penguin' }, { label: 'Duck', illustration: 'duck' }, { label: 'Owl', illustration: 'owl' }, { label: 'Bird', illustration: 'bird' }], oddIndex: 0, explanation: 'Penguins are superb swimmers whose flippers fly underwater instead of air!' },
  { id: 'ob-51', prompt: 'Spot the treat that is actually a FRESH FRUIT, not baked sugar pastry!', items: [{ label: 'Cherry', illustration: 'cherry' }, { label: 'Cake', illustration: 'cake' }, { label: 'Cupcake', illustration: 'cupcake' }, { label: 'Donut', illustration: 'donut' }], oddIndex: 0, explanation: 'Cherries grow fresh on orchard trees — the rest are frosted baked pastries!' },
  { id: 'ob-52', prompt: 'Spot the instrument you PLAY WITH STICKS, not fingers or strums!', items: [{ label: 'Drum', illustration: 'drum' }, { label: 'Guitar', illustration: 'guitar' }, { label: 'Book', illustration: 'book' }, { label: 'Crown', illustration: 'crown' }], oddIndex: 0, explanation: 'A marching drum uses drumsticks to boom and tap!' },
  { id: 'ob-53', prompt: 'Spot the one that appears ONLY in winter cold, not sunny gardens!', items: [{ label: 'Snowman', illustration: 'snowman' }, { label: 'Butterfly', illustration: 'butterfly' }, { label: 'Bee', illustration: 'bee' }, { label: 'Flower', illustration: 'flower' }], oddIndex: 0, explanation: 'Snowmen need freezing snow while butterflies, bees, and flowers love warm sunshine!' },
  { id: 'ob-54', prompt: 'Spot the animal that breathes BOTH air and lives mostly underwater with lungs!', items: [{ label: 'Dolphin', illustration: 'dolphin' }, { label: 'Clownfish', illustration: 'clownfish' }, { label: 'Octopus', illustration: 'octopus' }, { label: 'Bird', illustration: 'bird' }], oddIndex: 0, explanation: 'Dolphins swim in the sea yet surface to breathe air through a blowhole!' },
  { id: 'ob-55', prompt: 'Spot the food that is a crunchy ORANGE ROOT VEGETABLE!', items: [{ label: 'Carrot', illustration: 'carrot' }, { label: 'Apple', illustration: 'apple' }, { label: 'Pear', illustration: 'pear' }, { label: 'Grapes', illustration: 'grapes' }], oddIndex: 0, explanation: 'Carrots are crunchy root veggies — apple, pear, and grapes are sweet fruits!' },
  { id: 'ob-56', prompt: 'Spot what does NOT have four legs!', items: [{ label: 'Duck', illustration: 'duck' }, { label: 'Cow', illustration: 'cow' }, { label: 'Giraffe', illustration: 'giraffe' }, { label: 'Zebra', illustration: 'zebra' }], oddIndex: 0, explanation: 'Ducks waddle on two webbed legs — cows, giraffes, and zebras have four!' },
  { id: 'ob-57', prompt: 'Spot the weather phenomenon you CANNOT touch or hold in your hand!', items: [{ label: 'Rainbow', illustration: 'rainbow' }, { label: 'Umbrella', illustration: 'umbrella' }, { label: 'Kite', illustration: 'kite' }, { label: 'Book', illustration: 'book' }], oddIndex: 0, explanation: 'A rainbow is pure coloured light shining through mist!' },
  { id: 'ob-58', prompt: 'Spot the nocturnal animal active in moonlight!', items: [{ label: 'Owl', illustration: 'owl' }, { label: 'Butterfly', illustration: 'butterfly' }, { label: 'Bee', illustration: 'bee' }, { label: 'Duck', illustration: 'duck' }], oddIndex: 0, explanation: 'Owls hunt silently at night while bees, butterflies, and ducks love daylight!' },
  { id: 'ob-59', prompt: 'Spot the fairytale building that does NOT move!', items: [{ label: 'Castle', illustration: 'castle' }, { label: 'Train', illustration: 'train' }, { label: 'Sailboat', illustration: 'sailboat' }, { label: 'Rocket', illustration: 'rocket' }], oddIndex: 0, explanation: 'Castles stand steady on hills while trains, sailboats, and rockets travel!' },
  { id: 'ob-60', prompt: 'Spot the black-and-white animal that eats ONLY plants (bamboo)!', items: [{ label: 'Panda', illustration: 'panda' }, { label: 'Penguin', illustration: 'penguin' }, { label: 'Fox', illustration: 'fox' }, { label: 'Lion', illustration: 'lion' }], oddIndex: 0, explanation: 'Pandas munch crisp green bamboo — penguins, foxes, and lions are meat/fish eaters!' },
  // New Difficult Packs 35..44 (ob-71..ob-90)
  { id: 'ob-71', prompt: 'Spot the marine creature that is a warm-blooded MAMMAL!', items: [{ label: 'Whale', illustration: 'whale' }, { label: 'Crab', illustration: 'crab' }, { label: 'Seahorse', illustration: 'seahorse' }, { label: 'Clownfish', illustration: 'clownfish' }], oddIndex: 0, explanation: 'Whales are ocean mammals that nurse calves and breathe air!' },
  { id: 'ob-72', prompt: 'Spot the ocean animal that walks on TEN jointed legs with pincer claws!', items: [{ label: 'Crab', illustration: 'crab' }, { label: 'Whale', illustration: 'whale' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Seahorse', illustration: 'seahorse' }], oddIndex: 0, explanation: 'Crabs are crustaceans with hard shells and ten legs!' },
  { id: 'ob-73', prompt: 'Spot the marsupial mammal that carries its baby joey in a pouch!', items: [{ label: 'Koala', illustration: 'koala' }, { label: 'Deer', illustration: 'deer' }, { label: 'Squirrel', illustration: 'squirrel' }, { label: 'Hedgehog', illustration: 'hedgehog' }], oddIndex: 0, explanation: 'Koalas are Australian marsupials raising tiny joeys inside a cozy pouch!' },
  { id: 'ob-74', prompt: 'Spot the feathered bird among woodland mammals!', items: [{ label: 'Flamingo', illustration: 'flamingo' }, { label: 'Koala', illustration: 'koala' }, { label: 'Hedgehog', illustration: 'hedgehog' }, { label: 'Squirrel', illustration: 'squirrel' }], oddIndex: 0, explanation: 'Flamingos have pink feathers and hatch from eggs — the others are mammals!' },
  { id: 'ob-75', prompt: 'Spot the only science tool that bends starlight through lenses!', items: [{ label: 'Telescope', illustration: 'telescope' }, { label: 'Violin', illustration: 'violin' }, { label: 'Trumpet', illustration: 'trumpet' }, { label: 'Drum', illustration: 'drum' }], oddIndex: 0, explanation: 'A telescope magnifies faraway planets and moons with optical lenses!' },
  { id: 'ob-76', prompt: 'Spot the instrument played by BLOWING air rather than touching strings!', items: [{ label: 'Trumpet', illustration: 'trumpet' }, { label: 'Violin', illustration: 'violin' }, { label: 'Guitar', illustration: 'guitar' }, { label: 'Harp/Key', illustration: 'key' }], oddIndex: 0, explanation: 'Trumpets create brassy notes when players buzz air through a mouthpiece!' },
  { id: 'ob-77', prompt: 'Spot the direction tool that uses Earth’s magnetism instead of measuring time!', items: [{ label: 'Compass', illustration: 'compass' }, { label: 'Clock', illustration: 'clock' }, { label: 'Moon', illustration: 'moon' }, { label: 'Sun', illustration: 'sun' }], oddIndex: 0, explanation: 'A compass needle aligns with Earth’s magnetic poles to show North!' },
  { id: 'ob-78', prompt: 'Spot the vehicle powered by spinning propellers and sails in wind rather than wheels!', items: [{ label: 'Windmill', illustration: 'windmill' }, { label: 'Tractor', illustration: 'tractor' }, { label: 'Scooter', illustration: 'scooter' }, { label: 'Skateboard', illustration: 'skateboard' }], oddIndex: 0, explanation: 'Windmills turn tall sails in open air while tractors, scooters, and skateboards roll on tires!' },
  { id: 'ob-79', prompt: 'Spot the fruit that is actually a tree NUT / oak seed, NOT soft fleshy produce!', items: [{ label: 'Acorn', illustration: 'acorn' }, { label: 'Plum', illustration: 'plum' }, { label: 'Avocado', illustration: 'avocado' }, { label: 'Pineapple', illustration: 'pineapple' }], oddIndex: 0, explanation: 'Acorns are hard-shelled oak seeds — plums, avocados, and pineapples are fleshy fruits!' },
  { id: 'ob-80', prompt: 'Spot the liquid dairy drink among solid baked or orchard foods!', items: [{ label: 'Milk', illustration: 'milk' }, { label: 'Croissant', illustration: 'croissant' }, { label: 'Pumpkin', illustration: 'pumpkin' }, { label: 'Acorn', illustration: 'acorn' }], oddIndex: 0, explanation: 'Milk pours cleanly into a glass while croissant, pumpkin, and acorn are solid foods!' },
  { id: 'ob-81', prompt: 'Spot the ride with NO handlebars where steering depends purely on foot balance!', items: [{ label: 'Skateboard', illustration: 'skateboard' }, { label: 'Scooter', illustration: 'scooter' }, { label: 'Bicycle', illustration: 'bicycle' }, { label: 'Tractor', illustration: 'tractor' }], oddIndex: 0, explanation: 'Skateboards have a clean flat board with zero handlebars or steering wheel!' },
  { id: 'ob-82', prompt: 'Spot the underwater explorer craft instead of sky or track machines!', items: [{ label: 'Submarine', illustration: 'submarine' }, { label: 'Airplane', illustration: 'airplane' }, { label: 'Helicopter', illustration: 'helicopter' }, { label: 'Rocket', illustration: 'rocket' }], oddIndex: 0, explanation: 'Submarines dive beneath ocean waves while planes, choppers, and rockets travel skyward!' },
  { id: 'ob-83', prompt: 'Spot the horseshoe metal bar that attracts iron nails without touching!', items: [{ label: 'Magnet', illustration: 'magnet' }, { label: 'Key', illustration: 'key' }, { label: 'Backpack', illustration: 'backpack' }, { label: 'Tent', illustration: 'tent' }], oddIndex: 0, explanation: 'Magnets produce an invisible magnetic field that pulls magnetic metals!' },
  { id: 'ob-84', prompt: 'Spot the golden winner cup rather than shiny light sources!', items: [{ label: 'Trophy', illustration: 'trophy' }, { label: 'Lantern', illustration: 'lantern' }, { label: 'Sun', illustration: 'sun' }, { label: 'Star', illustration: 'star' }], oddIndex: 0, explanation: 'Trophies reward champions, whereas lanterns, suns, and stars shine bright light!' },
  { id: 'ob-85', prompt: 'Spot the portable cloth shelter rather than heavy stone or wooden furniture!', items: [{ label: 'Tent', illustration: 'tent' }, { label: 'Castle', illustration: 'castle' }, { label: 'Windmill', illustration: 'windmill' }, { label: 'Clock', illustration: 'clock' }], oddIndex: 0, explanation: 'Tents fold neatly into bags for camping whereas stone castles and windmills stay built!' },
  { id: 'ob-86', prompt: 'Spot the spiky woodland mammal covered in protective quills instead of smooth fur!', items: [{ label: 'Hedgehog', illustration: 'hedgehog' }, { label: 'Deer', illustration: 'deer' }, { label: 'Squirrel', illustration: 'squirrel' }, { label: 'Rabbit', illustration: 'rabbit' }], oddIndex: 0, explanation: 'Hedgehogs grow thousands of keratin spines to guard against danger!' },
  { id: 'ob-87', prompt: 'Spot the creative art tool rather than outdoor hiking gear!', items: [{ label: 'Paintbrush', illustration: 'paintbrush' }, { label: 'Compass', illustration: 'compass' }, { label: 'Backpack', illustration: 'backpack' }, { label: 'Lantern', illustration: 'lantern' }], oddIndex: 0, explanation: 'Paintbrushes sweep paint onto paper while compass, backpack, and lantern go on trails!' },
  { id: 'ob-88', prompt: 'Spot the creamy green fruit grown in warm orchards that is NEVER sweet pastry!', items: [{ label: 'Avocado', illustration: 'avocado' }, { label: 'Croissant', illustration: 'croissant' }, { label: 'Cupcake', illustration: 'cupcake' }, { label: 'Donut', illustration: 'donut' }], oddIndex: 0, explanation: 'Avocados are savoury creamy tree fruits, not bakery sweets!' },
  { id: 'ob-89', prompt: 'Spot the tiny curved fish rather than giant marine animals!', items: [{ label: 'Seahorse', illustration: 'seahorse' }, { label: 'Whale', illustration: 'whale' }, { label: 'Dolphin', illustration: 'dolphin' }, { label: 'Submarine', illustration: 'submarine' }], oddIndex: 0, explanation: 'Seahorses measure just centimetres tall compared to whales, dolphins, and submarines!' },
  { id: 'ob-90', prompt: 'Spot the smooth buttery baked crescent bread made from wheat flour!', items: [{ label: 'Croissant', illustration: 'croissant' }, { label: 'Pineapple', illustration: 'pineapple' }, { label: 'Plum', illustration: 'plum' }, { label: 'Pumpkin', illustration: 'pumpkin' }], oddIndex: 0, explanation: 'Croissants are oven-baked pastries while pineapple, plum, and pumpkin grow on plants!' },
];

export function getOddRoundsForPack(variantSeed: number): OddOneOutRound[] {
  const start = (variantSeed % 45) * 2;
  return [ODD_BANK[start], ODD_BANK[start + 1]];
}

// 6. Shadow Match — 90 completely distinct target silhouettes across 45 packs (2 rounds per pack, zero repeats!)
export interface ShadowRound {
  id: string;
  target: { label: string; illustration: string };
  options: { label: string; illustration: string }[];
}

const CRISP_SHADOW_DISTRACTORS: { label: string; illustration: string }[] = [
  { label: 'Cat', illustration: 'cat' },
  { label: 'Duck', illustration: 'duck' },
  { label: 'Cow', illustration: 'cow' },
  { label: 'Elephant', illustration: 'elephant' },
  { label: 'Butterfly', illustration: 'butterfly' },
  { label: 'Rabbit', illustration: 'rabbit' },
  { label: 'Frog', illustration: 'frog' },
  { label: 'Lion', illustration: 'lion' },
  { label: 'Owl', illustration: 'owl' },
  { label: 'Panda', illustration: 'panda' },
  { label: 'Clownfish', illustration: 'clownfish' },
  { label: 'Bird', illustration: 'bird' },
  { label: 'Star', illustration: 'star' },
  { label: 'Moon', illustration: 'moon' },
  { label: 'Sun', illustration: 'sun' },
  { label: 'Apple', illustration: 'apple' },
  { label: 'Strawberry', illustration: 'strawberry' },
  { label: 'Bicycle', illustration: 'bicycle' },
  { label: 'Giraffe', illustration: 'giraffe' },
  { label: 'Zebra', illustration: 'zebra' },
  { label: 'Penguin', illustration: 'penguin' },
  { label: 'Dolphin', illustration: 'dolphin' },
  { label: 'Octopus', illustration: 'octopus' },
  { label: 'Turtle', illustration: 'turtle' },
  { label: 'Dinosaur', illustration: 'dinosaur' },
  { label: 'Bear', illustration: 'bear' },
  { label: 'Fox', illustration: 'fox' },
  { label: 'Bee', illustration: 'bee' },
  { label: 'Ladybug', illustration: 'ladybug' },
  { label: 'Snail', illustration: 'snail' },
  { label: 'Flower', illustration: 'flower' },
  { label: 'Rainbow', illustration: 'rainbow' },
  { label: 'Mushroom', illustration: 'mushroom' },
  { label: 'Tree', illustration: 'tree' },
  { label: 'Castle', illustration: 'castle' },
  { label: 'Crown', illustration: 'crown' },
  { label: 'Guitar', illustration: 'guitar' },
  { label: 'Drum', illustration: 'drum' },
  { label: 'Teddy', illustration: 'teddy' },
  { label: 'Kite', illustration: 'kite' },
  { label: 'Balloon', illustration: 'balloon' },
  { label: 'Sailboat', illustration: 'sailboat' },
  { label: 'Helicopter', illustration: 'helicopter' },
  { label: 'Fire Truck', illustration: 'fire_truck' },
  { label: 'Carrot', illustration: 'carrot' },
  { label: 'Pear', illustration: 'pear' },
  { label: 'Cherry', illustration: 'cherry' },
  { label: 'Donut', illustration: 'donut' },
  { label: 'Cupcake', illustration: 'cupcake' },
  { label: 'Snowman', illustration: 'snowman' },
  { label: 'Banana', illustration: 'banana' },
  { label: 'Book', illustration: 'book' },
  { label: 'Bus', illustration: 'bus' },
  { label: 'Cake', illustration: 'cake' },
  { label: 'Car', illustration: 'car' },
  { label: 'Dog', illustration: 'dog' },
  { label: 'Grapes', illustration: 'grapes' },
  { label: 'Orange', illustration: 'orange' },
  { label: 'Train', illustration: 'train' },
  { label: 'Watermelon', illustration: 'watermelon' },
  { label: 'Airplane', illustration: 'airplane' },
  { label: 'Boat', illustration: 'boat' },
  { label: 'Rocket', illustration: 'rocket' },
  { label: 'Umbrella', illustration: 'umbrella' },
  { label: 'Acorn', illustration: 'acorn' },
  { label: 'Avocado', illustration: 'avocado' },
  { label: 'Backpack', illustration: 'backpack' },
  { label: 'Clock', illustration: 'clock' },
  { label: 'Compass', illustration: 'compass' },
  { label: 'Crab', illustration: 'crab' },
  { label: 'Croissant', illustration: 'croissant' },
  { label: 'Deer', illustration: 'deer' },
  { label: 'Flamingo', illustration: 'flamingo' },
  { label: 'Hedgehog', illustration: 'hedgehog' },
  { label: 'Key', illustration: 'key' },
  { label: 'Koala', illustration: 'koala' },
  { label: 'Lantern', illustration: 'lantern' },
  { label: 'Magnet', illustration: 'magnet' },
  { label: 'Milk', illustration: 'milk' },
  { label: 'Paintbrush', illustration: 'paintbrush' },
  { label: 'Pineapple', illustration: 'pineapple' },
  { label: 'Plum', illustration: 'plum' },
  { label: 'Pumpkin', illustration: 'pumpkin' },
  { label: 'Scooter', illustration: 'scooter' },
  { label: 'Seahorse', illustration: 'seahorse' },
  { label: 'Skateboard', illustration: 'skateboard' },
  { label: 'Squirrel', illustration: 'squirrel' },
  { label: 'Submarine', illustration: 'submarine' },
  { label: 'Telescope', illustration: 'telescope' },
  { label: 'Tent', illustration: 'tent' },
  { label: 'Tractor', illustration: 'tractor' },
  { label: 'Trophy', illustration: 'trophy' },
  { label: 'Trumpet', illustration: 'trumpet' },
  { label: 'Violin', illustration: 'violin' },
  { label: 'Whale', illustration: 'whale' },
  { label: 'Windmill', illustration: 'windmill' },
];

// 45 packs × 2 unique targets = 90 distinct shadows used exactly once!
const SHADOW_PACK_PAIRS: [string, string][] = [
  ['cat', 'duck'],
  ['cow', 'elephant'],
  ['butterfly', 'rabbit'],
  ['frog', 'lion'],
  ['owl', 'panda'],
  ['clownfish', 'bird'],
  ['star', 'moon'],
  ['sun', 'apple'],
  ['strawberry', 'bicycle'],
  ['dog', 'banana'],
  ['giraffe', 'zebra'],
  ['penguin', 'dolphin'],
  ['octopus', 'turtle'],
  ['dinosaur', 'bear'],
  ['fox', 'bee'],
  ['ladybug', 'snail'],
  ['flower', 'rainbow'],
  ['mushroom', 'tree'],
  ['castle', 'crown'],
  ['guitar', 'drum'],
  ['koala', 'windmill'],
  ['whale', 'crab'],
  ['pineapple', 'avocado'],
  ['squirrel', 'acorn'],
  ['tractor', 'plum'],
  ['teddy', 'kite'],
  ['balloon', 'sailboat'],
  ['helicopter', 'fire_truck'],
  ['carrot', 'pear'],
  ['cherry', 'donut'],
  ['cupcake', 'snowman'],
  ['book', 'bus'],
  ['cake', 'car'],
  ['grapes', 'orange'],
  ['train', 'watermelon'],
  ['submarine', 'seahorse'],
  ['flamingo', 'deer'],
  ['croissant', 'milk'],
  ['pumpkin', 'scooter'],
  ['skateboard', 'trumpet'],
  ['violin', 'compass'],
  ['telescope', 'lantern'],
  ['tent', 'backpack'],
  ['key', 'clock'],
  ['magnet', 'trophy'],
];

export function getShadowRoundsForPack(
  level: DifficultyLevel,
  variantSeed: number
): ShadowRound[] {
  const numOptions = level === 'basic' ? 3 : 4;
  const pair = SHADOW_PACK_PAIRS[variantSeed % SHADOW_PACK_PAIRS.length];
  return pair.map((targetKey, idx) => {
    const targetObj =
      CRISP_SHADOW_DISTRACTORS.find((d) => d.illustration === targetKey) ??
      CRISP_SHADOW_DISTRACTORS[0];
    const others = CRISP_SHADOW_DISTRACTORS.filter((d) => d.illustration !== targetKey);
    const picked: { label: string; illustration: string }[] = [targetObj];
    for (let k = 0; k < numOptions - 1; k++) {
      picked.push(others[(variantSeed * 7 + idx * 5 + k * 3) % others.length]);
    }
    const rotate = (variantSeed + idx) % picked.length;
    const rotated = [...picked.slice(rotate), ...picked.slice(0, rotate)];
    return {
      id: `sh-${variantSeed}-${idx}`,
      target: targetObj,
      options: rotated,
    };
  });
}

// 7. Story Builder — 45 completely distinct Story Decks (matched 1-to-1 with 45 Story Builder 3D scenes)
export interface StoryCard {
  id: string;
  title: string;
  illustration: string;
  sentence: string;
}

export interface StoryDeck {
  title: string;
  opener: string;
  ending: string;
  cards: StoryCard[];
}

export const STORY_DECKS: StoryDeck[] = [
  // Basic 0..9
  {
    title: 'Ice Cream Cart Treat',
    opener: 'On a warm sunny afternoon, Maya spotted the pastel ice cream cart.',
    ending: 'Everyone licked happy cones under the shady park oak!',
    cards: [
      { id: 'st0-1', title: 'Sun', illustration: 'sun', sentence: 'The golden sun warmed the grassy park path.' },
      { id: 'st0-2', title: 'Bicycle', illustration: 'bicycle', sentence: 'Friends pedaled their bright bicycles down the lane.' },
      { id: 'st0-3', title: 'Strawberry', illustration: 'strawberry', sentence: 'They picked fresh sweet strawberry scoops first.' },
      { id: 'st0-4', title: 'Teddy', illustration: 'teddy', sentence: 'Teddy bear sat patiently waiting for a tiny cone.' },
      { id: 'st0-5', title: 'Dog', illustration: 'dog', sentence: 'A playful puppy wagged along beside the wheels.' },
      { id: 'st0-6', title: 'Balloon', illustration: 'balloon', sentence: 'A cheerful red balloon floated above the cart roof.' },
    ],
  },
  {
    title: 'Meadow Picnic Basket',
    opener: 'Leo spread out a cozy red checkered blanket on the clover meadow.',
    ending: 'What a delicious afternoon picnic with friends!',
    cards: [
      { id: 'st1-1', title: 'Apple', illustration: 'apple', sentence: 'Crisp red apples rolled gently out of the basket.' },
      { id: 'st1-2', title: 'Orange', illustration: 'orange', sentence: 'Sweet sunny oranges filled the picnic plates.' },
      { id: 'st1-3', title: 'Grapes', illustration: 'grapes', sentence: 'Juicy purple grapes sparkled in the afternoon light.' },
      { id: 'st1-4', title: 'Butterfly', illustration: 'butterfly', sentence: 'A painted butterfly fluttered softly over the blanket.' },
      { id: 'st1-5', title: 'Rabbit', illustration: 'rabbit', sentence: 'A little white bunny hopped by to say hello.' },
      { id: 'st1-6', title: 'Cake', illustration: 'cake', sentence: 'A slice of berry cake topped off the feast.' },
    ],
  },
  {
    title: 'Rainy Street Umbrellas',
    opener: 'Gentle raindrops tapped along the cobblestones as bright umbrellas opened.',
    ending: 'Soon the clouds parted and a bright rainbow stretched across town!',
    cards: [
      { id: 'st2-1', title: 'Umbrella', illustration: 'umbrella', sentence: 'A shiny umbrella kept everyone cozy and dry.' },
      { id: 'st2-2', title: 'Frog', illustration: 'frog', sentence: 'A little green frog cheered beside a sparkling puddle.' },
      { id: 'st2-3', title: 'Duck', illustration: 'duck', sentence: 'Yellow ducks paddled happily along the rain stream.' },
      { id: 'st2-4', title: 'Bus', illustration: 'bus', sentence: 'A bright bus splashed gently past the streetlamps.' },
      { id: 'st2-5', title: 'Rainbow', illustration: 'rainbow', sentence: 'A seven-color rainbow arched over the rooftops.' },
      { id: 'st2-6', title: 'Sun', illustration: 'sun', sentence: 'Warm sunlight peeked out to dry the puddles.' },
    ],
  },
  {
    title: 'Carrot & Pumpkin Patch',
    opener: 'Down in the sunny vegetable patch, baskets were ready for picking.',
    ending: 'The farm wheelbarrow rolled home overflowing with garden harvest!',
    cards: [
      { id: 'st3-1', title: 'Carrot', illustration: 'carrot', sentence: 'Crunchy orange carrots popped up out of the soil.' },
      { id: 'st3-2', title: 'Rabbit', illustration: 'rabbit', sentence: 'A curious bunny sniffed the leafy carrot tops.' },
      { id: 'st3-3', title: 'Ladybug', illustration: 'ladybug', sentence: 'A spotted ladybug rested gently on a leaf.' },
      { id: 'st3-4', title: 'Bee', illustration: 'bee', sentence: 'A busy bee buzzed over bright garden blossoms.' },
      { id: 'st3-5', title: 'Tree', illustration: 'tree', sentence: 'An apple tree shaded the edge of the garden.' },
      { id: 'st3-6', title: 'Pear', illustration: 'pear', sentence: 'Sweet golden pears hung ripe beside the fence.' },
    ],
  },
  {
    title: 'Butterfly Fountain Dome',
    opener: 'Inside the sunlit glass garden, colourful butterflies danced above a stone fountain.',
    ending: 'Every petal glowed softly as the butterflies settled to rest.',
    cards: [
      { id: 'st4-1', title: 'Butterfly', illustration: 'butterfly', sentence: 'A blue butterfly glided through beams of morning sun.' },
      { id: 'st4-2', title: 'Flower', illustration: 'flower', sentence: 'Pink blossoms opened wide around the fountain.' },
      { id: 'st4-3', title: 'Snail', illustration: 'snail', sentence: 'A tiny spiral snail explored a mossy stepping stone.' },
      { id: 'st4-4', title: 'Bird', illustration: 'bird', sentence: 'A cheerful songbird perched beside the splashing water.' },
      { id: 'st4-5', title: 'Sun', illustration: 'sun', sentence: 'Golden light shimmered through the glass roof.' },
      { id: 'st4-6', title: 'Strawberry', illustration: 'strawberry', sentence: 'Wild red berries ripened along the border path.' },
    ],
  },
  {
    title: 'Autumn Acorn Squirrel',
    opener: 'Golden maple leaves drifted down as autumn arrived in the oak woods.',
    ending: 'The cozy tree hollow was stocked full for snowy days ahead!',
    cards: [
      { id: 'st5-1', title: 'Tree', illustration: 'tree', sentence: 'Tall orange oak trees rustled in the crisp breeze.' },
      { id: 'st5-2', title: 'Mushroom', illustration: 'mushroom', sentence: 'Spotted forest mushrooms sprouted beside mossy roots.' },
      { id: 'st5-3', title: 'Fox', illustration: 'fox', sentence: 'A friendly fox trotted down the leafy forest trail.' },
      { id: 'st5-4', title: 'Owl', illustration: 'owl', sentence: 'A wise owl blinked softly from a high branch.' },
      { id: 'st5-5', title: 'Bear', illustration: 'bear', sentence: 'A sleepy brown bear gathered berries before winter.' },
      { id: 'st5-6', title: 'Book', illustration: 'book', sentence: 'Warm stories awaited indoors by the window.' },
    ],
  },
  {
    title: 'Red Village Bus Ride',
    opener: 'All aboard the shiny red double-decker bus rolling through storybook town!',
    ending: 'At the last stop, neighbours waved warmly from every cottage door.',
    cards: [
      { id: 'st6-1', title: 'Bus', illustration: 'bus', sentence: 'The tall red bus rolled cheerfully down the stone lane.' },
      { id: 'st6-2', title: 'Dog', illustration: 'dog', sentence: 'A little spotted dog barked hello at the baker shop.' },
      { id: 'st6-3', title: 'Bicycle', illustration: 'bicycle', sentence: 'A postman rang his bicycle bell past cottages.' },
      { id: 'st6-4', title: 'Cupcake', illustration: 'cupcake', sentence: 'Warm cupcakes cooled inside the corner bakery.' },
      { id: 'st6-5', title: 'Cat', illustration: 'cat', sentence: 'A fluffy kitten watched from a sunny windowsill.' },
      { id: 'st6-6', title: 'Clock/Sun', illustration: 'sun', sentence: 'Afternoon sunshine sparkled across the slate roofs.' },
    ],
  },
  {
    title: 'Palm Island Sailboat',
    opener: 'Swaying green palm trees greeted the wooden sailboat anchored in clear blue water.',
    ending: 'The explorers waved goodbye to the tropical island under golden skies!',
    cards: [
      { id: 'st7-1', title: 'Sailboat', illustration: 'sailboat', sentence: 'White sails rested peacefully over sparkling ripples.' },
      { id: 'st7-2', title: 'Dolphin', illustration: 'dolphin', sentence: 'A joyful dolphin leaped beside the wooden bow.' },
      { id: 'st7-3', title: 'Clownfish', illustration: 'clownfish', sentence: 'Bright orange fish darted beneath the clear water.' },
      { id: 'st7-4', title: 'Watermelon', illustration: 'watermelon', sentence: 'Cool slices of watermelon refreshed the sailors.' },
      { id: 'st7-5', title: 'Turtle', illustration: 'turtle', sentence: 'A friendly sea turtle paddled calmly past the sand.' },
      { id: 'st7-6', title: 'Star', illustration: 'star', sentence: 'First evening stars twinkled over the palm fronds.' },
    ],
  },
  {
    title: 'Mushroom Story Hedgehog',
    opener: 'Beneath a giant polka-dot mushroom umbrella, a tiny hedgehog opened his storybook.',
    ending: 'Every forest friend listened happily until the moon rose bright!',
    cards: [
      { id: 'st8-1', title: 'Mushroom', illustration: 'mushroom', sentence: 'The red dotted mushroom made a cozy reading roof.' },
      { id: 'st8-2', title: 'Book', illustration: 'book', sentence: 'Hedgehog turned colourful pages full of forest tales.' },
      { id: 'st8-3', title: 'Snail', illustration: 'snail', sentence: 'A gentle snail crept up to hear the adventure.' },
      { id: 'st8-4', title: 'Rabbit', illustration: 'rabbit', sentence: 'Long-eared bunny sat neatly on mossy clover.' },
      { id: 'st8-5', title: 'Ladybug', illustration: 'ladybug', sentence: 'A glossy ladybug landed right on the book corner.' },
      { id: 'st8-6', title: 'Moon', illustration: 'moon', sentence: 'Silver moonlight filtered softly through the oaks.' },
    ],
  },
  {
    title: 'Eucalyptus Koala Nap',
    opener: 'High up in the leafy eucalyptus canopy, a cuddly gray koala blinked into the sunlight.',
    ending: 'Rocked gently by the breeze, koala drifted into sweet treehouse dreams!',
    cards: [
      { id: 'st9-1', title: 'Tree', illustration: 'tree', sentence: 'Tall silver-green leaves swayed in the warm breeze.' },
      { id: 'st9-2', title: 'Bird', illustration: 'bird', sentence: 'A colourful songbird hummed a soft lullaby.' },
      { id: 'st9-3', title: 'Sun', illustration: 'sun', sentence: 'Warm sunshine dappled across the bark.' },
      { id: 'st9-4', title: 'Apple', illustration: 'apple', sentence: 'A snack basket waited safely below on the roots.' },
      { id: 'st9-5', title: 'Butterfly', illustration: 'butterfly', sentence: 'A bright butterfly danced past koala’s fuzzy ears.' },
      { id: 'st9-6', title: 'Star', illustration: 'star', sentence: 'Quiet evening stars winked above the treetops.' },
    ],
  },

  // Intermediate 10..19
  {
    title: 'Harbour Tugboat Voyage',
    opener: 'Early morning gulls wheeled above the dock as the trusty tugboat sounded its horn.',
    ending: 'Safe in harbour again, the busy crew waved from the pier!',
    cards: [
      { id: 'st10-1', title: 'Boat', illustration: 'boat', sentence: 'The sturdy tugboat chugged steadily out to sea.' },
      { id: 'st10-2', title: 'Sailboat', illustration: 'sailboat', sentence: 'Tall sailboats glided smoothly alongside the channel.' },
      { id: 'st10-3', title: 'Dolphin', illustration: 'dolphin', sentence: 'Friendly dolphins raced beside the foamy waves.' },
      { id: 'st10-4', title: 'Bird', illustration: 'bird', sentence: 'Sea birds circled happily above the harbour pier.' },
      { id: 'st10-5', title: 'Sun', illustration: 'sun', sentence: 'Morning sunshine sparkled across the blue bay.' },
      { id: 'st10-6', title: 'Kite', illustration: 'kite', sentence: 'Kids flew bright kites along the grassy cliff!' },
    ],
  },
  {
    title: 'Snowman Village Morning',
    opener: 'Fresh fluffy snow blanketed the rooftops as kids built a smiling snowman in the square.',
    ending: 'Inside the cozy cottage, warm cocoa greeted everyone after sledding!',
    cards: [
      { id: 'st11-1', title: 'Snowman', illustration: 'snowman', sentence: 'The snowman beamed proudly in his bright red scarf.' },
      { id: 'st11-2', title: 'Carrot', illustration: 'carrot', sentence: 'A crunchy orange carrot became his cheerful nose.' },
      { id: 'st11-3', title: 'Penguin', illustration: 'penguin', sentence: 'A playful toy penguin sledded past the wooden fence.' },
      { id: 'st11-4', title: 'Tree', illustration: 'tree', sentence: 'Evergreen pines glistened beneath white snow caps.' },
      { id: 'st11-5', title: 'Owl', illustration: 'owl', sentence: 'A fluffy snow owl watched quietly from the barn roof.' },
      { id: 'st11-6', title: 'Donut', illustration: 'donut', sentence: 'Warm glazed treats waited on the kitchen tray!' },
    ],
  },
  {
    title: 'Bamboo Panda Lunch',
    opener: 'Cool mist curled around tall green bamboo stalks while panda unpacked lunch.',
    ending: 'Full and cheerful, panda curled up for a peaceful midday nap!',
    cards: [
      { id: 'st12-1', title: 'Panda', illustration: 'panda', sentence: 'Panda happily crunched crisp fresh bamboo leaves.' },
      { id: 'st12-2', title: 'Tree', illustration: 'tree', sentence: 'Sunlight peeked softly between slender green stalks.' },
      { id: 'st12-3', title: 'Butterfly', illustration: 'butterfly', sentence: 'Bright butterflies drifted past the clear stream.' },
      { id: 'st12-4', title: 'Frog', illustration: 'frog', sentence: 'A green pond frog splashed beside river stones.' },
      { id: 'st12-5', title: 'Pear', illustration: 'pear', sentence: 'Juicy sweet pears sat neatly beside panda.' },
      { id: 'st12-6', title: 'Rainbow', illustration: 'rainbow', sentence: 'Mist from the brook shimmered into a tiny rainbow.' },
    ],
  },
  {
    title: 'Lake Dock Canoes',
    opener: 'Wooden paddles rested neatly on the quiet pier as pine trees mirrored on the lake.',
    ending: 'Drifting gently back to dock, every paddler cheered!',
    cards: [
      { id: 'st13-1', title: 'Boat', illustration: 'boat', sentence: 'Colourful canoes glided smoothly across glassy water.' },
      { id: 'st13-2', title: 'Duck', illustration: 'duck', sentence: 'A family of ducks paddled beside floating lily pads.' },
      { id: 'st13-3', title: 'Turtle', illustration: 'turtle', sentence: 'A sun-loving turtle perched on a drifting log.' },
      { id: 'st13-4', title: 'Bear', illustration: 'bear', sentence: 'A friendly cub waved from the pine shoreline.' },
      { id: 'st13-5', title: 'Sun', illustration: 'sun', sentence: 'Bright mountain rays warmed the clear valley.' },
      { id: 'st13-6', title: 'Apple', illustration: 'apple', sentence: 'Crunchy red apples fueled the afternoon adventure.' },
    ],
  },
  {
    title: 'Tree Hollow Owl',
    opener: 'Deep inside an ancient sunlit oak, little owl polished his golden lantern.',
    ending: 'As twilight fell, owl glided gracefully over the peaceful woods!',
    cards: [
      { id: 'st14-1', title: 'Owl', illustration: 'owl', sentence: 'Little owl peeked warmly out of his mossy doorway.' },
      { id: 'st14-2', title: 'Moon', illustration: 'moon', sentence: 'A glowing silver crescent rose above the forest ridge.' },
      { id: 'st14-3', title: 'Star', illustration: 'star', sentence: 'Golden stars twinkled brightly through oak leaves.' },
      { id: 'st14-4', title: 'Fox', illustration: 'fox', sentence: 'A red fox nodded hello from the mossy path below.' },
      { id: 'st14-5', title: 'Mushroom', illustration: 'mushroom', sentence: 'Tiny forest mushrooms glowed near the tree trunk.' },
      { id: 'st14-6', title: 'Book', illustration: 'book', sentence: 'Owl kept a tidy diary of every woodland friend.' },
    ],
  },
  {
    title: 'Rainbow Paint Studio',
    opener: 'Paintbrushes stood ready in bright jars inside the sun-drenched art studio.',
    ending: 'Everyone hung the joyful rainbow masterpiece proudly on the wall!',
    cards: [
      { id: 'st15-1', title: 'Rainbow', illustration: 'rainbow', sentence: 'Seven vivid stripes swept across the crisp canvas.' },
      { id: 'st15-2', title: 'Cat', illustration: 'cat', sentence: 'A curious kitten dipped a paw near the blue paint.' },
      { id: 'st15-3', title: 'Flower', illustration: 'flower', sentence: 'Cheerful pink daisies decorated the wooden easel.' },
      { id: 'st15-4', title: 'Sun', illustration: 'sun', sentence: 'A glowing golden sun smiled in the corner sky.' },
      { id: 'st15-5', title: 'Butterfly', illustration: 'butterfly', sentence: 'Tiny painted butterflies fluttered over clouds.' },
      { id: 'st15-6', title: 'Cupcake', illustration: 'cupcake', sentence: 'Artists shared strawberry cupcakes when finished!' },
    ],
  },
  {
    title: 'Sweet Lollipop Meadow',
    opener: 'Pastel clouds drifted over candy hills lined with giant swirling lollipops.',
    ending: 'It was the sweetest daydream adventure imaginable!',
    cards: [
      { id: 'st16-1', title: 'Cupcake', illustration: 'cupcake', sentence: 'Frosted cupcakes bloomed along the pink footpath.' },
      { id: 'st16-2', title: 'Donut', illustration: 'donut', sentence: 'Sprinkle donuts rolled down gentle sugar slopes.' },
      { id: 'st16-3', title: 'Cherry', illustration: 'cherry', sentence: 'Ruby red cherries sparkled like tiny jewels.' },
      { id: 'st16-4', title: 'Teddy', illustration: 'teddy', sentence: 'Teddy bear skipped happily down the pastel path.' },
      { id: 'st16-5', title: 'Rainbow', illustration: 'rainbow', sentence: 'A sugary rainbow arched gently from hill to hill.' },
      { id: 'st16-6', title: 'Cake', illustration: 'cake', sentence: 'A giant layered cake waited at the castle gate!' },
    ],
  },
  {
    title: 'Snowy Pine Cabin',
    opener: 'Warm golden light poured from the log cabin windows while snowflakes danced outside.',
    ending: 'Snuggled under wool blankets, everyone drifted calmly to sleep.',
    cards: [
      { id: 'st17-1', title: 'Tree', illustration: 'tree', sentence: 'Tall snow-laden pines sheltered the little wooden cabin.' },
      { id: 'st17-2', title: 'Bear', illustration: 'bear', sentence: 'A cozy plush bear sat tucked beside the fireplace.' },
      { id: 'st17-3', title: 'Book', illustration: 'book', sentence: 'Grandpa read aloud from an illustrated winter tale.' },
      { id: 'st17-4', title: 'Snowman', illustration: 'snowman', sentence: 'A smiling snowman stood guard beside the porch steps.' },
      { id: 'st17-5', title: 'Moon', illustration: 'moon', sentence: 'Crisp moonlight turned the snowy peaks silver.' },
      { id: 'st17-6', title: 'Guitar', illustration: 'guitar', sentence: 'Gentle acoustic chords echoed softly inside.' },
    ],
  },
  {
    title: 'Cozy Globe Library',
    opener: 'Floor-to-ceiling wooden shelves glowed beside a spinning world globe in the library corner.',
    ending: 'With every new page, explorers can travel anywhere!',
    cards: [
      { id: 'st18-1', title: 'Book', illustration: 'book', sentence: 'Tall leather books held maps of faraway islands.' },
      { id: 'st18-2', title: 'Airplane', illustration: 'airplane', sentence: 'Stories soared across continents on silver wings.' },
      { id: 'st18-3', title: 'Rocket', illustration: 'rocket', sentence: 'Space encyclopedias traced paths to bright moons.' },
      { id: 'st18-4', title: 'Owl', illustration: 'owl', sentence: 'A carved wooden owl sat neatly atop the desk.' },
      { id: 'st18-5', title: 'Giraffe', illustration: 'giraffe', sentence: 'Wildlife pages showed tall giraffes across Africa.' },
      { id: 'st18-6', title: 'Sailboat', illustration: 'sailboat', sentence: 'Ocean tales crossed turquoise bays around the globe.' },
    ],
  },
  {
    title: 'Astronaut Moon Flag',
    opener: 'Dusty lunar footprints crunched softly as little astronaut planted a gleaming golden star flag.',
    ending: 'Mission accomplished — time to blast safely back to Earth!',
    cards: [
      { id: 'st19-1', title: 'Rocket', illustration: 'rocket', sentence: 'The silver rocket rested upright beside the crater.' },
      { id: 'st19-2', title: 'Moon', illustration: 'moon', sentence: 'Soft gray moon dust sparkled like silver powder.' },
      { id: 'st19-3', title: 'Star', illustration: 'star', sentence: 'A bright star flag stood proud against starry space.' },
      { id: 'st19-4', title: 'Sun', illustration: 'sun', sentence: 'Distant sunlight lit one side of the lunar hills.' },
      { id: 'st19-5', title: 'Balloon', illustration: 'balloon', sentence: 'Science weather balloons drifted below Earth’s clouds.' },
      { id: 'st19-6', title: 'Dog', illustration: 'dog', sentence: 'Space pup watched safely on the cabin monitor!' },
    ],
  },
  // New Intermediate 20..24
  {
    title: 'Treehouse Bakery Treat',
    opener: 'High up in a sunny oak canopy, sweet pastry aromas drifted from a tiny wooden bakery.',
    ending: 'Forest friends shared warm flaky pastries under twinkling leaves!',
    cards: [
      { id: 'st30-1', title: 'Croissant', illustration: 'croissant', sentence: 'Warm golden croissants cooled on a wooden tray.' },
      { id: 'st30-2', title: 'Milk', illustration: 'milk', sentence: 'Tall glasses of fresh milk stood ready beside plates.' },
      { id: 'st30-3', title: 'Squirrel', illustration: 'squirrel', sentence: 'Our helpful baker squirrel dusted sugar lightly.' },
      { id: 'st30-4', title: 'Strawberry', illustration: 'strawberry', sentence: 'Bright red berries topped every sweet plate.' },
      { id: 'st30-5', title: 'Cupcake', illustration: 'cupcake', sentence: 'Swirly frosted cupcakes winked from the window shelf.' },
      { id: 'st30-6', title: 'Bird', illustration: 'bird', sentence: 'Songbirds hummed cheerfully outside the treehouse door.' },
    ],
  },
  {
    title: 'Butterfly Glasshouse',
    opener: 'Inside a sunlit dome of blooming flowers, gentle wings shimmered in rainbow mist.',
    ending: 'Every blossom glowed bright under the warm glass sky!',
    cards: [
      { id: 'st31-1', title: 'Butterfly', illustration: 'butterfly', sentence: 'Coloured butterflies swirled past tall green ferns.' },
      { id: 'st31-2', title: 'Flower', illustration: 'flower', sentence: 'Warm pink blossoms spilled sweet morning nectar.' },
      { id: 'st31-3', title: 'Bee', illustration: 'bee', sentence: 'Fuzzy bumblebees hummed calmly from bloom to bloom.' },
      { id: 'st31-4', title: 'Flamingo', illustration: 'flamingo', sentence: 'A rosy flamingo balanced neatly by the fountain.' },
      { id: 'st31-5', title: 'Pineapple', illustration: 'pineapple', sentence: 'Tropical fruit palms stretched toward the glass roof.' },
      { id: 'st31-6', title: 'Rainbow', illustration: 'rainbow', sentence: 'Water sprinklers cast a tiny mist rainbow.' },
    ],
  },
  {
    title: 'Koala Park Picnic',
    opener: 'Under wide park trees, cozy friends unrolled a sunny plaid blanket for lunch.',
    ending: 'With full tummies and smiles, everyone cheered a happy picnic day!',
    cards: [
      { id: 'st32-1', title: 'Koala', illustration: 'koala', sentence: 'Cuddly koala waved hello beside the wicker basket.' },
      { id: 'st32-2', title: 'Avocado', illustration: 'avocado', sentence: 'Fresh sliced avocados sat crisp on wooden plates.' },
      { id: 'st32-3', title: 'Plum', illustration: 'plum', sentence: 'Sweet purple plums sparkled inside a blue bowl.' },
      { id: 'st32-4', title: 'Pineapple', illustration: 'pineapple', sentence: 'Sunny pineapple rings smelled fresh and tropical.' },
      { id: 'st32-5', title: 'Scooter', illustration: 'scooter', sentence: 'Kids parked bright kick scooters safely on the grass.' },
      { id: 'st32-6', title: 'Balloon', illustration: 'balloon', sentence: 'A yellow balloon bobbed merrily above the basket.' },
    ],
  },
  {
    title: 'Windmill Meadow Morning',
    opener: 'Early golden breezes spun four wooden sails above a tulip farm meadow.',
    ending: 'Rolling baskets homeward, farm pals waved at sunset!',
    cards: [
      { id: 'st33-1', title: 'Windmill', illustration: 'windmill', sentence: 'The tall wooden windmill spun smoothly in the breeze.' },
      { id: 'st33-2', title: 'Tractor', illustration: 'tractor', sentence: 'A shiny farm tractor chugged gently past rows.' },
      { id: 'st33-3', title: 'Cow', illustration: 'cow', sentence: 'Spotted meadow cows greeted walkers along the fence.' },
      { id: 'st33-4', title: 'Pumpkin', illustration: 'pumpkin', sentence: 'Plump orange pumpkins ripened by the barn wall.' },
      { id: 'st33-5', title: 'Apple', illustration: 'apple', sentence: 'Crates of bright orchard apples awaited market day.' },
      { id: 'st33-6', title: 'Sun', illustration: 'sun', sentence: 'Bright morning sun warmed the rolling flower hills.' },
    ],
  },
  {
    title: 'Autumn Pumpkin Cart',
    opener: 'Crisp October air rustled maple leaves as friends loaded pumpkins onto the garden cart.',
    ending: 'Warm cinnamon pies awaited back inside the cozy kitchen!',
    cards: [
      { id: 'st34-1', title: 'Pumpkin', illustration: 'pumpkin', sentence: 'Biggest orange pumpkins filled the wooden wagon.' },
      { id: 'st34-2', title: 'Hedgehog', illustration: 'hedgehog', sentence: 'A friendly hedgehog peeked from golden oak leaves.' },
      { id: 'st34-3', title: 'Acorn', illustration: 'acorn', sentence: 'Shiny brown acorns dotted the soft moss trail.' },
      { id: 'st34-4', title: 'Deer', illustration: 'deer', sentence: 'A gentle woodland deer listened quietly nearby.' },
      { id: 'st34-5', title: 'Milk', illustration: 'milk', sentence: 'Warm milk steamed cheerfully inside ceramic mugs.' },
      { id: 'st34-6', title: 'Lantern', illustration: 'lantern', sentence: 'A glowing brass lantern lit the garden gate.' },
    ],
  },

  // Difficult 25..44
  {
    title: 'Pirate Island Cove',
    opener: 'Anchored inside a secret emerald lagoon, a wooden pirate ship searched for lost clues.',
    ending: 'The crew shared sparkling fruit and sailed happily toward sunrise!',
    cards: [
      { id: 'st20-1', title: 'Sailboat', illustration: 'sailboat', sentence: 'Tall billowing sails sheltered the hidden cove.' },
      { id: 'st20-2', title: 'Crown', illustration: 'crown', sentence: 'Inside the sandy chest gleamed a lost golden crown!' },
      { id: 'st20-3', title: 'Turtle', illustration: 'turtle', sentence: 'A clever sea turtle guided them past shallow coral.' },
      { id: 'st20-4', title: 'Octopus', illustration: 'octopus', sentence: 'A friendly purple octopus waved from a reef cave.' },
      { id: 'st20-5', title: 'Banana', illustration: 'banana', sentence: 'Sweet island bananas hung overhead on tall palms.' },
      { id: 'st20-6', title: 'Star', illustration: 'star', sentence: 'Navigators followed the North Star back home.' },
    ],
  },
  {
    title: 'Big Top Circus Tale',
    opener: 'Coloured flags fluttered and spotlights beamed beneath the giant striped circus tent.',
    ending: 'The crowd clapped and cheered for the happiest show in town!',
    cards: [
      { id: 'st21-1', title: 'Drum', illustration: 'drum', sentence: 'Drumrolls echoed across the big top arena!' },
      { id: 'st21-2', title: 'Lion', illustration: 'lion', sentence: 'A friendly lion leaped gracefully through golden hoops.' },
      { id: 'st21-3', title: 'Elephant', illustration: 'elephant', sentence: 'Baby elephant balanced brightly on a painted ball.' },
      { id: 'st21-4', title: 'Bicycle', illustration: 'bicycle', sentence: 'Acrobats pedaled tiny bicycles around the ring.' },
      { id: 'st21-5', title: 'Balloon', illustration: 'balloon', sentence: 'Floating balloons filled the cheerful circus tent.' },
      { id: 'st21-6', title: 'Cake', illustration: 'cake', sentence: 'Sweet party treats awaited backstage for the performers!' },
    ],
  },
  {
    title: 'Milky Way Campfire',
    opener: 'As twilight deepened into starry purple, the campfire crackled brightly beside our cozy tent.',
    ending: 'Wrapped in sleeping bags, we drifted off beneath shooting stars!',
    cards: [
      { id: 'st22-1', title: 'Star', illustration: 'star', sentence: 'Millions of twinkling stars stretched across the Milky Way.' },
      { id: 'st22-2', title: 'Guitar', illustration: 'guitar', sentence: 'Warm camp songs rang softly from acoustic strings.' },
      { id: 'st22-3', title: 'Fox', illustration: 'fox', sentence: 'A quiet fox peeked shyly near the pine edge.' },
      { id: 'st22-4', title: 'Owl', illustration: 'owl', sentence: 'An owl sang softly high up in the branches.' },
      { id: 'st22-5', title: 'Moon', illustration: 'moon', sentence: 'A slender crescent moon smiled over the valley.' },
      { id: 'st22-6', title: 'Apple', illustration: 'apple', sentence: 'Warm spiced baked apples toasted beside the embers.' },
    ],
  },
  {
    title: 'Floating Lantern Lake',
    opener: 'At the peaceful twilight festival, warm golden paper lanterns floated gently across the lake.',
    ending: 'Hundreds of tiny wishes shimmered softly across the water!',
    cards: [
      { id: 'st23-1', title: 'Moon', illustration: 'moon', sentence: 'A glowing full moon mirrored on calm dark ripples.' },
      { id: 'st23-2', title: 'Boat', illustration: 'boat', sentence: 'Quiet wooden rowboats glided between glowing lights.' },
      { id: 'st23-3', title: 'Flower', illustration: 'flower', sentence: 'Lotus petals surrounded every floating lantern.' },
      { id: 'st23-4', title: 'Panda', illustration: 'panda', sentence: 'Happy friends cheered warmly from the grassy bank.' },
      { id: 'st23-5', title: 'Star', illustration: 'star', sentence: 'Lanterns rose upward to join evening stars.' },
      { id: 'st23-6', title: 'Drum', illustration: 'drum', sentence: 'Soft festival drums echoed gently across the hills.' },
    ],
  },
  {
    title: 'Toy Robot Workshop',
    opener: 'Gears, springs, and tiny screwdrivers sparkled neatly across the bright workshop bench.',
    ending: 'Beep-boop! The cheerful new toy robot blinked its eyes and waved!',
    cards: [
      { id: 'st24-1', title: 'Car', illustration: 'car', sentence: 'Little wind-up cars zipped smoothly across the mat.' },
      { id: 'st24-2', title: 'Train', illustration: 'train', sentence: 'Brass gears powered a miniature clockwork train.' },
      { id: 'st24-3', title: 'Rocket', illustration: 'rocket', sentence: 'Painted toy rockets lined the top workshop shelf.' },
      { id: 'st24-4', title: 'Helicopter', illustration: 'helicopter', sentence: 'Spinning rotor blades whirred softly in test flights.' },
      { id: 'st24-5', title: 'Teddy', illustration: 'teddy', sentence: 'Teddy bear supervised quality checks at the corner!' },
      { id: 'st24-6', title: 'Crown', illustration: 'crown', sentence: 'Robot earned a gleaming gold craft badge.' },
    ],
  },
  {
    title: 'Rooftop Star Telescope',
    opener: 'From the high wooden deck above sleepy city roofs, our gleaming brass telescope aimed skyward.',
    ending: 'What an amazing journey across Saturn’s rings without leaving home!',
    cards: [
      { id: 'st25-1', title: 'Star', illustration: 'star', sentence: 'Bright constellations twinkled like connect-the-dots maps.' },
      { id: 'st25-2', title: 'Moon', illustration: 'moon', sentence: 'Lunar craters looked crystal clear through the lens.' },
      { id: 'st25-3', title: 'Rocket', illustration: 'rocket', sentence: 'Imaginary rockets zoomed toward distant glowing moons.' },
      { id: 'st25-4', title: 'Cat', illustration: 'cat', sentence: 'A quiet rooftop cat purred beside the tripod.' },
      { id: 'st25-5', title: 'Book', illustration: 'book', sentence: 'Star charts helped name every gleaming constellation.' },
      { id: 'st25-6', title: 'Airplane', illustration: 'airplane', sentence: 'A distant blinking plane crossed the night horizon.' },
    ],
  },
  {
    title: 'Snowy Ski Lodge',
    opener: 'Crisp mountain air greeted skiers outside the alpine timber lodge covered in sparkling snow.',
    ending: 'By fireplace light, everyone shared stories of snowy trails!',
    cards: [
      { id: 'st26-1', title: 'Tree', illustration: 'tree', sentence: 'Frosted fir trees lined the sparkling ski runs.' },
      { id: 'st26-2', title: 'Penguin', illustration: 'penguin', sentence: 'Playful snow pals raced sleds down gentle slopes.' },
      { id: 'st26-3', title: 'Snowman', illustration: 'snowman', sentence: 'A rosy-cheeked snowman welcomed skiers at the gate.' },
      { id: 'st26-4', title: 'Bear', illustration: 'bear', sentence: 'Warm fuzzy coats kept everyone toasty outdoors.' },
      { id: 'st26-5', title: 'Cupcake', illustration: 'cupcake', sentence: 'Fresh winter berry cupcakes warmed the dining table.' },
      { id: 'st26-6', title: 'Helicopter', illustration: 'helicopter', sentence: 'Mountain rescue choppers waved cheerfully overhead.' },
    ],
  },
  {
    title: 'Sunset Biplane Flight',
    opener: 'Spinning its wooden propeller, the bright red vintage biplane soared above fluffy pink clouds.',
    ending: 'Gliding smoothly down to the meadow runway, pilot waved hello!',
    cards: [
      { id: 'st27-1', title: 'Airplane', illustration: 'airplane', sentence: 'Double red wings banked smoothly into sunset clouds.' },
      { id: 'st27-2', title: 'Balloon', illustration: 'balloon', sentence: 'Colourful hot air balloons drifted peacefully nearby.' },
      { id: 'st27-3', title: 'Bird', illustration: 'bird', sentence: 'Flocks of evening birds soared alongside the clouds.' },
      { id: 'st27-4', title: 'Sun', illustration: 'sun', sentence: 'Warm apricot sunlight painted the horizon gold.' },
      { id: 'st27-5', title: 'Kite', illustration: 'kite', sentence: 'Children far below watched with fluttering kites.' },
      { id: 'st27-6', title: 'Rainbow', illustration: 'rainbow', sentence: 'A soft rainbow curved across distant rain clouds.' },
    ],
  },
  {
    title: 'Lantern Oak Treehouse',
    opener: 'High inside a giant oak canopy, warm string lanterns lit our wooden treehouse clubhouse.',
    ending: 'Up in the quiet branches, our secret club promised new adventures tomorrow!',
    cards: [
      { id: 'st28-1', title: 'Tree', illustration: 'tree', sentence: 'Sturdy oak branches held the cozy rope ladder.' },
      { id: 'st28-2', title: 'Book', illustration: 'book', sentence: 'Secret adventure journals sat piled on wooden cushions.' },
      { id: 'st28-3', title: 'Owl', illustration: 'owl', sentence: 'Our friendly owl neighbour hooted good evening.' },
      { id: 'st28-4', title: 'Cherry', illustration: 'cherry', sentence: 'Sweet cherries and berries filled the snack tin.' },
      { id: 'st28-5', title: 'Castle', illustration: 'castle', sentence: 'Distant lights twinkled like a fairytale castle.' },
      { id: 'st28-6', title: 'Moon', illustration: 'moon', sentence: 'Gentle silver moonlight peeked through the doorway.' },
    ],
  },
  {
    title: 'Jungle Toucan Falls',
    opener: 'Sparkling mist rose over emerald rocks as colourful toucans gathered beside the waterfall.',
    ending: 'Lush green rainforest music echoed peacefully into twilight!',
    cards: [
      { id: 'st29-1', title: 'Bird', illustration: 'bird', sentence: 'Bright rainforest birds perched near the roaring falls.' },
      { id: 'st29-2', title: 'Butterfly', illustration: 'butterfly', sentence: 'Electric-blue butterflies fluttered through misty spray.' },
      { id: 'st29-3', title: 'Frog', illustration: 'frog', sentence: 'A tiny bright tree frog sang atop broad wet leaves.' },
      { id: 'st29-4', title: 'Banana', illustration: 'banana', sentence: 'Ripe yellow bananas dangled neatly along jungle vines.' },
      { id: 'st29-5', title: 'Dinosaur', illustration: 'dinosaur', sentence: 'Giant ferns made the valley feel ancient and wild.' },
      { id: 'st29-6', title: 'Rainbow', illustration: 'rainbow', sentence: 'A misty rainbow arched bright across the pool!' },
    ],
  },
  // New Difficult 35..44
  {
    title: 'Moonlit Space Playground',
    opener: 'Out on a starry pastel asteroid park, tiny astronauts zoomed past glowing Saturn rings.',
    ending: 'Time to hop aboard the rocket slide back down to Earth!',
    cards: [
      { id: 'st35-1', title: 'Rocket', illustration: 'rocket', sentence: 'Shiny silver rockets gleamed beside the slide!' },
      { id: 'st35-2', title: 'Telescope', illustration: 'telescope', sentence: 'Kids spotted bright comets through brass lenses.' },
      { id: 'st35-3', title: 'Star', illustration: 'star', sentence: 'Shooting stars traced neon trails above the swings.' },
      { id: 'st35-4', title: 'Moon', illustration: 'moon', sentence: 'A bouncy crater path curved around silver dust.' },
      { id: 'st35-5', title: 'Skateboard', illustration: 'skateboard', sentence: 'Low-gravity skateboards glided smoothly over ramps.' },
      { id: 'st35-6', title: 'Lantern', illustration: 'lantern', sentence: 'Soft nebula lanterns turned twilight cosmic gold.' },
    ],
  },
  {
    title: 'Rainy Corner Bookshop',
    opener: 'Raindrops shimmered down shop panes while cozy lamps warmed a wooden corner bookshop.',
    ending: 'With fresh stories tucked inside packs, readers stepped happily onto sunny sidewalks!',
    cards: [
      { id: 'st36-1', title: 'Book', illustration: 'book', sentence: 'Shelves of picture tales reached high to the rafters.' },
      { id: 'st36-2', title: 'Umbrella', illustration: 'umbrella', sentence: 'Bright striped umbrellas dripped softly by the door.' },
      { id: 'st36-3', title: 'Cat', illustration: 'cat', sentence: 'The shop’s fluffy cat curled atop a velvet cushion.' },
      { id: 'st36-4', title: 'Clock', illustration: 'clock', sentence: 'A ticking grandfather clock chimed four o’clock.' },
      { id: 'st36-5', title: 'Backpack', illustration: 'backpack', sentence: 'Kids zipped favourite novels safely inside backpacks.' },
      { id: 'st36-6', title: 'Croissant', illustration: 'croissant', sentence: 'Warm buttery croissants rested near tea saucers.' },
    ],
  },
  {
    title: 'Deep Reef Submarine',
    opener: 'Glowing portholes lit emerald waters as our yellow submarine glided past sea canyons.',
    ending: 'Surfacing at sunset, the crew waved goodbye to smiling ocean whales!',
    cards: [
      { id: 'st37-1', title: 'Submarine', illustration: 'submarine', sentence: 'The trusty yellow submarine steered softly over coral.' },
      { id: 'st37-2', title: 'Whale', illustration: 'whale', sentence: 'A gentle blue whale sang deep reef greetings.' },
      { id: 'st37-3', title: 'Seahorse', illustration: 'seahorse', sentence: 'Curly orange seahorses swayed in tall sea grass.' },
      { id: 'st37-4', title: 'Crab', illustration: 'crab', sentence: 'A cheerful beach crab waved hello from sand rocks.' },
      { id: 'st37-5', title: 'Compass', illustration: 'compass', sentence: 'Our brass compass kept our deep ocean course true.' },
      { id: 'st37-6', title: 'Dolphin', illustration: 'dolphin', sentence: 'Playful dolphins raced beside the glowing window.' },
    ],
  },
  {
    title: 'Hedgehog Brass Band',
    opener: 'Beneath festive lantern trees, woodland animals tuned instruments for Saturday evening concert.',
    ending: 'After a joyful encore, the crowd cheered loud and proud!',
    cards: [
      { id: 'st38-1', title: 'Hedgehog', illustration: 'hedgehog', sentence: 'Little hedgehog tapped a bright parade beat.' },
      { id: 'st38-2', title: 'Trumpet', illustration: 'trumpet', sentence: 'Golden trumpets rang proud fanfares across the lawn.' },
      { id: 'st38-3', title: 'Violin', illustration: 'violin', sentence: 'Warm violin bows drew gentle woodland harmonies.' },
      { id: 'st38-4', title: 'Drum', illustration: 'drum', sentence: 'Booming drums kept every dancer stepping together.' },
      { id: 'st38-5', title: 'Guitar', illustration: 'guitar', sentence: 'Acoustic guitars strummed happy folk chords.' },
      { id: 'st38-6', title: 'Trophy', illustration: 'trophy', sentence: 'The forest orchestra earned a gleaming gold trophy!' },
    ],
  },
  {
    title: 'Pine Trail Campfire',
    opener: 'Following mountain compass marks, hikers pitched colourful tents in a pine clearing.',
    ending: 'Beneath glowing stars, stories warmed everyone around the embers!',
    cards: [
      { id: 'st39-1', title: 'Tent', illustration: 'tent', sentence: 'Our striped canvas tent stood cosy by pine trunks.' },
      { id: 'st39-2', title: 'Backpack', illustration: 'backpack', sentence: 'Sturdy backpacks rested neatly beside wooden benches.' },
      { id: 'st39-3', title: 'Compass', illustration: 'compass', sentence: 'Our pocket compass pointed cleanly north up the ridge.' },
      { id: 'st39-4', title: 'Lantern', illustration: 'lantern', sentence: 'A warm camp lantern hung high from a branch.' },
      { id: 'st39-5', title: 'Deer', illustration: 'deer', sentence: 'A shy deer trotted gently past distant ferns.' },
      { id: 'st39-6', title: 'Star', illustration: 'star', sentence: 'Clear mountain stars twinkled straight overhead.' },
    ],
  },
  {
    title: 'Flamingo Sunset Lagoon',
    opener: 'Pink reflections shimmered across quiet waters where tall tropical birds rested at dusk.',
    ending: 'Drifting ripples carried peaceful music until morning!',
    cards: [
      { id: 'st40-1', title: 'Flamingo', illustration: 'flamingo', sentence: 'Bright flamingos stood gracefully on mirror waters.' },
      { id: 'st40-2', title: 'Pineapple', illustration: 'pineapple', sentence: 'Sweet island pineapples ripened near sandy banks.' },
      { id: 'st40-3', title: 'Crab', illustration: 'crab', sentence: 'Tiny crabs tiptoed along mossy shore pebbles.' },
      { id: 'st40-4', title: 'Sailboat', illustration: 'sailboat', sentence: 'White canvas sails drifted lazily near the horizon.' },
      { id: 'st40-5', title: 'Turtle', illustration: 'turtle', sentence: 'A quiet turtle poked up for evening air.' },
      { id: 'st40-6', title: 'Sun', illustration: 'sun', sentence: 'Golden sunset rays painted lagoon ripples peach.' },
    ],
  },
  {
    title: 'Squirrel Acorn Hollow',
    opener: 'Golden maple leaves tumbled outside our oak nook as squirrel counted crunchy winter supplies.',
    ending: 'Safe and warm inside the hollow, forest friends shared bedtime tea!',
    cards: [
      { id: 'st41-1', title: 'Squirrel', illustration: 'squirrel', sentence: 'Speedy squirrel carried big nuts up spiral bark.' },
      { id: 'st41-2', title: 'Acorn', illustration: 'acorn', sentence: 'Glossy acorns filled every wooden storage jar.' },
      { id: 'st41-3', title: 'Mushroom', illustration: 'mushroom', sentence: 'Red forest mushrooms lined the mossy doorstep.' },
      { id: 'st41-4', title: 'Owl', illustration: 'owl', sentence: 'Neighbour owl checked in from the upper branch.' },
      { id: 'st41-5', title: 'Plum', illustration: 'plum', sentence: 'Dried purple plums sweetened the autumn table.' },
      { id: 'st41-6', title: 'Key', illustration: 'key', sentence: 'A shiny brass key locked the pantry cupboard safe.' },
    ],
  },
  {
    title: 'Sunny Park Scooter Race',
    opener: 'Cheered by friends along smooth park loops, young riders lined up wearing colourful helmets.',
    ending: 'High-fives and golden trophies celebrated fair play for every racer!',
    cards: [
      { id: 'st42-1', title: 'Scooter', illustration: 'scooter', sentence: 'Bright scooters zipped smoothly around chalk cones.' },
      { id: 'st42-2', title: 'Skateboard', illustration: 'skateboard', sentence: 'Skaters carved gentle S-turns down the sunny path.' },
      { id: 'st42-3', title: 'Bicycle', illustration: 'bicycle', sentence: 'Bell-ringing bikes paced the cheerful relay lap.' },
      { id: 'st42-4', title: 'Clock', illustration: 'clock', sentence: 'The park stopwatch clocked friendly finish times.' },
      { id: 'st42-5', title: 'Milk', illustration: 'milk', sentence: 'Cold milk bottles refreshed everyone at the table.' },
      { id: 'st42-6', title: 'Trophy', illustration: 'trophy', sentence: 'Every rider cheered as the gold cup shone!' },
    ],
  },
  {
    title: 'Secret Garden Key',
    opener: 'Hidden behind ivy vines stood an arched wooden door waiting for its missing golden key.',
    ending: 'With a soft click, a sunlit wonderland of blooms opened before us!',
    cards: [
      { id: 'st43-1', title: 'Key', illustration: 'key', sentence: 'A patterned brass key glinted inside mossy roots.' },
      { id: 'st43-2', title: 'Castle', illustration: 'castle', sentence: 'Ivy stone arches led toward a peaceful courtyard.' },
      { id: 'st43-3', title: 'Flower', illustration: 'flower', sentence: 'Fragrant blossoms bloomed beside pebble paths.' },
      { id: 'st43-4', title: 'Paintbrush', illustration: 'paintbrush', sentence: 'Artists set up easels to sketch bright petals.' },
      { id: 'st43-5', title: 'Koala', illustration: 'koala', sentence: 'A plush koala sat calmly on a stone bench.' },
      { id: 'st43-6', title: 'Butterfly', illustration: 'butterfly', sentence: 'Blue butterflies guided visitors past sunny ponds.' },
    ],
  },
  {
    title: 'Backyard Science Bench',
    opener: 'Curious young inventors laid out magnets, lenses, paints, and timers across the sunny patio table.',
    ending: 'Every tiny question unlocked a brand-new discovery!',
    cards: [
      { id: 'st44-1', title: 'Magnet', illustration: 'magnet', sentence: 'Horseshoe magnets clicked playfully onto steel clips.' },
      { id: 'st44-2', title: 'Telescope', illustration: 'telescope', sentence: 'Our sky telescope stood poised for starry evenings.' },
      { id: 'st44-3', title: 'Compass', illustration: 'compass', sentence: 'Magnetic needles swung north toward the oak tree.' },
      { id: 'st44-4', title: 'Clock', illustration: 'clock', sentence: 'Timers clocked how fast toy sailboats crossed tubs.' },
      { id: 'st44-5', title: 'Paintbrush', illustration: 'paintbrush', sentence: 'Bright charts recorded every colourful result.' },
      { id: 'st44-6', title: 'Trophy', illustration: 'trophy', sentence: 'Science club earned a gleaming gold explorer cup!' },
    ],
  },
];

export function getStoryDeckForPack(variantSeed: number): StoryDeck {
  return STORY_DECKS[variantSeed % STORY_DECKS.length];
}

// 8. Recognize & Name — 45 completely distinct themed 4-item vocabulary boards
export interface RecognizeItem {
  id: string;
  name: string;
  illustration: string;
  clue: string;
  soundText?: string;
}

export const RECOGNIZE_PACKS: RecognizeItem[][] = [
  // Basic 0..9
  // 0: Pets & Farm Sounds
  [
    { id: 'rec0-1', name: 'Cat', illustration: 'cat', clue: 'Purrs softly and loves cosy naps in sunny windows.', soundText: 'Meow, meow!' },
    { id: 'rec0-2', name: 'Dog', illustration: 'dog', clue: 'Wags its tail happily and plays fetch in the park.', soundText: 'Woof, woof!' },
    { id: 'rec0-3', name: 'Cow', illustration: 'cow', clue: 'Munches meadow grass and gives creamy milk.', soundText: 'Moooo!' },
    { id: 'rec0-4', name: 'Duck', illustration: 'duck', clue: 'Paddles smoothly across ponds with webbed feet.', soundText: 'Quack, quack!' },
  ],
  // 1: Orchard Fruit Words
  [
    { id: 'rec1-1', name: 'Apple', illustration: 'apple', clue: 'Crisp, crunchy red fruit picked fresh from orchard trees.' },
    { id: 'rec1-2', name: 'Banana', illustration: 'banana', clue: 'Soft sweet fruit inside a sunny yellow peel.' },
    { id: 'rec1-3', name: 'Strawberry', illustration: 'strawberry', clue: 'Bright red berry covered with tiny golden seeds outside.' },
    { id: 'rec1-4', name: 'Orange', illustration: 'orange', clue: 'Round citrus fruit bursting with sunny vitamin C.' },
  ],
  // 2: Garden Critters
  [
    { id: 'rec2-1', name: 'Butterfly', illustration: 'butterfly', clue: 'Flutters lightly from petal to petal on painted wings.' },
    { id: 'rec2-2', name: 'Bee', illustration: 'bee', clue: 'Collects sweet nectar and makes golden hive honey.', soundText: 'Bzzzzz!' },
    { id: 'rec2-3', name: 'Ladybug', illustration: 'ladybug', clue: 'Tiny round beetle wearing a spotted bright red coat.' },
    { id: 'rec2-4', name: 'Snail', illustration: 'snail', clue: 'Glides softly carrying a cosy spiral shell home.' },
  ],
  // 3: Wild Savanna Friends
  [
    { id: 'rec3-1', name: 'Lion', illustration: 'lion', clue: 'Mighty savanna cat with a warm golden mane.', soundText: 'Roooar!' },
    { id: 'rec3-2', name: 'Elephant', illustration: 'elephant', clue: 'Gentle giant with big ears and a long playful trunk.', soundText: 'Pawoo!' },
    { id: 'rec3-3', name: 'Giraffe', illustration: 'giraffe', clue: 'Tallest land animal reaching high tree leaves.' },
    { id: 'rec3-4', name: 'Zebra', illustration: 'zebra', clue: 'Fast grassland runner in black and white stripes.' },
  ],
  // 4: Bright Sky Wonders
  [
    { id: 'rec4-1', name: 'Sun', illustration: 'sun', clue: 'Warm glowing star lighting up our bright daytime sky.' },
    { id: 'rec4-2', name: 'Moon', illustration: 'moon', clue: 'Shines softly at night as a crescent or bright circle.' },
    { id: 'rec4-3', name: 'Star', illustration: 'star', clue: 'Twinkles high above in sparkling evening skies.' },
    { id: 'rec4-4', name: 'Rainbow', illustration: 'rainbow', clue: 'Seven bright coloured stripes after gentle rain.' },
  ],
  // 5: Bakery & Sweet Treats
  [
    { id: 'rec5-1', name: 'Cake', illustration: 'cake', clue: 'Layered birthday dessert topped with cheerful candles.' },
    { id: 'rec5-2', name: 'Cupcake', illustration: 'cupcake', clue: 'Little frosted sponge treat baked inside a paper cup.' },
    { id: 'rec5-3', name: 'Donut', illustration: 'donut', clue: 'Ring-shaped sweet pastry glazed in sprinkles.' },
    { id: 'rec5-4', name: 'Cherry', illustration: 'cherry', clue: 'Shiny pair of sweet ruby fruits hanging from one stem.' },
  ],
  // 6: Pond & Hop Friends
  [
    { id: 'rec6-1', name: 'Frog', illustration: 'frog', clue: 'Green pond jumper who loves wide lily pads.', soundText: 'Ribbit, ribbit!' },
    { id: 'rec6-2', name: 'Rabbit', illustration: 'rabbit', clue: 'Soft fluffy bunny with tall ears who hops fast.' },
    { id: 'rec6-3', name: 'Duck', illustration: 'duck', clue: 'Water bird with yellow feathers and flat bill.', soundText: 'Quack, quack!' },
    { id: 'rec6-4', name: 'Turtle', illustration: 'turtle', clue: 'Swims smoothly carrying a patterned green shell.' },
  ],
  // 7: Juicy Berry Harvest
  [
    { id: 'rec7-1', name: 'Watermelon', illustration: 'watermelon', clue: 'Big green-striped summer fruit full of pink juice.' },
    { id: 'rec7-2', name: 'Grapes', illustration: 'grapes', clue: 'Sweet round purple berries clustered on vines.' },
    { id: 'rec7-3', name: 'Pear', illustration: 'pear', clue: 'Bell-shaped golden green orchard fruit.' },
    { id: 'rec7-4', name: 'Carrot', illustration: 'carrot', clue: 'Crisp orange root vegetable loved by bunnies!' },
  ],
  // 8: Cozy Playroom Toys
  [
    { id: 'rec8-1', name: 'Teddy', illustration: 'teddy', clue: 'Soft stitched bear buddy made for warm bedtime hugs.' },
    { id: 'rec8-2', name: 'Book', illustration: 'book', clue: 'Filled with colourful pages of stories and facts.' },
    { id: 'rec8-3', name: 'Guitar', illustration: 'guitar', clue: 'Six-string wooden instrument strummed for sunny songs.' },
    { id: 'rec8-4', name: 'Drum', illustration: 'drum', clue: 'Keep steady beats by tapping its round top!', soundText: 'Boom, tap, boom!' },
  ],
  // 9: Backyard Nature
  [
    { id: 'rec9-1', name: 'Flower', illustration: 'flower', clue: 'Bright smiling petals swaying in sunny grass.' },
    { id: 'rec9-2', name: 'Tree', illustration: 'tree', clue: 'Tall shady oak trunk topped with lush green leaves.' },
    { id: 'rec9-3', name: 'Mushroom', illustration: 'mushroom', clue: 'Spotted forest cap sprouting beside cool roots.' },
    { id: 'rec9-4', name: 'Bird', illustration: 'bird', clue: 'Feathered friend singing morning tunes.', soundText: 'Tweet, tweet!' },
  ],

  // Intermediate 10..19
  // 10: Town Wheels & Sirens
  [
    { id: 'rec10-1', name: 'Car', illustration: 'car', clue: 'Four-wheeled family ride zooming safely down roads.', soundText: 'Beep, beep!' },
    { id: 'rec10-2', name: 'Bus', illustration: 'bus', clue: 'Bright yellow vehicle carrying students to school.' },
    { id: 'rec10-3', name: 'Fire Truck', illustration: 'fire_truck', clue: 'Red emergency engine with tall ladders and hoses.', soundText: 'Wee-ooo, wee-ooo!' },
    { id: 'rec10-4', name: 'Bicycle', illustration: 'bicycle', clue: 'Human-powered two-wheeler steered with handlebars.' },
  ],
  // 11: Coral Reef Explorers
  [
    { id: 'rec11-1', name: 'Clownfish', illustration: 'clownfish', clue: 'Bright orange striped fish nestled in sea coral.' },
    { id: 'rec11-2', name: 'Dolphin', illustration: 'dolphin', clue: 'Playful ocean jumper whistling to its pod.', soundText: 'Click, whistle!' },
    { id: 'rec11-3', name: 'Octopus', illustration: 'octopus', clue: 'Clever sea friend with eight suction-cup arms.' },
    { id: 'rec11-4', name: 'Turtle', illustration: 'turtle', clue: 'Ocean glider steering calmly with front flippers.' },
  ],
  // 12: Woodland Neighbours
  [
    { id: 'rec12-1', name: 'Bear', illustration: 'bear', clue: 'Fuzzy forest bear who loves sweet berries and naps.' },
    { id: 'rec12-2', name: 'Fox', illustration: 'fox', clue: 'Quick orange woodland friend with a fluffy tail.' },
    { id: 'rec12-3', name: 'Owl', illustration: 'owl', clue: 'Nocturnal forest bird watching from oak hollows.', soundText: 'Hoo, hooo!' },
    { id: 'rec12-4', name: 'Panda', illustration: 'panda', clue: 'Gentle black-and-white bear munching fresh bamboo.' },
  ],
  // 13: Wings Over Clouds
  [
    { id: 'rec13-1', name: 'Airplane', illustration: 'airplane', clue: 'Fixed-wing jet soaring smoothly above clouds.' },
    { id: 'rec13-2', name: 'Helicopter', illustration: 'helicopter', clue: 'Hovers straight up using spinning rotor blades.' },
    { id: 'rec13-3', name: 'Rocket', illustration: 'rocket', clue: 'Launches brave astronauts past Earth into space.', soundText: '3, 2, 1, Blast off!' },
    { id: 'rec13-4', name: 'Balloon', illustration: 'balloon', clue: 'Drifts gently upward carried by warm air.' },
  ],
  // 14: Harbour & Track Travel
  [
    { id: 'rec14-1', name: 'Train', illustration: 'train', clue: 'Iron engine pulling cars along steel tracks.', soundText: 'Choo-choo!' },
    { id: 'rec14-2', name: 'Boat', illustration: 'boat', clue: 'Sturdy motor vessel skimming peacefully across lakes.' },
    { id: 'rec14-3', name: 'Sailboat', illustration: 'sailboat', clue: 'Catches smooth ocean winds in tall white sails.' },
    { id: 'rec14-4', name: 'Kite', illustration: 'kite', clue: 'Dances in park breezes tethered by a light string.' },
  ],
  // 15: Royal Storybook Kingdom
  [
    { id: 'rec15-1', name: 'Castle', illustration: 'castle', clue: 'Tall stone fortress with spires and fluttering flags.' },
    { id: 'rec15-2', name: 'Crown', illustration: 'crown', clue: 'Gleaming golden headpiece set with bright gems.' },
    { id: 'rec15-3', name: 'Dinosaur', illustration: 'dinosaur', clue: 'Prehistoric scaly giant from ancient fern valleys.' },
    { id: 'rec15-4', name: 'Star', illustration: 'star', clue: 'Bright celestial beacon shining over palace roofs.' },
  ],
  // 16: Winter Frost Friends
  [
    { id: 'rec16-1', name: 'Penguin', illustration: 'penguin', clue: 'Tuxedo swimmer gliding across sparkling ice sheets.' },
    { id: 'rec16-2', name: 'Snowman', illustration: 'snowman', clue: 'Built from three snowballs with a warm red scarf.' },
    { id: 'rec16-3', name: 'Owl', illustration: 'owl', clue: 'Fluffy winter bird resting quietly in snowy pines.' },
    { id: 'rec16-4', name: 'Bear', illustration: 'bear', clue: 'Warm furry cub exploring frosty evergreen woods.' },
  ],
  // 17: Rainy & Windy Days
  [
    { id: 'rec17-1', name: 'Umbrella', illustration: 'umbrella', clue: 'Opens wide overhead to shield you from raindrops.' },
    { id: 'rec17-2', name: 'Rainbow', illustration: 'rainbow', clue: 'Vibrant prism arc glowing when sun meets rain.' },
    { id: 'rec17-3', name: 'Frog', illustration: 'frog', clue: 'Loves splashing happily after cool afternoon showers.' },
    { id: 'rec17-4', name: 'Duck', illustration: 'duck', clue: 'Sheds raindrops right off waterproof feathers.' },
  ],
  // 18: Healthy Picnic Basket
  [
    { id: 'rec18-1', name: 'Apple', illustration: 'apple', clue: 'Sweet orchard fruit packed fresh for lunchtime crunch.' },
    { id: 'rec18-2', name: 'Pear', illustration: 'pear', clue: 'Juicy green fruit tapering toward a leafy stem.' },
    { id: 'rec18-3', name: 'Carrot', illustration: 'carrot', clue: 'Bright vitamin-rich veggie pulled crisp from gardens.' },
    { id: 'rec18-4', name: 'Watermelon', illustration: 'watermelon', clue: 'Cool juicy melon sliced into bright pink triangles.' },
  ],
  // 19: Music & Story Hour
  [
    { id: 'rec19-1', name: 'Trumpet', illustration: 'trumpet', clue: 'Shiny brass horn cheering parades with bright notes.' },
    { id: 'rec19-2', name: 'Violin', illustration: 'violin', clue: 'Four-string wooden instrument played gracefully with a bow.' },
    { id: 'rec19-3', name: 'Book', illustration: 'book', clue: 'Opens whole new worlds of pictures and words.' },
    { id: 'rec19-4', name: 'Paintbrush', illustration: 'paintbrush', clue: 'Soft-bristle brush sweeping bright colours across art pages.' },
  ],
  // 20: Woodland Mammals & Nuts
  [
    { id: 'rec30-1', name: 'Koala', illustration: 'koala', clue: 'Cuddly tree climber munching fragrant eucalyptus leaves.' },
    { id: 'rec30-2', name: 'Hedgehog', illustration: 'hedgehog', clue: 'Small garden mammal wearing soft protective spines.' },
    { id: 'rec30-3', name: 'Squirrel', illustration: 'squirrel', clue: 'Busy tail-fluffing jumper storing autumn acorns.' },
    { id: 'rec30-4', name: 'Acorn', illustration: 'acorn', clue: 'Capped oak nut buried gently for winter snacks.' },
  ],
  // 21: Deep Ocean Explorers
  [
    { id: 'rec31-1', name: 'Whale', illustration: 'whale', clue: 'Giant gentle ocean mammal singing across blue water.' },
    { id: 'rec31-2', name: 'Crab', illustration: 'crab', clue: 'Sideways beach walker carrying two tidy red claws.' },
    { id: 'rec31-3', name: 'Seahorse', illustration: 'seahorse', clue: 'Curly-tailed reef fish hovering upright in sea grass.' },
    { id: 'rec31-4', name: 'Submarine', illustration: 'submarine', clue: 'Underwater vessel peeking out with a bright periscope.' },
  ],
  // 22: Fresh Kitchen & Market
  [
    { id: 'rec32-1', name: 'Pineapple', illustration: 'pineapple', clue: 'Spiky-crowned golden fruit tasting sweet and tropical.' },
    { id: 'rec32-2', name: 'Avocado', illustration: 'avocado', clue: 'Creamy green fruit hiding a round stone inside.' },
    { id: 'rec32-3', name: 'Croissant', illustration: 'croissant', clue: 'Flaky buttery crescent bread baked golden warm.' },
    { id: 'rec32-4', name: 'Milk', illustration: 'milk', clue: 'Cool creamy dairy drink poured tall beside cookies.' },
  ],
  // 23: Country Harvest & Wheels
  [
    { id: 'rec33-1', name: 'Tractor', illustration: 'tractor', clue: 'Strong farm engine rolling on giant knobby tires.' },
    { id: 'rec33-2', name: 'Windmill', illustration: 'windmill', clue: 'Four breezy sails spinning cleanly over meadow hills.' },
    { id: 'rec33-3', name: 'Pumpkin', illustration: 'pumpkin', clue: 'Bright ribbed orange squash grown along garden vines.' },
    { id: 'rec33-4', name: 'Plum', illustration: 'plum', clue: 'Glossy sweet purple fruit picked fresh in summer.' },
  ],
  // 24: Orchestra & Park Riders
  [
    { id: 'rec34-1', name: 'Trumpet', illustration: 'trumpet', clue: 'Shiny brass horn cheering parades with bright notes.' },
    { id: 'rec34-2', name: 'Violin', illustration: 'violin', clue: 'Four-string wooden instrument played gracefully with a bow.' },
    { id: 'rec34-3', name: 'Scooter', illustration: 'scooter', clue: 'Kick-along two-wheeler steered cleanly on park paths.' },
    { id: 'rec34-4', name: 'Skateboard', illustration: 'skateboard', clue: 'Four-wheel balanced deck rolling smoothly outdoors.' },
  ],

  // Difficult 25..44
  // 20: Nocturnal & Space Watch
  [
    { id: 'rec20-1', name: 'Moon', illustration: 'moon', clue: 'Reflects sunlight around Earth in gentle monthly phases.' },
    { id: 'rec20-2', name: 'Star', illustration: 'star', clue: 'Giant blazing sun shining light-years across space.' },
    { id: 'rec20-3', name: 'Rocket', illustration: 'rocket', clue: 'Multi-stage spacecraft pushing astronauts into orbit.' },
    { id: 'rec20-4', name: 'Owl', illustration: 'owl', clue: 'Silent night flyer spotting mice by starlight.' },
  ],
  // 21: Prehistoric & Wild Habitats
  [
    { id: 'rec21-1', name: 'Dinosaur', illustration: 'dinosaur', clue: 'Lived millions of years ago long before cities existed.' },
    { id: 'rec21-2', name: 'Lion', illustration: 'lion', clue: 'Apex cat resting beside golden savanna rocks.' },
    { id: 'rec21-3', name: 'Elephant', illustration: 'elephant', clue: 'Largest land mammal using its trunk like a clever hand.' },
    { id: 'rec21-4', name: 'Giraffe', illustration: 'giraffe', clue: 'Browses high acacia leaves with its long neck.' },
  ],
  // 22: Insects & Pollinators
  [
    { id: 'rec22-1', name: 'Bee', illustration: 'bee', clue: 'Vital pollinator carrying pollen from bloom to bloom.' },
    { id: 'rec22-2', name: 'Butterfly', illustration: 'butterfly', clue: 'Transforms inside a chrysalis before spreading wings.' },
    { id: 'rec22-3', name: 'Ladybug', illustration: 'ladybug', clue: 'Helpful garden beetle guarding leaves from aphids.' },
    { id: 'rec22-4', name: 'Flower', illustration: 'flower', clue: 'Bright colourful bloom welcoming helpful pollinators.' },
  ],
  // 23: Marine Science Crew
  [
    { id: 'rec23-1', name: 'Dolphin', illustration: 'dolphin', clue: 'Ocean mammal using echolocation clicks underwater.' },
    { id: 'rec23-2', name: 'Octopus', illustration: 'octopus', clue: 'Smart camouflage master with three beating hearts.' },
    { id: 'rec23-3', name: 'Clownfish', illustration: 'clownfish', clue: 'Symbiotic reef swimmer sheltered by anemones.' },
    { id: 'rec23-4', name: 'Penguin', illustration: 'penguin', clue: 'Southern hemisphere seabird built for icy dives.' },
  ],
  // 24: Botanical Trail Words
  [
    { id: 'rec24-1', name: 'Tree', illustration: 'tree', clue: 'Produces fresh oxygen and deep cool shade.' },
    { id: 'rec24-2', name: 'Mushroom', illustration: 'mushroom', clue: 'Forest decomposer spreading tiny microscopic spores.' },
    { id: 'rec24-3', name: 'Strawberry', illustration: 'strawberry', clue: 'Fragrant garden fruit dotted with outer seeds.' },
    { id: 'rec24-4', name: 'Grapes', illustration: 'grapes', clue: 'Vine berries ripening in sunny summer clusters.' },
  ],
  // 25: City Rescue & Transit
  [
    { id: 'rec25-1', name: 'Fire Truck', illustration: 'fire_truck', clue: 'High-ladder engine racing firefighters to safety calls.' },
    { id: 'rec25-2', name: 'Helicopter', illustration: 'helicopter', clue: 'Vertical-takeoff aircraft assisting air rescues.' },
    { id: 'rec25-3', name: 'Train', illustration: 'train', clue: 'Efficient electric or steam railway transport.' },
    { id: 'rec25-4', name: 'Bus', illustration: 'bus', clue: 'Multi-passenger coach linking neighbourhoods.' },
  ],
  // 26: Wind, Water & Weather
  [
    { id: 'rec26-1', name: 'Sailboat', illustration: 'sailboat', clue: 'Uses wind energy along angled canvas sails.' },
    { id: 'rec26-2', name: 'Kite', illustration: 'kite', clue: 'Aerodynamic diamond frame lifted by steady breezes.' },
    { id: 'rec26-3', name: 'Rainbow', illustration: 'rainbow', clue: 'Optical spectrum bent inside water droplets.' },
    { id: 'rec26-4', name: 'Sun', illustration: 'sun', clue: 'Drives Earth’s weather, warmth, and plant growth.' },
  ],
  // 27: Festive Celebration Table
  [
    { id: 'rec27-1', name: 'Cake', illustration: 'cake', clue: 'Centerpiece celebration dessert baked with frosting.' },
    { id: 'rec27-2', name: 'Cupcake', illustration: 'cupcake', clue: 'Individual frosted sponge topped with a berry.' },
    { id: 'rec27-3', name: 'Donut', illustration: 'donut', clue: 'Sweet ringed confection glazed in bright icing.' },
    { id: 'rec27-4', name: 'Balloon', illustration: 'balloon', clue: 'Colourful lighter-than-air party decoration.' },
  ],
  // 28: Fairytale Legends
  [
    { id: 'rec28-1', name: 'Castle', illustration: 'castle', clue: 'Medieval stone stronghold with turrets and drawbridge.' },
    { id: 'rec28-2', name: 'Crown', illustration: 'crown', clue: 'Ceremonial gold band worn by storybook monarchs.' },
    { id: 'rec28-3', name: 'Fox', illustration: 'fox', clue: 'Clever woodland character in classic fables.' },
    { id: 'rec28-4', name: 'Panda', illustration: 'panda', clue: 'Peaceful mountain bear from misty bamboo forests.' },
  ],
  // 29: World Flavours & Fruits
  [
    { id: 'rec29-1', name: 'Banana', illustration: 'banana', clue: 'Tropical bunch fruit packed with steady energy.' },
    { id: 'rec29-2', name: 'Orange', illustration: 'orange', clue: 'Fragrant segmented citrus grown in sunny groves.' },
    { id: 'rec29-3', name: 'Cherry', illustration: 'cherry', clue: 'Tart-sweet stone fruit ripening in early summer.' },
    { id: 'rec29-4', name: 'Zebra', illustration: 'zebra', clue: 'African equine known for dazzling stripe camouflage.' },
  ],
  // 35: Camping & Night Trails
  [
    { id: 'rec35-1', name: 'Tent', illustration: 'tent', clue: 'Domed fabric camp shelter pitched beneath tall pines.' },
    { id: 'rec35-2', name: 'Backpack', illustration: 'backpack', clue: 'Padded twin-strap pack carrying books and trail snacks.' },
    { id: 'rec35-3', name: 'Lantern', illustration: 'lantern', clue: 'Warm handled camp light glowing safely in dusk.' },
    { id: 'rec35-4', name: 'Compass', illustration: 'compass', clue: 'Magnetic pocket needle pointing steadily toward North.' },
  ],
  // 36: Science, Art & Time
  [
    { id: 'rec36-1', name: 'Telescope', illustration: 'telescope', clue: 'Optical lens tube bringing moon craters and stars near.' },
    { id: 'rec36-2', name: 'Magnet', illustration: 'magnet', clue: 'Red horseshoe bar pulling iron objects with invisible force.' },
    { id: 'rec36-3', name: 'Clock', illustration: 'clock', clue: 'Two ticking hands telling hours and minutes cleanly.' },
    { id: 'rec36-4', name: 'Paintbrush', illustration: 'paintbrush', clue: 'Soft-bristle tool sweeping bright watercolours across art.' },
  ],
  // 37: Tropical Lagoon & Woods
  [
    { id: 'rec37-1', name: 'Flamingo', illustration: 'flamingo', clue: 'Rosy wading bird balancing calmly on one slender leg.' },
    { id: 'rec37-2', name: 'Deer', illustration: 'deer', clue: 'Graceful woodland browser stepping lightly on hooves.' },
    { id: 'rec37-3', name: 'Key', illustration: 'key', clue: 'Notched golden opener unlocking treasure boxes safely.' },
    { id: 'rec37-4', name: 'Trophy', illustration: 'trophy', clue: 'Gleaming championship cup rewarding bright teamwork.' },
  ],
  // 38: Marine Engineers & Whales
  [
    { id: 'rec38-1', name: 'Submarine', illustration: 'submarine', clue: 'Deep-diving sea vessel using water tanks to submerge.' },
    { id: 'rec38-2', name: 'Whale', illustration: 'whale', clue: 'Air-breathing ocean giant surfacing for tall sprays.' },
    { id: 'rec38-3', name: 'Compass', illustration: 'compass', clue: 'Essential navigation tool showing true sea bearings.' },
    { id: 'rec38-4', name: 'Seahorse', illustration: 'seahorse', clue: 'Tiny armoured fish clinging gently with its curled tail.' },
  ],
  // 39: Autumn Forest Harvest
  [
    { id: 'rec39-1', name: 'Acorn', illustration: 'acorn', clue: 'Hard-shelled oak nut sprouting tall future trees.' },
    { id: 'rec39-2', name: 'Squirrel', illustration: 'squirrel', clue: 'Nimble climber using a bushy tail for mid-air balance.' },
    { id: 'rec39-3', name: 'Hedgehog', illustration: 'hedgehog', clue: 'Nocturnal garden helper munching beetles at twilight.' },
    { id: 'rec39-4', name: 'Pumpkin', illustration: 'pumpkin', clue: 'Giant autumn squash grown from yellow blossoms.' },
  ],
  // 40: Bakery Morning Delights
  [
    { id: 'rec40-1', name: 'Croissant', illustration: 'croissant', clue: 'Layered pastry folded with butter before baking crisp.' },
    { id: 'rec40-2', name: 'Milk', illustration: 'milk', clue: 'Nutrient-rich dairy glass helping growing bones stay sturdy.' },
    { id: 'rec40-3', name: 'Cherry', illustration: 'cherry', clue: 'Bright ruby orchard fruit paired neatly on a stem.' },
    { id: 'rec40-4', name: 'Cupcake', illustration: 'cupcake', clue: 'Golden frosted mini cake topped with sweet swirls.' },
  ],
  // 41: Clean Energy & Farming
  [
    { id: 'rec41-1', name: 'Windmill', illustration: 'windmill', clue: 'Converts steady wind power into gentle spinning motion.' },
    { id: 'rec41-2', name: 'Tractor', illustration: 'tractor', clue: 'Heavy-traction engine helping plough and harvest fields.' },
    { id: 'rec41-3', name: 'Plum', illustration: 'plum', clue: 'Stone fruit ripening deep violet across sunny orchards.' },
    { id: 'rec41-4', name: 'Koala', illustration: 'koala', clue: 'Australian eucalyptus feeder resting most of the day.' },
  ],
  // 42: Brass & String Stage
  [
    { id: 'rec42-1', name: 'Trumpet', illustration: 'trumpet', clue: 'Presses three valves to bend bright brass sound waves.' },
    { id: 'rec42-2', name: 'Violin', illustration: 'violin', clue: 'Resonant wood chamber singing under horsehair strings.' },
    { id: 'rec42-3', name: 'Trophy', illustration: 'trophy', clue: 'Polished award cup given for musical or puzzle mastery.' },
    { id: 'rec42-4', name: 'Paintbrush', illustration: 'paintbrush', clue: 'Creative craft brush mixing soft pastels and bold shades.' },
  ],
  // 43: Trail & Astronomy Gear
  [
    { id: 'rec43-1', name: 'Telescope', illustration: 'telescope', clue: 'Curved glass lenses bringing distant planets clearly in view.' },
    { id: 'rec43-2', name: 'Lantern', illustration: 'lantern', clue: 'Weather-shielded lamp brightening starry evening camps.' },
    { id: 'rec43-3', name: 'Tent', illustration: 'tent', clue: 'Flexible dome poles keeping campers dry under stars.' },
    { id: 'rec43-4', name: 'Backpack', illustration: 'backpack', clue: 'Balanced daypack organizing water, maps, and warm layers.' },
  ],
  // 44: Motion, Clocks & Curiosity
  [
    { id: 'rec44-1', name: 'Scooter', illustration: 'scooter', clue: 'Low-deck park ride gliding swiftly on two wheels.' },
    { id: 'rec44-2', name: 'Skateboard', illustration: 'skateboard', clue: 'Wooden balance board turning smoothly on four urethane wheels.' },
    { id: 'rec44-3', name: 'Magnet', illustration: 'magnet', clue: 'Invisible magnetic poles pulling North toward South.' },
    { id: 'rec44-4', name: 'Clock', illustration: 'clock', clue: 'Measures passing hours and minutes round twelve numerals.' },
  ],
];

export function getRecognizeItemsForPack(variantSeed: number): RecognizeItem[] {
  return RECOGNIZE_PACKS[variantSeed % RECOGNIZE_PACKS.length];
}
