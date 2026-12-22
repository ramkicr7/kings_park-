import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Sun,
  TrendingUp,
} from "lucide-react";
import { PageHero, HeroVideo } from "@/components/hero";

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
    <PageHero
      id="academic-title"
      compact={stage === "academics"}
      label={
        <>
          <Icon size={18} aria-hidden="true" />
          {label}
        </>
      }
      title={title}
      accent={accent}
      intro={<p>{description}</p>}
      media={
        <HeroVideo
          src={file}
          poster={stage === "academics" ? "study" : stage}
        />
      }
      actions={
        <>
          <a
            className="pill"
            href={stage === "academics" ? "#programmes" : "#learning"}
          >
            {cta}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/admissions">
            Admissions <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </>
      }
    />
  );
}
