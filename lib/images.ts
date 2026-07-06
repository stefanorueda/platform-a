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

const DEFAULT_PROJECT_IMAGES: ProjectImageSet = {
  cover: unsplash("photo-1503387762-592deb58ef4e"),
  gallery: [
    unsplash("photo-1503387762-592deb58ef4e"),
    unsplash("photo-1600585154340-be6161a56a0c"),
    unsplash("photo-1600047509807-ba8f99d2cd2a"),
  ],
};

export const PROJECT_IMAGES: Record<ProjectType, ProjectImageSet> = {
  kitchen_remodel: {
    cover: unsplash("photo-1556912173-3bb406ef7e77"),
    gallery: [
      unsplash("photo-1556912173-3bb406ef7e77"),
      unsplash("photo-1556911220-bff31c16dba4"),
      unsplash("photo-1600489000022-2082d3f1f806"),
      unsplash("photo-1565538810643-b5bdb714032a"),
    ],
  },
  bathroom_remodel: {
    cover: unsplash("photo-1620626011761-996317b8d101"),
    gallery: [
      unsplash("photo-1620626011761-996317b8d101"),
      unsplash("photo-1600566753190-17f0baa2a6c3"),
      unsplash("photo-1552321554-5fefe8c9ef14"),
      unsplash("photo-1584622650111-993a426fbf0a"),
    ],
  },
  deck_patio: {
    cover: unsplash("photo-1600585154340-be6161a56a0c"),
    gallery: [
      unsplash("photo-1600585154340-be6161a56a0c"),
      unsplash("photo-1600607687644-c7171b42498f"),
      unsplash("photo-1591825729269-caeb344f7336"),
      unsplash("photo-1564013799919-ab600027ffc6"),
    ],
  },
  whole_home_renovation: {
    cover: unsplash("photo-1600607687939-ce8a6c25118c"),
    gallery: [
      unsplash("photo-1600607687939-ce8a6c25118c"),
      unsplash("photo-1600210492493-0946911123ea"),
      unsplash("photo-1600566753086-00f18fb6b3ea"),
      unsplash("photo-1616486338812-3dadae4b4ace"),
    ],
  },
  addition: {
    cover: unsplash("photo-1600047509807-ba8f99d2cd2a"),
    gallery: [
      unsplash("photo-1600047509807-ba8f99d2cd2a"),
      unsplash("photo-1600585154526-990dced4db0d"),
      unsplash("photo-1600607687920-4e2a09cf159d"),
      unsplash("photo-1605276374104-dee2cf0e3ce6"),
    ],
  },
  roofing: {
    cover: unsplash("photo-1632833238188-e79d7468616a"),
    gallery: [
      unsplash("photo-1632833238188-e79d7468616a"),
      unsplash("photo-1600585152915-d208bec867a1"),
      unsplash("photo-1595846519841-68f925e4d03a"),
      unsplash("photo-1558618666-fcd25c85cd64"),
    ],
  },
  flooring: {
    cover: unsplash("photo-1615873968403-89e068629265"),
    gallery: [
      unsplash("photo-1615873968403-89e068629265"),
      unsplash("photo-1600607687920-4e2a09cf159d"),
      unsplash("photo-1586023492125-27b2c045efd7"),
      unsplash("photo-1600210492493-0946911123ea"),
    ],
  },
  new_build: {
    cover: unsplash("photo-1600585154526-990dced4db0d"),
    gallery: [
      unsplash("photo-1600585154526-990dced4db0d"),
      unsplash("photo-1600047509807-ba8f99d2cd2a"),
      unsplash("photo-1600585154340-be6161a56a0c"),
      unsplash("photo-1600607687644-c7171b42498f"),
    ],
  },
  landscaping: {
    cover: unsplash("photo-1558904541-efa8a796ff0d"),
    gallery: [
      unsplash("photo-1558904541-efa8a796ff0d"),
      unsplash("photo-1598902108854-10e335adac99"),
      unsplash("photo-1585320806297-9794b3e4eeae"),
      unsplash("photo-1564013799919-ab600027ffc6"),
    ],
  },
  other: DEFAULT_PROJECT_IMAGES,
};

export const CATALOG_IMAGES: Record<string, string> = {
  lumber: unsplash("photo-1591825729269-caeb344f7336", 400),
  hardware: unsplash("photo-1504148455326-c376922d03a7", 400),
  roofing: unsplash("photo-1632833238188-e79d7468616a", 400),
  concrete: unsplash("photo-1541888946425-d81bb19240f5", 400),
  cabinetry: unsplash("photo-1556911220-bff31c16dba4", 400),
  fixtures: unsplash("photo-1584622650111-993a426fbf0a", 400),
  electrical: unsplash("photo-1621905252507-b35492cc74b4", 400),
  plumbing: unsplash("photo-1604709173415-07c3d8cb125f", 400),
};

const CATALOG_FALLBACK = unsplash("photo-1586528116311-ad8dd3c8310d", 400);

export const HERO_IMAGE = unsplash("photo-1600585154340-be6161a56a0c", 1600);
export const FOR_HOMEOWNERS_HERO = unsplash("photo-1600607687939-ce8a6c25118c", 1200);
export const FOR_CONTRACTORS_HERO = unsplash("photo-1504307651254-35680f356dfd", 1200);
export const FOR_SUPPLIERS_HERO = unsplash("photo-1586528116311-ad8dd3c8310d", 1200);
export const SITEPROOF_HERO = unsplash("photo-1541888946425-d81bb19240f5", 1200);
export const SITEPROOF_FIELD = unsplash("photo-1504307651254-35680f356dfd", 800);
export const SITEPROOF_INSPECTION = unsplash("photo-1595846519841-68f925e4d03a", 800);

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
