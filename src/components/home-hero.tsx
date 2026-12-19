"use client";
import { film as footage } from "@/lib/films";
import { SchoolOpening, useSchoolOpening } from "./school-opening";
import { Lettering } from "./lettering";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, MapPin } from "lucide-react";
import { useRef, useState } from "react";
import { Sunshine } from "./sunshine";

import { Film } from "./motion";

export function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  const [replay, setReplay] = useState(0);
  useSchoolOpening(hero, replay);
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
    </section>
  );
}
