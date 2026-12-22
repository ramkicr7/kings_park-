"use client";
import { film as footage } from "@/lib/films";
import { SchoolOpening, useSchoolOpening } from "./school-opening";
import { Lettering } from "./lettering";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, MapPin } from "lucide-react";
import { useRef, useState } from "react";
import { HeroContent } from "./hero";

import { Film } from "./motion";

export function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  const [replay, setReplay] = useState(0);
  useSchoolOpening(hero, replay);
  return (
    <section ref={hero} className="morning" data-intro="">
      <SchoolOpening />
      <HeroContent
        label={
          <>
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
          </>
        }
        title={<Lettering text="Little minds." />}
        accent={<Lettering text="Big dreams." />}
        accessibleTitle="Little minds. Big dreams."
        intro={
          <p>
            At King’s Park Nursery and Primary School, children learn through
            play, find their voice and grow together from Nursery to Class V.
          </p>
        }
        actions={
          <Link className="pill" href="/admissions">
            Explore admissions <ArrowUpRight size={19} />
          </Link>
        }
        media={<Film featured {...footage("welcome")} />}
      />
    </section>
  );
}
