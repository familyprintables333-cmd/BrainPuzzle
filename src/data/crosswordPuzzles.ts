import { DifficultyLevel } from '../types/puzzle';

export type CrosswordDirection = 'across' | 'down';

export interface CrosswordClue {
  number: number;
  direction: CrosswordDirection;
  row: number;
  col: number;
  answer: string;
  clue: string;
  /** Key in 3d_items if use3d is true, or emoji / colour hex for visual clue */
  pictureType: '3d' | 'emoji' | 'colour';
  pictureValue: string;
}

export interface CrosswordPuzzleData {
  id: string;
  title: string;
  subtitle: string;
  rows: number;
  cols: number;
  clues: CrosswordClue[];
}

interface RawWordInput {
  word: string;
  dir: CrosswordDirection;
  r: number;
  c: number;
  clue: string;
  pictureType: '3d' | 'emoji' | 'colour';
  pictureValue: string;
}

function buildPuzzle(
  id: string,
  title: string,
  subtitle: string,
  words: RawWordInput[]
): CrosswordPuzzleData {
  let maxRow = 0;
  let maxCol = 0;
  for (const w of words) {
    const endR = w.r + (w.dir === 'down' ? w.word.length - 1 : 0);
    const endC = w.c + (w.dir === 'across' ? w.word.length - 1 : 0);
    if (endR > maxRow) maxRow = endR;
    if (endC > maxCol) maxCol = endC;
  }

  // Assign clue numbers in standard top-to-bottom, left-to-right order
  const startPositions = Array.from(
    new Set(words.map((w) => `${w.r},${w.c}`))
  )
    .map((key) => {
      const [r, c] = key.split(',').map(Number);
      return { r, c };
    })
    .sort((a, b) => (a.r !== b.r ? a.r - b.r : a.c - b.c));

  const numberMap = new Map<string, number>();
  startPositions.forEach((pos, idx) => {
    numberMap.set(`${pos.r},${pos.c}`, idx + 1);
  });

  const clues: CrosswordClue[] = words
    .map((w) => ({
      number: numberMap.get(`${w.r},${w.c}`) ?? 1,
      direction: w.dir,
      row: w.r,
      col: w.c,
      answer: w.word.toUpperCase(),
      clue: w.clue,
      pictureType: w.pictureType,
      pictureValue: w.pictureValue,
    }))
    .sort((a, b) => {
      if (a.direction !== b.direction) return a.direction === 'across' ? -1 : 1;
      return a.number - b.number;
    });

  return {
    id,
    title,
    subtitle,
    rows: maxRow + 1,
    cols: maxCol + 1,
    clues,
  };
}

export const CROSSWORD_PUZZLES: Record<DifficultyLevel, CrosswordPuzzleData[]> = {
  basic: [
    // 1. Animal Friends (5x4)
    buildPuzzle('crossword-basic-1', 'Animal Friends', 'Solve 4 simple animal clues', [
      { word: 'FROG', dir: 'across', r: 2, c: 0, clue: 'Green animal that hops and says ribbit', pictureType: '3d', pictureValue: 'frog' },
      { word: 'FOX', dir: 'down', r: 2, c: 0, clue: 'Clever orange forest animal with a bushy tail', pictureType: '3d', pictureValue: 'fox' },
      { word: 'OWL', dir: 'down', r: 2, c: 2, clue: 'Wise bird that hoots at night', pictureType: '3d', pictureValue: 'owl' },
      { word: 'DOG', dir: 'down', r: 0, c: 3, clue: 'Friendly pet that barks and wags its tail', pictureType: '3d', pictureValue: 'dog' },
    ]),
    // 2. Sunny Sky (4x4)
    buildPuzzle('crossword-basic-2', 'Sunny Sky', 'Weather and sky words', [
      { word: 'STAR', dir: 'across', r: 0, c: 0, clue: 'Twinkles brightly in the night sky', pictureType: '3d', pictureValue: 'star' },
      { word: 'SKY', dir: 'down', r: 0, c: 0, clue: 'The big blue space high above us', pictureType: 'emoji', pictureValue: '🌤️' },
      { word: 'RAIN', dir: 'down', r: 0, c: 3, clue: 'Water drops falling from dark clouds', pictureType: 'emoji', pictureValue: '🌧️' },
      { word: 'SUN', dir: 'across', r: 3, c: 1, clue: 'Warm bright yellow light in the daytime', pictureType: '3d', pictureValue: 'sun' },
    ]),
    // 3. Sweet Fruits (5x5)
    buildPuzzle('crossword-basic-3', 'Sweet Fruits', 'Fresh fruits from the orchard', [
      { word: 'PEAR', dir: 'down', r: 0, c: 0, clue: 'Juicy green fruit shaped like a bell', pictureType: '3d', pictureValue: 'pear' },
      { word: 'PLUM', dir: 'down', r: 1, c: 3, clue: 'Small sweet purple fruit', pictureType: 'emoji', pictureValue: '🫐' },
      { word: 'APPLE', dir: 'across', r: 2, c: 0, clue: 'Crunchy red fruit that grows on trees', pictureType: '3d', pictureValue: 'apple' },
      { word: 'LIME', dir: 'across', r: 4, c: 1, clue: 'Small sour green citrus fruit', pictureType: 'emoji', pictureValue: '🍋‍🟩' },
    ]),
    // 4. Go & Ride (4x5)
    buildPuzzle('crossword-basic-4', 'Go & Ride', 'Vehicles that move on land and water', [
      { word: 'BIKE', dir: 'across', r: 0, c: 0, clue: 'Two-wheeled ride you pedal with your feet', pictureType: '3d', pictureValue: 'bicycle' },
      { word: 'BOAT', dir: 'down', r: 0, c: 0, clue: 'Floats and sails across the water', pictureType: '3d', pictureValue: 'boat' },
      { word: 'VAN', dir: 'down', r: 1, c: 4, clue: 'Boxy family car with extra space inside', pictureType: 'emoji', pictureValue: '🚐' },
      { word: 'TRAIN', dir: 'across', r: 3, c: 0, clue: 'Long vehicle that rides on iron tracks', pictureType: '3d', pictureValue: 'train' },
    ]),
    // 5. Back to School (6x5)
    buildPuzzle('crossword-basic-5', 'Back to School', 'Things we use in the classroom', [
      { word: 'DESK', dir: 'down', r: 0, c: 3, clue: 'Table where you sit and write at school', pictureType: 'emoji', pictureValue: '🪑' },
      { word: 'PEN', dir: 'across', r: 1, c: 2, clue: 'Writes on paper with ink', pictureType: 'emoji', pictureValue: '🖊️' },
      { word: 'BOOK', dir: 'across', r: 3, c: 0, clue: 'Has pages full of fun stories to read', pictureType: '3d', pictureValue: 'book' },
      { word: 'BAG', dir: 'down', r: 3, c: 0, clue: 'Carries your books and lunch to school', pictureType: 'emoji', pictureValue: '🎒' },
    ]),
    // 6. Fun Toys (4x7)
    buildPuzzle('crossword-basic-6', 'Fun Toys', 'Playtime favourites', [
      { word: 'BIKE', dir: 'across', r: 0, c: 3, clue: 'Pedal this fun two-wheeler in the park', pictureType: '3d', pictureValue: 'bicycle' },
      { word: 'BALL', dir: 'down', r: 0, c: 3, clue: 'Round toy you can bounce, kick, or throw', pictureType: 'emoji', pictureValue: '⚽' },
      { word: 'TOP', dir: 'down', r: 1, c: 1, clue: 'Spinning toy that twirls on its tip', pictureType: 'emoji', pictureValue: '🪀' },
      { word: 'DOLL', dir: 'across', r: 2, c: 0, clue: 'Toy figure you can dress up and cuddle', pictureType: 'emoji', pictureValue: '🪆' },
    ]),
    // 7. Yummy Treats (6x4)
    buildPuzzle('crossword-basic-7', 'Yummy Treats', 'Tasty kitchen favourites', [
      { word: 'MILK', dir: 'down', r: 0, c: 2, clue: 'White drink that helps bones grow strong', pictureType: 'emoji', pictureValue: '🥛' },
      { word: 'PIE', dir: 'across', r: 1, c: 1, clue: 'Warm baked fruit dessert with a crust', pictureType: 'emoji', pictureValue: '🥧' },
      { word: 'CAKE', dir: 'across', r: 3, c: 0, clue: 'Sweet frosted birthday treat with candles', pictureType: '3d', pictureValue: 'cake' },
      { word: 'EGG', dir: 'down', r: 3, c: 3, clue: 'Oval breakfast food laid by a hen', pictureType: 'emoji', pictureValue: '🥚' },
    ]),
    // 8. In the Garden (5x4)
    buildPuzzle('crossword-basic-8', 'In the Garden', 'Plants and little buzzers outdoors', [
      { word: 'LEAF', dir: 'down', r: 0, c: 3, clue: 'Flat green part growing on a branch', pictureType: 'emoji', pictureValue: '🍃' },
      { word: 'TREE', dir: 'across', r: 1, c: 0, clue: 'Tall plant with a wooden trunk and branches', pictureType: '3d', pictureValue: 'tree' },
      { word: 'ROSE', dir: 'down', r: 1, c: 1, clue: 'Pretty red flower with soft petals', pictureType: 'emoji', pictureValue: '🌹' },
      { word: 'BEE', dir: 'across', r: 4, c: 0, clue: 'Yellow and black bug that makes honey', pictureType: '3d', pictureValue: 'bee' },
    ]),
    // 9. Cozy Home (4x5)
    buildPuzzle('crossword-basic-9', 'Cozy Home', 'Things around our house', [
      { word: 'CHAIR', dir: 'across', r: 0, c: 0, clue: 'Seat with four legs for one person', pictureType: 'emoji', pictureValue: '🪑' },
      { word: 'HOME', dir: 'down', r: 0, c: 1, clue: 'Cozy place where your family lives', pictureType: 'emoji', pictureValue: '🏠' },
      { word: 'RUG', dir: 'down', r: 0, c: 4, clue: 'Soft woven mat on the floor', pictureType: 'emoji', pictureValue: '🧶' },
      { word: 'BED', dir: 'across', r: 3, c: 0, clue: 'Soft place with pillows where you sleep', pictureType: 'emoji', pictureValue: '🛏️' },
    ]),
    // 10. Bright Colours (6x5)
    buildPuzzle('crossword-basic-10', 'Bright Colours', 'Rainbow shades all around us', [
      { word: 'BLUE', dir: 'down', r: 0, c: 2, clue: 'Colour of the clear daytime sky and sea', pictureType: 'colour', pictureValue: '#38bdf8' },
      { word: 'PINK', dir: 'down', r: 1, c: 4, clue: 'Light rosy colour like cotton candy', pictureType: 'colour', pictureValue: '#f472b6' },
      { word: 'GREEN', dir: 'across', r: 3, c: 0, clue: 'Colour of fresh grass and tree leaves', pictureType: 'colour', pictureValue: '#22c55e' },
      { word: 'RED', dir: 'down', r: 3, c: 1, clue: 'Colour of strawfruits and fire trucks', pictureType: 'colour', pictureValue: '#ef4444' },
    ]),
  ],

  intermediate: [
    // 1. Wild Safari (8x6)
    buildPuzzle('crossword-intermediate-1', 'Wild Safari', 'Amazing savanna & jungle animals', [
      { word: 'SNAKE', dir: 'down', r: 0, c: 4, clue: 'Long scaly animal that slithers without legs', pictureType: 'emoji', pictureValue: '🐍' },
      { word: 'ZEBRA', dir: 'across', r: 2, c: 0, clue: 'Horse-like animal with black and white stripes', pictureType: '3d', pictureValue: 'zebra' },
      { word: 'CAMEL', dir: 'across', r: 4, c: 1, clue: 'Desert animal with humps on its back', pictureType: 'emoji', pictureValue: '🐪' },
      { word: 'LION', dir: 'down', r: 4, c: 5, clue: 'Big wild cat with a golden mane that roars', pictureType: '3d', pictureValue: 'lion' },
    ]),
    // 2. Ocean Splash (7x5)
    buildPuzzle('crossword-intermediate-2', 'Ocean Splash', 'Treasures and creatures under the sea', [
      { word: 'FISH', dir: 'across', r: 0, c: 1, clue: 'Swims in water using fins and a tail', pictureType: '3d', pictureValue: 'clownfish' },
      { word: 'SHELL', dir: 'down', r: 0, c: 3, clue: 'Hard sea home found on sandy beaches', pictureType: 'emoji', pictureValue: '🐚' },
      { word: 'SHARK', dir: 'down', r: 2, c: 1, clue: 'Fast ocean swimmer with a tall top fin', pictureType: 'emoji', pictureValue: '🦈' },
      { word: 'WHALE', dir: 'across', r: 3, c: 0, clue: 'Giant ocean mammal that sprays water', pictureType: 'emoji', pictureValue: '🐳' },
    ]),
    // 3. Space Trip (6x6)
    buildPuzzle('crossword-intermediate-3', 'Space Trip', 'Zoom beyond the clouds into outer space', [
      { word: 'PLANET', dir: 'down', r: 0, c: 5, clue: 'Round world like Earth moving around the sun', pictureType: 'emoji', pictureValue: '🪐' },
      { word: 'STAR', dir: 'down', r: 2, c: 0, clue: 'Glowing ball of light far away in space', pictureType: '3d', pictureValue: 'star' },
      { word: 'MOON', dir: 'across', r: 3, c: 2, clue: 'Silvery round neighbour glowing at night', pictureType: '3d', pictureValue: 'moon' },
      { word: 'ROCKET', dir: 'across', r: 5, c: 0, clue: 'Fast spaceship that blasts into space', pictureType: '3d', pictureValue: 'rocket' },
    ]),
    // 4. Tasty Picnic (7x5)
    buildPuzzle('crossword-intermediate-4', 'Tasty Picnic', 'Snacks and drinks for a sunny picnic', [
      { word: 'JUICE', dir: 'down', r: 0, c: 1, clue: 'Sweet drink pressed from fresh fruit', pictureType: 'emoji', pictureValue: '🧃' },
      { word: 'PIZZA', dir: 'across', r: 2, c: 0, clue: 'Round baked pie topped with cheese and sauce', pictureType: 'emoji', pictureValue: '🍕' },
      { word: 'APPLE', dir: 'down', r: 2, c: 4, clue: 'Crisp sweet orchard fruit', pictureType: '3d', pictureValue: 'apple' },
      { word: 'GRAPE', dir: 'across', r: 6, c: 0, clue: 'Small round fruit growing in bunches', pictureType: '3d', pictureValue: 'grapes' },
    ]),
    // 5. Tiny Bugs (5x6)
    buildPuzzle('crossword-intermediate-5', 'Tiny Bugs', 'Little crawlers and sweet makers', [
      { word: 'BEES', dir: 'down', r: 0, c: 0, clue: 'Buzzing insects that collect flower nectar', pictureType: '3d', pictureValue: 'bee' },
      { word: 'SNAIL', dir: 'down', r: 0, c: 2, clue: 'Slow creature carrying a spiral shell', pictureType: '3d', pictureValue: 'snail' },
      { word: 'HONEY', dir: 'down', r: 0, c: 4, clue: 'Sweet golden treat made in beehives', pictureType: 'emoji', pictureValue: '🍯' },
      { word: 'SPIDER', dir: 'across', r: 3, c: 0, clue: 'Eight-legged crawler that spins silky webs', pictureType: 'emoji', pictureValue: '🕷️' },
    ]),
    // 6. Forest Walk (5x6)
    buildPuzzle('crossword-intermediate-6', 'Forest Walk', 'Discover woodland friends and treasures', [
      { word: 'DEER', dir: 'down', r: 0, c: 3, clue: 'Gentle woodland animal with slender legs', pictureType: 'emoji', pictureValue: '🦌' },
      { word: 'BEAR', dir: 'down', r: 1, c: 0, clue: 'Big furry forest animal that loves fruits', pictureType: '3d', pictureValue: 'bear' },
      { word: 'LEAF', dir: 'across', r: 1, c: 2, clue: 'Green flutter on a summer branch', pictureType: 'emoji', pictureValue: '🍃' },
      { word: 'ACORN', dir: 'across', r: 3, c: 0, clue: 'Little nut with a cap from an oak tree', pictureType: 'emoji', pictureValue: '🌰' },
    ]),
    // 7. Music & Party (5x6)
    buildPuzzle('crossword-intermediate-7', 'Music & Party', 'Instruments that make joyful sounds', [
      { word: 'PIANO', dir: 'down', r: 0, c: 2, clue: 'Big instrument with black and white keys', pictureType: 'emoji', pictureValue: '🎹' },
      { word: 'DRUM', dir: 'down', r: 0, c: 5, clue: 'Round beat instrument you tap with sticks', pictureType: '3d', pictureValue: 'drum' },
      { word: 'GUITAR', dir: 'across', r: 1, c: 0, clue: 'Wooden instrument with six strings to strum', pictureType: '3d', pictureValue: 'guitar' },
      { word: 'HORN', dir: 'across', r: 4, c: 1, clue: 'Shiny brass instrument you blow into', pictureType: 'emoji', pictureValue: '📯' },
    ]),
    // 8. Weather Days (4x7)
    buildPuzzle('crossword-intermediate-8', 'Weather Days', 'Rain, snow, breeze, and frost', [
      { word: 'FROST', dir: 'across', r: 0, c: 0, clue: 'Sparkly thin ice coating grass on cold mornings', pictureType: 'emoji', pictureValue: '🥶' },
      { word: 'RAIN', dir: 'down', r: 0, c: 1, clue: 'Drops falling from clouds to water plants', pictureType: 'emoji', pictureValue: '🌧️' },
      { word: 'SNOW', dir: 'down', r: 0, c: 3, clue: 'Soft white flakes that fall in winter', pictureType: '3d', pictureValue: 'snowman' },
      { word: 'WIND', dir: 'across', r: 3, c: 3, clue: 'Moving air that flies kites in the sky', pictureType: 'emoji', pictureValue: '💨' },
    ]),
    // 9. Castle Kingdom (7x7)
    buildPuzzle('crossword-intermediate-9', 'Castle Kingdom', 'Storybook castle and royalty', [
      { word: 'QUEEN', dir: 'down', r: 0, c: 5, clue: 'Royal ruler wearing a sparkling crown', pictureType: 'emoji', pictureValue: '👸' },
      { word: 'CASTLE', dir: 'across', r: 2, c: 0, clue: 'Grand stone palace with tall towers', pictureType: '3d', pictureValue: 'castle' },
      { word: 'CROWN', dir: 'down', r: 2, c: 0, clue: 'Golden headpiece studded with bright gems', pictureType: '3d', pictureValue: 'crown' },
      { word: 'KING', dir: 'across', r: 4, c: 3, clue: 'Royal leader who rules a storybook kingdom', pictureType: 'emoji', pictureValue: '🤴' },
    ]),
    // 10. Travel & Wheels (7x5)
    buildPuzzle('crossword-intermediate-10', 'Travel & Wheels', 'Vehicles across land, air, and sea', [
      { word: 'SHIP', dir: 'across', r: 0, c: 1, clue: 'Large boat that sails across deep oceans', pictureType: 'emoji', pictureValue: '🚢' },
      { word: 'PLANE', dir: 'down', r: 0, c: 4, clue: 'Has wings and flies high above the clouds', pictureType: '3d', pictureValue: 'airplane' },
      { word: 'TRUCK', dir: 'down', r: 2, c: 1, clue: 'Strong vehicle built for carrying heavy loads', pictureType: 'emoji', pictureValue: '🚚' },
      { word: 'TRAIN', dir: 'across', r: 3, c: 0, clue: 'Connected cars zooming along railway tracks', pictureType: '3d', pictureValue: 'train' },
    ]),
    // 11. Sunny Beach (5x6)
    buildPuzzle('crossword-intermediate-11', 'Sunny Beach', 'Waves, shore, and coastal friends', [
      { word: 'BEACH', dir: 'across', r: 1, c: 0, clue: 'Sandy shore beside splashing ocean waves', pictureType: 'emoji', pictureValue: '🏖️' },
      { word: 'BOAT', dir: 'down', r: 1, c: 0, clue: 'Wooden craft floating gently on blue water', pictureType: '3d', pictureValue: 'boat' },
      { word: 'CRAB', dir: 'down', r: 1, c: 3, clue: 'Little red sea creature walking sideways on sand', pictureType: '3d', pictureValue: 'crab' },
      { word: 'SAND', dir: 'across', r: 3, c: 2, clue: 'Tiny golden grains used to build shore castles', pictureType: 'emoji', pictureValue: '🏝️' },
    ]),
    // 12. Sweet Orchard (5x7)
    buildPuzzle('crossword-intermediate-12', 'Sweet Orchard', 'Fresh ripe fruits picked in sunshine', [
      { word: 'MANGO', dir: 'down', r: 0, c: 2, clue: 'Sweet golden tropical fruit with a flat pit', pictureType: 'emoji', pictureValue: '🥭' },
      { word: 'PEACH', dir: 'across', r: 1, c: 0, clue: 'Fuzzy pinkish-orange fruit full of sweet juice', pictureType: 'emoji', pictureValue: '🍑' },
      { word: 'PLUM', dir: 'down', r: 1, c: 0, clue: 'Smooth sweet purple fruit growing on trees', pictureType: '3d', pictureValue: 'plum' },
      { word: 'GRAPE', dir: 'across', r: 3, c: 2, clue: 'Small juicy fruit growing in vine clusters', pictureType: '3d', pictureValue: 'grapes' },
    ]),
    // 13. Camp Night (6x6)
    buildPuzzle('crossword-intermediate-13', 'Camp Night', 'Outdoor camp beneath twinkling skies', [
      { word: 'WOODS', dir: 'across', r: 1, c: 0, clue: 'Quiet forest filled with tall leafy trees', pictureType: 'emoji', pictureValue: '🌲' },
      { word: 'WARM', dir: 'down', r: 1, c: 0, clue: 'Cozy heat glowing beside an evening fire', pictureType: 'emoji', pictureValue: '🔥' },
      { word: 'SHINE', dir: 'down', r: 1, c: 4, clue: 'Bright sparkle made by evening stars', pictureType: '3d', pictureValue: 'star' },
      { word: 'TENT', dir: 'across', r: 4, c: 2, clue: 'Cloth shelter pitched for sleeping outdoors', pictureType: '3d', pictureValue: 'tent' },
    ]),
    // 14. Sports Day (5x8)
    buildPuzzle('crossword-intermediate-14', 'Sports Day', 'Active games, racing, and teamwork', [
      { word: 'SKATE', dir: 'across', r: 1, c: 0, clue: 'Glide swiftly on wheels across smooth park paths', pictureType: '3d', pictureValue: 'skateboard' },
      { word: 'SWIM', dir: 'down', r: 1, c: 0, clue: 'Move smoothly through pool water with arms and kicks', pictureType: 'emoji', pictureValue: '🏊' },
      { word: 'TEAM', dir: 'down', r: 1, c: 3, clue: 'Group of friends working and playing together', pictureType: 'emoji', pictureValue: '🤝' },
      { word: 'MEDAL', dir: 'across', r: 4, c: 3, clue: 'Shiny prize hung around a winner’s neck', pictureType: 'emoji', pictureValue: '🏅' },
    ]),
    // 15. Music Band (7x5)
    buildPuzzle('crossword-intermediate-15', 'Music Band', 'Play melodies and ring bright chimes', [
      { word: 'FLUTE', dir: 'across', r: 1, c: 0, clue: 'Slender pipe you blow across to play sweet notes', pictureType: 'emoji', pictureValue: '🪈' },
      { word: 'TUNE', dir: 'down', r: 1, c: 3, clue: 'Happy musical melody you can whistle or hum', pictureType: 'emoji', pictureValue: '🎶' },
      { word: 'BAND', dir: 'across', r: 3, c: 1, clue: 'Group of musicians playing songs together', pictureType: '3d', pictureValue: 'drum' },
      { word: 'BELL', dir: 'down', r: 3, c: 1, clue: 'Metal chime that rings with a bright ding-dong', pictureType: 'emoji', pictureValue: '🔔' },
    ]),
  ],

  difficult: [
    // 1. Jungle & Zoo (7x8)
    buildPuzzle('crossword-difficult-1', 'Jungle & Zoo', 'Five wild animals around the world', [
      { word: 'PANDA', dir: 'down', r: 0, c: 3, clue: 'Black-and-white bear that munches bamboo', pictureType: '3d', pictureValue: 'panda' },
      { word: 'MONKEY', dir: 'down', r: 0, c: 6, clue: 'Playful climber that swings on jungle vines', pictureType: 'emoji', pictureValue: '🐒' },
      { word: 'PARROT', dir: 'across', r: 1, c: 2, clue: 'Colourful tropical bird that loves to chatter', pictureType: 'emoji', pictureValue: '🦜' },
      { word: 'TIGER', dir: 'down', r: 2, c: 0, clue: 'Orange wild cat with bold dark stripes', pictureType: 'emoji', pictureValue: '🐯' },
      { word: 'GIRAFFE', dir: 'across', r: 4, c: 0, clue: 'Tallest land animal with a very long neck', pictureType: '3d', pictureValue: 'giraffe' },
    ]),
    // 2. Sea Creatures (10x7)
    buildPuzzle('crossword-difficult-2', 'Sea Creatures', 'Five amazing ocean swimmers', [
      { word: 'WALRUS', dir: 'down', r: 0, c: 5, clue: 'Arctic sea mammal with long ivory tusks', pictureType: 'emoji', pictureValue: '🦭' },
      { word: 'WHALE', dir: 'across', r: 2, c: 2, clue: 'Enormous ocean giant that sings underwater', pictureType: 'emoji', pictureValue: '🐳' },
      { word: 'DOLPHIN', dir: 'down', r: 3, c: 0, clue: 'Smart playful sea friend that leaps in waves', pictureType: '3d', pictureValue: 'dolphin' },
      { word: 'OCTOPUS', dir: 'across', r: 4, c: 0, clue: 'Clever sea animal with eight wiggly arms', pictureType: '3d', pictureValue: 'octopus' },
      { word: 'TURTLE', dir: 'down', r: 4, c: 2, clue: 'Gentle reptile swimming with a patterned shell', pictureType: '3d', pictureValue: 'turtle' },
    ]),
    // 3. Fruit Basket (6x8)
    buildPuzzle('crossword-difficult-3', 'Fruit Basket', 'Five colourful juicy fruits', [
      { word: 'MANGO', dir: 'across', r: 0, c: 0, clue: 'Sweet golden-orange tropical stone fruit', pictureType: 'emoji', pictureValue: '🥭' },
      { word: 'MELON', dir: 'down', r: 0, c: 0, clue: 'Large sweet summer fruit with juicy slices', pictureType: '3d', pictureValue: 'watermelon' },
      { word: 'ORANGE', dir: 'down', r: 0, c: 4, clue: 'Round citrus fruit full of vitamin C', pictureType: '3d', pictureValue: 'orange' },
      { word: 'BANANA', dir: 'across', r: 3, c: 2, clue: 'Curved yellow fruit you peel before eating', pictureType: '3d', pictureValue: 'banana' },
      { word: 'CHERRY', dir: 'across', r: 5, c: 2, clue: 'Tiny bright red fruit on a thin stem', pictureType: '3d', pictureValue: 'cherry' },
    ]),
    // 4. Garden Blooms (10x6)
    buildPuzzle('crossword-difficult-4', 'Garden Blooms', 'Flowers and growing plants', [
      { word: 'FLOWER', dir: 'down', r: 0, c: 2, clue: 'Bright colourful bloom visited by bees', pictureType: '3d', pictureValue: 'flower' },
      { word: 'TULIP', dir: 'across', r: 1, c: 0, clue: 'Cup-shaped spring flower on a tall stem', pictureType: 'emoji', pictureValue: '🌷' },
      { word: 'PLANT', dir: 'down', r: 2, c: 5, clue: 'Living green thing growing in soil and sun', pictureType: 'emoji', pictureValue: '🌱' },
      { word: 'GARDEN', dir: 'across', r: 5, c: 0, clue: 'Sunny outdoor patch where flowers grow', pictureType: 'emoji', pictureValue: '🪴' },
      { word: 'DAISY', dir: 'down', r: 5, c: 3, clue: 'White flower with a sunny yellow centre', pictureType: 'emoji', pictureValue: '🌼' },
    ]),
    // 5. Sweet Bakery (8x9)
    buildPuzzle('crossword-difficult-5', 'Sweet Bakery', 'Freshly baked sweet treats', [
      { word: 'COOKIE', dir: 'down', r: 0, c: 7, clue: 'Crisp sweet round treat with chocolate chips', pictureType: 'emoji', pictureValue: '🍪' },
      { word: 'MUFFIN', dir: 'down', r: 2, c: 3, clue: 'Soft domed breakfast cake in a paper cup', pictureType: 'emoji', pictureValue: '🧁' },
      { word: 'CUPCAKE', dir: 'across', r: 3, c: 2, clue: 'Mini party cake topped with swirly frosting', pictureType: '3d', pictureValue: 'cupcake' },
      { word: 'WAFFLE', dir: 'across', r: 5, c: 0, clue: 'Crispy golden breakfast grid served with syrup', pictureType: 'emoji', pictureValue: '🧇' },
      { word: 'DONUT', dir: 'across', r: 7, c: 1, clue: 'Ring-shaped sweet treat with colourful glaze', pictureType: '3d', pictureValue: 'donut' },
    ]),
    // 6. Big Vehicles (7x7)
    buildPuzzle('crossword-difficult-6', 'Big Vehicles', 'Wheels, tracks, and space rides', [
      { word: 'SUBWAY', dir: 'across', r: 0, c: 1, clue: 'City train that travels underground in tunnels', pictureType: 'emoji', pictureValue: '🚇' },
      { word: 'SCOOTER', dir: 'down', r: 0, c: 1, clue: 'Push-along ride with handlebars and small wheels', pictureType: 'emoji', pictureValue: '🛴' },
      { word: 'ROCKET', dir: 'across', r: 2, c: 0, clue: 'Powerful craft launching astronauts to space', pictureType: '3d', pictureValue: 'rocket' },
      { word: 'TRAIN', dir: 'across', r: 4, c: 1, clue: 'Passenger cars rolling down long tracks', pictureType: '3d', pictureValue: 'train' },
      { word: 'TRACTOR', dir: 'across', r: 6, c: 0, clue: 'Big farm machine with giant rear tires', pictureType: 'emoji', pictureValue: '🚜' },
    ]),
    // 7. Storybook World (10x8)
    buildPuzzle('crossword-difficult-7', 'Storybook World', 'Knights, dragons, and castles', [
      { word: 'WIZARD', dir: 'down', r: 0, c: 2, clue: 'Storybook character with a pointed hat and wand', pictureType: 'emoji', pictureValue: '🧙' },
      { word: 'PRINCE', dir: 'across', r: 1, c: 0, clue: 'Royal son of a king and queen', pictureType: 'emoji', pictureValue: '🤴' },
      { word: 'CASTLE', dir: 'down', r: 4, c: 4, clue: 'Towering stone fortress with a drawbridge', pictureType: '3d', pictureValue: 'castle' },
      { word: 'KNIGHT', dir: 'down', r: 4, c: 7, clue: 'Brave hero wearing shining silver armour', pictureType: 'emoji', pictureValue: '🛡️' },
      { word: 'DRAGON', dir: 'across', r: 5, c: 2, clue: 'Winged storybook creature from fairy tales', pictureType: 'emoji', pictureValue: '🐉' },
    ]),
    // 8. Camping Fun (11x7)
    buildPuzzle('crossword-difficult-8', 'Camping Fun', 'Outdoor adventures in nature', [
      { word: 'FOREST', dir: 'down', r: 0, c: 3, clue: 'Tall woods filled with trees and wildlife', pictureType: 'emoji', pictureValue: '🌲' },
      { word: 'RIVER', dir: 'down', r: 1, c: 5, clue: 'Flowing stream of fresh water winding along', pictureType: 'emoji', pictureValue: '🏞️' },
      { word: 'CAMPING', dir: 'down', r: 4, c: 1, clue: 'Sleeping outdoors in a tent under the stars', pictureType: 'emoji', pictureValue: '⛺' },
      { word: 'LANTERN', dir: 'across', r: 5, c: 0, clue: 'Handheld light carried on evening trails', pictureType: 'emoji', pictureValue: '🏮' },
      { word: 'PADDLE', dir: 'across', r: 7, c: 1, clue: 'Wooden oar used to move a canoe through water', pictureType: 'emoji', pictureValue: '🛶' },
    ]),
    // 9. Sky & Weather (11x7)
    buildPuzzle('crossword-difficult-9', 'Sky & Weather', 'Rainbows, snowmen, and breezes', [
      { word: 'SNOWMAN', dir: 'down', r: 0, c: 3, clue: 'Friendly snow figure with a carrot nose', pictureType: '3d', pictureValue: 'snowman' },
      { word: 'STORM', dir: 'across', r: 2, c: 1, clue: 'Heavy rain with gusty winds and thunder', pictureType: 'emoji', pictureValue: '⛈️' },
      { word: 'CLOUDY', dir: 'down', r: 4, c: 5, clue: 'Grey sky covered with soft floating clouds', pictureType: 'emoji', pictureValue: '☁️' },
      { word: 'BREEZE', dir: 'down', r: 5, c: 0, clue: 'Gentle cool wind blowing through leaves', pictureType: 'emoji', pictureValue: '🍃' },
      { word: 'RAINBOW', dir: 'across', r: 6, c: 0, clue: 'Seven bright curved colours after the rain', pictureType: '3d', pictureValue: 'rainbow' },
    ]),
    // 10. Classroom & Art (8x6)
    buildPuzzle('crossword-difficult-10', 'Classroom & Art', 'Tools for drawing, writing & measuring', [
      { word: 'PAPER', dir: 'across', r: 0, c: 1, clue: 'Clean white sheet used for drawing and notes', pictureType: 'emoji', pictureValue: '📄' },
      { word: 'RULER', dir: 'down', r: 0, c: 5, clue: 'Straight tool used to measure centimetres', pictureType: 'emoji', pictureValue: '📏' },
      { word: 'PENCIL', dir: 'across', r: 2, c: 0, clue: 'Wooden writing tool with a sharp tip', pictureType: 'emoji', pictureValue: '✏️' },
      { word: 'ERASER', dir: 'down', r: 2, c: 1, clue: 'Handy rubber block that rubs out pencil marks', pictureType: 'emoji', pictureValue: '🧽' },
      { word: 'CRAYON', dir: 'down', r: 2, c: 3, clue: 'Colourful wax stick for shading pictures', pictureType: 'emoji', pictureValue: '🖍️' },
    ]),
    // 11. Mountain Hike (7x9)
    buildPuzzle('crossword-difficult-11', 'Mountain Hike', 'Climb high peaks and follow the trail', [
      { word: 'COMPASS', dir: 'down', r: 0, c: 3, clue: 'Pocket needle tool pointing North, South, East, West', pictureType: '3d', pictureValue: 'compass' },
      { word: 'CLIMB', dir: 'across', r: 0, c: 3, clue: 'Step up rocky paths toward a mountain peak', pictureType: 'emoji', pictureValue: '🧗' },
      { word: 'BOOTS', dir: 'down', r: 0, c: 7, clue: 'Sturdy laced shoes made for muddy forest trails', pictureType: 'emoji', pictureValue: '🥾' },
      { word: 'TRAIL', dir: 'across', r: 4, c: 1, clue: 'Winding footpath leading walkers through hills', pictureType: 'emoji', pictureValue: '🗺️' },
      { word: 'SUMMIT', dir: 'across', r: 6, c: 3, clue: 'The very highest top point of a tall mountain', pictureType: 'emoji', pictureValue: '⛰️' },
    ]),
    // 12. Music Concert (11x8)
    buildPuzzle('crossword-difficult-12', 'Music Concert', 'Instruments & sounds on the big stage', [
      { word: 'TRUMPET', dir: 'across', r: 2, c: 0, clue: 'Shiny golden brass horn with three valves', pictureType: '3d', pictureValue: 'trumpet' },
      { word: 'MELODY', dir: 'down', r: 2, c: 3, clue: 'Catchy line of musical notes in a song', pictureType: 'emoji', pictureValue: '🎵' },
      { word: 'VIOLIN', dir: 'across', r: 4, c: 0, clue: 'Wooden four-string instrument played with a bow', pictureType: '3d', pictureValue: 'violin' },
      { word: 'DRUMS', dir: 'across', r: 6, c: 3, clue: 'Rhythm set tapped cleanly with wooden sticks', pictureType: '3d', pictureValue: 'drum' },
      { word: 'STAGE', dir: 'down', r: 6, c: 7, clue: 'Raised wooden platform where performers shine', pictureType: 'emoji', pictureValue: '🎤' },
    ]),
    // 13. Kitchen Bakery (7x8)
    buildPuzzle('crossword-difficult-13', 'Kitchen Bakery', 'Warm bread, butter & fresh ingredients', [
      { word: 'BREAD', dir: 'across', r: 0, c: 3, clue: 'Warm sliced loaf baked golden in the oven', pictureType: 'emoji', pictureValue: '🍞' },
      { word: 'BUTTER', dir: 'down', r: 0, c: 3, clue: 'Smooth creamy spread melted on warm toast', pictureType: 'emoji', pictureValue: '🧈' },
      { word: 'APRON', dir: 'down', r: 1, c: 0, clue: 'Tied kitchen cloth keeping flour off your shirt', pictureType: 'emoji', pictureValue: '🧑‍🍳' },
      { word: 'PRETZEL', dir: 'across', r: 2, c: 0, clue: 'Baked dough twisted neatly into a salty knot', pictureType: 'emoji', pictureValue: '🥨' },
      { word: 'LEMON', dir: 'down', r: 2, c: 6, clue: 'Zesty bright yellow citrus fruit for cakes and tea', pictureType: 'emoji', pictureValue: '🍋' },
    ]),
    // 14. Ocean Harbour (8x7)
    buildPuzzle('crossword-difficult-14', 'Ocean Harbour', 'Sailing ships, coral reefs & deep blue seas', [
      { word: 'BEACH', dir: 'across', r: 0, c: 2, clue: 'Warm sunny coastline covered in soft sand', pictureType: 'emoji', pictureValue: '🏖️' },
      { word: 'CORAL', dir: 'down', r: 0, c: 5, clue: 'Colourful underwater reef homes built by sea life', pictureType: 'emoji', pictureValue: '🪸' },
      { word: 'SAILOR', dir: 'across', r: 2, c: 0, clue: 'Crew member steering ships across ocean waves', pictureType: '3d', pictureValue: 'sailboat' },
      { word: 'ANCHOR', dir: 'down', r: 2, c: 1, clue: 'Heavy iron hook dropped to hold a ship steady', pictureType: 'emoji', pictureValue: '⚓' },
      { word: 'OCEAN', dir: 'across', r: 6, c: 1, clue: 'Vast sparkling salt water covering most of Earth', pictureType: 'emoji', pictureValue: '🌊' },
    ]),
    // 15. Space Rockets (11x10)
    buildPuzzle('crossword-difficult-15', 'Space Rockets', 'Blast off past planets, rings & craters', [
      { word: 'PLANET', dir: 'down', r: 0, c: 2, clue: 'Large round world orbiting around a bright star', pictureType: 'emoji', pictureValue: '🪐' },
      { word: 'GALAXY', dir: 'across', r: 2, c: 1, clue: 'Giant swirling family of billions of glowing stars', pictureType: 'emoji', pictureValue: '🌌' },
      { word: 'SATURN', dir: 'across', r: 5, c: 0, clue: 'Golden planet famous for its sparkling icy rings', pictureType: '3d', pictureValue: 'telescope' },
      { word: 'ROCKET', dir: 'down', r: 5, c: 4, clue: 'Powerful craft boosting astronauts beyond Earth', pictureType: '3d', pictureValue: 'rocket' },
      { word: 'CRATER', dir: 'across', r: 7, c: 4, clue: 'Bowl-shaped hollow pressed into the dusty moon', pictureType: '3d', pictureValue: 'moon' },
    ]),
    // 16. Animal Heroes (9x8)
    buildPuzzle('crossword-difficult-16', 'Animal Heroes', 'Furry friends from forests, hills & burrows', [
      { word: 'KOALA', dir: 'down', r: 0, c: 2, clue: 'Cuddly grey eucalyptus climber with round fuzzy ears', pictureType: '3d', pictureValue: 'koala' },
      { word: 'BEAVER', dir: 'across', r: 2, c: 0, clue: 'Clever river builder with a flat paddle tail', pictureType: 'emoji', pictureValue: '🦫' },
      { word: 'ALPACA', dir: 'across', r: 4, c: 2, clue: 'Fluffy mountain animal known for warm soft wool', pictureType: 'emoji', pictureValue: '🦙' },
      { word: 'LEMUR', dir: 'down', r: 4, c: 3, clue: 'Ring-tailed forest leaper from sunny island trees', pictureType: 'emoji', pictureValue: '🐒' },
      { word: 'FERRET', dir: 'across', r: 8, c: 0, clue: 'Long playful furry explorer that loves cosy tunnels', pictureType: 'emoji', pictureValue: '🦡' },
    ]),
    // 17. Fun Science (8x6)
    buildPuzzle('crossword-difficult-17', 'Fun Science', 'Explore magnets, atoms, light & balance', [
      { word: 'MAGNET', dir: 'across', r: 1, c: 0, clue: 'Curved red-and-silver bar that pulls iron closer', pictureType: '3d', pictureValue: 'magnet' },
      { word: 'ATOMS', dir: 'down', r: 1, c: 1, clue: 'Tiny building blocks making up everything around us', pictureType: 'emoji', pictureValue: '⚛️' },
      { word: 'SCALE', dir: 'across', r: 5, c: 1, clue: 'Measuring balance that checks how heavy objects are', pictureType: 'emoji', pictureValue: '⚖️' },
      { word: 'LASER', dir: 'down', r: 5, c: 4, clue: 'Focused narrow beam of bright glowing light', pictureType: 'emoji', pictureValue: '🔦' },
      { word: 'PRISM', dir: 'across', r: 7, c: 1, clue: 'Clear glass triangle that splits light into rainbows', pictureType: '3d', pictureValue: 'rainbow' },
    ]),
    // 18. Farm Harvest (9x9)
    buildPuzzle('crossword-difficult-18', 'Farm Harvest', 'Autumn picking, woolly sheep & farm wheels', [
      { word: 'PLUMS', dir: 'across', r: 0, c: 0, clue: 'Sweet purple orchard fruits ready for harvest baskets', pictureType: '3d', pictureValue: 'plum' },
      { word: 'PUMPKIN', dir: 'down', r: 0, c: 0, clue: 'Big round ribbed orange squash grown on vines', pictureType: '3d', pictureValue: 'pumpkin' },
      { word: 'SHEEP', dir: 'down', r: 0, c: 4, clue: 'Gentle woolly farm animal grazing green pastures', pictureType: 'emoji', pictureValue: '🐑' },
      { word: 'PEACH', dir: 'across', r: 4, c: 4, clue: 'Velvety sweet summer fruit picked from orchard branches', pictureType: 'emoji', pictureValue: '🍑' },
      { word: 'TRACTOR', dir: 'down', r: 2, c: 6, clue: 'Strong farm vehicle pulling wagons over fields', pictureType: '3d', pictureValue: 'tractor' },
    ]),
    // 19. Playground Fun (12x10)
    buildPuzzle('crossword-difficult-19', 'Playground Fun', 'Active outdoor play with friends', [
      { word: 'SCOOTER', dir: 'across', r: 2, c: 0, clue: 'Kick-powered ride with handlebars and two small wheels', pictureType: '3d', pictureValue: 'scooter' },
      { word: 'SLIDE', dir: 'down', r: 2, c: 0, clue: 'Smooth sloping chute you climb up and glide down', pictureType: 'emoji', pictureValue: '🛝' },
      { word: 'TENNIS', dir: 'down', r: 2, c: 4, clue: 'Bouncy yellow ball sport played with rackets and net', pictureType: 'emoji', pictureValue: '🎾' },
      { word: 'SWINGS', dir: 'across', r: 7, c: 4, clue: 'Hanging park seats you pump high into the breeze', pictureType: 'emoji', pictureValue: '🎠' },
      { word: 'SKATE', dir: 'down', r: 7, c: 9, clue: 'Roll swiftly across smooth pavement on four wheels', pictureType: '3d', pictureValue: 'skateboard' },
    ]),
    // 20. World Treasures (10x10)
    buildPuzzle('crossword-difficult-20', 'World Treasures', 'Trophies, crowns, pearls & golden awards', [
      { word: 'CROWN', dir: 'down', r: 1, c: 1, clue: 'Sparkling royal headpiece studded with bright gems', pictureType: '3d', pictureValue: 'crown' },
      { word: 'TROPHY', dir: 'across', r: 2, c: 0, clue: 'Gleaming gold cup awarded to proud champions', pictureType: '3d', pictureValue: 'trophy' },
      { word: 'PEARL', dir: 'down', r: 2, c: 3, clue: 'Smooth creamy gem grown safely inside an oyster shell', pictureType: 'emoji', pictureValue: '🦪' },
      { word: 'LANTERN', dir: 'across', r: 6, c: 3, clue: 'Warm glowing lamp carried along evening adventures', pictureType: '3d', pictureValue: 'lantern' },
      { word: 'MEDAL', dir: 'down', r: 5, c: 7, clue: 'Round champion ribbon prize awarded for great effort', pictureType: 'emoji', pictureValue: '🏅' },
    ]),
  ],
};
