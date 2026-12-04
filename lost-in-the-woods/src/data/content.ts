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

export const navigationItems = ["Home", "Trailer", "Story", "Characters", "Features", "World", "Gallery", "Contact"];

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

export const characters = [
  {
    id: "explorer",
    name: "Mara Ellis",
    role: "The Explorer",
    image: explorerSymbols,
    position: "center 30%",
    description:
      "Nineteen. Driving home with her little brother after an argument. Then headlights, a swerve, cold water — and she wakes up alone among the trees.",
    secret: "She doesn't remember the crash. The forest is counting on that.",
  },
  {
    id: "stranger",
    name: "The Stranger",
    role: "Keeper of the key",
    image: strangerKey,
    position: "center 25%",
    description:
      "An old woman with a lantern who appears at the cabin door, offering a brass key and answers that only lead to more questions.",
    secret: "“You already know the way, Mara. You just don't want to walk it.”",
  },
  {
    id: "spirit",
    name: "The Forest Spirit",
    role: "Guide — or liar",
    image: forestSpirit,
    position: "center 45%",
    description:
      "A small glowing creature that lights the paths between the trees. It always knows where you're going. It doesn't always take you there.",
    secret: "It is the part of you that wants to stay asleep, where nothing hurts.",
  },
  {
    id: "watcher",
    name: "The Watcher",
    role: "Always just out of sight",
    image: theWatcher,
    position: "center 40%",
    description:
      "Tall. Antlered. Silent. It follows from a distance and is gone the moment your light finds it. Everyone in the village warns you to run.",
    secret: "It isn't hunting you. It's guarding the one memory you can't face.",
  },
] as const;
