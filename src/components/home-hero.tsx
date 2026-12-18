"use client";
import { film as footage } from "@/lib/films";
import { SchoolOpening, useSchoolOpening } from "./school-opening";
import { Lettering } from "./lettering";
import Link from "next/link";
import { ArrowUpRight, Play, RotateCcw, X, MapPin } from "lucide-react";
import { useRef, useState } from "react";
import { Sunshine } from "./sunshine";

import { Film } from "./motion";

const films = [
  { label: "Colour", ...footage("paint") },
  { label: "Patterns", ...footage("pencils") },
  { label: "Art studio", ...footage("brush") },
];
export function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  const [replay, setReplay] = useState(0);
  useSchoolOpening(hero, replay);
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [selection, setSelection] = useState(0);
  function playFilm(index: number) {
    setFailed(false);
    setSelection(index);
    const player = film.current;
    if (!player) return;
    player.poster = films[index].poster;
    player.src = films[index].src;
    void player.play().catch(() => {});
  }
  return (
    <section ref={hero} className="morning" data-intro="">
      <SchoolOpening />
      <div className="container sunrise">
        <div className="greeting">
          <p className="location">
            <MapPin size={17} /> Ennore, Chennai{" "}
            <button
              className="replay-title"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "instant" });
                setReplay((n) => n + 1);
              }}
            >
              <RotateCcw size={14} /> Replay intro
            </button>
          </p>
          <h1 aria-label="Little minds. Big dreams.">
            <b>
              <Lettering text="Little minds." />
            </b>{" "}
            <span>
              <Lettering text="Big dreams." />
              <svg aria-hidden="true" viewBox="0 0 360 25">
                <path d="M5 20 Q158 -8 354 14 Q157 5 18 24Z" fill="#ffbe25" />
              </svg>
            </span>
          </h1>
          <p>
            At King’s Park Nursery and Primary School, children learn through
            play, find their voice and grow together from Nursery to Class V.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link className="pill" href="/admissions">
              Explore admissions <ArrowUpRight size={19} />
            </Link>
            <button
              className="watch"
              onClick={() => {
                dialog.current?.showModal();
                playFilm(0);
              }}
            >
              <span>
                <Play size={16} fill="currentColor" />
              </span>{" "}
              Watch art films
            </button>
          </div>
        </div>
        <div className="portrait">
          <Film featured {...footage("welcome")} />
          <Sunshine />
          <svg
            className="flight"
            viewBox="0 0 226 120"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 100C108 157 134 51 84 63S91 145 167 42"
              stroke="#902337"
              strokeWidth="2.5"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            <g className="glider">
              <path
                d="M136 29L220 4 187 74 174 46Z"
                fill="#ff857c"
                stroke="#771326"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M174 46L220 4 162 40 164 61Z"
                fill="white"
                stroke="#771326"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">
            <path
              d="M18 36L31 5M39 47L68 23M47 67L73 65"
              stroke="#d92638"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent
        onClose={() => film.current?.pause()}
        aria-label="Learning together films"
      >
        <button aria-label="Close film" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <video
          ref={film}
          onError={() => setFailed(true)}
          muted
          controls
          playsInline
          preload="none"
          onEnded={() => {
            if (selection < films.length - 1) playFilm(selection + 1);
          }}
        />
        {failed && (
          <p role="status" className="text-white">
            Video unavailable. Select a film to try again.
          </p>
        )}
        <div className="screenings" role="group" aria-label="Select a film">
          {films.map(({ label }, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={selection === i}
              onClick={() => playFilm(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </dialog>
    </section>
  );
}
