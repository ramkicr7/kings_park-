"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ActivityPhoto } from "@/lib/activity-galleries";

export function ActivityPhotoGallery({
  title,
  photos,
  emptyMessage = "Photos for this celebration are coming soon.",
  folderPath = "public/images/activities/",
}: {
  title: string;
  photos: ActivityPhoto[];
  emptyMessage?: string;
  folderPath?: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const previous = () =>
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length,
    );
  const next = () =>
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % photos.length,
    );

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? null : (current - 1 + photos.length) % photos.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % photos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="activity-gallery-empty">
        <p>{emptyMessage}</p>
        <span>Add photographs to <code>{folderPath}</code>.</span>
      </div>
    );
  }

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return (
    <>
      <div className="activity-photo-grid">
        {photos.map((photo, index) => (
          <button
            className="activity-photo-tile"
            key={photo.src}
            type="button"
            aria-label={`View ${title} photo ${index + 1} of ${photos.length}`}
            onClick={() => setActiveIndex(index)}
          >
            <Image
              src={photo.src}
              alt={`${title}, photograph ${index + 1}`}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
            />
            <span className="activity-photo-expand" aria-hidden="true">View photo</span>
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="activity-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button className="activity-lightbox-close" type="button" onClick={close} aria-label="Close photo viewer">
            <X />
          </button>
          {photos.length > 1 && (
            <button className="activity-lightbox-nav activity-lightbox-previous" type="button" onClick={previous} aria-label="Previous photo">
              <ChevronLeft />
            </button>
          )}
          <figure className="activity-lightbox-figure">
            <div className="activity-lightbox-image">
              <Image
                src={activePhoto.src}
                alt={`${title}, photograph ${activeIndex + 1}`}
                fill
                sizes="100vw"
                loading="eager"
              />
            </div>
            <figcaption>{title} <span>{activeIndex + 1} / {photos.length}</span></figcaption>
          </figure>
          {photos.length > 1 && (
            <button className="activity-lightbox-nav activity-lightbox-next" type="button" onClick={next} aria-label="Next photo">
              <ChevronRight />
            </button>
          )}
        </div>
      )}
    </>
  );
}
