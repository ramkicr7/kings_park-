import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ActivityPhoto } from "@/lib/activity-galleries";

const activitiesDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "all activities",
);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function getAllActivitiesPhotos(): Promise<ActivityPhoto[]> {
  let entries;

  try {
    entries = await readdir(activitiesDirectory, { withFileTypes: true });
  } catch {
    return [];
  }

  return entries
    .filter(
      (entry) =>
        !entry.isDirectory() &&
        imageExtensions.has(path.extname(entry.name).toLowerCase()),
    )
    .map((entry) => ({
      src: `/images/all%20activities/${encodeURIComponent(entry.name)}`,
      name: path.parse(entry.name).name,
    }))
    .sort((a, b) =>
      a.name.localeCompare(b.name, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    );
}
