import { spring } from "framer-motion";
import { gsap } from "gsap";

// Sample Framer Motion's spring on the GSAP clock so skipping or seeking
// the opening also moves the cards to the corresponding frame.
const bounce = spring({ keyframes: [0, 1], duration: 900, bounce: 0.31 });
export const cardEase = (progress: number) => bounce.next(progress * 900).value;

export function assemble(
  timeline: gsap.core.Timeline,
  heading: HTMLElement,
  start: number,
) {
  let at = start;
  heading.querySelectorAll(".motion-word").forEach((word) => {
    const letters = word.querySelectorAll("em");
    timeline.from(
      letters,
      {
        yPercent: 85,
        rotationX: -90,
        rotation: (i: number) => (i % 2 ? 14 : -18),
        scale: 0.72,
        opacity: 0,
        transformOrigin: "50% 95%",
        transformPerspective: 480,
        stagger: 0.036,
        duration: 0.56,
        ease: "back.out(1.45)",
        clearProps: "transform,opacity,transformOrigin",
      },
      at,
    );
    at += letters.length * 0.036 + 0.058;
  });
}

export function landCard(
  timeline: gsap.core.Timeline,
  card: HTMLElement,
  start: number,
  direction: number,
) {
  timeline
    .from(
      card,
      {
        y: 75,
        rotation: direction * 6,
        rotationY: direction * 22,
        rotationX: 10,
        transformPerspective: 950,
        scale: 0.78,
        duration: 0.98,
        ease: cardEase,
        clearProps: "transform",
      },
      start,
    )
    .from(card, { opacity: 0, duration: 0.27, clearProps: "opacity" }, start);
}
