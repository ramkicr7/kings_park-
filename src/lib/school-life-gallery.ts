import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ActivityPhoto } from "@/lib/activity-galleries";

const imageRoot = path.join(process.cwd(), "public", "images");
const folders = ["school-life", "school life"];
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function getSchoolLifePhotos(): Promise<ActivityPhoto[]> {
  const photos = new Map<string, ActivityPhoto>();

  for (const folder of folders) {
    let entries;

    try {
      entries = await readdir(path.join(imageRoot, folder), {
        withFileTypes: true,
      });
    } catch {
      // Either folder may be absent; render the gallery's empty state instead.
      continue;
    }

    for (const entry of entries) {
      if (
        entry.isDirectory() ||
        !imageExtensions.has(path.extname(entry.name).toLowerCase())
      ) {
        continue;
      }

      const src = `/images/${encodeURIComponent(folder)}/${encodeURIComponent(entry.name)}`;
      photos.set(src, { src, name: path.parse(entry.name).name });
    }
  }

  return [...photos.values()].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  );
}
