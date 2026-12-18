"use client";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function PageMain({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          prevent: () =>
            !!document.querySelector("dialog[open],.activity-lightbox"),
        });
        lenis.on("scroll", ScrollTrigger.update);
        if (root.querySelector(".portrait")) {
          gsap.to(".flight", {
            y: -85,
            x: 42,
            rotation: -15,
            scrollTrigger: {
              trigger: ".morning",
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
            },
          });
        }

        const ribbon = root.querySelector(".ribbon");
        if (ribbon) {
          gsap.fromTo(
            ribbon,
            { x: () => Math.min(245, innerWidth * 0.18) },
            {
              x: () => -Math.min(245, innerWidth * 0.18),
              ease: "none",
              scrollTrigger: {
                trigger: ribbon,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            },
          );
          gsap.from(ribbon.children, {
            y: 95,
            rotation: 12,
            scale: 0.8,
            stagger: 0.08,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: ribbon, start: "top 97%", once: true },
          });
        }
        const feature = root.querySelector("[data-feature]");
        if (feature) {
          const intro = gsap.timeline({
            defaults: { duration: 1, ease: "power3.out" },
          });
          intro
            .from(feature, {
              clipPath: "inset(0 0 0 100% round 60px)",
              duration: 1.22,
              clearProps: "clipPath",
            })
            .from(
              "[data-intro-copy] > *",
              {
                y: 22,
                opacity: 0,
                stagger: 0.1,
                clearProps: "transform,opacity",
              },
              0.14,
            );
        }
        root
          .querySelectorAll<HTMLElement>(".film[data-cinematic]")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { "--zoom": 1 },
              {
                "--zoom": 1.1,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 25%",
                  end: "bottom top",
                  scrub: 0.65,
                },
              },
            );
          });
        const arch = "inset(0% 0% 0% 0% round 0% 0% 0% 0%)";
        root
          .querySelectorAll(
            ".campus,.film:not(.portrait .film, [data-feature] .film, .school-reel .film)",
          )
          .forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(25% 28% 0% 28% round 50% 50% 0% 0%)" },
              {
                clipPath: arch,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 98%",
                  end: "center 72%",
                  scrub: 0.38,
                },
              },
            );
          });
        root
          .querySelectorAll(
            "section:not(:first-child):not(#school) h2, .inner-hero .cover, .study h3",
          )
          .forEach((el) => {
            gsap.from(el, {
              immediateRender: false,
              y: 34,
              rotationX: -22,
              transformPerspective: 600,
              duration: 0.9,
              clearProps: "transform",
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
            });
          });
        // Event delegation includes cards delivered after the initial server render.
        let active: HTMLElement | null = null;
        function reset() {
          if (!active) return;
          for (const key of ["--sx", "--sy", "--tilt"])
            active.style.removeProperty(key);
          active = null;
        }
        function follow(e: PointerEvent) {
          if (e.pointerType !== "mouse" || !(e.target instanceof Element))
            return;
          const card = e.target.closest<HTMLElement>(
            ".study,.celebration-card,.activity-photo-tile,.beyond-academics-page .cover",
          );
          const portrait = root.querySelector<HTMLElement>(".portrait");
          const el = card ?? (e.target.closest(".morning") ? portrait : null);
          if (active !== el) reset();
          if (!el) return;
          active = el;
          const box = (
            el === portrait ? el.parentElement! : el
          ).getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width - 0.5;
          const y = (e.clientY - box.top) / box.height - 0.5;
          el.style.setProperty("--sx", -x * 32 + "px");
          el.style.setProperty("--sy", 16 - y * 24 + "px");
          el.style.setProperty("--tilt", x * 4 + "deg");
        }
        document.addEventListener("pointermove", follow);
        document.addEventListener("pointerleave", reset);
        return () => {
          document.removeEventListener("pointermove", follow);
          document.removeEventListener("pointerleave", reset);
          reset();
          lenis.destroy();
        };
      },
      root,
    );
    return () => media.revert();
  }, []);
  return (
    <main className={className} ref={ref}>
      {children}
    </main>
  );
}
export function Film({
  src,
  poster,
  featured = false,
}: {
  src: string;
  poster: string;
  featured?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, set] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const intro = video.closest(".morning,[data-play-after-entry]");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (
        !visible ||
        intro?.hasAttribute("data-intro") ||
        document.hidden ||
        document.querySelector("dialog[open]") ||
        motion.matches ||
        video.dataset.paused
      )
        video.pause();
      else void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    const modalObserver = new MutationObserver(update);
    if (intro)
      modalObserver.observe(intro, {
        attributes: true,
        attributeFilter: ["data-intro"],
      });
    document.querySelectorAll("dialog").forEach((el) =>
      modalObserver.observe(el, {
        attributes: true,
        attributeFilter: ["open"],
      }),
    );
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      modalObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  return (
    <div className="film" data-cinematic={featured || undefined}>
      <video
        muted
        playsInline
        loop
        poster={poster}
        preload="none"
        onTimeUpdate={
          featured
            ? ({ currentTarget: v }) => {
                if (v.duration)
                  v.parentElement?.style.setProperty(
                    "--elapsed",
                    String(v.currentTime / v.duration),
                  );
              }
            : undefined
        }
        src={src}
        ref={ref}
        onError={() => {
          setFailed(true);
          set(false);
        }}
        onPlaying={() => {
          setFailed(false);
          set(true);
        }}
        onPause={() => set(false)}
        aria-hidden="true"
      />
      {failed && (
        <span role="status" className="film-error">
          Video unavailable
        </span>
      )}
      <button
        aria-label={
          failed
            ? "Retry video"
            : playing
              ? "Pause background video"
              : "Play background video"
        }
        onClick={() => {
          const video = ref.current!;
          if (video.error) video.load();
          if (video.paused) {
            delete video.dataset.paused;
            void video.play().catch(() => {});
          } else {
            video.dataset.paused = "yes";
            video.pause();
          }
        }}
      >
        {featured && (
          <svg className="progress-ring" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="21.5" pathLength="1" />
          </svg>
        )}
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </div>
  );
}
