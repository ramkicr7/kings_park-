"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ActivityPhoto } from "@/lib/activity-galleries";

const captions: Record<string, string> = {
  aa1: "Karate practice",
  aa2: "Karate awards",
  aa3: "Outdoor drills",
  aa4: "Silambam demonstration",
  aa5: "Yoga on the lawn",
  aa6: "Partner stretches",
  aa7: "On stage",
  aa8: "Fancy dress",
  aa9: "Hindi word cards",
  aa10: "Learning Hindi letters",
  aa11: "Team games",
  sl1: "Small hands, big ideas",
  sl2: "Paper animals",
  sl3: "Sports silhouettes",
  sl4: "Paper chains",
  sl5: "Classroom rules",
  sl6: "Children's Day",
  sl7: "Dancing dolls",
  sl8: "Colourful handprints",
  sl9: "Festival costumes",
  sl10: "A rainbow of colours",
  sl11: "Celebrating together",
  sl12: "Friends on stage",
  annaualdance2: "Group choreography",
  annualdance1: "In step together",
  annualdance3: "Dance on stage",
  fancydress1: "A solo performance",
  fancydress2: "Costume details",
  fancydress3: "A handmade costume",
  graduation1: "Proud graduates",
  graduation2: "Graduation spotlight",
  graduation3: "Awards on display",
  janmastami1: "Celebrating in class",
  janmastami2: "Festive portraits",
  janmastami3: "Dressed for Janmashtami",
};
function caption(photo: ActivityPhoto, title: string, index: number) {
  return (
    captions[photo.name.toLowerCase().replace(/\s/g, "")] ??
    photo.caption ??
    title + " - " + (index + 1)
  );
}
export function ActivityPhotoGallery({
  title,
  photos,
  emptyMessage = "Photos for this celebration are coming soon.",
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
          current === null
            ? null
            : (current - 1 + photos.length) % photos.length,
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
            aria-label={"View " + caption(photo, title, index)}
            onClick={() => setActiveIndex(index)}
          >
            <Image
              src={photo.src}
              alt={caption(photo, title, index)}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
            />
            <span className="photo-label">{caption(photo, title, index)}</span>
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          data-lenis-prevent
          className="activity-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button
            className="activity-lightbox-close"
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
          >
            <X />
          </button>
          {photos.length > 1 && (
            <button
              className="activity-lightbox-nav activity-lightbox-previous"
              type="button"
              onClick={previous}
              aria-label="Previous photo"
            >
              <ChevronLeft />
            </button>
          )}
          <figure className="activity-lightbox-figure">
            <div className="activity-lightbox-image">
              <Image
                src={activePhoto.src}
                alt={caption(activePhoto, title, activeIndex)}
                fill
                sizes="100vw"
                loading="eager"
              />
            </div>
            <figcaption>
              {caption(activePhoto, title, activeIndex)}{" "}
              <span>
                {activeIndex + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
          {photos.length > 1 && (
            <button
              className="activity-lightbox-nav activity-lightbox-next"
              type="button"
              onClick={next}
              aria-label="Next photo"
            >
              <ChevronRight />
            </button>
          )}
        </div>
      )}
    </>
  );
}
