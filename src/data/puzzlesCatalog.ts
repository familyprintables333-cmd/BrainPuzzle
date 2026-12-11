import {
  CategoryMeta,
  DifficultyLevel,
  PuzzleCategory,
  PuzzleItem,
  RankBadgeItem,
  StickerItem,
} from '../types/puzzle';

export const MASCOT_IMAGE = '/src/assets/images/3d_scenes/mascot.jpg';

export const CATEGORY_CARDS: CategoryMeta[] = [
  {
    category: 'Jigsaw',
    slug: 'jigsaw',
    title: 'Jigsaw',
    subtitle: 'Snap 3D picture pieces together',
    image: '/src/assets/images/3d_scenes/cat_jigsaw.jpg',
    themeColor: 'sky',
    offlineAlways: false,
  },
  {
    category: 'Memory',
    slug: 'memory',
    title: 'Memory Match',
    subtitle: 'Flip cards and find matching pairs',
    image: '/src/assets/images/3d_scenes/cat_memory.jpg',
    themeColor: 'yellow',
    offlineAlways: false,
  },
  {
    category: 'Spot the Difference',
    slug: 'spot',
    title: 'Spot the Difference',
    subtitle: 'Compare two 3D pictures closely',
    image: '/src/assets/images/3d_scenes/cat_spot.jpg',
    themeColor: 'green',
    offlineAlways: false,
  },
  {
    category: 'Mazes',
    slug: 'maze',
    title: 'Mazes',
    subtitle: 'Guide friends through winding paths',
    image: '/src/assets/images/3d_scenes/cat_maze.jpg',
    themeColor: 'sky',
    offlineAlways: false,
  },
  {
    category: 'Riddles',
    slug: 'riddles',
    title: 'Riddles',
    subtitle: 'Read playful clues and guess right',
    image: '/src/assets/images/3d_scenes/cat_riddles.jpg',
    themeColor: 'yellow',
    offlineAlways: false,
  },
  {
    category: 'Odd One Out',
    slug: 'odd',
    title: 'Odd One Out',
    subtitle: 'Spot the picture that does not fit',
    image: '/src/assets/images/3d_scenes/cat_odd.jpg',
    themeColor: 'coral',
    offlineAlways: false,
  },
  {
    category: 'Shadow Match',
    slug: 'shadow',
    title: 'Shadow Match',
    subtitle: 'Match each object to its shadow',
    image: '/src/assets/images/3d_scenes/cat_shadow.jpg',
    themeColor: 'sky',
    offlineAlways: false,
  },
  {
    category: 'Stories',
    slug: 'story',
    title: 'Picture Story Builder',
    subtitle: 'Pick story cards and tell a tale',
    image: '/src/assets/images/3d_scenes/cat_stories.jpg',
    themeColor: 'green',
    offlineAlways: true,
  },
  {
    category: 'Recognize',
    slug: 'recognize',
    title: 'Recognize & Name',
    subtitle: 'Learn names, clues & animal sounds',
    image: '/src/assets/images/3d_scenes/cat_recognize.jpg',
    themeColor: 'coral',
    offlineAlways: true,
  },
];

export const RANK_BADGES: RankBadgeItem[] = [
  {
    level: 'basic',
    id: 'rank-bronze',
    title: 'Bronze Explorer',
    subtitle: 'Complete all 90 Basic puzzles',
    accentBg: 'bg-amber-100',
    accentBorder: 'border-amber-400',
    accentText: 'text-amber-900',
  },
  {
    level: 'intermediate',
    id: 'rank-silver',
    title: 'Silver Thinker',
    subtitle: 'Complete all 90 Intermediate puzzles',
    accentBg: 'bg-sky-100',
    accentBorder: 'border-sky-400',
    accentText: 'text-sky-900',
  },
  {
    level: 'difficult',
    id: 'rank-gold',
    title: 'Gold Brain Master',
    subtitle: 'Complete all 90 Difficult puzzles',
    accentBg: 'bg-yellow-100',
    accentBorder: 'border-yellow-400',
    accentText: 'text-amber-950',
  },
];

// Dedicated 3D scenes used ONLY for Sticker Rewards (zero overlap with categories or puzzles)
export const STICKER_REWARDS: StickerItem[] = [
  {
    id: 'sticker-reef',
    name: 'Coral Reef Diver',
    sceneImage: '/src/assets/images/scene_3d_ocean_reef_1796990212789.jpg',
    requiredStars: 3,
    color: '#38BDF8',
  },
  {
    id: 'sticker-rocket',
    name: 'Astro Explorer',
    sceneImage: '/src/assets/images/scene_3d_space_rocket_1796990213291.jpg',
    requiredStars: 15,
    color: '#60A5FA',
  },
  {
    id: 'sticker-garden',
    name: 'Rainbow Meadow',
    sceneImage: '/src/assets/images/scene_3d_garden_butterfly_1796990213994.jpg',
    requiredStars: 45,
    color: '#4ADE80',
  },
  {
    id: 'sticker-farm',
    name: 'Sunny Barn Buddy',
    sceneImage: '/src/assets/images/scene_3d_farm_friends_1796990215108.jpg',
    requiredStars: 90,
    color: '#FACC15',
  },
  {
    id: 'sticker-playroom',
    name: 'Cozy Playroom Star',
    sceneImage: '/src/assets/images/scene_3d_cozy_playroom_1796990215748.jpg',
    requiredStars: 150,
    color: '#FF6B6B',
  },
];

interface PackEntry {
  title: string;
  sub: string;
  img: string;
  ill: string;
  color: 'sky' | 'yellow' | 'green' | 'coral';
}

const sceneImg = (name: string) => `/src/assets/images/3d_scenes/${name}.jpg`;
const coverImg = (prefix: string, idx1to30: number) =>
  `/src/assets/images/3d_covers/cover_${prefix}_${String(idx1to30).padStart(2, '0')}.jpg`;

const PACKS_BY_CATEGORY_AND_LEVEL: Record<
  PuzzleCategory,
  Record<DifficultyLevel, PackEntry[]>
> = {
  Jigsaw: {
    basic: [
      { title: 'Savanna Giraffe Friends', sub: 'Lion, giraffe & zebra by the river', img: sceneImg('scene_savanna_giraffe'), ill: 'lion', color: 'yellow' },
      { title: 'Sunny Puppy Park', sub: 'Playful puppies & red ball on the lawn', img: sceneImg('scene_puppy_park'), ill: 'dog', color: 'green' },
      { title: 'Crisp Apple Orchard', sub: 'Red apples & ladders in autumn sun', img: sceneImg('scene_apple_orchard'), ill: 'apple', color: 'coral' },
      { title: 'Sweet Berry Picnic', sub: 'Fresh berries & treats on a blanket', img: sceneImg('scene_berry_picnic'), ill: 'strawberry', color: 'coral' },
      { title: 'Summer Sandcastle Beach', sub: 'Bucket, shells & waves by sunny shore', img: sceneImg('scene_summer_beach'), ill: 'sailboat', color: 'sky' },
      { title: 'Spring Cherry Blossom', sub: 'Soft pink blossoms & fluttering wings', img: sceneImg('scene_spring_blossom'), ill: 'butterfly', color: 'green' },
      { title: 'Backyard Wooden Swing', sub: 'Sunbeams through oak leaves & garden', img: sceneImg('scene_backyard_swing'), ill: 'flower', color: 'green' },
      { title: 'Rainy Day Puppies', sub: 'Cute pups wearing raincoats in puddles', img: sceneImg('scene2_puppies_rain'), ill: 'umbrella', color: 'sky' },
      { title: 'Clover Meadow Bunny', sub: 'Soft bunny resting among lucky clovers', img: sceneImg('scene2_clover_bunny'), ill: 'rabbit', color: 'green' },
      { title: 'Happy Golden Sunshine', sub: 'Smiling warm sun glowing over clouds', img: sceneImg('scene2_smiling_sun'), ill: 'sun', color: 'yellow' },
    ],
    intermediate: [
      { title: 'Valley Steam Train', sub: 'Colourful train puffing over green hills', img: sceneImg('scene_steam_train'), ill: 'train', color: 'sky' },
      { title: 'Treehouse Reading Club', sub: 'Cozy woodland library in a giant oak', img: sceneImg('scene_treehouse_library'), ill: 'book', color: 'green' },
      { title: 'Ocean Aquarium Tunnel', sub: 'Sea turtles & rays swimming overhead', img: sceneImg('scene_aquarium_tunnel'), ill: 'dolphin', color: 'sky' },
      { title: 'Alpine Cable Car', sub: 'Bright cable car gliding over peaks', img: sceneImg('scene_cable_car'), ill: 'car', color: 'sky' },
      { title: 'Sunny Yellow School Bus', sub: 'Friendly bus rolling down leafy lanes', img: sceneImg('scene_school_bus'), ill: 'bus', color: 'yellow' },
      { title: 'Seahorse Coral Garden', sub: 'Tiny orange seahorse in glowing coral', img: sceneImg('scene_seahorse_coral'), ill: 'clownfish', color: 'coral' },
      { title: 'Tulip Windmill Meadow', sub: 'Wooden windmill surrounded by tulips', img: sceneImg('scene_windmill_tulips'), ill: 'flower', color: 'yellow' },
      { title: 'Snowy Mountain Tram', sub: 'Red alpine cabin soaring above snow', img: sceneImg('scene2_alpine_cablecar'), ill: 'snowman', color: 'sky' },
      { title: 'Garden Robot & Tulips', sub: 'Helpful robot watering spring blooms', img: sceneImg('scene2_robot_tulips'), ill: 'flower', color: 'green' },
      { title: 'Busy Fruit Market Stall', sub: 'Baskets of citrus, berries & melons', img: sceneImg('scene2_fruit_stall'), ill: 'orange', color: 'yellow' },
    ],
    difficult: [
      { title: 'Dino Valley Waterfall', sub: 'Friendly dinosaurs beside misty falls', img: sceneImg('scene_dino_waterfall'), ill: 'dinosaur', color: 'green' },
      { title: 'Fairytale Sky Castle', sub: 'Golden towers floating above clouds', img: sceneImg('scene_fairytale_castle'), ill: 'castle', color: 'coral' },
      { title: 'Crystal Rainbow Cavern', sub: 'Glowing purple gems inside a quiet cave', img: sceneImg('scene_crystal_cavern'), ill: 'star', color: 'sky' },
      { title: 'Sunny Desert Oasis', sub: 'Tall palm trees shading clear springs', img: sceneImg('scene_desert_oasis'), ill: 'sun', color: 'yellow' },
      { title: 'Emerald Mountain Falls', sub: 'Sparkling cascade over mossy rocks', img: sceneImg('scene_mountain_waterfall'), ill: 'tree', color: 'green' },
      { title: 'Savanna Watering Hole', sub: 'Elephants & birds cooling off at dusk', img: sceneImg('scene_watering_hole'), ill: 'elephant', color: 'yellow' },
      { title: 'Northern Lights Igloo', sub: 'Glowing aurora skies over snowy hills', img: sceneImg('scene2_polar_aurora'), ill: 'penguin', color: 'sky' },
      { title: 'Purple Lavender Windmill', sub: 'Sweet violet hills under golden breeze', img: sceneImg('scene2_lavender_windmill'), ill: 'butterfly', color: 'coral' },
      { title: 'Glowing Amethyst Cave', sub: 'Sparkling underground crystal lantern', img: sceneImg('scene2_crystal_cave'), ill: 'crown', color: 'sky' },
      { title: 'Enchanted Park Carousel', sub: 'Painted carousel beneath fairground glow', img: sceneImg('scene2_park_carousel'), ill: 'balloon', color: 'coral' },
    ],
  },
  Memory: {
    basic: [
      { title: 'Farm & Pond Pairs', sub: 'Match cow, duck, frog & bunny pairs', img: coverImg('memory', 1), ill: 'cow', color: 'green' },
      { title: 'Sweet Berry Harvest', sub: 'Match apple, berry, melon & grapes', img: coverImg('memory', 2), ill: 'strawberry', color: 'coral' },
      { title: 'Toy Town Vehicles', sub: 'Match red car, school bus, train & boat', img: coverImg('memory', 3), ill: 'car', color: 'yellow' },
      { title: 'Savanna Animal Pairs', sub: 'Match lion, elephant, giraffe & zebra', img: coverImg('memory', 4), ill: 'lion', color: 'yellow' },
      { title: 'Bright Sky Shapes', sub: 'Match sun, crescent moon, star & arc', img: coverImg('memory', 5), ill: 'sun', color: 'sky' },
      { title: 'Feathers & Whiskers', sub: 'Match kitty, puppy, bird & woodland owl', img: coverImg('memory', 6), ill: 'cat', color: 'coral' },
      { title: 'Garden Bug Buddies', sub: 'Match butterfly, bee, ladybug & bloom', img: coverImg('memory', 7), ill: 'butterfly', color: 'green' },
      { title: 'Ocean Swimmer Pairs', sub: 'Match clownfish, dolphin, octopus & turtle', img: coverImg('memory', 8), ill: 'clownfish', color: 'sky' },
      { title: 'Sweet Bakery Box', sub: 'Match cake, cupcake, donut & cherry', img: coverImg('memory', 9), ill: 'cupcake', color: 'coral' },
      { title: 'Up in the Sky', sub: 'Match rocket, chopper, jet & balloon', img: coverImg('memory', 10), ill: 'rocket', color: 'sky' },
    ],
    intermediate: [
      { title: 'Barnyard Meadow Mix', sub: 'Flip 12 cards for farm & pond pairs', img: coverImg('memory', 11), ill: 'dog', color: 'green' },
      { title: 'Orchard Fruit Basket', sub: 'Flip 12 juicy orchard fruit cards', img: coverImg('memory', 12), ill: 'banana', color: 'yellow' },
      { title: 'Wheels & Sails Mix', sub: 'Flip 12 cards for fire trucks & sails', img: coverImg('memory', 13), ill: 'fire_truck', color: 'coral' },
      { title: 'Wild Jungle Kingdoms', sub: 'Flip 12 cards for panda, dino & lion', img: coverImg('memory', 14), ill: 'panda', color: 'green' },
      { title: 'Sky & Garden Wonders', sub: 'Flip 12 cards of sky beams & blooms', img: coverImg('memory', 15), ill: 'rainbow', color: 'sky' },
      { title: 'Coastal Reef & Pond', sub: 'Flip 12 cards of ocean & pond swimmers', img: coverImg('memory', 16), ill: 'dolphin', color: 'sky' },
      { title: 'Deep Woods Friends', sub: 'Flip 12 cards of fox, bear & oak trees', img: coverImg('memory', 17), ill: 'fox', color: 'yellow' },
      { title: 'Tiny Crawlers Garden', sub: 'Flip 12 cards of busy bugs & garden', img: coverImg('memory', 18), ill: 'bee', color: 'green' },
      { title: 'Snack Party Table', sub: 'Flip 12 cards of frosted treats & fruit', img: coverImg('memory', 19), ill: 'donut', color: 'coral' },
      { title: 'Sky Flyers Match', sub: 'Flip 12 cards of rockets, kites & stars', img: coverImg('memory', 20), ill: 'kite', color: 'sky' },
    ],
    difficult: [
      { title: 'Grand Wildlife Safari', sub: 'Match 8 wild animal pairs from afar', img: coverImg('memory', 21), ill: 'elephant', color: 'green' },
      { title: 'Deep Sea Expedition', sub: 'Match 8 ocean & chilly water pairs', img: coverImg('memory', 22), ill: 'octopus', color: 'sky' },
      { title: 'World Fruit Fiesta', sub: 'Match 8 tropical & orchard fruit pairs', img: coverImg('memory', 23), ill: 'watermelon', color: 'coral' },
      { title: 'Mega Transit Station', sub: 'Match 8 road, rail, sea & air rides', img: coverImg('memory', 24), ill: 'train', color: 'yellow' },
      { title: 'Weather & Skies Challenge', sub: 'Match 8 sky, wind & umbrella pairs', img: coverImg('memory', 25), ill: 'umbrella', color: 'sky' },
      { title: 'Forest Floor Explorers', sub: 'Match 8 forest bugs, fungi & roots', img: coverImg('memory', 26), ill: 'ladybug', color: 'green' },
      { title: 'Storybook Home Pets', sub: 'Match 8 cozy pets, books & plush toys', img: coverImg('memory', 27), ill: 'teddy', color: 'yellow' },
      { title: 'Pastry Chef Kitchen', sub: 'Match 8 cakes, donuts & fresh fruit', img: coverImg('memory', 28), ill: 'cake', color: 'coral' },
      { title: 'Royal Toybox Match', sub: 'Match 8 castles, crowns & music toys', img: coverImg('memory', 29), ill: 'castle', color: 'sky' },
      { title: 'Midnight Snow Woods', sub: 'Match 8 snowy, arctic & night pairs', img: coverImg('memory', 30), ill: 'penguin', color: 'sky' },
    ],
  },
  'Spot the Difference': {
    basic: [
      { title: 'Coastal Lighthouse', sub: 'Spot 3 bright changes by the sea', img: sceneImg('scene_coastal_lighthouse'), ill: 'boat', color: 'sky' },
      { title: 'Rainbow Balloon Hills', sub: 'Find 3 surprises over green hills', img: sceneImg('scene_balloon_hills'), ill: 'balloon', color: 'yellow' },
      { title: 'Sunny Pirate Galleon', sub: 'Spot 3 playful changes on deck', img: sceneImg('scene2_pirate_ship'), ill: 'sailboat', color: 'sky' },
      { title: 'Snowy Valley Express', sub: 'Spot 3 winter steam train changes', img: sceneImg('scene2_snow_train'), ill: 'train', color: 'sky' },
      { title: 'Dragon Cookie Kitchen', sub: 'Spot 3 sweet kitchen baking changes', img: sceneImg('scene2_dragon_cookies'), ill: 'cupcake', color: 'coral' },
      { title: 'Panda Lantern Stream', sub: 'Find 3 glowing river bank surprises', img: sceneImg('scene2_panda_lanterns'), ill: 'panda', color: 'green' },
      { title: 'Red Barn & Tractor', sub: 'Spot 3 cheerful farmyard changes', img: sceneImg('scene2_barn_tractor'), ill: 'cow', color: 'yellow' },
      { title: 'Firehouse Dalmatian', sub: 'Spot 3 rescue station surprises', img: sceneImg('scene2_firehouse_dalmatian'), ill: 'fire_truck', color: 'coral' },
      { title: 'Carnival Ferris Wheel', sub: 'Find 3 bright fairground changes', img: sceneImg('scene2_ferris_wheel'), ill: 'star', color: 'yellow' },
      { title: 'Blossom Stone Bridge', sub: 'Spot 3 springtime brook changes', img: sceneImg('scene2_flower_brook'), ill: 'flower', color: 'green' },
    ],
    intermediate: [
      { title: 'Yellow Submarine Reef', sub: 'Spot 5 coral reef changes underwater', img: sceneImg('scene_yellow_submarine'), ill: 'clownfish', color: 'sky' },
      { title: 'Arctic Penguin Cove', sub: 'Find 5 snowy changes on icebergs', img: sceneImg('scene_arctic_penguins'), ill: 'penguin', color: 'sky' },
      { title: 'Orbit Space Station', sub: 'Spot 5 cosmic changes among planets', img: sceneImg('scene2_space_station'), ill: 'rocket', color: 'sky' },
      { title: 'Reef Turtle Castle', sub: 'Spot 5 changes around coral spires', img: sceneImg('scene2_coral_castle'), ill: 'turtle', color: 'green' },
      { title: 'Toucan Canopy Bridge', sub: 'Find 5 emerald rainforest surprises', img: sceneImg('scene2_jungle_bridge'), ill: 'bird', color: 'green' },
      { title: 'Sunken Treasure Chest', sub: 'Spot 5 underwater reef surprises', img: sceneImg('scene2_sub_treasure'), ill: 'crown', color: 'yellow' },
      { title: 'Toy Block Crane Site', sub: 'Find 5 bright building block changes', img: sceneImg('scene2_block_crane'), ill: 'car', color: 'yellow' },
      { title: 'Bunny Cloud Castle', sub: 'Spot 5 fluffy garden gate surprises', img: sceneImg('scene2_bunny_castle'), ill: 'rabbit', color: 'coral' },
      { title: 'Teddy Tea Party', sub: 'Spot 5 garden picnic tea changes', img: sceneImg('scene2_teddy_tea'), ill: 'teddy', color: 'coral' },
      { title: 'Starry Fox Campsite', sub: 'Find 5 evening woods tent surprises', img: sceneImg('scene2_fox_tent'), ill: 'fox', color: 'yellow' },
    ],
    difficult: [
      { title: 'Moon Explorer Camp', sub: 'Spot 7 space changes around the rover', img: sceneImg('scene_moon_base'), ill: 'moon', color: 'sky' },
      { title: 'Cupcake Bakery Shop', sub: 'Find 7 sweet changes in the bakery', img: sceneImg('scene_bakery_cupcakes'), ill: 'cake', color: 'coral' },
      { title: 'Sunny Harbor Tugboats', sub: 'Spot 7 harbour pier & sail changes', img: sceneImg('scene2_harbor_tug'), ill: 'boat', color: 'sky' },
      { title: 'Kitten Rainbow Studio', sub: 'Spot 7 artist easel & palette details', img: sceneImg('scene2_kitten_easel'), ill: 'cat', color: 'yellow' },
      { title: 'Ancient Dino Valley', sub: 'Spot 7 lush prehistoric valley details', img: sceneImg('scene2_dino_valley'), ill: 'dinosaur', color: 'green' },
      { title: 'Duckling Lotus Pond', sub: 'Find 7 subtle pond & duckling changes', img: sceneImg('scene2_duckling_pond'), ill: 'duck', color: 'green' },
      { title: 'Sunflower Honeybee', sub: 'Spot 7 bright meadow bloom details', img: sceneImg('scene2_bee_sunflower'), ill: 'bee', color: 'yellow' },
      { title: 'Moonlit Woodland Owl', sub: 'Spot 7 starry oak branch changes', img: sceneImg('scene2_owl_moon'), ill: 'owl', color: 'sky' },
      { title: 'Sunrise Ocean Dolphin', sub: 'Spot 7 sparkling wave & fin changes', img: sceneImg('scene2_dolphin_wave'), ill: 'dolphin', color: 'sky' },
      { title: 'Big Top Circus Square', sub: 'Spot 7 parade tent & flag changes', img: sceneImg('scene2_circus_tent'), ill: 'drum', color: 'coral' },
    ],
  },
  Mazes: {
    basic: [
      { title: 'Butterfly Sunshine Maze', sub: 'Guide the butterfly to the bright sun', img: coverImg('maze', 1), ill: 'butterfly', color: 'green' },
      { title: 'Rainy Pond Frog Maze', sub: 'Hop the frog toward the blue umbrella', img: coverImg('maze', 2), ill: 'frog', color: 'sky' },
      { title: 'Puppy & Teddy Maze', sub: 'Lead puppy gently to its cuddly teddy', img: coverImg('maze', 3), ill: 'dog', color: 'yellow' },
      { title: 'Bunny Carrot Hop', sub: 'Hop the bunny to the crisp carrot', img: coverImg('maze', 4), ill: 'rabbit', color: 'green' },
      { title: 'Honeybee Blossom Maze', sub: 'Buzz the bee to the sunny flower', img: coverImg('maze', 5), ill: 'bee', color: 'yellow' },
      { title: 'Kitty Birthday Cake', sub: 'Help kitty reach the frosted cake', img: coverImg('maze', 6), ill: 'cat', color: 'coral' },
      { title: 'Duckling Boat Bay', sub: 'Paddle duck safely to the wooden boat', img: coverImg('maze', 7), ill: 'duck', color: 'sky' },
      { title: 'Panda Bamboo Grove', sub: 'Lead panda safely to green trees', img: coverImg('maze', 8), ill: 'panda', color: 'green' },
      { title: 'Ladybug Forest Path', sub: 'Walk ladybug to the spotted mushroom', img: coverImg('maze', 9), ill: 'ladybug', color: 'coral' },
      { title: 'Grizzly Apple Trail', sub: 'Guide bear cub to the shiny red apple', img: coverImg('maze', 10), ill: 'bear', color: 'yellow' },
    ],
    intermediate: [
      { title: 'Rocket Moon Maze', sub: 'Steer the red rocket safely to the moon', img: coverImg('maze', 11), ill: 'rocket', color: 'sky' },
      { title: 'Clownfish Harbor Maze', sub: 'Swim past reef walls to the sailboat', img: coverImg('maze', 12), ill: 'clownfish', color: 'sky' },
      { title: 'Fox Storybook Trail', sub: 'Lead forest fox to the cozy storybook', img: coverImg('maze', 13), ill: 'fox', color: 'yellow' },
      { title: 'Penguin Snowman Path', sub: 'Slide penguin toward the frosty snowman', img: coverImg('maze', 14), ill: 'penguin', color: 'sky' },
      { title: 'Dolphin Octopus Reef', sub: 'Swim dolphin to visit friendly octopus', img: coverImg('maze', 15), ill: 'dolphin', color: 'sky' },
      { title: 'Giraffe Banana Run', sub: 'Lead tall giraffe to a yellow banana', img: coverImg('maze', 16), ill: 'giraffe', color: 'yellow' },
      { title: 'Night Owl Starlight', sub: 'Fly wise owl toward the glowing star', img: coverImg('maze', 17), ill: 'owl', color: 'sky' },
      { title: 'Turtle Watermelon Walk', sub: 'Guide sea turtle to juicy watermelon', img: coverImg('maze', 18), ill: 'turtle', color: 'green' },
      { title: 'Snail Strawberry Path', sub: 'Creep little snail to a red strawberry', img: coverImg('maze', 19), ill: 'snail', color: 'coral' },
      { title: 'Park Bicycle & Kite', sub: 'Pedal your bike toward the flying kite', img: coverImg('maze', 20), ill: 'bicycle', color: 'green' },
    ],
    difficult: [
      { title: 'Dino Fairytale Castle', sub: 'Lead baby dino to the distant castle', img: coverImg('maze', 21), ill: 'dinosaur', color: 'green' },
      { title: 'Birthday Express Maze', sub: 'Drive the steam train to the cupcake', img: coverImg('maze', 22), ill: 'train', color: 'coral' },
      { title: 'Chopper Rainbow Flight', sub: 'Steer helicopter through sky walls', img: coverImg('maze', 23), ill: 'helicopter', color: 'sky' },
      { title: 'Lion Crown Kingdom', sub: 'Guide savanna lion to the golden crown', img: coverImg('maze', 24), ill: 'lion', color: 'yellow' },
      { title: 'Fire Truck Parade', sub: 'Race fire engine safely to the drum', img: coverImg('maze', 25), ill: 'fire_truck', color: 'coral' },
      { title: 'Zebra Citrus Maze', sub: 'Gallop zebra cleanly to the orange', img: coverImg('maze', 26), ill: 'zebra', color: 'yellow' },
      { title: 'Elephant Vineyard Walk', sub: 'Lead elephant safely to purple grapes', img: coverImg('maze', 27), ill: 'elephant', color: 'sky' },
      { title: 'Songbird Cherry Branch', sub: 'Fly little bird to sweet twin cherries', img: coverImg('maze', 28), ill: 'bird', color: 'coral' },
      { title: 'Skyplane Balloon Run', sub: 'Glide airplane to the floating balloon', img: coverImg('maze', 29), ill: 'airplane', color: 'sky' },
      { title: 'Meadow Cow Pear Trail', sub: 'Wind meadow cow cleanly to the pear', img: coverImg('maze', 30), ill: 'cow', color: 'green' },
    ],
  },
  Riddles: {
    basic: [
      { title: 'Sun & Pond Riddles', sub: 'Clues about the daytime sun & pond frog', img: coverImg('riddle', 1), ill: 'sun', color: 'yellow' },
      { title: 'Farm Milk & Banana', sub: 'Guess spotted cow & curly yellow fruit', img: coverImg('riddle', 2), ill: 'cow', color: 'green' },
      { title: 'Purrs & Wagging Tails', sub: 'Guess purring kitty & loyal puppy', img: coverImg('riddle', 3), ill: 'cat', color: 'coral' },
      { title: 'Orchard Crunch & Quack', sub: 'Guess crisp red apple & yellow duck', img: coverImg('riddle', 4), ill: 'apple', color: 'yellow' },
      { title: 'Rain Shield & Candles', sub: 'Guess rain umbrella & birthday cake', img: coverImg('riddle', 5), ill: 'umbrella', color: 'sky' },
      { title: 'Floppy Ears & Crunch', sub: 'Guess hopping bunny & orange carrot', img: coverImg('riddle', 6), ill: 'rabbit', color: 'green' },
      { title: 'Long Trunk & Mane', sub: 'Guess gray elephant & roaring lion', img: coverImg('riddle', 7), ill: 'elephant', color: 'yellow' },
      { title: 'Four Wheels & Bus', sub: 'Guess family car & yellow school bus', img: coverImg('riddle', 8), ill: 'car', color: 'sky' },
      { title: 'Red Dots & Watermelon', sub: 'Guess sweet strawberry & juicy melon', img: coverImg('riddle', 9), ill: 'strawberry', color: 'coral' },
      { title: 'Twinkle Star & Pages', sub: 'Guess bright night star & storybook', img: coverImg('riddle', 10), ill: 'star', color: 'yellow' },
    ],
    intermediate: [
      { title: 'Wings & Hive Honey', sub: 'Clues on fluttering butterfly & bee', img: coverImg('riddle', 11), ill: 'butterfly', color: 'green' },
      { title: 'Striped Reef & Waves', sub: 'Guess sea clownfish & leaping dolphin', img: coverImg('riddle', 12), ill: 'clownfish', color: 'sky' },
      { title: 'Pedal Bike & Rocket', sub: 'Guess two-wheel bike & space rocket', img: coverImg('riddle', 13), ill: 'bicycle', color: 'coral' },
      { title: 'Long Neck & Stripes', sub: 'Guess tall giraffe & striped zebra', img: coverImg('riddle', 14), ill: 'giraffe', color: 'yellow' },
      { title: 'Lake Oars & Choo-Choo', sub: 'Guess floating boat & railway train', img: coverImg('riddle', 15), ill: 'boat', color: 'sky' },
      { title: 'Citrus Peel & Vines', sub: 'Guess juicy orange & purple grapes', img: coverImg('riddle', 16), ill: 'orange', color: 'yellow' },
      { title: 'Bedtime Hugs & Wind', sub: 'Guess cuddly teddy & windy kite', img: coverImg('riddle', 17), ill: 'teddy', color: 'coral' },
      { title: 'Red Shell & Spiral', sub: 'Guess spotted ladybug & garden snail', img: coverImg('riddle', 18), ill: 'ladybug', color: 'green' },
      { title: 'Cloud Jets & Rotors', sub: 'Guess high airplane & sky helicopter', img: coverImg('riddle', 19), ill: 'airplane', color: 'sky' },
      { title: 'Frosty Cup & Ring', sub: 'Guess swirl cupcake & sprinkle donut', img: coverImg('riddle', 20), ill: 'cupcake', color: 'coral' },
    ],
    difficult: [
      { title: 'Crescent Moon & Owl', sub: 'Guess lunar craters & forest owls', img: coverImg('riddle', 21), ill: 'moon', color: 'sky' },
      { title: 'Bamboo & Fluffy Tail', sub: 'Guess gentle panda & clever red fox', img: coverImg('riddle', 22), ill: 'panda', color: 'green' },
      { title: 'Octopus Arms & Turtle Shell', sub: 'Guess clever octopus & sea turtle', img: coverImg('riddle', 23), ill: 'octopus', color: 'sky' },
      { title: 'Stone Towers & Gems', sub: 'Guess royal stone castle & gold crown', img: coverImg('riddle', 24), ill: 'castle', color: 'yellow' },
      { title: 'Strings & Parade Beat', sub: 'Guess wooden guitar & booming drum', img: coverImg('riddle', 25), ill: 'guitar', color: 'coral' },
      { title: 'Ice Tuxedo & Scarf', sub: 'Guess chilly penguin & frosty snowman', img: coverImg('riddle', 26), ill: 'penguin', color: 'sky' },
      { title: 'Prism Arc & Forest Cap', sub: 'Guess rain rainbow & spotted mushroom', img: coverImg('riddle', 27), ill: 'rainbow', color: 'green' },
      { title: 'Siren Ladders & Air', sub: 'Guess speeding fire engine & balloon', img: coverImg('riddle', 28), ill: 'fire_truck', color: 'coral' },
      { title: 'Fossil Giants & Orchard', sub: 'Guess prehistoric dino & golden pear', img: coverImg('riddle', 29), ill: 'dinosaur', color: 'green' },
      { title: 'Ruby Pair & Ocean Wind', sub: 'Guess twin cherries & white sailboat', img: coverImg('riddle', 30), ill: 'cherry', color: 'sky' },
    ],
  },
  'Odd One Out': {
    basic: [
      { title: 'Fruit Bowl Mix-Up', sub: 'Spot which picture is not a fruit', img: coverImg('odd', 1), ill: 'apple', color: 'coral' },
      { title: 'Wings & Wheels Sort', sub: 'Compare flyers & road vehicles', img: coverImg('odd', 2), ill: 'bird', color: 'yellow' },
      { title: 'Deep Sea & Savanna', sub: 'Find who does not swim in the sea', img: coverImg('odd', 3), ill: 'clownfish', color: 'sky' },
      { title: 'Sky & Forest Check', sub: 'Spot what shines up in outer space', img: coverImg('odd', 4), ill: 'sun', color: 'sky' },
      { title: 'Bakery & Pond Sort', sub: 'Separate sweet treats from pond pals', img: coverImg('odd', 5), ill: 'cupcake', color: 'coral' },
      { title: 'Garden Plants & Bugs', sub: 'Compare growing stems & tiny bugs', img: coverImg('odd', 6), ill: 'flower', color: 'green' },
      { title: 'Savanna Herds & Wind', sub: 'Sort wild herds & windy sky objects', img: coverImg('odd', 7), ill: 'giraffe', color: 'yellow' },
      { title: 'Music Toys & Chill', sub: 'Spot playtime instruments & cold snow', img: coverImg('odd', 8), ill: 'guitar', color: 'sky' },
      { title: 'Sky Objects & Wheels', sub: 'Find what rolls vs shines high above', img: coverImg('odd', 9), ill: 'rainbow', color: 'coral' },
      { title: 'Hatching Eggs & Red', sub: 'Compare egg layers & bright red hue', img: coverImg('odd', 10), ill: 'duck', color: 'yellow' },
    ],
    intermediate: [
      { title: 'Warm Colours & Jets', sub: 'Spot citrus shades & grounded trains', img: coverImg('odd', 11), ill: 'banana', color: 'yellow' },
      { title: 'Spots, Stripes & Legs', sub: 'Compare fur patterns & water flippers', img: coverImg('odd', 12), ill: 'zebra', color: 'green' },
      { title: 'Treasures & Nighttime', sub: 'Sort royal gold & nighttime sky lights', img: coverImg('odd', 13), ill: 'crown', color: 'yellow' },
      { title: 'Tunes & Black-White', sub: 'Spot sound makers & bold coats', img: coverImg('odd', 14), ill: 'drum', color: 'coral' },
      { title: 'Garden Roots & Wings', sub: 'Find what grows from soil vs paws', img: coverImg('odd', 15), ill: 'tree', color: 'green' },
      { title: 'Watercraft & Jungle', sub: 'Sort ocean sails & forest habitats', img: coverImg('odd', 16), ill: 'sailboat', color: 'sky' },
      { title: 'Oven Treats & Fins', sub: 'Separate baked pastries & swimmers', img: coverImg('odd', 17), ill: 'donut', color: 'coral' },
      { title: 'Soft Toys & Circles', sub: 'Sort cuddly plush & curved silhouettes', img: coverImg('odd', 18), ill: 'teddy', color: 'yellow' },
      { title: 'Pointed Tops & Parties', sub: 'Compare tall points & celebration fun', img: coverImg('odd', 19), ill: 'castle', color: 'sky' },
      { title: 'Wind Rides & Low Bushes', sub: 'Spot breezy sails & ground berries', img: coverImg('odd', 20), ill: 'kite', color: 'green' },
    ],
    difficult: [
      { title: 'Mammals & Living Wings', sub: 'Sort shelled reptiles & living birds', img: coverImg('odd', 21), ill: 'dolphin', color: 'green' },
      { title: 'Outer Seeds & Sea Crew', sub: 'Spot outside seeds & boneless octopi', img: coverImg('odd', 22), ill: 'octopus', color: 'sky' },
      { title: 'Starlight & Four Wings', sub: 'Tell glowing stars from painted wings', img: coverImg('odd', 23), ill: 'sun', color: 'yellow' },
      { title: 'Prehistoric & Pedals', sub: 'Find extinct dinos & leg-powered bikes', img: coverImg('odd', 24), ill: 'dinosaur', color: 'green' },
      { title: 'Forest Fungi & Divers', sub: 'Spot spore caps & swimming penguins', img: coverImg('odd', 25), ill: 'mushroom', color: 'sky' },
      { title: 'Fresh Fruit & Drumsticks', sub: 'Pick crisp cherries & stick rhythm', img: coverImg('odd', 26), ill: 'cherry', color: 'coral' },
      { title: 'Frosty & Air Breathers', sub: 'Spot freezing snow & surfacing whales', img: coverImg('odd', 27), ill: 'snowman', color: 'sky' },
      { title: 'Orange Roots & Two Legs', sub: 'Compare crunchy roots & feathered legs', img: coverImg('odd', 28), ill: 'carrot', color: 'yellow' },
      { title: 'Prism Light & Night Eyes', sub: 'Tell rainbow beams & silent night owls', img: coverImg('odd', 29), ill: 'owl', color: 'sky' },
      { title: 'Stone Forts & Bamboo', sub: 'Contrast steady forts & panda plants', img: coverImg('odd', 30), ill: 'panda', color: 'green' },
    ],
  },
  'Shadow Match': {
    basic: [
      { title: 'Kitty & Duck Shadows', sub: 'Match cute cat & yellow duck shadows', img: coverImg('shadow', 1), ill: 'cat', color: 'yellow' },
      { title: 'Farm Cow & Trunk', sub: 'Spot cow & big elephant silhouettes', img: coverImg('shadow', 2), ill: 'cow', color: 'green' },
      { title: 'Garden Wings & Ears', sub: 'Match butterfly & bunny silhouettes', img: coverImg('shadow', 3), ill: 'butterfly', color: 'green' },
      { title: 'Pond Leap & Lion Roar', sub: 'Match pond frog & golden lion shadows', img: coverImg('shadow', 4), ill: 'frog', color: 'yellow' },
      { title: 'Owl & Bamboo Panda', sub: 'Spot woodland owl & panda shadows', img: coverImg('shadow', 5), ill: 'owl', color: 'sky' },
      { title: 'Reef Fish & Songbird', sub: 'Match clownfish & songbird outlines', img: coverImg('shadow', 6), ill: 'clownfish', color: 'sky' },
      { title: 'Twinkle Star & Moon', sub: 'Spot sparkling star & moon silhouettes', img: coverImg('shadow', 7), ill: 'star', color: 'sky' },
      { title: 'Warm Sun & Crunch', sub: 'Match glowing sun & apple silhouettes', img: coverImg('shadow', 8), ill: 'sun', color: 'yellow' },
      { title: 'Berry & Two-Wheeler', sub: 'Spot strawberry & bicycle outlines', img: coverImg('shadow', 9), ill: 'strawberry', color: 'coral' },
      { title: 'Puppy & Peel Shapes', sub: 'Match happy puppy & curved banana', img: coverImg('shadow', 10), ill: 'dog', color: 'yellow' },
    ],
    intermediate: [
      { title: 'Tall Neck & Stripes', sub: 'Match giraffe & zebra silhouettes', img: coverImg('shadow', 11), ill: 'giraffe', color: 'yellow' },
      { title: 'Ice Penguin & Dolphin', sub: 'Spot chilly penguin & leaping dolphin', img: coverImg('shadow', 12), ill: 'penguin', color: 'sky' },
      { title: 'Eight Arms & Sea Shell', sub: 'Match octopus & sea turtle outlines', img: coverImg('shadow', 13), ill: 'octopus', color: 'sky' },
      { title: 'Dino Tail & Woods Bear', sub: 'Spot giant dinosaur & brown bear', img: coverImg('shadow', 14), ill: 'dinosaur', color: 'green' },
      { title: 'Red Fox & Honeybee', sub: 'Match bushy fox & buzzing honeybee', img: coverImg('shadow', 15), ill: 'fox', color: 'yellow' },
      { title: 'Red Spots & Spiral Shell', sub: 'Spot ladybug & garden snail shadows', img: coverImg('shadow', 16), ill: 'ladybug', color: 'coral' },
      { title: 'Petal Bloom & Prism Arc', sub: 'Match sunny flower & rainbow outlines', img: coverImg('shadow', 17), ill: 'flower', color: 'green' },
      { title: 'Forest Cap & Oak Tree', sub: 'Spot spotted mushroom & leafy oak', img: coverImg('shadow', 18), ill: 'mushroom', color: 'green' },
      { title: 'Turret Keep & Royal Gold', sub: 'Match stone castle & regal gold crown', img: coverImg('shadow', 19), ill: 'castle', color: 'yellow' },
      { title: 'Guitar & Parade Beat', sub: 'Spot acoustic guitar & marching drum', img: coverImg('shadow', 20), ill: 'guitar', color: 'coral' },
    ],
    difficult: [
      { title: 'Teddy Bear & Diamond Kite', sub: 'Match plush teddy & soaring kite', img: coverImg('shadow', 21), ill: 'teddy', color: 'yellow' },
      { title: 'Hot Air & White Sails', sub: 'Spot sky balloon & sailboat shadows', img: coverImg('shadow', 22), ill: 'balloon', color: 'sky' },
      { title: 'Chopper Blades & Siren', sub: 'Match helicopter & fire engine shadows', img: coverImg('shadow', 23), ill: 'helicopter', color: 'coral' },
      { title: 'Garden Root & Green Pear', sub: 'Spot pointy carrot & juicy orchard pear', img: coverImg('shadow', 24), ill: 'carrot', color: 'green' },
      { title: 'Ruby Pair & Glazed Ring', sub: 'Match twin cherries & sprinkle donut', img: coverImg('shadow', 25), ill: 'cherry', color: 'coral' },
      { title: 'Frosting Swirl & Snow', sub: 'Spot sweet cupcake & winter snowman', img: coverImg('shadow', 26), ill: 'cupcake', color: 'sky' },
      { title: 'Hardcover & Yellow Coach', sub: 'Match open book & school bus shadows', img: coverImg('shadow', 27), ill: 'book', color: 'yellow' },
      { title: 'Candles & Family Ride', sub: 'Spot birthday cake & curved car shadow', img: coverImg('shadow', 28), ill: 'cake', color: 'coral' },
      { title: 'Vine Cluster & Citrus', sub: 'Match juicy grapes & round orange', img: coverImg('shadow', 29), ill: 'grapes', color: 'green' },
      { title: 'Steam Engine & Slices', sub: 'Spot train silhouette & crisp melon', img: coverImg('shadow', 30), ill: 'train', color: 'sky' },
    ],
  },
  Stories: {
    basic: [
      { title: 'Ice Cream Cart Treat', sub: 'Pick 3 picture cards for a park cone', img: sceneImg('scene_icecream_cart'), ill: 'cupcake', color: 'coral' },
      { title: 'Meadow Picnic Basket', sub: 'Tell a clover blanket picnic tale', img: sceneImg('scene_meadow_basket'), ill: 'apple', color: 'green' },
      { title: 'Rainy Street Umbrellas', sub: 'Build a puddle & rainbow story', img: sceneImg('scene_rainy_umbrellas'), ill: 'umbrella', color: 'sky' },
      { title: 'Carrot & Pumpkin Patch', sub: 'Harvest crunchy veggies on the farm', img: sceneImg('scene_veggie_garden'), ill: 'carrot', color: 'yellow' },
      { title: 'Butterfly Fountain Dome', sub: 'Flutter beside sunlit garden fountains', img: sceneImg('scene_butterfly_dome'), ill: 'butterfly', color: 'green' },
      { title: 'Autumn Acorn Squirrel', sub: 'Stock forest treats before snowfall', img: sceneImg('scene2_squirrel_oak'), ill: 'tree', color: 'yellow' },
      { title: 'Red Village Bus Ride', sub: 'Ride the double-decker past cottages', img: sceneImg('scene2_red_bus'), ill: 'bus', color: 'coral' },
      { title: 'Palm Island Sailboat', sub: 'Anchor beside turquoise tropical shores', img: sceneImg('scene2_palm_sailboat'), ill: 'sailboat', color: 'sky' },
      { title: 'Mushroom Story Hedgehog', sub: 'Read tales beneath a dotted cap roof', img: sceneImg('scene2_hedgehog_book'), ill: 'mushroom', color: 'green' },
      { title: 'Eucalyptus Koala Nap', sub: 'Dream softly high in leafy branches', img: sceneImg('scene2_koala_branch'), ill: 'bird', color: 'green' },
    ],
    intermediate: [
      { title: 'Harbour Tugboat Voyage', sub: 'Sail calm waves beside harbor piers', img: sceneImg('scene_harbor_tugboat'), ill: 'boat', color: 'sky' },
      { title: 'Snowman Village Morning', sub: 'Roll snowballs for a smiling snowman', img: sceneImg('scene_winter_snowman'), ill: 'snowman', color: 'sky' },
      { title: 'Bamboo Panda Lunch', sub: 'Crunch green stalks beside clear water', img: sceneImg('scene_bamboo_panda'), ill: 'panda', color: 'green' },
      { title: 'Lake Dock Canoes', sub: 'Paddle smoothly past mirrored pines', img: sceneImg('scene_lake_canoes'), ill: 'duck', color: 'sky' },
      { title: 'Tree Hollow Owl', sub: 'Glow a brass lantern in a mossy oak', img: sceneImg('scene_owl_hollow'), ill: 'owl', color: 'yellow' },
      { title: 'Rainbow Paint Studio', sub: 'Paint bright arcs across white canvas', img: sceneImg('scene_art_studio'), ill: 'rainbow', color: 'coral' },
      { title: 'Sweet Lollipop Meadow', sub: 'Skip past pastel hills & cake gates', img: sceneImg('scene_candy_meadow'), ill: 'cake', color: 'coral' },
      { title: 'Snowy Pine Cabin', sub: 'Share cozy tales by golden firelight', img: sceneImg('scene2_snowy_cabin'), ill: 'bear', color: 'yellow' },
      { title: 'Cozy Globe Library', sub: 'Explore world maps inside tall shelves', img: sceneImg('scene2_globe_library'), ill: 'book', color: 'green' },
      { title: 'Astronaut Moon Flag', sub: 'Plant golden stars in crater dust', img: sceneImg('scene2_astro_flag'), ill: 'rocket', color: 'sky' },
    ],
    difficult: [
      { title: 'Pirate Island Cove', sub: 'Sail a secret cove searching for clues', img: sceneImg('scene_pirate_cove'), ill: 'crown', color: 'green' },
      { title: 'Big Top Circus Tale', sub: 'Cheer jugglers & lions under tents', img: sceneImg('scene_festival_tent'), ill: 'lion', color: 'coral' },
      { title: 'Milky Way Campfire', sub: 'Sing camp songs under shooting stars', img: sceneImg('scene_milkyway_camp'), ill: 'star', color: 'sky' },
      { title: 'Floating Lantern Lake', sub: 'Send glowing wishes across calm water', img: sceneImg('scene_lantern_lake'), ill: 'flower', color: 'yellow' },
      { title: 'Toy Robot Workshop', sub: 'Build clockwork toys on bright benches', img: sceneImg('scene_robot_workshop'), ill: 'train', color: 'sky' },
      { title: 'Rooftop Star Telescope', sub: 'Spot lunar craters above sleepy roofs', img: sceneImg('scene_rooftop_telescope'), ill: 'moon', color: 'sky' },
      { title: 'Snowy Ski Lodge', sub: 'Glide down snowy alpine pine trails', img: sceneImg('scene_ski_lodge'), ill: 'penguin', color: 'sky' },
      { title: 'Sunset Biplane Flight', sub: 'Bank vintage wings past sunset clouds', img: sceneImg('scene2_biplane_clouds'), ill: 'airplane', color: 'coral' },
      { title: 'Lantern Oak Treehouse', sub: 'Host twilight club nights by lantern', img: sceneImg('scene2_twilight_treehouse'), ill: 'cherry', color: 'yellow' },
      { title: 'Jungle Toucan Falls', sub: 'Listen to emerald rainforest falls', img: sceneImg('scene2_toucan_falls'), ill: 'frog', color: 'green' },
    ],
  },
  Recognize: {
    basic: [
      { title: 'Pets & Farm Sounds', sub: 'Name cat, dog, cow, duck & sounds', img: coverImg('recognize', 1), ill: 'cat', color: 'yellow' },
      { title: 'Orchard Fruit Words', sub: 'Learn apple, banana, berry & orange', img: coverImg('recognize', 2), ill: 'apple', color: 'coral' },
      { title: 'Garden Critters', sub: 'Name butterfly, bee, ladybug & snail', img: coverImg('recognize', 3), ill: 'butterfly', color: 'green' },
      { title: 'Wild Savanna Friends', sub: 'Spot lion, elephant, giraffe & zebra', img: coverImg('recognize', 4), ill: 'lion', color: 'yellow' },
      { title: 'Bright Sky Wonders', sub: 'Learn sun, moon, star & rainbow', img: coverImg('recognize', 5), ill: 'sun', color: 'sky' },
      { title: 'Bakery & Sweet Treats', sub: 'Name cake, cupcake, donut & cherry', img: coverImg('recognize', 6), ill: 'cake', color: 'coral' },
      { title: 'Pond & Hop Friends', sub: 'Meet frog, rabbit, duck & turtle', img: coverImg('recognize', 7), ill: 'frog', color: 'green' },
      { title: 'Juicy Berry Harvest', sub: 'Learn melon, grapes, pear & carrot', img: coverImg('recognize', 8), ill: 'watermelon', color: 'coral' },
      { title: 'Cozy Playroom Toys', sub: 'Name teddy, book, guitar & drum', img: coverImg('recognize', 9), ill: 'teddy', color: 'yellow' },
      { title: 'Backyard Nature', sub: 'Learn flower, tree, mushroom & bird', img: coverImg('recognize', 10), ill: 'flower', color: 'green' },
    ],
    intermediate: [
      { title: 'Town Wheels & Sirens', sub: 'Name car, bus, fire truck & bicycle', img: coverImg('recognize', 11), ill: 'bus', color: 'sky' },
      { title: 'Coral Reef Explorers', sub: 'Meet clownfish, dolphin & octopus', img: coverImg('recognize', 12), ill: 'clownfish', color: 'sky' },
      { title: 'Woodland Neighbours', sub: 'Learn bear, fox, owl & gentle panda', img: coverImg('recognize', 13), ill: 'bear', color: 'green' },
      { title: 'Wings Over Clouds', sub: 'Name plane, chopper, rocket & balloon', img: coverImg('recognize', 14), ill: 'airplane', color: 'sky' },
      { title: 'Harbour & Track Travel', sub: 'Spot train, boat, sailboat & kite', img: coverImg('recognize', 15), ill: 'train', color: 'yellow' },
      { title: 'Royal Storybook Kingdom', sub: 'Learn castle, crown, dino & sky star', img: coverImg('recognize', 16), ill: 'castle', color: 'coral' },
      { title: 'Winter Frost Friends', sub: 'Name penguin, snowman, owl & bear', img: coverImg('recognize', 17), ill: 'penguin', color: 'sky' },
      { title: 'Rainy & Windy Days', sub: 'Spot umbrella, rainbow, frog & duck', img: coverImg('recognize', 18), ill: 'umbrella', color: 'sky' },
      { title: 'Healthy Picnic Basket', sub: 'Name apple, pear, carrot & melon', img: coverImg('recognize', 19), ill: 'pear', color: 'green' },
      { title: 'Music & Story Hour', sub: 'Learn guitar, drum, book & teddy', img: coverImg('recognize', 20), ill: 'guitar', color: 'yellow' },
    ],
    difficult: [
      { title: 'Nocturnal & Space Watch', sub: 'Learn moon, star, rocket & night owl', img: coverImg('recognize', 21), ill: 'moon', color: 'sky' },
      { title: 'Prehistoric & Wild Lands', sub: 'Dino fossils, lion, elephant & giraffe', img: coverImg('recognize', 22), ill: 'dinosaur', color: 'green' },
      { title: 'Insects & Pollinators', sub: 'Bee, butterfly, ladybug & flower bloom', img: coverImg('recognize', 23), ill: 'bee', color: 'yellow' },
      { title: 'Marine Science Crew', sub: 'Dolphin, octopus, clownfish & penguin', img: coverImg('recognize', 24), ill: 'dolphin', color: 'sky' },
      { title: 'Botanical Trail Words', sub: 'Oak tree, mushroom spores, berry & vine', img: coverImg('recognize', 25), ill: 'tree', color: 'green' },
      { title: 'City Rescue & Transit', sub: 'Fire engine, chopper, rail & bus', img: coverImg('recognize', 26), ill: 'fire_truck', color: 'coral' },
      { title: 'Wind, Water & Weather', sub: 'Sailboat, kite lift, rainbow & sunshine', img: coverImg('recognize', 27), ill: 'sailboat', color: 'sky' },
      { title: 'Festive Party Table', sub: 'Layered cake, cupcake, donut & balloon', img: coverImg('recognize', 28), ill: 'cupcake', color: 'coral' },
      { title: 'Fairytale Legends', sub: 'Stone castle, crown, fox & panda bear', img: coverImg('recognize', 29), ill: 'crown', color: 'yellow' },
      { title: 'World Flavours & Fruits', sub: 'Banana, citrus orange, cherry & zebra', img: coverImg('recognize', 30), ill: 'banana', color: 'yellow' },
    ],
  },
};

export function buildCatalogForLevel(level: DifficultyLevel): PuzzleItem[] {
  const ageHint =
    level === 'basic'
      ? 'Ages 4 to 5'
      : level === 'intermediate'
      ? 'Ages 6 to 7'
      : 'Ages 8 to 10';
  const variantOffset = level === 'basic' ? 0 : level === 'intermediate' ? 10 : 20;

  const items: PuzzleItem[] = [];
  for (const cat of CATEGORY_CARDS) {
    const entries = PACKS_BY_CATEGORY_AND_LEVEL[cat.category][level];
    entries.forEach((pack, idx) => {
      const packIndex = idx + 1;
      items.push({
        id: `${cat.slug}-${level}-${packIndex}`,
        packIndex,
        level,
        title: pack.title,
        subtitle: pack.sub,
        category: cat.category,
        themeColor: pack.color,
        coverIllustration: pack.ill,
        coverImage: pack.img,
        offlineAlways: cat.offlineAlways,
        ageHint,
        variantSeed: variantOffset + idx,
      });
    });
  }
  return items;
}

export const BASIC_CATALOG: PuzzleItem[] = buildCatalogForLevel('basic');
export const INTERMEDIATE_CATALOG_FALLBACK: PuzzleItem[] = buildCatalogForLevel('intermediate');
export const DIFFICULT_CATALOG_FALLBACK: PuzzleItem[] = buildCatalogForLevel('difficult');

export function isPuzzleOfflineReady(puzzle: PuzzleItem): boolean {
  if (puzzle.offlineAlways) return true;
  return puzzle.level === 'basic';
}
