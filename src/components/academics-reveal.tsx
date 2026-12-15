"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function AcademicsReveal({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = grid.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`programme-grid academics-reveal${visible ? " is-visible" : ""}`}
      ref={grid}
    >
      {children}
    </div>
  );
}
