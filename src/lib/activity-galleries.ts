import { readdir } from "node:fs/promises";
import path from "node:path";

export const activityCategories = [
  {
    slug: "janmashtami",
    title: "Janmashtami Celebrations",
    description: "A joyful celebration of tradition, colour and childhood.",
    folders: ["janmashtami"],
  },
  {
    slug: "graduation-day",
    title: "Graduation Day",
    description: "Celebrating every milestone and a bright new beginning.",
    folders: ["graduation-day", "graduation"],
  },
  {
    slug: "fancy-dress",
    title: "Fancy Dress Competition",
    description: "Big imaginations take centre stage.",
    folders: ["fancy-dress", "fancy dress"],
  },
  {
    slug: "annual-dance",
    title: "Annual Dance Performance",
    description: "A showcase of rhythm, confidence and creativity.",
    folders: ["annual-dance", "annual dance performance"],
  },
] as const;

export type ActivityCategory = (typeof activityCategories)[number];

export type ActivityPhoto = {
  src: string;
  name: string;
  caption?: string;
};

export type ActivityGallery = ActivityCategory & {
  photos: ActivityPhoto[];
};

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const activityRoot = path.join(process.cwd(), "public", "images", "activities");

function encodePathSegment(segment: string) {
  return encodeURIComponent(segment);
}

export async function getActivityGallery(
  category: ActivityCategory,
): Promise<ActivityGallery> {
  const photosByPath = new Map<string, ActivityPhoto>();

  for (const folder of category.folders) {
    let entries;

    try {
      entries = await readdir(path.join(activityRoot, folder), {
        withFileTypes: true,
      });
    } catch {
      // Missing folders are allowed: the UI shows a friendly empty state.
      continue;
    }

    for (const entry of entries) {
      const extension = path.extname(entry.name).toLowerCase();
      if (entry.isDirectory() || !imageExtensions.has(extension)) continue;

      const src = `/images/activities/${encodePathSegment(folder)}/${encodePathSegment(entry.name)}`;
      photosByPath.set(src, { src, name: path.parse(entry.name).name });
    }
  }

  return {
    ...category,
    photos: [...photosByPath.values()].sort((a, b) =>
      a.name.localeCompare(b.name, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    ),
  };
}

export async function getAllActivityGalleries() {
  return Promise.all(activityCategories.map(getActivityGallery));
}

export function getActivityCategory(slug: string) {
  return activityCategories.find((category) => category.slug === slug);
}
