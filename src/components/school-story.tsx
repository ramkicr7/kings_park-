"use client";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film } from "./motion";
import { Lettering } from "./lettering";
import { assemble, landCard } from "./entrance";

const title = "Growing up in Ennore";

export function SchoolStory({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const section = ref.current!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        section.setAttribute("data-intro", "");
        const show = () => section.removeAttribute("data-intro");
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 86%", once: true },
          onComplete: show,
        });
        landCard(
          timeline,
          section.querySelector<HTMLElement>(".school-reel")!,
          0,
          -1,
        );
        assemble(timeline, section.querySelector("h2")!, 0.08);
        timeline.from(
          ".story-copy > :not(h2)",
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.1,
        );
        const finish = () => timeline.progress(1);
        section.addEventListener("focusin", finish);
        return () => {
          section.removeEventListener("focusin", finish);
          show();
        };
      },
      section,
    );
    return () => media.revert();
  }, []);
  return (
    <section
      id="school"
      ref={ref}
      className="container chapter duo"
      data-play-after-entry
    >
      <div className="school-reel">
        <Film featured src="/courtyard.mp4" poster="/images/school 1.jpeg" />
      </div>
      <div className="story-copy">
        <p className="tag">Our school</p>
        <h2 aria-label={title}>
          <Lettering text={title} />
        </h2>
        {children}
      </div>
    </section>
  );
}
