import { film as footage } from "@/lib/films";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Film } from "./motion";

export function Programmes({ academic = false }: { academic?: boolean }) {
  return (
    <section id="programmes" className="container chapter">
      <p className="tag">Academics</p>
      <h2>Two stages of learning</h2>
      <div className="grid gap-7 md:grid-cols-2">
        {[
          [
            "nursery",
            "Nursery education",
            "Songs, stories and hands-on play help children recognise sounds, count objects and take turns with friends. As children settle in, they learn to ask for help, share materials and tell a story in their own words.",
          ],
          [
            "primary",
            "Primary · Classes I to V",
            "Children build on early reading and number skills, learn to explain their ideas and tackle problems together.",
          ],
        ].map(([slug, title, copy]) => (
          <article key={slug} className="study">
            <Film
              {...footage(
                slug === "nursery"
                  ? academic
                    ? "festival"
                    : "nursery"
                  : academic
                    ? "nature"
                    : "primary",
              )}
            />
            <h3>{title}</h3>
            <p>{copy}</p>
            <Link href={"/academics/" + slug}>
              Explore {slug} <ArrowRight size={17} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
