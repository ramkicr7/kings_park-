import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Film } from "./motion";

export function Programmes() {
  return (
    <section id="programmes" className="container chapter">
      <p className="tag">Academics</p>
      <h2>Two stages of learning</h2>
      <div className="grid gap-7 md:grid-cols-2">
        {[
          [
            "nursery",
            "Nursery education",
            "Songs, stories and hands-on play help children recognise sounds, count objects and take turns with friends.",
            "/nursery.jpg",
          ],
          [
            "primary",
            "Primary · Classes I to V",
            "Children build on early reading and number skills, learn to explain their ideas and tackle problems together.",
            "/learning.png",
          ],
        ].map(([slug, title, copy, poster]) => (
          <article key={slug} className="study">
            <Film
              src={slug === "nursery" ? "/nursery.mp4" : "/classroom.mp4"}
              poster={poster}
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
