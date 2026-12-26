import { landCard, cardEase } from "./entrance";
import Image from "next/image";
import {
  GraduationCap,
  Pencil,
  Atom,
  Send,
  BookOpen,
  Ruler,
  Star,
  Sparkles,
} from "lucide-react";
import { gsap } from "gsap";
import { useLayoutEffect, useRef, type RefObject } from "react";

let shown = false;

export function useSchoolOpening(
  hero: RefObject<HTMLElement | null>,
  replay: number,
) {
  const previous = useRef(0);
  useLayoutEffect(() => {
    const section = hero.current!;
    if (
      (shown && replay === previous.current) ||
      window.scrollY > 100 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      section.removeAttribute("data-intro");
      return;
    }
    section.setAttribute("data-intro", "");
    const pencil = section.querySelector<SVGGElement>(".writing-pencil")!;
    const line = section.querySelector<SVGPathElement>(".chalk-line")!;
    const length = line.getTotalLength();
    const pen = { fraction: 0 };
    function write() {
      const { x, y } = line.getPointAtLength(length * pen.fraction);
      pencil.setAttribute(
        "transform",
        `translate(${x} ${y}) rotate(${-53 + 12 * pen.fraction})`,
      );
      line.style.strokeDashoffset = String(length * (1 - pen.fraction));
    }
    line.style.strokeDasharray = String(length);
    write();
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            shown = true;
            previous.current = replay;
            section.removeAttribute("data-intro");
          },
        });
        timeline
          .set(".signature", { visibility: "visible" })
          .from(".signature img", {
            scale: 0.1,
            rotation: -145,
            opacity: 0,
            duration: 0.63,
            ease: "back.out(1.65)",
          })
          .from(
            ".signature strong i",
            {
              yPercent: 100,
              rotation: (i) => (i % 2 ? 42 : -52),
              scale: 0.35,
              opacity: 0,
              duration: 0.57,
              stagger: 0.038,
              ease: "back.out(1.8)",
            },
            0.12,
          )
          .from(
            ".school-icon",
            {
              scale: 0,
              rotation: "-=245",
              opacity: 0,
              duration: 0.8,
              stagger: 0.06,
              ease: "back.out(1.3)",
            },
            0.06,
          )
          .from(
            ".writing-pencil g",
            {
              x: 85,
              y: -85,
              rotation: -285,
              svgOrigin: "55 0",
              opacity: 0,
              duration: 0.58,
            },
            0.35,
          )
          .to(
            pen,
            {
              fraction: 1,
              duration: 0.69,
              ease: "power2.inOut",
              onUpdate: write,
            },
            0.84,
          )
          .from(".signature small", { y: 12, opacity: 0, duration: 0.35 }, 1.12)
          .to(
            ".writing-pencil g",
            {
              rotation: 145,
              svgOrigin: "55 0",
              x: 130,
              y: -80,
              opacity: 0,
              duration: 0.38,
              ease: "power2.in",
            },
            1.5,
          )
          .to(
            ".school-icon",
            {
              rotation: "+=105",
              scale: 0.4,
              opacity: 0,
              stagger: 0.035,
              duration: 0.28,
            },
            1.64,
          )
          .to(
            ".signature",
            { yPercent: -12, scale: 0.94, opacity: 0, duration: 0.29 },
            1.78,
          )
          .to(
            ".panels i",
            {
              yPercent: -115,
              stagger: 0.055,
              ease: "power3.inOut",
              duration: 0.69,
            },
            3.71,
          );

        const title = section.querySelector("h1")!;
        const words = title.querySelectorAll(".motion-word");
        const box = title.getBoundingClientRect();
        const left = words[0].getBoundingClientRect().left;
        const right = words[1].getBoundingClientRect().right;
        const mid = (left + right) / 2;
        const zoom = Math.min(
          (innerWidth * 0.79) / (right - left),
          (innerHeight * 0.49) / box.height,
          2.5,
        );
        const rows = title.querySelectorAll("b,span");
        timeline
          .set(
            title,
            {
              position: "relative",
              zIndex: 1001,
              transformOrigin: mid - box.left + "px 50%",
              x: innerWidth / 2 - mid,
              y: innerHeight / 2 - box.top - box.height / 2,
              scale: zoom,
              rotation: -5,
              textShadow:
                "0 .035em #9f1627,0 .07em #690722,0 .12em .13em #58041c88",
            },
            0,
          )
          .set(rows, { color: (i) => (i ? "#ffda54" : "#fffbea") }, 0)
          .from(
            ".school-rays",
            { scale: 0.32, opacity: 0, duration: 0.58 },
            1.91,
          )

          .from(
            ".title-orbit svg",
            {
              scale: 0,
              rotation: "-=220",
              opacity: 0,
              stagger: 0.075,
              duration: 0.63,
              ease: "back.out(2)",
            },
            2.02,
          )
          .to(
            ".title-orbit,.school-rays",
            { opacity: 0, scale: 1.28, duration: 0.36 },
            3.48,
          );
        words.forEach((word, index) => {
          timeline.from(
            word.querySelectorAll("em"),
            {
              opacity: 0,
              scale: index < 2 ? 0.2 : 3.6,
              yPercent: index < 2 ? -145 : 45,
              xPercent: index % 2 ? 65 : -65,
              rotationX: index < 2 ? -125 : 85,
              rotation: (i) => (i % 2 ? 44 : -52),
              duration: 0.5,
              stagger: 0.047,
              ease: "back.out(1.65)",
              clearProps: "transform,opacity",
            },
            [1.94, 2.24, 2.65, 2.86][index],
          );
        });
        timeline
          .to(title, { rotation: -2, scale: zoom * 1.07, duration: 0.14 }, 3.19)
          .to(
            title,
            { rotation: -4, scale: zoom, duration: 0.27, ease: "back.out(2)" },
            3.33,
          )
          .to(
            title,
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              textShadow: "0 0 transparent,0 0 transparent,0 0 0 transparent",
              duration: 0.86,
              ease: "power3.inOut",
              clearProps:
                "position,zIndex,transformOrigin,transform,textShadow",
            },
            3.68,
          )
          .to(
            rows,
            {
              color: (i) => (i ? "#de2036" : "#700d22"),
              duration: 0.25,
              clearProps: "color",
            },
            4.04,
          );
        const header = section
          .closest("main")
          ?.previousElementSibling?.querySelector<HTMLElement>(".header-inner");
        if (header) {
          timeline
            .from(
              header,
              { y: -90, opacity: 0, duration: 0.52, ease: "power4.out" },
              4.11,
            )
            .to(
              header,
              {
                keyframes: {
                  x: [0, -7, 6, -3, 2, 0],
                  rotation: [0, -0.35, 0.28, -0.18, 0.08, 0],
                  easeEach: "sine.inOut",
                },
                duration: 0.42,
                clearProps: "transform,opacity",
              },
              4.42,
            )
            .from(
              header.querySelectorAll(
                ".brand, .nav-item, .header-cta, .menu-button",
              ),
              {
                y: -14,
                opacity: 0,
                stagger: 0.034,
                duration: 0.43,
                ease: cardEase,
                clearProps: "transform,opacity",
              },
              4.16,
            );
        }

        landCard(
          timeline,
          section.querySelector<HTMLElement>(".portrait")!,
          4.17,
          1,
        );
        const shortcuts =
          section.parentElement?.querySelectorAll(".shortcuts a");
        if (shortcuts?.length)
          timeline.from(
            shortcuts,
            {
              y: 32,
              opacity: 0,
              rotationX: -32,
              stagger: 0.055,
              duration: 0.54,
              ease: cardEase,
              clearProps: "transform,opacity",
            },
            4.7,
          );
        timeline
          .from(
            ".greeting h1 svg",
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 0.5,
              clearProps: "clipPath",
            },
            4.98,
          )
          .from(
            ".greeting > p,.greeting > div",
            {
              opacity: 0,
              y: 16,
              duration: 0.52,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            4.72,
          )

          .from(
            ".glider",
            {
              x: -135,
              y: 62,
              rotation: 35,
              opacity: 0,
              duration: 0.71,
              clearProps: "transform,opacity",
            },
            4.67,
          )
          .from(
            ".flight > path",
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 0.62,
              clearProps: "clipPath",
            },
            4.67,
          )
          .from(
            ".sunny,.spark",
            {
              rotation: "-=115",
              scale: 0,
              duration: 0.67,
              stagger: 0.08,
              ease: "back.out(1.6)",
              clearProps: "transform",
            },
            4.63,
          );
        const finish = () => timeline.progress(1);
        window.addEventListener("wheel", finish, { once: true, passive: true });
        window.addEventListener("touchstart", finish, {
          once: true,
          passive: true,
        });
        window.addEventListener("keydown", finish, { once: true });
        return () => {
          section.removeAttribute("data-intro");
          window.removeEventListener("wheel", finish);
          window.removeEventListener("touchstart", finish);
          window.removeEventListener("keydown", finish);
        };
      },
      section,
    );
    return () => {
      media.revert();
      if (shown) section.removeAttribute("data-intro");
    };
  }, [hero, replay]);
}

export function SchoolOpening() {
  return (
    <div className="curtain" aria-hidden="true">
      <div className="panels">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="school-rays" />
      <div className="title-orbit">
        <GraduationCap />
        <Pencil />
        <Atom />
        <Send />
        <Star />
        <Sparkles />
      </div>
      <div className="signature">
        <BookOpen className="school-icon notebook" />
        <Star className="school-icon badge-star" />
        <Ruler className="school-icon ruler" />
        <Sparkles className="school-icon glitter" />
        <Image
          src="/images/King%E2%80%99s%20Park%20Gold%20Crest%20Logo.png"
          width={112}
          height={112}
          alt=""
          preload
        />
        <strong>
          {["King’s", "Park"].map((word) => (
            <span key={word}>
              {Array.from(word).map((letter, i) => (
                <i key={i}>{letter}</i>
              ))}
            </span>
          ))}
        </strong>
        <svg className="pencil-stroke" viewBox="0 0 500 40" fill="none">
          <path
            className="chalk-line"
            d="M14 31 Q198 -7 484 22"
            stroke="#ffdb67"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <g className="writing-pencil">
            <g stroke="#571028" strokeWidth="2" strokeLinejoin="round">
              <path
                d="M0 0 23 -11H109A6 6 0 0 1 115 -5V5A6 6 0 0 1 109 11H23Z"
                fill="#ffe1af"
              />
              <path d="M23 -11H90V11H23L19 5 24 0 19 -5Z" fill="#ffca33" />
              <path d="M21 -5H89M23 5H89" stroke="#e99210" strokeWidth="3" />
              <path d="M90 -11H99V11H90Z" fill="#fff6df" />
              <path
                d="M99 -11H110Q116 -11 116 -5V5Q116 11 110 11H99Z"
                fill="#ff8777"
              />
              <path d="M0 0 8 -4V4Z" fill="#571028" />
            </g>
          </g>
        </svg>
        <small>Nursery &amp; Primary School</small>
      </div>
    </div>
  );
}
