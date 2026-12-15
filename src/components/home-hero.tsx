"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Link from "next/link";

export function HomeHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Autoplay can start before React attaches the playback listeners.
    const player = video.current;
    if (player && !player.paused) {
      const frame = requestAnimationFrame(() => setPlaying(!player.paused));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  return (
    <section className="hero home-hero" aria-label="King's Park Nursery and Primary School">
      <video
        className="home-hero-video"
        ref={video}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/nursery.jpg"
        aria-hidden="true"
      >
        <source
          src="/nursery.mp4"
          type="video/mp4"
          media="(prefers-reduced-motion: no-preference)"
        />
      </video>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            Ennore · Chennai
          </p>
          <h1>
            Curious minds.
            <br />
            <em>Bright futures.</em>
          </h1>
          <p className="hero-text">
            From building blocks to story time, children learn through play at King&apos;s Park.
          </p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/academics/nursery">
              Explore nursery
            </Link>
            <Link className="button button-ghost" href="/admissions">
              Enquire about admissions
            </Link>
          </div>
        </div>
      </div>
      <button
        className="hero-playback"
        type="button"
        aria-label={playing ? "Pause background video" : "Play background video"}
        onClick={() => {
          const player = video.current;
          if (!player) return;
          if (player.paused) void player.play().catch(() => setPlaying(false));
          else player.pause();
        }}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </section>
  );
}