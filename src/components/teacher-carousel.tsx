"use client";

import { useLocalPreview } from "./local-preview";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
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

const motionPreference = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribeMotion(update: () => void) {
  const query = motionPreference();
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}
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
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => motionPreference().matches,
    () => false,
  );
  const [still, setStill] = useState(false);
  const preview = useLocalPreview();
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const row = track.current;
    if (!row || row.children.length < 2) return;
    const step =
      (row.children[1] as HTMLElement).offsetLeft -
      (row.children[0] as HTMLElement).offsetLeft;
    const end = row.scrollWidth - row.clientWidth;
    let left = row.scrollLeft + direction * step;
    if (direction > 0 && row.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && row.scrollLeft <= 1) left = end;
    row.scrollTo({ left });
  }

  useEffect(() => {
    const row = track.current;
    if (!row || reduced || still) return;

    let visible = false;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (!visible || document.hidden || row?.matches(":focus-within")) return;
      timer = window.setTimeout(() => move(1), 4500);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35;
        schedule();
      },
      { threshold: 0.35 },
    );
    observer.observe(row);
    row.addEventListener("scroll", schedule);
    row.addEventListener("focus", schedule);
    row.addEventListener("blur", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      row.removeEventListener("scroll", schedule);
      row.removeEventListener("focus", schedule);
      row.removeEventListener("blur", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [reduced, still]);

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        {!reduced && (
          <button
            type="button"
            aria-label={
              still ? "Resume teacher slideshow" : "Pause teacher slideshow"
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
