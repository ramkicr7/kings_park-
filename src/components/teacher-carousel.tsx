"use client";

import { useLocalPreview } from "./local-preview";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Blocks,
  Pencil,
  BookOpen,
  Library,
  Calculator,
  FlaskConical,
  Languages,
  Music2,
  Medal,
} from "lucide-react";
import { teachers } from "@/app/about/teachers";
import styles from "@/app/about/about.module.css";

const subjects = [
  Blocks,
  Pencil,
  BookOpen,
  Library,
  Calculator,
  FlaskConical,
  Languages,
  Music2,
  Medal,
];
export function TeacherCarousel() {
  const reduced = useReducedMotion();
  const [still, setStill] = useState(false);
  const preview = useLocalPreview();
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const row = track.current;
    if (!row) return;
    const step =
      (row.children[1] as HTMLElement).offsetLeft -
      (row.children[0] as HTMLElement).offsetLeft;
    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * step;
    if (direction > 0 && row.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && row.scrollLeft <= 1) left = end;
    row.scrollTo({ left });
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        {!reduced && (
          <button
            type="button"
            aria-label={
              still ? "Resume floating names" : "Pause floating names"
            }
            onClick={() => setStill((v) => !v)}
          >
            {still ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
        <button
          type="button"
          aria-label="Previous teacher"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={19} />
        </button>
        <button type="button" aria-label="Next teacher" onClick={() => move(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
      <div
        className={styles.track}
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Teacher profiles"
      >
        {teachers.map(({ name, subject, detail, sampleDegree }, index) => {
          const Icon = subjects[index] ?? BookOpen;
          return (
            <motion.article
              key={name}
              initial={false}
              viewport={{ once: true, amount: 0.15 }}
              whileInView={
                reduced
                  ? undefined
                  : {
                      y: [28, 0],
                      rotate: [index % 2 ? 2 : -2, 0],
                      opacity: [0.35, 1],
                    }
              }
              transition={{
                duration: 0.56,
                delay: 0.07 * (index % 3),
                ease: "easeOut",
              }}
              whileHover={
                reduced ? undefined : { y: -5, transition: { duration: 0.22 } }
              }
            >
              <motion.div
                className={styles.nameplate}
                initial={false}
                animate={{ y: 0 }}
                whileInView={reduced || still ? { y: 0 } : { y: [0, -6, 0] }}
                transition={
                  reduced || still
                    ? { duration: 0.2 }
                    : {
                        duration: 3.4 + (index % 3) * 0.35,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              >
                <span aria-hidden="true">
                  {name
                    .split(" ")
                    .slice(0, 2)
                    .map((word) => word[0])
                    .join("")}
                </span>
                <div>
                  <h3>{name}</h3>
                  <strong>{subject}</strong>
                </div>
                <Icon
                  aria-hidden="true"
                  className={styles.subjectIcon}
                  size={25}
                />
              </motion.div>
              {preview && (
                <small data-nosnippet className={styles.degree}>
                  Sample only: {sampleDegree}, B.Ed.
                </small>
              )}
              <p>{detail}</p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
