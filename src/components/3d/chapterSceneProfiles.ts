import type { ChapterNumber } from '../../stores/useGameStore';

export type Vec3 = [number, number, number];

export type ChapterSceneProfile = {
  layoutId: string;
  floorPlan: string;
  portalPosition: Vec3;
  titlePosition: Vec3;
};

export const chapterSceneProfiles: Record<ChapterNumber, ChapterSceneProfile> = {
  1: {
    layoutId: 'colonial-archive-vault',
    floorPlan: 'rectangular-stone-vault',
    portalPosition: [0, 1.2, -2.25],
    titlePosition: [0, 3.25, -2.42],
  },
  2: {
    layoutId: 'ocean-voyage-deck',
    floorPlan: 'long-water-runway',
    portalPosition: [2.35, 1.28, -2.78],
    titlePosition: [2.35, 3.08, -2.82],
  },
  3: {
    layoutId: 'data-press-city',
    floorPlan: 'layered-neon-streets',
    portalPosition: [-0.82, 1.34, -2.1],
    titlePosition: [-0.82, 3.16, -2.16],
  },
  4: {
    layoutId: 'triad-command-room',
    floorPlan: 'triangular-command-dais',
    portalPosition: [0, 1.62, -2.85],
    titlePosition: [0, 3.48, -2.92],
  },
  5: {
    layoutId: 'august-uprising-map',
    floorPlan: 'campaign-map-panorama',
    portalPosition: [0.18, 1.62, -1.72],
    titlePosition: [0.18, 3.72, -1.78],
  },
};
