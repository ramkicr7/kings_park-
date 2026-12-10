
"use client";

import { useEffect, useRef, useState } from "react";

type Teacher = {
  subject: string;
  name: string;
};

const teachers: Teacher[] = [
  { subject: "LKG", name: "N. KAVITHA" },
  { subject: "UKG", name: "P. MALAVIKA" },
  { subject: "Tamil", name: "S. Nithya" },
  { subject: "English", name: "M. Dhivya" },
  { subject: "Mathematics", name: "A. Amrin Begum" },
  { subject: "Science", name: "S. Shalini" },
  { subject: "Social Studies", name: "M. Dhivya, S. Nithya" },
  { subject: "Hindi", name: "P. Lency Subha" },
  { subject: "Bharatanatyam", name: "Rani" },
  { subject: "Karate, Silambam & Yoga", name: "K. Varathan" },
];

export function TeacherCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [animate, setAnimate] = useState(true);

  // Measure one card plus the gap between cards.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const card = track.querySelector<HTMLElement>(".teacher-card");
      if (!card) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  // Move one card every 3 seconds.
  useEffect(() => {
    if (index === teachers.length) {
      const resetTimer = window.setTimeout(() => {
        setAnimate(false);
        setIndex(0);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => setAnimate(true));
        });
      }, 650);

      return () => window.clearTimeout(resetTimer);
    }

    const timer = window.setTimeout(() => {
      setIndex((current) => current + 1);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [index]);

  const loopTeachers = [...teachers, ...teachers.slice(0, 3)];

  return (
    <div className="teachers-viewport">
      <div
        ref={trackRef}
        className="teachers-track"
        style={{
          transform: `translate3d(-${index * step}px, 0, 0)`,
          transition: animate ? "transform 650ms ease-in-out" : "none",
        }}
      >
        {loopTeachers.map((teacher, cardIndex) => (
          <article className="teacher-card" key={cardIndex}>
            <span className="teacher-number">
              {String((cardIndex % teachers.length) + 1).padStart(2, "0")}
            </span>

            <div className="teacher-decoration">
              {teacher.name.charAt(0)}
            </div>

            <p className="teacher-subject">{teacher.subject}</p>
            <h3>{teacher.name}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}
