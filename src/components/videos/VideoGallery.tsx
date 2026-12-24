"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { VideoModal } from "./VideoModal";
import type { VideoItem } from "./types";

export function VideoGallery({ videos, label }: { videos: VideoItem[]; label: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<HTMLButtonElement | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setSelected(null), []);
  const move = useCallback((direction: number) => {
    setSelected((current) => current === null ? null : (current + direction + videos.length) % videos.length);
  }, [videos.length]);

  useEffect(() => {
    if (selected !== null) return;
    activeCard?.focus();
  }, [selected, activeCard]);

  const scroll = (direction: number) => track.current?.scrollBy({ left: direction * (track.current.clientWidth * 0.72), behavior: "smooth" });

  return (
    <>
      <div className="video-gallery">
        {videos.length > 1 && <button className="video-gallery__nudge video-gallery__nudge--left" type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${label} videos left`}><ChevronLeft /></button>}
        <div className="video-gallery__track" ref={track} aria-label={`${label} videos`}>
          {videos.map((video, index) => (
            <div className="video-card" key={video.id}>
              <button
                className={`video-card__button video-card__button--${video.orientation}`}
                type="button"
                aria-label={`Play ${video.title || `video ${index + 1}`}`}
                onClick={(event) => { setActiveCard(event.currentTarget); setSelected(index); }}
              >
                <Image className="video-card__image" src={video.thumbnailUrl} alt="" loading="lazy" decoding="async" unoptimized fill sizes="(max-width: 600px) 68vw, (max-width: 900px) 33vw, 20vw" />
                <span className="video-card__shade" aria-hidden="true" />
                <span className="video-card__play" aria-hidden="true"><Play fill="currentColor" size={22} /></span>
                {video.title && <span className="video-card__title">{video.title}</span>}
                <span className="video-card__duration">{formatDuration(video.duration)}</span>
              </button>
            </div>
          ))}
        </div>
        {videos.length > 1 && <button className="video-gallery__nudge video-gallery__nudge--right" type="button" onClick={() => scroll(1)} aria-label={`Scroll ${label} videos right`}><ChevronRight /></button>}
      </div>
      {videos.length > 1 && <div className="video-gallery__dots" aria-hidden="true">{videos.map((video, index) => <span key={video.id} className={index === 0 ? "is-current" : ""} />)}</div>}
      {selected !== null && <VideoModal videos={videos} selectedIndex={selected} onClose={close} onNavigate={move} />}
    </>
  );
}

function formatDuration(seconds: number) {
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
