"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { teachers } from "@/app/about/teachers";
import styles from "@/app/about/about.module.css";

export function TeacherCarousel() {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const row = track.current;
    if (!row) return;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * step;
    if (direction > 0 && row.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && row.scrollLeft <= 1) left = end;
    row.scrollTo({ left });
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        <button type="button" aria-label="Previous teacher" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
        <button type="button" aria-label="Next teacher" onClick={() => move(1)}><ArrowRight size={19} /></button>
      </div>
      <div className={styles.track} ref={track} tabIndex={0} role="region" aria-label="Teacher profiles">
        {teachers.map(({ name, subject, detail }) => (
          <article key={name}>
            <span aria-hidden="true">{name.split(" ").slice(0, 2).map(word => word[0]).join("")}</span>
            <h3>{name}</h3>
            <strong>{subject}</strong>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
