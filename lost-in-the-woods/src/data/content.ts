import abandonedVillage from "../assets/concept-art/abandoned-village.png";
import explorerSymbols from "../assets/concept-art/explorer-deciphers-tree-symbols.png";
import forestSpirit from "../assets/concept-art/forest-spirit-at-the-crossroads.png";
import heartOfForest from "../assets/concept-art/heart-of-the-forest.png";
import heroBanner from "../assets/website/hero-banner-detailed.png";
import titleArtwork from "../assets/branding/lost-in-the-woods-title.png";
import silentLake from "../assets/concept-art/silent-lake.png";
import strangerKey from "../assets/concept-art/stranger-offers-a-key.png";
import theWatcher from "../assets/concept-art/the-watcher.png";
import gameplayVideo from "../assets/Lost in the Woods – Gameplay.mp4";
import trailerVideo from "../assets/Lost in the Woods – Trailer.mp4";
import gameplayPoster from "../assets/video/gameplay-poster.jpg";
import trailerPoster from "../assets/video/trailer-poster.jpg";
import type { IconName } from "../components/Icon";

export const navigationItems = ["Home", "Story", "Features", "Gameplay", "World", "Gallery", "Contact"];

export const artwork = {
  hero: heroBanner,
  title: titleArtwork,
  story: explorerSymbols,
  world: heartOfForest,
  village: abandonedVillage,
} as const;

export const videos = {
  trailer: trailerVideo,
  trailerPoster,
  gameplay: gameplayVideo,
  gameplayPoster,
} as const;

export type Tape = {
  id: string;
  number: string;
  title: string;
  src: string;
  poster: string;
  duration: string;
  stamp: string;
  note: string;
  hasHud?: boolean;
  markers: Array<{ time: number; label: string }>;
};

export const tapes: Tape[] = [
  {
    id: "trailer",
    number: "01",
    title: "Official trailer",
    src: trailerVideo,
    poster: trailerPoster,
    duration: "00:17",
    stamp: "NOV 27 2026 · 21:04",
    note: "Found in a backpack at the trailhead. Owner never located.",
    markers: [
      { time: 0, label: "The forest remembers" },
      { time: 5, label: "Symbols in the bark" },
      { time: 9, label: "The paths begin to move" },
      { time: 12, label: "The heart of the forest" },
      { time: 15, label: "Title card" },
    ],
  },
  {
    id: "gameplay",
    number: "02",
    title: "Gameplay footage",
    src: gameplayVideo,
    poster: gameplayPoster,
    duration: "00:22",
    stamp: "NIGHT 04 · TIME UNKNOWN",
    note: "Recovered from a camera left on the cabin porch. Still recording.",
    hasHud: true,
    markers: [
      { time: 0, label: "The cabin at night" },
      { time: 7, label: "The stranger's key" },
      { time: 10, label: "The forest spirit" },
      { time: 14.5, label: "The silent lake" },
      { time: 19.5, label: "Wishlist now" },
    ],
  },
];

export const features: Array<{
  number: string;
  icon: IconName;
  title: string;
  description: string;
}> = [
  {
    number: "01",
    icon: "compass",
    title: "A WORLD THAT SHIFTS",
    description:
      "Trails rearrange after dark. Landmarks vanish. Maps become unreliable. Learn the forest’s rhythm—or become part of it.",
  },
  {
    number: "02",
    icon: "eye",
    title: "FOLLOW THE SIGNS",
    description:
      "Decode symbols, recover fragmented memories and decide which voices in the static deserve your trust.",
  },
  {
    number: "03",
    icon: "moon",
    title: "SURVIVE THE NIGHT",
    description:
      "Light is precious. Manage your supplies, build shelter and stay silent when something moves beyond the firelight.",
  },
];

export const galleryItems = [
  {
    src: forestSpirit,
    title: "The crossroads",
    meta: "Day 01 — 06:42",
  },
  {
    src: theWatcher,
    title: "The watcher",
    meta: "Day 03 — 17:16",
  },
  {
    src: abandonedVillage,
    title: "The village",
    meta: "Day 05 — 23:08",
  },
  {
    src: silentLake,
    title: "Silent water",
    meta: "Day 07 — Time unknown",
  },
  {
    src: strangerKey,
    title: "The offering",
    meta: "Day 09 — 04:11",
  },
] as const;
