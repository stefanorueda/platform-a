/** Centralized free 3rd-party image URLs (Unsplash + DiceBear). */

type ProjectType =
  | "kitchen_remodel"
  | "bathroom_remodel"
  | "whole_home_renovation"
  | "addition"
  | "new_build"
  | "deck_patio"
  | "roofing"
  | "flooring"
  | "landscaping"
  | "other";

type AvatarKind = "person" | "company";

interface ProjectImageSet {
  cover: string;
  gallery: string[];
}

function unsplash(photoId: string, width = 800): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

// Verified working Unsplash photo IDs (404-prone IDs removed).
const PHOTOS = {
  kitchen1: "photo-1556912173-3bb406ef7e77",
  kitchen2: "photo-1565538810643-b5bdb714032a",
  bath1: "photo-1620626011761-996317b8d101",
  bath2: "photo-1600566753190-17f0baa2a6c3",
  bath3: "photo-1552321554-5fefe8c9ef14",
  exterior1: "photo-1600585154340-be6161a56a0c",
  exterior2: "photo-1600585154526-990dced4db0d",
  exterior3: "photo-1564013799919-ab600027ffc6",
  exterior4: "photo-1570129477492-45c003edd2be",
  interior1: "photo-1600607687939-ce8a6c25118c",
  interior2: "photo-1600210492493-0946911123ea",
  interior3: "photo-1600566753086-00f18fb6b3ea",
  interior4: "photo-1616486338812-3dadae4b4ace",
  interior5: "photo-1560185007-cde436f6a4d0",
  interior6: "photo-1600607687644-c7171b42498f",
  interior7: "photo-1600585152915-d208bec867a1",
  flooring1: "photo-1615873968403-89e068629265",
  flooring2: "photo-1586023492125-27b2c045efd7",
  roof1: "photo-1558618666-fcd25c85cd64",
  roof2: "photo-1600585152915-d208bec867a1",
  build1: "photo-1486406146926-c627a92ad1ab",
  build2: "photo-1503387762-592deb58ef4e",
  landscape1: "photo-1585320806297-9794b3e4eeae",
  landscape2: "photo-1598902108854-10e335adac99",
  site1: "photo-1504307651254-35680f356dfd",
  warehouse: "photo-1586528116311-ad8dd3c8310d",
  concrete: "photo-1541888946425-d81bb19240f5",
  electrical: "photo-1621905252507-b35492cc74b4",
  fixtures: "photo-1584622650111-993a426fbf0a",
  house: "photo-1560518883-ce09059eeffa",
} as const;

const DEFAULT_PROJECT_IMAGES: ProjectImageSet = {
  cover: unsplash(PHOTOS.interior1),
  gallery: [
    unsplash(PHOTOS.interior1),
    unsplash(PHOTOS.exterior2),
    unsplash(PHOTOS.build2),
  ],
};

export const PROJECT_IMAGES: Record<ProjectType, ProjectImageSet> = {
  kitchen_remodel: {
    cover: unsplash(PHOTOS.kitchen1),
    gallery: [
      unsplash(PHOTOS.kitchen1),
      unsplash(PHOTOS.kitchen2),
      unsplash(PHOTOS.interior6),
      unsplash(PHOTOS.interior5),
    ],
  },
  bathroom_remodel: {
    cover: unsplash(PHOTOS.bath1),
    gallery: [
      unsplash(PHOTOS.bath1),
      unsplash(PHOTOS.bath2),
      unsplash(PHOTOS.bath3),
      unsplash(PHOTOS.fixtures),
    ],
  },
  deck_patio: {
    cover: unsplash(PHOTOS.exterior1),
    gallery: [
      unsplash(PHOTOS.exterior1),
      unsplash(PHOTOS.exterior3),
      unsplash(PHOTOS.landscape1),
      unsplash(PHOTOS.exterior4),
    ],
  },
  whole_home_renovation: {
    cover: unsplash(PHOTOS.interior1),
    gallery: [
      unsplash(PHOTOS.interior1),
      unsplash(PHOTOS.interior2),
      unsplash(PHOTOS.interior3),
      unsplash(PHOTOS.interior4),
    ],
  },
  addition: {
    cover: unsplash(PHOTOS.exterior2),
    gallery: [
      unsplash(PHOTOS.exterior2),
      unsplash(PHOTOS.build1),
      unsplash(PHOTOS.exterior4),
      unsplash(PHOTOS.site1),
    ],
  },
  roofing: {
    cover: unsplash(PHOTOS.roof1),
    gallery: [
      unsplash(PHOTOS.roof1),
      unsplash(PHOTOS.roof2),
      unsplash(PHOTOS.exterior2),
      unsplash(PHOTOS.site1),
    ],
  },
  flooring: {
    cover: unsplash(PHOTOS.flooring1),
    gallery: [
      unsplash(PHOTOS.flooring1),
      unsplash(PHOTOS.flooring2),
      unsplash(PHOTOS.interior3),
      unsplash(PHOTOS.interior2),
    ],
  },
  new_build: {
    cover: unsplash(PHOTOS.exterior2),
    gallery: [
      unsplash(PHOTOS.exterior2),
      unsplash(PHOTOS.build1),
      unsplash(PHOTOS.exterior1),
      unsplash(PHOTOS.site1),
    ],
  },
  landscaping: {
    cover: unsplash(PHOTOS.landscape1),
    gallery: [
      unsplash(PHOTOS.landscape1),
      unsplash(PHOTOS.landscape2),
      unsplash(PHOTOS.exterior3),
      unsplash(PHOTOS.exterior1),
    ],
  },
  other: DEFAULT_PROJECT_IMAGES,
};

export const CATALOG_IMAGES: Record<string, string> = {
  lumber: unsplash(PHOTOS.exterior3, 400),
  hardware: unsplash(PHOTOS.electrical, 400),
  roofing: unsplash(PHOTOS.roof1, 400),
  concrete: unsplash(PHOTOS.concrete, 400),
  cabinetry: unsplash(PHOTOS.kitchen2, 400),
  fixtures: unsplash(PHOTOS.fixtures, 400),
  electrical: unsplash(PHOTOS.electrical, 400),
  plumbing: unsplash(PHOTOS.fixtures, 400),
};

const CATALOG_FALLBACK = unsplash(PHOTOS.warehouse, 400);

export const HERO_IMAGE = unsplash(PHOTOS.exterior1, 1600);
export const FOR_HOMEOWNERS_HERO = unsplash(PHOTOS.interior1, 1200);
export const FOR_CONTRACTORS_HERO = unsplash(PHOTOS.site1, 1200);
export const FOR_SUPPLIERS_HERO = unsplash(PHOTOS.warehouse, 1200);
export const SITEPROOF_HERO = unsplash(PHOTOS.concrete, 1200);
export const SITEPROOF_FIELD = unsplash(PHOTOS.site1, 800);
export const SITEPROOF_INSPECTION = unsplash(PHOTOS.roof1, 800);

export function projectCover(project: { project_type?: string | null }): string {
  const type = (project.project_type ?? "other") as ProjectType;
  return PROJECT_IMAGES[type]?.cover ?? DEFAULT_PROJECT_IMAGES.cover;
}

export function projectGallery(project: { project_type?: string | null }): string[] {
  const type = (project.project_type ?? "other") as ProjectType;
  return PROJECT_IMAGES[type]?.gallery ?? DEFAULT_PROJECT_IMAGES.gallery;
}

export function catalogImage(item: { category?: string | null }): string {
  const category = item.category?.toLowerCase() ?? "";
  return CATALOG_IMAGES[category] ?? CATALOG_FALLBACK;
}

export function avatarImageUrl(seed: string, kind: AvatarKind = "person", size = 128): string {
  const style = kind === "company" ? "shapes" : "initials";
  return `https://api.dicebear.com/7.x/${style}/png?seed=${encodeURIComponent(seed)}&size=${size}`;
}

export function resolveAvatarUrl(
  name: string,
  existingUrl?: string | null,
  kind: AvatarKind = "person"
): string {
  return existingUrl ?? avatarImageUrl(name, kind);
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
