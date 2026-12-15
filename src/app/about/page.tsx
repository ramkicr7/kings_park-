import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, ArrowDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { TeacherCarousel } from "@/components/teacher-carousel";
import { SchoolFigures } from "./school-figures";
import { teachers } from "./teachers";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the founders and teachers of King's Park Nursery and Primary School, serving families in Ennore, Chennai since 2004.",
};

const happyFamilies: number | null = null;

export default function Page() {
  const figures = [
    { label: "Years in education", value: 20, suffix: "+" },
    { label: "Teachers", value: teachers.length },
    { label: "Primary classes", value: 5 },
    ...(happyFamilies ? [{ label: "Happy families", value: happyFamilies, suffix: "+" }] : []),
  ];

  return (
    <>
      <SiteHeader />
      <main className={styles.about}>
        <section className={styles.intro}>
          <div className={`container ${styles.split}`}>
            <div>
              <p className={styles.kicker}>About us &middot; Ennore, Chennai</p>
              <h1>Growing up at <em>King&apos;s Park</em></h1>
              <p>
                Since 2004, King&apos;s Park Nursery and Primary School has welcomed
                children from Ennore and nearby neighbourhoods. From the first days
                of kindergarten to Class V, our teachers help children find their
                voice, make friends and learn to ask good questions.
              </p>
              <SchoolFigures figures={figures} />
              <a className={styles.jump} href="#teachers">Meet our teachers <ArrowDown size={16} /></a>
            </div>
            <div className={styles.photo}>
              <Image src="/images/school%201.jpeg" alt="Children playing together in the school playground" fill sizes="(max-width: 800px) 100vw, 510px" priority />
            </div>
          </div>
        </section>

        <section className={`container ${styles.story}`} aria-labelledby="founder">
          <div className={styles.seal}>
            <Image src="/kings-park-logo.jpeg" width={152} height={152} alt="King's Park school crest" />
            <span>Established 2004</span>
          </div>
          <div>
            <p className={styles.kicker}>Our co-founder</p>
            <h2 id="founder">Loganayagi</h2>
            <p>
              Loganayagi founded King&apos;s Park with Sugumar in 2004 in
              Ulaganathapuram, Ennore. They set out to serve local families
              through education, giving children a place to learn where their
              interests and individual needs matter.
            </p>
            <p>
              That purpose still shapes the school day. A child who loves
              stories can practise speaking in a new language. A child who
              learns through movement can explore yoga, silambam or Bharatanatyam.
            </p>
            <div className={styles.values}>
              <div><h3>Our vision</h3><p>Children who are curious about the world, confident in their abilities and kind to others.</p></div>
              <div><h3>Our mission</h3><p>To give every child a firm grounding in reading, writing and maths, with time for creativity, friendship and play.</p></div>
            </div>
          </div>
        </section>

        <section className={styles.team} id="teachers" aria-labelledby="team-title">
          <div className="container">
            <p className={styles.kicker}>From kindergarten to Class V</p>
            <h2 id="team-title">Meet our teachers</h2>
            <TeacherCarousel />
          </div>
        </section>

        <section className={`container ${styles.visit}`}>
          <div>
            <p className={styles.kicker}>Find us</p>
            <h2>Visit our school in Ennore</h2>
            <address><MapPin size={18} />8th Street, Ulaganathapuram, Ennore, Chennai &ndash; 600057</address>
            <p>Monday to Saturday &middot; 9 am to 4 pm</p>
          </div>
          <a href="tel:+918270661421"><Phone size={17} /> +91 82706 61421</a>
        </section>
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
