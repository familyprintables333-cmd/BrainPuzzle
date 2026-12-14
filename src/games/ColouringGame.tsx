import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Download, Eraser, ImageOff, Loader2, Palette, RotateCcw, Trash2 } from 'lucide-react';
import { DifficultyLevel } from '../types/puzzle';
import { soundFX } from '../utils/sound';
import { getColouringArtwork, saveColouringArtwork } from '../utils/storage';

interface ColouringGameProps {
  puzzleId: string;
  packIndex?: number;
  variantSeed: number;
  level: DifficultyLevel;
  soundEnabled: boolean;
  voiceEnabled?: boolean;
  onComplete: (stars: number) => void;
  onUseHint: () => boolean;
}

const PALETTE = [
  // Reds, Corals & Pinks (6)
  { name: 'Bright Red', hex: '#ef4444' },
  { name: 'Crimson Red', hex: '#b91c1c' },
  { name: 'Coral', hex: '#fb7185' },
  { name: 'Rose Pink', hex: '#f43f5e' },
  { name: 'Hot Pink', hex: '#ec4899' },
  { name: 'Pastel Pink', hex: '#fbcfe8', light: true },

  // Oranges, Gold & Yellows (7)
  { name: 'Bright Orange', hex: '#f97316' },
  { name: 'Tangerine', hex: '#fb923c' },
  { name: 'Peach', hex: '#fdba74' },
  { name: 'Gold Yellow', hex: '#f59e0b' },
  { name: 'Marigold', hex: '#fbbf24' },
  { name: 'Sunny Yellow', hex: '#facc15' },
  { name: 'Pastel Yellow', hex: '#fef08a', light: true },

  // Greens & Turquoises (8)
  { name: 'Lime Green', hex: '#84cc16' },
  { name: 'Spring Green', hex: '#4ade80' },
  { name: 'Leaf Green', hex: '#22c55e' },
  { name: 'Forest Green', hex: '#15803d' },
  { name: 'Pastel Mint', hex: '#bbf7d0', light: true },
  { name: 'Turquoise', hex: '#2dd4bf' },
  { name: 'Teal', hex: '#0d9488' },
  { name: 'Aqua', hex: '#22d3ee' },

  // Blues & Purples (8)
  { name: 'Pastel Sky', hex: '#bae6fd', light: true },
  { name: 'Sky Blue', hex: '#38bdf8' },
  { name: 'Ocean Blue', hex: '#0284c7' },
  { name: 'Royal Blue', hex: '#2563eb' },
  { name: 'Navy Blue', hex: '#1e3a8a' },
  { name: 'Lavender', hex: '#d8b4fe' },
  { name: 'Purple', hex: '#9333ea' },
  { name: 'Plum', hex: '#6b21a8' },

  // Skin Tones & Earthy Browns (7)
  { name: 'Fair Peach Skin', hex: '#fde2c8', light: true },
  { name: 'Light Warm Skin', hex: '#f5cba7' },
  { name: 'Golden Tan Skin', hex: '#e0ac69' },
  { name: 'Caramel Brown', hex: '#c68642' },
  { name: 'Rich Chestnut', hex: '#8d5524' },
  { name: 'Deep Espresso', hex: '#4e2a14' },
  { name: 'Earthy Clay', hex: '#a16207' },

  // Neutrals: White, Greys & Black (4)
  { name: 'White', hex: '#fefefe', light: true },
  { name: 'Light Grey', hex: '#cbd5e1', light: true },
  { name: 'Slate Grey', hex: '#64748b' },
  { name: 'Black', hex: '#0f172a' },
];

interface ColouringPicture {
  title: string;
  imageSrc: string;
}

const PICTURES_BY_LEVEL: Record<DifficultyLevel, ColouringPicture[]> = {
  basic: [
    { title: 'Friendly Elephant', imageSrc: '/colouring/colouring-friendly-elephant.png' },
    { title: 'Singing Bird', imageSrc: '/colouring/colouring-singing-bird.png' },
    { title: 'Jungle Lion', imageSrc: '/colouring/colouring-jungle-lion.png' },
    { title: 'Ocean Fish', imageSrc: '/colouring/colouring-ocean-fish.png' },
    { title: 'Garden Butterfly', imageSrc: '/colouring/colouring-garden-butterfly.png' },
    { title: 'Crunchy Apple', imageSrc: '/colouring/colouring-crunchy-apple.png' },
    { title: 'Sweet Banana', imageSrc: '/colouring/colouring-sweet-banana.png' },
    { title: 'Cozy House', imageSrc: '/colouring/colouring-cozy-house.png' },
    { title: 'Sunny Flower', imageSrc: '/colouring/colouring-sunny-flower.png' },
    { title: 'Bright Sun', imageSrc: '/colouring/colouring-bright-sun.png' },
  ],
  intermediate: [
    { title: 'Wise Turtle', imageSrc: '/colouring/colouring-wise-turtle.png' },
    { title: 'Night Owl', imageSrc: '/colouring/colouring-night-owl.png' },
    { title: 'Curious Cat', imageSrc: '/colouring/colouring-curious-cat.png' },
    { title: 'Friendly Dog', imageSrc: '/colouring/colouring-friendly-dog.png' },
    { title: 'Sailing Boat', imageSrc: '/colouring/colouring-sailing-boat.png' },
    { title: 'Space Rocket', imageSrc: '/colouring/colouring-space-rocket.png' },
    { title: 'Spreading Tree', imageSrc: '/colouring/colouring-spreading-tree.png' },
    { title: 'Yummy Ice Cream', imageSrc: '/colouring/colouring-yummy-ice-cream.png' },
    { title: 'Little Duck', imageSrc: '/colouring/colouring-little-duck.png' },
    { title: 'Buzzing Bee', imageSrc: '/colouring/colouring-buzzing-bee.png' },
    { title: 'Cuddly Koala', imageSrc: '/colouring/colouring-cuddly-koala.png' },
    { title: 'Happy Hedgehog', imageSrc: '/colouring/colouring-happy-hedgehog.png' },
    { title: 'Red Ladybug', imageSrc: '/colouring/colouring-red-ladybug.png' },
    { title: 'Rainbow Cloud', imageSrc: '/colouring/colouring-rainbow-cloud.png' },
    { title: 'Crisp Pear', imageSrc: '/colouring/colouring-crisp-pear.png' },
  ],
  difficult: [
    { title: 'Royal Castle', imageSrc: '/colouring/colouring-royal-castle.png' },
    { title: 'Choo Choo Train', imageSrc: '/colouring/colouring-choo-choo-train.png' },
    { title: 'Friendly Dinosaur', imageSrc: '/colouring/colouring-friendly-dinosaur.png' },
    { title: 'Giant Panda', imageSrc: '/colouring/colouring-giant-panda.png' },
    { title: 'Toy Robot', imageSrc: '/colouring/colouring-toy-robot.png' },
    { title: 'Gentle Whale', imageSrc: '/colouring/colouring-gentle-whale.png' },
    { title: 'Majestic Tiger', imageSrc: '/colouring/colouring-majestic-tiger.png' },
    { title: 'Tall Giraffe', imageSrc: '/colouring/colouring-tall-giraffe.png' },
    { title: 'Pirate Galleon', imageSrc: '/colouring/colouring-pirate-galleon.png' },
    { title: 'Magical Unicorn', imageSrc: '/colouring/colouring-magical-unicorn.png' },
    { title: 'Farm Tractor', imageSrc: '/colouring/colouring-farm-tractor.png' },
    { title: 'Deep Submarine', imageSrc: '/colouring/colouring-deep-submarine.png' },
    { title: 'Pink Flamingo', imageSrc: '/colouring/colouring-pink-flamingo.png' },
    { title: 'Arctic Penguin', imageSrc: '/colouring/colouring-arctic-penguin.png' },
    { title: 'Beach Crab', imageSrc: '/colouring/colouring-beach-crab.png' },
    { title: 'Autumn Pumpkin', imageSrc: '/colouring/colouring-autumn-pumpkin.png' },
    { title: 'Sunny Windmill', imageSrc: '/colouring/colouring-sunny-windmill.png' },
    { title: 'Hot Air Balloon', imageSrc: '/colouring/colouring-hot-air-balloon.png' },
    { title: 'Spotted Mushroom', imageSrc: '/colouring/colouring-spotted-mushroom.png' },
    { title: 'Fire Engine', imageSrc: '/colouring/colouring-fire-engine.png' },
  ],
};

const OUTLINE_LUMA_THRESHOLD = 130;
const PURE_WHITE_LUMA_THRESHOLD = 242;
const WHITE_HEX = '#ffffff';
const WHITE_INT = 0xffffff;
const MAX_UNDO_STEPS = 25;

function hexToRgbInt(hex: string): number {
  const clean = hex.replace('#', '');
  return parseInt(clean, 16) & 0xffffff;
}

function rgbIntToTuple(rgb: number): [number, number, number] {
  return [(rgb >> 16) & 0xff, (rgb >> 8) & 0xff, rgb & 0xff];
}

export const ColouringGame: React.FC<ColouringGameProps> = ({
  puzzleId,
  packIndex,
  variantSeed,
  level,
  soundEnabled,
  onComplete,
}) => {
  const list = PICTURES_BY_LEVEL[level];
  const levelOffset = level === 'basic' ? 0 : level === 'intermediate' ? 10 : 25;
  const rawIndex = packIndex !== undefined ? packIndex - 1 : Math.max(0, variantSeed - levelOffset);
  const picture = list[rawIndex % list.length];

  const [selectedColor, setSelectedColor] = useState<string>(PALETTE[0].hex);
  const [undoCount, setUndoCount] = useState<number>(0);
  const [hasAnyFill, setHasAnyFill] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [canvasDims, setCanvasDims] = useState<{ width: number; height: number }>({ width: 1, height: 1 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const origPixelsRef = useRef<Uint8ClampedArray | null>(null);
  const origLumaRef = useRef<Uint8Array | null>(null);
  const wallMaskRef = useRef<Uint8Array | null>(null);
  const fillGridRef = useRef<Uint32Array | null>(null);
  const historyRef = useRef<Uint32Array[]>([]);
  const dimensionsRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  // Re-render canvas pixels cleanly from fillGrid + original anti-aliased luminance
  const renderFromFillGrid = useCallback((fillGrid: Uint32Array) => {
    const canvas = canvasRef.current;
    const origPixels = origPixelsRef.current;
    const origLuma = origLumaRef.current;
    const wallMask = wallMaskRef.current;
    if (!canvas || !origPixels || !origLuma || !wallMask) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = dimensionsRef.current;
    const imageData = ctx.createImageData(width, height);
    const out = imageData.data;
    const total = width * height;

    let anyColoured = false;

    for (let i = 0; i < total; i++) {
      const p = i * 4;
      if (wallMask[i] === 1) {
        out[p] = origPixels[p];
        out[p + 1] = origPixels[p + 1];
        out[p + 2] = origPixels[p + 2];
        out[p + 3] = 255;
        continue;
      }

      const colorInt = fillGrid[i];
      if (colorInt === WHITE_INT) {
        out[p] = origPixels[p];
        out[p + 1] = origPixels[p + 1];
        out[p + 2] = origPixels[p + 2];
        out[p + 3] = 255;
      } else {
        anyColoured = true;
        const luma = origLuma[i];
        const factor = luma >= PURE_WHITE_LUMA_THRESHOLD ? 1 : luma / 255;
        const [r, g, b] = rgbIntToTuple(colorInt);
        out[p] = Math.round(r * factor);
        out[p + 1] = Math.round(g * factor);
        out[p + 2] = Math.round(b * factor);
        out[p + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    setHasAnyFill(anyColoured);
  }, []);

  // Load natural-size colouring PNG onto HTML canvas
  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setLoadError(false);
    setCompleted(false);
    setUndoCount(0);
    setHasAnyFill(false);
    historyRef.current = [];
    origPixelsRef.current = null;
    origLumaRef.current = null;
    wallMaskRef.current = null;
    fillGridRef.current = null;

    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h) {
        setLoadError(true);
        setLoading(false);
        return;
      }

      canvas.width = w;
      canvas.height = h;
      dimensionsRef.current = { width: w, height: h };
      setCanvasDims({ width: w, height: h });

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        setLoadError(true);
        setLoading(false);
        return;
      }

      // Solid white backdrop so transparent PNG backgrounds behave as fillable white regions
      ctx.fillStyle = WHITE_HEX;
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const total = w * h;

      const origCopy = new Uint8ClampedArray(data);
      const lumaArr = new Uint8Array(total);
      const wallArr = new Uint8Array(total);
      const fillArr = new Uint32Array(total);
      fillArr.fill(WHITE_INT);

      for (let i = 0; i < total; i++) {
        const p = i * 4;
        const luma = Math.round(0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]);
        lumaArr[i] = luma;
        wallArr[i] = luma < OUTLINE_LUMA_THRESHOLD ? 1 : 0;
      }

      origPixelsRef.current = origCopy;
      origLumaRef.current = lumaArr;
      wallMaskRef.current = wallArr;
      fillGridRef.current = fillArr;

      // Restore the child's saved coloured version, if any, so reopening a
      // completed picture shows their colours instead of a blank outline.
      const savedArt = getColouringArtwork(puzzleId);
      if (savedArt) {
        const savedImg = new Image();
        savedImg.onload = () => {
          if (cancelled) return;
          ctx.drawImage(savedImg, 0, 0, w, h);
          setHasAnyFill(true);
        };
        savedImg.src = savedArt;
      }

      setLoading(false);
    };

    img.onerror = () => {
      if (cancelled) return;
      setLoadError(true);
      setLoading(false);
    };

    img.src = picture.imageSrc;

    return () => {
      cancelled = true;
    };
  }, [picture.imageSrc, packIndex, variantSeed, level, puzzleId]);

  // Fast scanline flood-fill that respects dark outline walls and fills anti-aliased fringes smoothly
  const floodFillAt = (startX: number, startY: number) => {
    const canvas = canvasRef.current;
    const wallMask = wallMaskRef.current;
    const fillGrid = fillGridRef.current;
    const origPixels = origPixelsRef.current;
    const origLuma = origLumaRef.current;
    const { width, height } = dimensionsRef.current;

    if (!canvas || !wallMask || !fillGrid || !origPixels || !origLuma || !width || !height) return;
    if (startX < 0 || startX >= width || startY < 0 || startY >= height) return;

    // If tap lands right on a thin dark outline, nudge up to 3px to find nearest fillable interior pixel
    let seedX = startX;
    let seedY = startY;
    let seedIdx = seedY * width + seedX;

    if (wallMask[seedIdx] === 1) {
      let found = false;
      for (let radius = 1; radius <= 3 && !found; radius++) {
        for (let dy = -radius; dy <= radius && !found; dy++) {
          for (let dx = -radius; dx <= radius && !found; dx++) {
            const nx = startX + dx;
            const ny = startY + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nIdx = ny * width + nx;
              if (wallMask[nIdx] === 0) {
                seedX = nx;
                seedY = ny;
                seedIdx = nIdx;
                found = true;
              }
            }
          }
        }
      }
      if (!found) return;
    }

    const targetColorInt = fillGrid[seedIdx];
    const newColorInt = hexToRgbInt(selectedColor);

    if (targetColorInt === newColorInt) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Save snapshot for Undo
    const prevSnapshot = new Uint32Array(fillGrid);
    const nextHistory = [...historyRef.current, prevSnapshot];
    if (nextHistory.length > MAX_UNDO_STEPS) {
      nextHistory.shift();
    }
    historyRef.current = nextHistory;
    setUndoCount(nextHistory.length);

    const imageData = ctx.getImageData(0, 0, width, height);
    const out = imageData.data;
    const [newR, newG, newB] = rgbIntToTuple(newColorInt);
    const isErasing = newColorInt === WHITE_INT;

    const visited = new Uint8Array(width * height);
    const stack = new Int32Array(width * height);
    let sp = 0;

    stack[sp++] = seedX;
    stack[sp++] = seedY;

    const canFill = (idx: number): boolean =>
      visited[idx] === 0 && wallMask[idx] === 0 && fillGrid[idx] === targetColorInt;

    const paintPixel = (idx: number) => {
      visited[idx] = 1;
      fillGrid[idx] = newColorInt;
      const p = idx * 4;
      if (isErasing) {
        out[p] = origPixels[p];
        out[p + 1] = origPixels[p + 1];
        out[p + 2] = origPixels[p + 2];
        out[p + 3] = 255;
      } else {
        const luma = origLuma[idx];
        const factor = luma >= PURE_WHITE_LUMA_THRESHOLD ? 1 : luma / 255;
        out[p] = Math.round(newR * factor);
        out[p + 1] = Math.round(newG * factor);
        out[p + 2] = Math.round(newB * factor);
        out[p + 3] = 255;
      }
    };

    while (sp > 0) {
      const y = stack[--sp];
      const x = stack[--sp];
      let curIdx = y * width + x;

      if (!canFill(curIdx)) continue;

      // Scan left to span start
      let lx = x;
      while (lx > 0 && canFill(curIdx - 1)) {
        lx--;
        curIdx--;
      }

      let spanAbove = false;
      let spanBelow = false;
      let cx = lx;
      let rowIdx = y * width + cx;

      // Sweep right across the contiguous fillable span
      while (cx < width && canFill(rowIdx)) {
        paintPixel(rowIdx);

        if (y > 0) {
          const upIdx = rowIdx - width;
          const upMatch = canFill(upIdx);
          if (!spanAbove && upMatch) {
            stack[sp++] = cx;
            stack[sp++] = y - 1;
            spanAbove = true;
          } else if (spanAbove && !upMatch) {
            spanAbove = false;
          }
        }

        if (y < height - 1) {
          const downIdx = rowIdx + width;
          const downMatch = canFill(downIdx);
          if (!spanBelow && downMatch) {
            stack[sp++] = cx;
            stack[sp++] = y + 1;
            spanBelow = true;
          } else if (spanBelow && !downMatch) {
            spanBelow = false;
          }
        }

        cx++;
        rowIdx++;
      }
    }

    ctx.putImageData(imageData, 0, 0);

    // Check if any pixel remains coloured
    let anyColoured = false;
    if (!isErasing) {
      anyColoured = true;
    } else {
      for (let i = 0; i < fillGrid.length; i++) {
        if (wallMask[i] === 0 && fillGrid[i] !== WHITE_INT) {
          anyColoured = true;
          break;
        }
      }
    }
    setHasAnyFill(anyColoured);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (completed || loading || loadError) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);

    soundFX.tap(soundEnabled);
    floodFillAt(x, y);
  };

  const handleUndo = () => {
    if (historyRef.current.length === 0 || completed || loading) return;
    soundFX.tap(soundEnabled);
    const nextHistory = [...historyRef.current];
    const lastFillGrid = nextHistory.pop()!;
    historyRef.current = nextHistory;
    fillGridRef.current = lastFillGrid;
    setUndoCount(nextHistory.length);
    renderFromFillGrid(lastFillGrid);
  };

  const handleClear = () => {
    if (!hasAnyFill || completed || loading) return;
    const fillGrid = fillGridRef.current;
    if (!fillGrid) return;

    soundFX.tap(soundEnabled);
    const prevSnapshot = new Uint32Array(fillGrid);
    const nextHistory = [...historyRef.current, prevSnapshot];
    if (nextHistory.length > MAX_UNDO_STEPS) {
      nextHistory.shift();
    }
    historyRef.current = nextHistory;
    setUndoCount(nextHistory.length);

    const resetGrid = new Uint32Array(fillGrid.length);
    resetGrid.fill(WHITE_INT);
    fillGridRef.current = resetGrid;
    renderFromFillGrid(resetGrid);
  };

  // Persist a small copy of the child's coloured picture for the card grid.
  const persistArtwork = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width) return;
    try {
      const scale = Math.min(1, 512 / Math.max(canvas.width, canvas.height));
      const thumb = document.createElement('canvas');
      thumb.width = Math.max(1, Math.round(canvas.width * scale));
      thumb.height = Math.max(1, Math.round(canvas.height * scale));
      const tctx = thumb.getContext('2d');
      if (!tctx) return;
      tctx.fillStyle = WHITE_HEX;
      tctx.fillRect(0, 0, thumb.width, thumb.height);
      tctx.drawImage(canvas, 0, 0, thumb.width, thumb.height);
      saveColouringArtwork(puzzleId, thumb.toDataURL('image/jpeg', 0.85));
    } catch { /* ignore */ }
  }, [puzzleId]);

  const handleDone = () => {
    if (completed || loadError) return;
    persistArtwork();
    setCompleted(true);
    soundFX.win(soundEnabled);
    onComplete(3);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || loading || loadError) return;
    soundFX.tap(soundEnabled);
    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `${picture.title.toLowerCase().replace(/\s+/g, '_')}_coloured.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-3xl card-depth border border-emerald-200 text-center space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-emerald-200">
          <Palette className="w-4 h-4 text-emerald-600" />
          <span>Colouring Fun · {picture.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={undoCount === 0 || completed || loading || loadError}
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!hasAnyFill || completed || loading || loadError}
            className="btn-tactile min-h-[38px] px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-semibold text-slate-600">
        Pick a colour or the eraser below, then tap any white area in the picture to fill it!
      </p>

      {/* 40-Colour Palette + Eraser above the picture (2-row swipeable strip on mobile, 10x4 grid on tablet/desktop) */}
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 shadow-inner space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-5 h-5 rounded-full border border-slate-300 shrink-0 shadow-xs"
              style={{ backgroundColor: selectedColor }}
              aria-hidden="true"
            />
            <span className="text-xs font-bold text-slate-700 truncate">
              {selectedColor === WHITE_HEX
                ? 'Eraser (Tap to clear area)'
                : PALETTE.find((c) => c.hex === selectedColor)?.name ?? 'Selected Colour'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFX.tap(soundEnabled);
              setSelectedColor(WHITE_HEX);
            }}
            className={`btn-tactile min-h-[34px] px-3 rounded-xl border flex items-center gap-1.5 font-bold text-xs transition-all shadow-xs shrink-0 ${
              selectedColor === WHITE_HEX
                ? 'bg-sky-100 border-sky-400 text-sky-950 ring-2 ring-sky-300'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Eraser className="w-3.5 h-3.5 text-slate-600" />
            <span>Eraser</span>
          </button>
        </div>

        <div
          aria-label="Colour palette with 40 colours"
          className="grid grid-rows-2 grid-flow-col auto-cols-max sm:grid-flow-row sm:grid-rows-none sm:grid-cols-10 gap-2.5 overflow-x-auto sm:overflow-visible py-2 px-2 justify-items-center touch-pan-x"
        >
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
                aria-label={col.name}
                aria-pressed={isSelected}
                className={`w-9 h-9 sm:w-9 sm:h-9 rounded-full transition-all border-2 shadow-xs shrink-0 ${
                  isSelected
                    ? 'scale-115 border-slate-900 ring-3 ring-sky-300 z-10'
                    : col.light
                    ? 'border-slate-300 hover:scale-110'
                    : 'border-white hover:scale-110'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Responsive HTML Canvas Area */}
      <div className="relative w-full mx-auto rounded-3xl bg-white border-2 border-slate-200 p-2 sm:p-4 flex items-center justify-center overflow-hidden shadow-inner min-h-[280px] sm:min-h-[360px]">
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-white/90 text-slate-600">
            <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
            <span className="text-sm font-semibold">Loading {picture.title}...</span>
          </div>
        )}

        {loadError ? (
          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center text-slate-500">
            <ImageOff className="w-10 h-10 text-slate-400" />
            <p className="font-display font-bold text-base text-slate-700">Picture Not Found</p>
            <p className="text-xs text-slate-500 max-w-xs">
              Could not load <code className="text-slate-700">{picture.imageSrc}</code>.
            </p>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            style={{
              aspectRatio: `${canvasDims.width} / ${canvasDims.height}`,
              maxWidth: `calc(65vh * ${canvasDims.width / canvasDims.height})`,
            }}
            className="w-full h-auto block cursor-crosshair touch-manipulation select-none rounded-2xl"
          />
        )}
      </div>

      {/* Action Buttons: Done & Download */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        {!completed ? (
          <>
            <button
              type="button"
              onClick={handleDone}
              disabled={loading || loadError}
              className="btn-tactile w-full sm:w-auto min-h-[50px] px-8 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.35)] disabled:opacity-50"
            >
              <Check className="w-5 h-5 stroke-[3]" />
              <span>I&apos;m Done Colouring!</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={loading || loadError}
              className="btn-tactile w-full sm:w-auto min-h-[50px] px-5 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm flex items-center justify-center gap-2 border border-sky-200 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download Picture</span>
            </button>
          </>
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
