"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, HeartHandshake, Trophy } from "lucide-react";
import styles from "./about.module.css";

const achievements = [
  { label: "20+ Years of Excellence", icon: GraduationCap },
  { label: "Satisfied Parents", icon: HeartHandshake },
  { label: "Sports Achievers", icon: Trophy },
];

export function SchoolFigures({ about = false }: { about?: boolean }) {
  const figures = [
    { label: "Years of experience", value: 20, suffix: "+" },
    { label: "Happy students", value: 650, suffix: "" },
    { label: "Primary grades", value: 5, suffix: "" },
  ];
  const list = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = list.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let frame: number;
    if (!("IntersectionObserver" in window)) {
      frame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function advance(now: number) {
        const elapsed = Math.min(1, Math.max(0, (now - start - 160) / 1700));
        setProgress(1 - (1 - elapsed) ** 2);
        if (elapsed < 1) frame = requestAnimationFrame(advance);
      }
      frame = requestAnimationFrame(advance);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [about]);

  if (about) {
    return (
      <div className={styles.stats}>
        <ul className={styles.figures}>
          {achievements.map(({ label, icon: Icon }) => (
            <li key={label}>
              <Icon aria-hidden="true" strokeWidth={1.7} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className={styles.stats}>
      <dl ref={list} className={styles.figures}>
        {figures.map(({ label, value, suffix }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className={styles.total}>
                {value.toLocaleString("en-IN")}
                {suffix}
              </span>
              <span className={styles.animated} aria-hidden="true">
                {Math.round(value * progress).toLocaleString("en-IN")}
                {suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
