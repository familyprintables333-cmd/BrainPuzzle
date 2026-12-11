# Brain Puzzle

**Play. Think. Grow.**

A cheerful, mobile-first Progressive Web App (PWA) for children ages 4 to 10, parents, and teachers. Built with React, TypeScript, Vite, and Tailwind CSS using the bright **Playful Sky** theme.

## Features

### 9 Interactive Puzzle Types (15 Packs per Level · 405 Total Puzzles)
1. **Jigsaw Picture Puzzles** — 4 (Basic), 9 (Intermediate), and 16 (Difficult) pieces with drag-and-drop and tap-to-place support using rich 3D animation scenes.
2. **Memory Match** — Flip cards and match pairs (6 / 8 / 12 pairs by level).
3. **Spot the Difference** — Interactive dual scenes with 3 / 5 / 7 hidden differences.
4. **Mazes** — Drag the character, tap adjacent tiles, or use directional buttons across Easy, Medium, and Hard mazes.
5. **Riddles (Paheliyan)** — Picture clues, read-aloud support, and multiple-choice questions scaled by age level.
6. **Odd One Out** — Pick the different picture from four choices with friendly explanations.
7. **Shadow Match** — Match each cheerful character to its silhouette shadow.
8. **Picture Story Builder** — Pick 3 or 4 picture cards in order to build a story, read it aloud, and practice storytelling with the **Tell your story** button.
9. **Recognize & Name** — Learn words for Animals, Fruits, Vehicles, Colours, Shapes, and Body Parts, including **"What sound does it make?"** for animals.

### Child Profile, Level Rank Badges & Stickers (Device Only)
- **Local Child Profile**: First-open setup asks for first name, age (4 to 10 years), and a 3D cartoon avatar (3 girl and 3 boy options) — no sign-up, no email, and no password.
- **Level Rank Badges**: Completing all puzzles in a level unlocks **Bronze Explorer** (Basic), **Silver Thinker** (Intermediate), and **Gold Brain Master** (Difficult).
- **My Sticker Book**: Earn stars to unlock 8 colourful stickers.

### Offline & Online Model
- **Works Offline (after first load)**: All **Basic** level puzzles, **Picture Story Builder**, and **Recognize & Name** games (labeled **Offline**). No ads appear offline.
- **Online Features**: **Intermediate** and **Difficult** puzzle packs (labeled **Online**), the **Daily Puzzle**, and optional short rewarded-ad bonus packs & extra hints. When offline, online sections show a friendly "Needs Internet" card with a 1-tap switch to Basic offline puzzles.

### Kid-Safe Design & Privacy
- 100% free with no sign-up, no accounts, and no paid features.
- Footer banner ad only (online only) — zero interstitials, zero autoplay videos, and zero external links.
- Progress, stars, badges, and child profile are stored strictly on the device via `localStorage`.
- Includes a math-gated **Parents & Teachers** area, **About**, and **Privacy Policy** pages.
- PWA-ready with Web App Manifest, Workbox offline precaching, and in-app install support.

## Development & Testing

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
