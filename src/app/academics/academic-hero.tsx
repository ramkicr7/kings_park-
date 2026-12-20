import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Sun,
  TrendingUp,
} from "lucide-react";
import styles from "./hero.module.css";

const stages = {
  nursery: {
    file: "/vedios/nursery%20vedio.mp4",
    label: "First steps",
    title: "Nursery",
    accent: "education",
    icon: Sun,
    cta: "Learning through play",
  },
  primary: {
    file: "/vedios/primary.mp4?v=b26f65899768",
    label: "Classes I to V",
    title: "Primary",
    accent: "education",
    icon: TrendingUp,
    cta: "Finding a voice",
  },
  academics: {
    file: "/vedios/academics.mp4",
    label: "Learning begins here",
    title: "Every Child Has a",
    accent: "World to Discover.",
    icon: BookOpen,
    cta: "Explore programmes",
  },
};

export function AcademicHero({
  stage = "academics",
  description = "Explore a learning environment where curiosity grows, knowledge takes shape, and every child is encouraged to discover their potential.",
}: {
  stage?: keyof typeof stages;
  description?: string;
}) {
  const { file, label, title, accent, icon: Icon, cta } = stages[stage];

  return (
    <section
      className={[styles.hero, styles[stage]].join(" ")}
      aria-labelledby="academic-title"
    >
      <video
        key={file}
        autoPlay
        preload="auto"
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src={file} type="video/mp4" />
      </video>

      <div className={styles.copy}>
        <p className={styles.label}>
          <Icon size={21} aria-hidden="true" />
          {label}
        </p>
        <h1
          id="academic-title"
          className={stage === "academics" ? styles.academicTitle : undefined}
        >
          {title} <span>{accent}</span>
        </h1>
        <p className={styles.description}>{description}</p>
        <div className={styles.actions}>
          <a href={stage === "academics" ? "#programmes" : "#learning"}>
            {cta}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/admissions">
            Admissions <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
