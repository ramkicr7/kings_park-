import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ActivityPhoto } from "@/lib/activity-galleries";

const imageRoot = path.join(process.cwd(), "public", "images");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const excludedImages = new Set([
  "king’s park gold crest logo.png",
  "admission bg.jpeg",
  "cca and eca ativities bg.jpeg",
]);

function humanize(value: string) {
  return value
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function listImages(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => listImages(path.join(directory, entry.name))),
  );
  const files = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        imageExtensions.has(path.extname(entry.name).toLowerCase()) &&
        !excludedImages.has(entry.name.toLowerCase()),
    )
    .map((entry) => path.join(directory, entry.name));

  return [...files, ...nested.flat()];
}

export async function getSchoolGalleryPhotos(): Promise<ActivityPhoto[]> {
  const files = await listImages(imageRoot);

  return files
    .map((file) => {
      const relativePath = path.relative(imageRoot, file);
      const segments = relativePath.split(path.sep);
      const fileName = segments.pop()!;
      const caption = [...segments, path.parse(fileName).name]
        .filter(Boolean)
        .map(humanize)
        .join(" · ");

      return {
        src:
          "/images/" +
          relativePath
            .split(path.sep)
            .map(encodeURIComponent)
            .join("/"),
        name: path.parse(fileName).name,
        caption,
      };
    })
    .sort((a, b) =>
      a.caption!.localeCompare(b.caption!, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    );
}
