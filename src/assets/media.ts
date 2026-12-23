import logoWebp from './images/mazecraft-logo.webp';
import bgHero from './images/bg-hero.webp';
import bgSmp from './images/bg-smp.webp';
import bgLotus from './images/bg-lotus.webp';
import bgVillage from './images/bg-village.webp';
import bgHorizon from './images/bg-horizon.webp';
import bgWorldmap from './images/bg-worldmap.webp';

export const BRAND_LOGO = {
  src: logoWebp,
  width: 520,
  height: 95,
  alt: 'MazecraftMC Network',
} as const;

export const HERO_MEDIA = {
  src: bgHero,
  width: 1600,
  height: 900,
  alt: 'Sunlit Minecraft ridge with a player overlooking a wooden outpost, camp bench, and distant snowy peaks',
} as const;

export const BANNER_MEDIA = {
  gamemodes: {
    src: bgWorldmap,
    width: 1280,
    height: 720,
    alt: 'Overhead view of a Minecraft world map showing rivers, forests, plains, and ocean islands',
  },
  leaderboards: {
    src: bgSmp,
    width: 1280,
    height: 720,
    alt: 'Lantern-lit Minecraft wheat fields stretching toward a spruce house and stone wall at dusk',
  },
  store: {
    src: bgVillage,
    width: 1280,
    height: 720,
    alt: 'Hillside Minecraft spruce village with wooden houses, warm lanterns, flowers, and market stalls',
  },
  vote: {
    src: bgLotus,
    width: 1280,
    height: 720,
    alt: 'Misty golden Minecraft swamp pond with pink lotus flowers and lily pads reflecting the sky',
  },
  community: {
    src: bgHero,
    width: 1600,
    height: 900,
    alt: 'Sunlit Minecraft ridge with a player overlooking a wooden house and distant snowy peaks',
  },
  rules: {
    src: bgVillage,
    width: 1280,
    height: 720,
    alt: 'Terraced Minecraft hillside village lined with spruce trees, lanterns, and market stalls',
  },
  support: {
    src: bgHorizon,
    width: 1280,
    height: 720,
    alt: 'Calm pastel dusk sky mirrored over water between blocky Minecraft forest islands',
  },
  cta: {
    src: bgHorizon,
    width: 1280,
    height: 720,
    alt: 'Mirror-calm Minecraft horizon reflecting forest islands and a lone oak tree at dusk',
  },
} as const;

export const REALM_MEDIA = {
  survival: {
    src: bgSmp,
    width: 1280,
    height: 720,
    credit: 'MazecraftMC',
  },
  dungeons: {
    src: bgLotus,
    width: 1280,
    height: 720,
    credit: 'MazecraftMC',
  },
  skyblock: {
    src: bgHorizon,
    width: 1280,
    height: 720,
    credit: 'MazecraftMC',
  },
  pvp: {
    src: bgWorldmap,
    width: 1280,
    height: 720,
    credit: 'MazecraftMC',
  },
  creative: {
    src: bgVillage,
    width: 1280,
    height: 720,
    credit: 'MazecraftMC',
  },
} as const;

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  sourceLabel: string;
}

export const GALLERY_MEDIA: GalleryItem[] = [
  {
    id: 'savanna-outpost',
    title: 'Savanna Ridge Outpost',
    caption: 'Early morning sun over the wooden outpost and camp overlooking snowy peaks.',
    src: bgHero,
    width: 1600,
    height: 900,
    alt: 'Sunlit Minecraft ridge with a player overlooking a wooden house, camp bench, and distant peaks',
    sourceLabel: 'MazecraftMC',
  },
  {
    id: 'smp-fields',
    title: 'Lantern Wheat Fields',
    caption: 'Dusk across the wheat farm beside the spruce homestead and walled courtyard.',
    src: bgSmp,
    width: 1280,
    height: 720,
    alt: 'Golden lantern-lit Minecraft wheat fields stretching toward a spruce house and stone wall',
    sourceLabel: 'MazecraftMC',
  },
  {
    id: 'hillside-village',
    title: 'Hillside Village',
    caption: 'Spruce cabins, flower terraces, and lantern-lit market stalls along a steep slope.',
    src: bgVillage,
    width: 1280,
    height: 720,
    alt: 'Minecraft hillside village tucked among spruce trees with market stalls and warm lanterns',
    sourceLabel: 'MazecraftMC',
  },
  {
    id: 'lotus-marsh',
    title: 'Morning Lotus Pond',
    caption: 'Low fog and golden light drifting across lily pads and blooming lotus flowers.',
    src: bgLotus,
    width: 1280,
    height: 720,
    alt: 'Misty golden Minecraft swamp pond covered with lily pads and lotus blossoms',
    sourceLabel: 'MazecraftMC',
  },
  {
    id: 'mirror-islands',
    title: 'Mirror Horizon Islands',
    caption: 'Quiet forest islands reflected in still water beneath blocky dusk clouds.',
    src: bgHorizon,
    width: 1280,
    height: 720,
    alt: 'Calm Minecraft forest islands mirrored in dusk water beneath flat clouds',
    sourceLabel: 'MazecraftMC',
  },
  {
    id: 'world-map',
    title: 'Biome Overview Map',
    caption: 'Aerial map view showing winding rivers, forests, plains, cherry groves, and ocean islands.',
    src: bgWorldmap,
    width: 1280,
    height: 720,
    alt: 'Overhead Minecraft biome map featuring green forests, rivers, cherry grove, and open ocean',
    sourceLabel: 'MazecraftMC',
  },
];
