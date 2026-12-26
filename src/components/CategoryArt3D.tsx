// Category artwork composed from Microsoft Fluent Emoji 3D renders (MIT licence), stored locally.
import pencil from '../assets/images/art3d/pencil.png';
import open_book from '../assets/images/art3d/open-book.png';
import letters from '../assets/images/art3d/letters.png';
import magnifier from '../assets/images/art3d/magnifier.png';
import palette from '../assets/images/art3d/palette.png';
import paintbrush from '../assets/images/art3d/paintbrush.png';
import books from '../assets/images/art3d/books.png';
import speech from '../assets/images/art3d/speech.png';
import abacus from '../assets/images/art3d/abacus.png';
import numbers from '../assets/images/art3d/numbers.png';
import ruler from '../assets/images/art3d/ruler.png';
import puzzle from '../assets/images/art3d/puzzle.png';
import brain from '../assets/images/art3d/brain.png';
import joker from '../assets/images/art3d/joker.png';
import eyes from '../assets/images/art3d/eyes.png';
import compass from '../assets/images/art3d/compass.png';
import map from '../assets/images/art3d/map.png';
import footprints from '../assets/images/art3d/footprints.png';
import bulb from '../assets/images/art3d/bulb.png';
import thinking from '../assets/images/art3d/thinking.png';
import question from '../assets/images/art3d/question.png';
import star from '../assets/images/art3d/star.png';
import flashlight from '../assets/images/art3d/flashlight.png';
import moon from '../assets/images/art3d/moon.png';
import rocket from '../assets/images/art3d/rocket.png';
import castle from '../assets/images/art3d/castle.png';
import dog from '../assets/images/art3d/dog.png';
import cat from '../assets/images/art3d/cat.png';
import lion from '../assets/images/art3d/lion.png';
import elephant from '../assets/images/art3d/elephant.png';
import house from '../assets/images/art3d/house.png';
import tree from '../assets/images/art3d/tree.png';
import sun from '../assets/images/art3d/sun.png';
import cloud from '../assets/images/art3d/cloud.png';
import flower from '../assets/images/art3d/flower.png';
import butterfly from '../assets/images/art3d/butterfly.png';
import rainbow from '../assets/images/art3d/rainbow.png';
import apple from '../assets/images/art3d/apple.png';
import balloon from '../assets/images/art3d/balloon.png';
import heart from '../assets/images/art3d/heart.png';
import car from '../assets/images/art3d/car.png';
import fish from '../assets/images/art3d/fish.png';
import bird from '../assets/images/art3d/bird.png';
import ball from '../assets/images/art3d/ball.png';
import kite from '../assets/images/art3d/kite.png';
import mushroom from '../assets/images/art3d/mushroom.png';
import cupcake from '../assets/images/art3d/cupcake.png';
import gift from '../assets/images/art3d/gift.png';
import trophy from '../assets/images/art3d/trophy.png';
import owl from '../assets/images/art3d/owl.png';
import frog from '../assets/images/art3d/frog.png';
import turtle from '../assets/images/art3d/turtle.png';
const ART: Record<string, { bg: string; items: string[] }> = {
  'Crossword Fun': { bg: 'from-amber-200 via-orange-300 to-rose-300', items: [letters, pencil, open_book, magnifier] },
  'Colouring Fun': { bg: 'from-pink-200 via-fuchsia-300 to-purple-400', items: [palette, paintbrush, rainbow, flower] },
  'English Fun': { bg: 'from-rose-200 via-pink-300 to-fuchsia-400', items: [open_book, books, speech, pencil] },
  'Maths Fun': { bg: 'from-sky-300 via-blue-400 to-indigo-500', items: [abacus, numbers, ruler, star] },
  'Shapes Match': { bg: 'from-violet-200 via-purple-300 to-indigo-400', items: [star, heart, balloon, puzzle] },
  'Jigsaw': { bg: 'from-teal-200 via-emerald-300 to-green-400', items: [puzzle, castle, rocket, butterfly] },
  'Memory Match': { bg: 'from-indigo-200 via-violet-300 to-purple-500', items: [brain, joker, star, owl] },
  'Spot the Difference': { bg: 'from-lime-200 via-green-300 to-teal-400', items: [magnifier, eyes, house, butterfly] },
  'Mazes': { bg: 'from-emerald-200 via-teal-300 to-cyan-500', items: [compass, map, footprints, tree] },
  'Riddles': { bg: 'from-yellow-200 via-amber-300 to-orange-400', items: [bulb, thinking, question, owl] },
  'Odd One Out': { bg: 'from-cyan-200 via-sky-300 to-blue-400', items: [eyes, magnifier, star, frog] },
  'Shadow Match': { bg: 'from-slate-300 via-indigo-300 to-violet-500', items: [flashlight, moon, star, cat] },
  'Picture Story Builder': { bg: 'from-orange-200 via-rose-300 to-pink-400', items: [open_book, rocket, castle, rainbow] },
  'Recognize & Name': { bg: 'from-green-200 via-lime-300 to-yellow-300', items: [dog, cat, lion, elephant] },
};
const FALLBACK = { bg: 'from-sky-200 via-cyan-300 to-blue-400', items: [star, rocket, trophy, rainbow] };
export default function CategoryArt3D({ category, title, variant = 0, className = '' }: { category: string; title?: string; variant?: number; className?: string }) {
  const art = title?.startsWith('Picture Match') ? { bg: 'from-rose-200 via-pink-300 to-fuchsia-400', items: [apple, letters, books, pencil] } : (ART[category] ?? FALLBACK);
  const items = art.items.map((_, i) => art.items[(i + Math.abs(variant)) % art.items.length]);
  return (
    <div role="img" aria-label={title || category} className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${art.bg} ${className}`}>
      <div className="absolute -bottom-10 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-[100%] bg-white/25 blur-md" />
      <img src={items[1]} alt="" className="benefit-float-delayed absolute bottom-3 left-3 w-1/4 max-w-[92px] drop-shadow-[0_14px_14px_rgba(15,23,42,0.3)]" />
      <img src={items[0]} alt="" className="benefit-float relative w-2/5 max-w-[200px] drop-shadow-[0_22px_20px_rgba(15,23,42,0.35)]" />
      <img src={items[2]} alt="" className="benefit-float absolute right-3 top-3 w-1/4 max-w-[92px] drop-shadow-[0_14px_14px_rgba(15,23,42,0.3)]" />
      <img src={items[3]} alt="" className="absolute bottom-3 right-4 w-1/5 max-w-[72px] drop-shadow-[0_12px_12px_rgba(15,23,42,0.28)]" />
    </div>
  );
}
