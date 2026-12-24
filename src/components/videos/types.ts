export type VideoCategory = "activity" | "about";
export type VideoOrientation = "portrait" | "landscape" | "square";

export type VideoItem = {
  id: string;
  category: VideoCategory;
  videoUrl: string;
  thumbnailUrl: string;
  thumbnailFingerprint?: string;
  duration: number;
  width: number;
  height: number;
  sourceWidth: number;
  sourceHeight: number;
  orientation: VideoOrientation;
  fileSize: number;
  originalFileSize: number;
  order: number;
  fingerprint: string;
  title?: string;
};
