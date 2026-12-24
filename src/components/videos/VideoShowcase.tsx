import videosData from "@/data/videos.generated.json";
import { VideoGallery } from "./VideoGallery";
import type { VideoCategory, VideoItem } from "./types";

type VideoShowcaseProps = {
  category: VideoCategory;
  eyebrow?: string;
  title: string;
  description: string;
  theme?: "cream" | "burgundy";
  limit?: number;
  videoOrder?: string[];
  action?: { label: string; href: string };
};

export function VideoShowcase({
  category,
  eyebrow,
  title,
  description,
  theme = "cream",
  limit = category === "activity" ? 5 : 4,
  videoOrder,
  action,
}: VideoShowcaseProps) {
  const items = (videosData.videos as VideoItem[])
    .filter((video) => video.category === category)
    .sort((a, b) => {
      if (!videoOrder) return a.order - b.order;
      const aOrder = videoOrder.indexOf(a.id);
      const bOrder = videoOrder.indexOf(b.id);
      return (aOrder < 0 ? Number.MAX_SAFE_INTEGER : aOrder) - (bOrder < 0 ? Number.MAX_SAFE_INTEGER : bOrder);
    })
    .slice(0, limit);

  if (!items.length) return null;

  return (
    <section className={`video-showcase video-showcase--${theme}`} aria-labelledby={`${category}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
      <div className="container video-showcase__inner">
        <div className="video-showcase__heading">
          <div>
            {eyebrow && <p className="video-showcase__eyebrow">{eyebrow}</p>}
            <h2 id={`${category}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{title}</h2>
          </div>
          <p className="video-showcase__description">{description}</p>
        </div>
        <VideoGallery videos={items} label={title} />
        {action && <a className="video-showcase__action" href={action.href}>{action.label}<span aria-hidden="true">↗</span></a>}
      </div>
    </section>
  );
}
